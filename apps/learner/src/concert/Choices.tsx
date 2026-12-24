import React, { useEffect, useRef, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { tileWord } from './words';
import { matchWord } from './grade';
import { focus, hasKeys, release, useKeys } from './keys';
import { pictures } from './pictures';
import { bi, local, type Lang, type Option, type Picture, type Task } from './schema';

type Props = {
  task: Task;
  /** Tiles to build the answer from, when the learner is not typing it. */
  words?: string[];
  lang: Lang;
  picks: number[];
  /** Wrong options that were already tried. */
  gone?: number[];
  onPicks: (p: number[]) => void;
  disabled: boolean;
  play: (text: string) => void;
  showText: boolean;
  say: (word: string) => void;
  pairSound: (correct: boolean) => void;
};

const descriptions = {
  train: bi('Вагоны на рельсах', 'Carriages on rails'),
  bus: bi('Дорожный транспорт с рядами окон', 'Road vehicle with rows of windows'),
  bike: bi('Два колеса и педали', 'Two wheels and pedals'),
  bag: bi('Сумка с лямками', 'A bag with shoulder straps'),
  chair: bi('Сиденье со спинкой', 'A seat with a backrest'),
  window: bi('Окно', 'Window'),
  door: bi('Дверь', 'Door'),
  book: bi('Книга', 'Book'),
  phone: bi('Телефон', 'Phone'),
  table: bi('Стол', 'Table'),
} satisfies Record<Picture, ReturnType<typeof bi>>;

type TileProps = Pick<Props, 'lang' | 'disabled' | 'play' | 'showText'> & {
  option: Option;
  index: number;
  selected: boolean;
  onSelect: () => void;
  mode: 'single' | 'multi' | 'pair';
  wrong?: boolean;
  /** The right option, shown after a wrong choice. */
  right?: boolean;
  done?: boolean;
  shortcut?: string;
};

function Tile({
  option,
  index,
  mode,
  shortcut,
  selected,
  wrong,
  right,
  done,
  disabled,
  onSelect,
  lang,
  play,
  showText,
}: TileProps) {
  const image = typeof option === 'object' && 'image' in option ? option.image : null;
  const audio = typeof option === 'object' && 'audio' in option ? option.audio : null;
  const recording = (lang === 'ru' ? 'Запись ' : 'Clip ') + (index + 1);
  const label =
    typeof option === 'string' || 'ru' in option
      ? local(option, lang)
      : 'image' in option
        ? local(descriptions[option.image], lang)
        : showText
          ? option.audio
          : recording;
  const pair = mode === 'pair';
  const marker = mode === 'multi' ? 'checkbox' : 'checkmark-circle';
  const emptyMarker = mode === 'multi' ? 'square-outline' : 'ellipse-outline';
  return (
    <View
      style={[
        s.tile,
        pair && s.half,
        image && s.pictureTile,
        selected && (pair ? s.active : s.selected),
        right && s.selected,
        wrong && s.wrong,
        done && s.done,
      ]}
    >
      <Pressable
        accessibilityRole={pair ? 'button' : mode === 'multi' ? 'checkbox' : 'radio'}
        accessibilityState={pair ? { disabled, selected } : { disabled, checked: selected }}
        accessibilityLabel={label}
        disabled={disabled}
        onPress={() => {
          release();
          onSelect();
        }}
        style={({ pressed }) => [
          s.body,
          pair && s.pairBody,
          image && s.imageBody,
          pressed && s.pressed,
        ]}
      >
        {hasKeys && shortcut ? (
          <View style={s.badge}>
            <Text style={s.num}>{shortcut}</Text>
          </View>
        ) : null}
        {image ? (
          <Image
            accessible={false}
            style={s.picture}
            resizeMode="contain"
            source={pictures[image]}
          />
        ) : !pair || !audio || showText ? (
          <Text style={[s.label, { flex: 1 }, pair && s.small]}>{label}</Text>
        ) : (
          <Ionicons accessible={false} name="volume-high" size={21} color="#244437" />
        )}
        {!pair && (
          <Ionicons
            accessible={false}
            name={wrong ? 'close-circle' : selected || right ? marker : emptyMarker}
            size={23}
            color={wrong ? '#a24f21' : selected || right ? '#256a4c' : '#829b90'}
          />
        )}
      </Pressable>
      {audio && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={(lang === 'ru' ? 'Повторить запись ' : 'Replay clip ') + (index + 1)}
          onPress={() => play(audio)}
          style={({ pressed }) => [s.replay, pressed && s.pressed]}
        >
          <Ionicons accessible={false} name="refresh" size={21} color="#286c51" />
        </Pressable>
      )}
    </View>
  );
}

