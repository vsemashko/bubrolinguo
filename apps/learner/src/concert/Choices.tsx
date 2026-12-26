import React, { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Image,
  PanResponder,
  Platform,
  Pressable,
  StyleSheet,
  View,
  type TextStyle,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Key, toneInk, toneLine, type Tone } from '../ui/Key';
import { motion, web } from '../ui/motion';
import { c } from '../ui/paint';
import { Picture as LivingPicture } from '../ui/Picture';
import { Text } from '../ui/Text';
import { useRoom, useWide } from '../ui/Theme';
import { reveal } from '../ui/reveal';
import { useFlight } from '../ui/useFlight';
import { tileWord } from './words';
import { instant } from './engine';
import { begins, matchWord } from './grade';
import { focus, hasKeys, release, useKeys } from './keys';
import { pictures } from './pictures';
import { dropIndex, moveTo, type Box } from './reorder';
import { bi, local, type Lang, type Picture, type Task, type Tile as TileOption } from './schema';

type Props = {
  task: Task;
  /** A long story stands above: the options are lower and closer together. */
  dense?: boolean;
  /** Tiles to build the answer from, when the learner is not typing it. */
  words?: string[];
  /** Smaller tiles, because there are many, and how many rows wait for the answer. */
  bank?: { small: boolean; rows: number };
  lang: Lang;
  picks: number[];
  /** Wrong options that were already tried. */
  gone?: number[];
  onPicks: (p: number[]) => void;
  disabled: boolean;
  play: (text: string) => void;
  showText: boolean;
  say: (word: string) => void;
  /** Which tiles of a wrong answer are right. */
  marked?: boolean[];
  /** `n`: the number of pairs found so far. */
  pairSound: (match: boolean, n?: number) => void;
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

const digit = (n: number) => (n === 10 ? '0' : String(n));

/** The number on the keyboard that presses this key. Phones have none. */
function Shortcut({ n, tone }: { n: number; tone: Tone }) {
  if (!hasKeys) return null;
  return (
    <View style={[s.badge, { borderColor: toneLine(tone) }]}>
      <Text style={[s.num, tone !== 'plain' && { color: toneInk(tone) }]}>{digit(n)}</Text>
    </View>
  );
}

type Card = Pick<Props, 'lang' | 'disabled'> & {
  index: number;
  tone: Tone;
  selected: boolean;
  /** The answer is in, and this option is neither right nor chosen. */
  faded?: boolean;
  onSelect: () => void;
};
type TileProps = Card &
  Pick<Props, 'play' | 'showText' | 'dense'> & {
    option: TileOption;
    n: number;
    mode: 'single' | 'multi' | 'pair';
  };

/**
 * A picture to choose. It comes to life under the pointer. Once the answer is in, the right one
 * plays its story, and all of them tell their words.
 */
function PictureCard({
  word,
  index,
  tone,
  selected,
  faded,
  disabled,
  onSelect,
  lang,
}: Card & { word: string }) {
  const wide = useWide();
  const [near, setNear] = useState(false);
  const told = disabled;
  const label = (lang === 'ru' ? 'Картинка ' : 'Picture ') + (index + 1);
  return (
    <View
      style={[
        s.pictureCard,
        wide && s.wideCard,
        faded && s.faded,
        tone === 'right' && motion.hop,
        tone === 'wrong' && motion.shake,
      ]}
    >
      <Key
        tone={tone}
        round={20}
        accessibilityRole="radio"
        aria-checked={selected}
        accessibilityLabel={told ? label + ': ' + word : label}
        disabled={disabled}
        onHoverIn={() => setNear(true)}
        onHoverOut={() => setNear(false)}
        onPress={() => {
          release();
          onSelect();
        }}
        style={s.pictureBody}
      >
        <LivingPicture name={word} live={told ? tone === 'right' : near} style={s.living} />
        {told || hasKeys ? (
          <View style={hasKeys ? s.strip : s.caption}>
            {told ? (
              <Text
                style={[
                  s.captionText,
                  motion.appear as TextStyle,
                  tone !== 'plain' && { color: toneInk(tone) },
                ]}
              >
                {word}
              </Text>
            ) : (
              <Shortcut n={index + 1} tone={tone} />
            )}
          </View>
        ) : null}
      </Key>
    </View>
  );
}

function Tile({
  option,
  index,
  n,
  mode,
  tone,
  selected,
  faded,
  disabled,
  onSelect,
  lang,
  play,
  showText,
  dense,
}: TileProps) {
  const wide = useWide();
  const low = useRoom() !== 'full' || dense;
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
  const color = toneInk(tone);
  const box = useRef<View>(null);
  // Below a long verdict the list may have to scroll. The right answer stays in sight.
  const found = tone === 'right' && !pair;
  useEffect(() => {
    return found ? reveal(box.current) : undefined;
  }, [found]);
  return (
    <View
      ref={box}
      style={[
        s.tile,
        pair && s.half,
        image && s.pictureTile,
        tone === 'right' && motion.hop,
        tone === 'wrong' && motion.shake,
        faded && s.faded,
      ]}
    >
      <Key
        tone={tone}
        accessibilityRole={pair ? 'button' : mode === 'multi' ? 'checkbox' : 'radio'}
        {...(pair ? ({ 'aria-pressed': selected } as object) : { 'aria-checked': selected })}
        accessibilityLabel={label}
        disabled={disabled}
        onPress={() => {
          release();
          onSelect();
        }}
        style={[
          s.body,
          pair && s.pairBody,
          pair && (wide ? s.widePair : !hasKeys && s.middle),
          low && (pair ? s.lowPair : s.lowBody),
          image && s.imageBody,
        ]}
      >
        <Shortcut n={n} tone={tone} />
        {image ? (
          <Image
            accessible={false}
            style={s.picture}
            resizeMode="contain"
            source={pictures[image]}
          />
        ) : pair && audio && !showText ? (
          <Ionicons accessible={false} name="volume-high" size={24} color={c.soundText} />
        ) : (
          <Text
            style={[
              s.label,
              wide && !low && s.wideLabel,
              { color },
              pair && s.pairLabel,
              pair && !hasKeys && s.centered,
            ]}
          >
            {label}
          </Text>
        )}
        {mode === 'multi' ? (
          <Ionicons
            accessible={false}
            name={selected ? 'checkbox' : 'square-outline'}
            size={24}
            color={color}
          />
        ) : null}
      </Key>
      {audio ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={(lang === 'ru' ? 'Повторить запись ' : 'Replay clip ') + (index + 1)}
          onPress={() => play(audio)}
          style={s.replay}
        >
          <Ionicons accessible={false} name="volume-high" size={22} color={c.soundText} />
        </Pressable>
      ) : null}
    </View>
  );
}

/** Each pair answers at once: a match locks, a miss shakes and lets go. */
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
  dense,
}: Props & { task: Extract<Task, { kind: 'pairs' }> }) {
  const [chosen, setChosen] = useState<{ side: 0 | 1; row: number } | null>(null);
  const [flash, setFlash] = useState<{ tone: 'right' | 'wrong'; rows: [number, number] }>();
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
    if (typeof option === 'object' && 'audio' in option) play(option.audio);
    clearTimeout(timer.current);
    setFlash(undefined);
    const word = tileWord(option, true);
    if (!chosen || chosen.side === side) {
      if (word) say(word);
      setChosen(chosen?.row === row && chosen.side === side ? null : { side, row });
      return;
    }
    setChosen(null);
    const [left, right] = side === 0 ? [row, chosen.row] : [chosen.row, row];
    const match = rights[right] === left;
    // The verdict first, and then the word.
    pairSound(match, match ? picks.filter((i) => i >= 0).length + 1 : undefined);
    if (word) say(word);
    if (match) onPicks(task.pairs.map((_, i) => (i === left ? left : (picks[i] ?? -1))));
    setFlash({ tone: match ? 'right' : 'wrong', rows: [left, right] });
    timer.current = setTimeout(() => setFlash(undefined), match ? 420 : 700);
  }
  const wide = useWide();
  const low = useRoom() !== 'full' || dense;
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
  function toneOf(side: 0 | 1, row: number): Tone {
    if (flash?.rows[side] === row) return flash.tone;
    if (matched(side, row)) return 'off';
    return chosen?.side === side && chosen.row === row ? 'chosen' : 'plain';
  }
  const tile = (side: 0 | 1, row: number) => (
    <Tile
      {...{ lang, play, showText, dense }}
      mode="pair"
      option={side === 0 ? task.pairs[row][0] : task.pairs[rights[row]][1]}
      index={row}
      n={side === 0 ? row + 1 : count + row + 1}
      tone={toneOf(side, row)}
      disabled={disabled || matched(side, row)}
      faded={matched(side, row) && flash?.rows[side] !== row}
      selected={chosen?.side === side && chosen.row === row}
      onSelect={() => choose(side, row)}
    />
  );
  return (
    <View style={[s.grid, low && s.lowGrid]}>
      {rights.map((_, row) => (
        <View key={row} style={[s.row, wide && s.wideRow]}>
          {tile(0, row)}
          {tile(1, row)}
        </View>
      ))}
      <Text style={s.heard} accessibilityLiveRegion="polite">
        {flash?.tone === 'wrong' ? local(bi('Не та пара', 'Not a match'), lang) : ''}
      </Text>
    </View>
  );
}