const digit = (n: number) => (n === 10 ? '0' : String(n));

/** Each pair answers at once: a match locks, a miss flashes and lets go. */
function PairGrid({
  task,
  picks,
  onPicks,
  disabled,
  lang,
  play,
  showText,
  say,
  pairSound,
}: Props & { task: Extract<Task, { kind: 'pairs' }> }) {
  const [chosen, setChosen] = useState<{ side: 0 | 1; row: number } | null>(null);
  const [miss, setMiss] = useState<[number, number] | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const [rights] = useState(() => {
    const indices = task.pairs.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * i);
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices;
  });
  const matched = (side: 0 | 1, row: number) =>
    side === 0 ? (picks[row] ?? -1) >= 0 : picks.includes(rights[row]);
  function choose(side: 0 | 1, row: number) {
    if (disabled || matched(side, row)) return;
    const option = side === 0 ? task.pairs[row][0] : task.pairs[rights[row]][1];
    const word = tileWord(option, true);
    if (word) say(word);
    if (typeof option === 'object' && 'audio' in option) play(option.audio);
    clearTimeout(timer.current);
    setMiss(null);
    if (!chosen || chosen.side === side) {
      setChosen(chosen?.row === row && chosen.side === side ? null : { side, row });
      return;
    }
    setChosen(null);
    const [left, right] = side === 0 ? [row, chosen.row] : [chosen.row, row];
    pairSound(rights[right] === left);
    if (rights[right] === left) {
      onPicks(task.pairs.map((_, i) => (i === left ? left : (picks[i] ?? -1))));
      return;
    }
    setMiss([left, right]);
    timer.current = setTimeout(() => setMiss(null), 700);
  }
  const count = task.pairs.length;
  useKeys((key) => {
    if (disabled || focus() === 'text' || !/^\d$/.test(key)) return;
    const n = key === '0' ? 10 : Number(key);
    if (n > count * 2) return;
    const [side, row] = n > count ? ([1, n - count - 1] as const) : ([0, n - 1] as const);
    release();
    choose(side, row);
    return true;
  });
  const tile = (side: 0 | 1, row: number) => (
    <Tile
      {...{ lang, play, showText }}
      mode="pair"
      option={side === 0 ? task.pairs[row][0] : task.pairs[rights[row]][1]}
      index={row}
      shortcut={digit(side === 0 ? row + 1 : count + row + 1)}
      disabled={disabled || matched(side, row)}
      done={matched(side, row)}
      selected={chosen?.side === side && chosen.row === row}
      wrong={miss?.[side] === row}
      onSelect={() => choose(side, row)}
    />
  );
  return (
    <View style={s.grid}>
      {rights.map((_, row) => (
        <View key={row} style={s.row}>
          {tile(0, row)}
          {tile(1, row)}
        </View>
      ))}
      <Text style={s.live} accessibilityLiveRegion="polite">
        {miss ? local(bi('Не та пара', 'Not a match'), lang) : ' '}
      </Text>
    </View>
  );
}

/** Tap the tiles or simply type the words: finished words jump into the answer. */
function WordBank({
  words,
  picks,
  onPicks,
  disabled,
  lang,
  say,
}: Pick<Props, 'say' | 'picks' | 'onPicks' | 'disabled' | 'lang'> & { words: string[] }) {
  const [typed, setTyped] = useState('');
  function add(text: string, done: boolean) {
    const i = matchWord(text, words, picks, done);
    if (i >= 0) onPicks([...picks, i]);
    setTyped(i >= 0 || done ? '' : text);
  }
  useKeys((key) => {
    if (disabled || focus() === 'text') return;
    if (key === 'Backspace') {
      if (typed) setTyped(typed.slice(0, -1));
      else onPicks(picks.slice(0, -1));
      return true;
    }
    if (key === ' ' && focus() === 'none') {
      add(typed, true);
      return true;
    }
    if (/^[\p{L}\p{N}.]$/u.test(key)) {
      add(typed + key, false);
      return true;
    }
  });
  const word = (i: number, remove: boolean) => {
    const used = !remove && picks.includes(i);
    const action = remove ? bi('Убрать', 'Remove') : bi('Добавить', 'Add');
    const hinted =
      !remove && !used && !!typed && words[i].toLowerCase().startsWith(typed.toLowerCase());
    return (
      <Pressable
        key={i}
        accessibilityRole="button"
        accessibilityLabel={`${local(action, lang)} ${words[i]}`}
        disabled={disabled || used}
        accessibilityState={{ disabled: disabled || used }}
        onPress={() => {
          release();
          setTyped('');
          say(words[i]);
          onPicks(remove ? picks.filter((x) => x !== i) : [...picks, i]);
        }}
        style={({ pressed }) => [
          s.word,
          hinted && s.selected,
          used && s.used,
          pressed && s.pressed,
        ]}
      >
        <Text style={s.label}>{words[i]}</Text>
      </Pressable>
    );
  };
  return (
    <View style={{ gap: 18 }}>
      <View style={[s.bank, s.sentence]}>
        {picks.map((i) => word(i, true))}
        {typed ? <Text style={s.typed}>{typed}</Text> : null}
      </View>
      <View style={[s.bank, { justifyContent: 'center' }]}>
        {words.map((_, i) => word(i, false))}
      </View>
    </View>
  );
}