type Drag = { start: () => void; move: (dx: number, dy: number) => void; end: () => void };

/** A tile that can be dragged. A short press still goes to the button inside. */
function Movable({
  row,
  drag,
  hold,
  children,
}: {
  /** The height of a row in the answer. */
  row: number;
  /** Nothing while the answer cannot be changed. */
  drag?: Drag;
  hold: (view: View | null) => void;
  children: ReactNode;
}) {
  const latest = useRef(drag);
  useEffect(() => {
    latest.current = drag;
  });
  const [pan] = useState(() =>
    PanResponder.create({
      onMoveShouldSetPanResponderCapture: (_, { dx, dy }) =>
        !!latest.current && Math.hypot(dx, dy) > 5,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => latest.current?.start(),
      onPanResponderMove: (_, { dx, dy }) => latest.current?.move(dx, dy),
      onPanResponderRelease: () => latest.current?.end(),
      onPanResponderTerminate: () => latest.current?.end(),
    })
  );
  return (
    <View
      ref={hold}
      style={[s.movable, s.laid, { minHeight: row }, drag && s.grab]}
      {...pan.panHandlers}
    >
      {children}
    </View>
  );
}

/**
 * Tap the tiles or simply type the words: finished words jump into the answer. Words of the answer
 * can be dragged to another place in it.
 */