export function Choices(props: Props) {
  const { task, picks, gone, onPicks, disabled, lang, play, showText, words, say } = props;
  const options = 'options' in task ? task.options : [];
  const correct = 'options' in task ? task.correct : [];
  const multi = task.kind === 'multi';
  function choose(i: number) {
    const option = options[i];
    const word = tileWord(option);
    if (word) say(word);
    if (typeof option === 'object' && 'audio' in option) play(option.audio);
    onPicks(!multi ? [i] : picks.includes(i) ? picks.filter((x) => x !== i) : [...picks, i]);
  }
  useKeys((key) => {
    const i = Number(key) - 1;
    if (disabled || focus() === 'text' || !/^[1-9]$/.test(key) || !options[i] || gone?.includes(i))
      return;
    release();
    choose(i);
    return true;
  });
  if (task.kind === 'pairs') return <PairGrid key={task.id} {...props} task={task} />;
  if (words) return <WordBank key={task.id} {...{ words, picks, onPicks, disabled, lang, say }} />;
  const images = options.every((o) => typeof o === 'object' && 'image' in o);
  return (
    <View style={images ? s.bank : s.grid}>
      {options.map((option, i) => {
        const selected = picks.includes(i);
        return (
          <Tile
            key={i}
            index={i}
            option={option}
            shortcut={digit(i + 1)}
            mode={multi ? 'multi' : 'single'}
            selected={selected}
            wrong={gone?.includes(i) || (disabled && selected && !correct.includes(i))}
            right={disabled && !selected && correct.includes(i)}
            {...{ lang, play, showText }}
            disabled={disabled || !!gone?.includes(i)}
            onSelect={() => choose(i)}
          />
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  grid: { gap: 10 },
  row: { flexDirection: 'row', gap: 8 },
  tile: {
    flexDirection: 'row',
    backgroundColor: '#fffefa',
    borderWidth: 2,
    borderRadius: 16,
    borderColor: '#dae4dc',
  },
  body: {
    flex: 1,
    minWidth: 0,
    minHeight: 52,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 14,
  },
  half: { flex: 1, minWidth: 0 },
  pairBody: { paddingHorizontal: 8, gap: 6, justifyContent: 'flex-start' },
  pictureTile: { flexGrow: 1, flexBasis: 84 },
  imageBody: { flexDirection: 'column', paddingHorizontal: 6, gap: 6 },
  picture: { width: '100%', height: 94 },
  replay: {
    width: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 1,
    borderLeftColor: '#dae4dc',
  },
  label: { fontSize: 17, fontWeight: '600', lineHeight: 23, color: '#244437', flexShrink: 1 },
  small: { fontSize: 15, lineHeight: 20 },
  live: { color: '#a24f21', fontSize: 14, lineHeight: 20, textAlign: 'center' },
  badge: {
    minWidth: 26,
    minHeight: 26,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#dae4dc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  num: { fontWeight: '700', fontSize: 13, color: '#6b8377' },
  bank: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    alignItems: 'center',
  },
  word: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 46,
    maxWidth: '100%',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 14,
    backgroundColor: '#fffefa',
    borderColor: '#dae4dc',
    borderWidth: 2,
  },
  sentence: {
    minHeight: 64,
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderColor: '#dce7dc',
  },
  typed: { fontSize: 17, lineHeight: 23, color: '#6b8377', paddingHorizontal: 4 },
  done: { opacity: 0.4, borderColor: '#318361', backgroundColor: '#e3f5eb' },
  wrong: { backgroundColor: '#fff1dc', borderColor: '#d68b45' },
  selected: { backgroundColor: '#e3f5eb', borderColor: '#318361' },
  active: { borderColor: '#184e37', backgroundColor: '#c6ecd8' },
  used: { opacity: 0.36 },
  pressed: { opacity: 0.75, transform: [{ translateY: 1 }] },
});