export function WordBank({
  words,
  offered = words,
  placeholder,
  onType,
  bank = { small: false, rows: 2 },
  picks,
  onPicks,
  disabled,
  lang,
  say,
  right,
  marked,
}: Pick<Props, 'say' | 'picks' | 'onPicks' | 'disabled' | 'lang' | 'marked' | 'bank'> & {
  words: string[];
  /** A typed word can be in the answer without being one of the suggestions. */
  offered?: string[];
  placeholder?: string;
  /** On dictionary cards, typing continues the draft immediately. */
  onType?: (key: string) => void;
  /** Once the answer is in. */
  right?: boolean;
}) {
  const wide = useWide();
  const low = useRoom() !== 'full';
  const { small } = bank;
  const [typed, setTyped] = useState('');
  /** The tile in the hand. Its own place in the answer stays behind as a shadow. */
  const [held, setHeld] = useState<{ word: number; box: Box; dx: number; dy: number }>();
  const views = useRef(new Map<number, View>());
  const boxes = useRef(new Map<number, Box>());
  const frame = useRef<View>(null);
  /** The browser sends a click after a drag. It must not remove the tile. */
  const dropped = useRef(0);
  const place = useFlight((i) =>
    i < words.length ? (picks.includes(i) ? 'answer' : 'bank') + i : ''
  );
  const order = picks.join(' ');
  const holding = !!held;
  /** Where the tiles come to rest, even while they are still flying there. */
  function measure() {
    for (const [word, view] of views.current)
      view.measure((_x, _y, width, height, x, y) =>
        boxes.current.set(word, { x, y, width, height })
      );
  }
  // The other tiles have moved aside, so their places are new.
  useEffect(() => {
    if (holding) measure();
  }, [holding, order]);
  const drag = (word: number): Drag => ({
    start() {
      setTyped('');
      measure();
      frame.current?.measureInWindow((left, top) => {
        const box = boxes.current.get(word);
        if (box) setHeld({ word, box: { ...box, x: box.x - left, y: box.y - top }, dx: 0, dy: 0 });
      });
    },
    move(dx, dy) {
      if (held?.word !== word) return;
      setHeld({ ...held, dx, dy });
      frame.current?.measureInWindow((left, top) => {
        const others = picks.filter((i) => i !== word).flatMap((i) => boxes.current.get(i) ?? []);
        const { x, y, width, height } = held.box;
        const to = dropIndex(others, left + x + width / 2 + dx, top + y + height / 2 + dy);
        const next = moveTo(picks, word, to);
        if (next !== picks) onPicks(next);
      });
    },
    end() {
      // Not at the start: losing focus there would cut the gesture off.
      release();
      dropped.current = Date.now();
      setHeld(undefined);
    },
  });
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
      if (onType) onType(key);
      else add(typed + key, false);
      return true;
    }
  });
  function word(i: number, remove: boolean) {
    const action = remove ? bi('Убрать', 'Remove') : bi('Добавить', 'Add');
    const hinted = !remove && !!typed && begins(words[i], typed);
    const fits = right === undefined || marked?.[picks.indexOf(i)];
    const verdict = right ? 'right' : fits ? 'plain' : 'wrong';
    const tone: Tone = remove ? verdict : hinted ? 'chosen' : 'plain';
    return (
      <Key
        tone={tone}
        lip={3}
        round={13}
        accessibilityLabel={`${local(action, lang)} ${words[i]}`}
        disabled={disabled}
        onPress={() => {
          if (Date.now() - dropped.current < 250) return;
          release();
          setTyped('');
          say(words[i]);
          onPicks(remove ? picks.filter((x) => x !== i) : [...picks, i]);
        }}
        style={[s.word, small && s.smallWord, remove && held?.word === i && s.shadow]}
      >
        <Text style={[s.label, small && s.smallLabel, { color: toneInk(tone) }]}>{words[i]}</Text>
      </Key>
    );
  }
  const row = small ? 47 : low ? 55 : ROW;
  return (
    <View ref={place('frame')} style={[s.bankFrame, (low || small) && s.lowFrame]}>
      <View ref={frame} style={[s.sentence, ruled(row, bank.rows), holding && s.above]}>
        {placeholder && !picks.length && !typed ? (
          <Text style={[s.typed, { lineHeight: row }]}>{placeholder}</Text>
        ) : null}
        {picks.map((i) => (
          <Movable
            key={i}
            row={row}
            drag={disabled ? undefined : drag(i)}
            hold={(view) => {
              place('answer' + i)(view);
              if (view) views.current.set(i, view);
              else views.current.delete(i);
            }}
          >
            {word(i, true)}
          </Movable>
        ))}
        {typed ? <Text style={[s.typed, { lineHeight: row }]}>{typed}</Text> : null}
        {held ? (
          <View
            aria-hidden
            pointerEvents="none"
            style={[
              s.word,
              small && s.smallWord,
              s.held,
              { left: held.box.x + held.dx, top: held.box.y + held.dy, minWidth: held.box.width },
            ]}
          >
            <Text style={[s.label, small && s.smallLabel]}>{words[held.word]}</Text>
          </View>
        ) : null}
      </View>
      {right !== undefined && !wide ? null : (
        <View style={[s.bank, small && s.smallBank]}>
          {offered.map((text, i) => (
            // The place of a used tile stays, so the others keep theirs.
            <View key={i} ref={place('bank' + i)} style={s.movable}>
              {picks.includes(i) ? (
                <View aria-hidden style={[s.word, small && s.smallWord, s.slot]}>
                  <Text style={[s.label, small && s.smallLabel, s.unseen]}>{text}</Text>
                </View>
              ) : (
                word(i, false)
              )}
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

export function Choices(props: Props & { right?: boolean }) {
  const { task, picks, gone, onPicks, disabled, lang, play, showText, say, right, marked } = props;
  const { words, bank, dense } = props;
  const low = useRoom() !== 'full' || dense;
  const options = 'options' in task ? task.options : [];
  const correct = 'options' in task ? task.correct : [];
  const multi = task.kind === 'multi';
  function choose(i: number) {
    const option = options[i];
    const word = tileWord(option);
    // One tap answers most of them, and the verdict comes first.
    if (word && !instant(task)) say(word);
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
  if (words)
    return (
      <WordBank
        key={task.id}
        {...{ words, bank, picks, onPicks, disabled, lang, say, right, marked }}
      />
    );
  function toneOf(i: number): Tone {
    const selected = picks.includes(i);
    if (disabled && correct.includes(i)) return 'right';
    if (gone?.includes(i) || (disabled && selected)) return 'wrong';
    return selected ? 'chosen' : 'plain';
  }
  const images = options.every((o) => typeof o === 'object' && 'image' in o);
  const living = options.flatMap((o) => (typeof o === 'object' && 'shows' in o ? o.shows : []));
  if (living.length)
    return (
      <View style={s.gallery}>
        {living.map((word, i) => {
          const tone = toneOf(i);
          return (
            <PictureCard
              key={word}
              {...{ word, tone, lang }}
              index={i}
              selected={picks.includes(i)}
              faded={disabled && tone === 'plain'}
              disabled={disabled || !!gone?.includes(i)}
              onSelect={() => choose(i)}
            />
          );
        })}
      </View>
    );
  return (
    <View style={images ? s.bank : [s.grid, low && s.lowGrid]}>
      {options.map((option, i) => {
        if (typeof option === 'object' && 'shows' in option) return null;
        const tone = toneOf(i);
        return (
          <Tile
            key={i}
            index={i}
            n={i + 1}
            option={option}
            mode={multi ? 'multi' : 'single'}
            tone={tone}
            selected={picks.includes(i)}
            faded={disabled && tone === 'plain'}
            {...{ lang, play, showText, dense }}
            disabled={disabled || !!gone?.includes(i)}
            onSelect={() => choose(i)}
          />
        );
      })}
    </View>
  );
}

/** One row of tiles with the line under it. */
const ROW = 60;
const ruled = (row: number, rows: number) => ({
  minHeight: row * rows,
  ...(Platform.select({
    web: {
      backgroundImage: `repeating-linear-gradient(transparent 0 ${row - 2}px, ${c.outline} ${row - 2}px ${row}px)`,
    },
    default: { borderBottomWidth: 2, borderColor: c.outline },
  }) as object),
});

const s = StyleSheet.create({
  grid: { gap: 11 },
  lowGrid: { gap: 8 },
  lowBody: { minHeight: 50, paddingVertical: 7 },
  lowPair: { minHeight: 46, paddingVertical: 6 },
  row: { flexDirection: 'row', gap: 10 },
  wideRow: { gap: 20 },
  // The verdict does not touch the right answer when the list is scrolled to it.
  tile: { flexDirection: 'row', alignItems: 'center', ...web({ scrollMarginBottom: 16 }) },
  body: {
    flex: 1,
    minWidth: 0,
    minHeight: 58,
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: 15,
  },
  // Two cards of a pair are equally high, even if one of them needs two lines.
  half: { flex: 1, minWidth: 0, alignItems: 'stretch' },
  pairBody: { minHeight: 56, paddingHorizontal: 12, paddingVertical: 8 },
  middle: { justifyContent: 'center' },
  widePair: { minHeight: 52, paddingHorizontal: 14 },
  pictureTile: { flexGrow: 1, flexBasis: 84 },
  imageBody: { flexDirection: 'column', paddingHorizontal: 6, gap: 6 },
  picture: { width: '100%', height: 94 },
  gallery: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  pictureCard: { flexGrow: 1, flexBasis: '46%' },
  wideCard: { flexBasis: '23%' },
  pictureBody: { padding: 4 },
  living: { borderRadius: 14 },
  strip: { minHeight: 40, paddingTop: 4, alignItems: 'center', justifyContent: 'center' },
  caption: {
    position: 'absolute',
    left: 8,
    right: 8,
    bottom: 10,
    alignItems: 'center',
  },
  captionText: {
    maxWidth: '100%',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: c.card,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '800',
    textAlign: 'center',
  },
  faded: { opacity: 0.6 },
  replay: { width: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 18, lineHeight: 24, fontWeight: '500', flexShrink: 1 },
  wideLabel: { fontSize: 19, lineHeight: 26 },
  pairLabel: { fontSize: 16, lineHeight: 21 },
  centered: { textAlign: 'center' },
  heard: { position: 'absolute', opacity: 0 },
  badge: {
    minWidth: 28,
    height: 28,
    borderRadius: 9,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  num: { fontWeight: '800', fontSize: 14, lineHeight: 18, color: c.muted },
  bankFrame: { gap: 18 },
  lowFrame: { gap: 12 },
  smallBank: { rowGap: 6, columnGap: 7 },
  bank: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    columnGap: 8,
    rowGap: 8,
  },
  word: {
    maxWidth: '100%',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderWidth: 2,
    borderRadius: 13,
  },
  smallWord: { paddingHorizontal: 10, paddingVertical: 7 },
  smallLabel: { fontSize: 16, lineHeight: 22 },
  slot: { marginBottom: 3, borderColor: c.soft, backgroundColor: c.soft },
  unseen: { opacity: 0 },
  sentence: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'flex-start',
    alignItems: 'flex-start',
    columnGap: 7,
  },
  movable: { maxWidth: '100%' },
  laid: { justifyContent: 'center' },
  // The browser would scroll the page or select the text instead of dragging.
  grab: {
    ...(Platform.select({
      web: { cursor: 'grab', touchAction: 'none', userSelect: 'none' },
    }) as object),
  },
  above: { zIndex: 1 },
  shadow: { opacity: 0.35 },
  held: {
    position: 'absolute',
    maxWidth: undefined,
    borderColor: c.sound,
    backgroundColor: c.card,
    transform: [{ rotate: '-2deg' }, { scale: 1.05 }],
    boxShadow: '0 10px 24px rgba(16,32,24,0.28)',
  },
  typed: { fontSize: 18, fontWeight: '700', color: c.muted },
});
