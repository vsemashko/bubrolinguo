import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Close, Meter, s } from '../concert/design';
import { Microphone } from '../concert/Field';
import { Foot } from '../concert/Foot';
import { focus, useKeys } from '../concert/keys';
import { localServer } from '../concert/log';
import { Scene, Sheet, useBody } from '../concert/Scene';
import { actors, bi, type Lang } from '../concert/schema';
import { Performer } from '../mascots/Mascot';
import { Bubble, Loud } from '../ui/Bubble';
import { Key, MainKey, Pill } from '../ui/Key';
import { c } from '../ui/paint';
import { Text } from '../ui/Text';
import { useWide } from '../ui/Theme';
import { useWayBack } from '../ui/useWayBack';
import {
  ExampleKey,
  fragment,
  line,
  say,
  tips,
  useExamples,
  VoiceError,
  Word,
  type Voice,
} from './Examples';
import {
  checkSound,
  results,
  type Check,
  type Example,
  type Group,
  type Mode,
  type Turn,
} from './training';

type Props = {
  group: Group;
  mode: Mode;
  order: number[];
  lang: Lang;
  reduced?: boolean;
  onClose: () => void;
  keep: (turn: Turn) => void;
  saved: boolean;
  start: (mode: Mode, first?: number) => void;
  nextGroup: () => void;
};
const id = actors.karolina;

export function Round(props: Props) {
  const [turns, setTurns] = useState<Turn[]>([]);
  useWayBack(props.onClose);
  function restart(mode: Mode, first?: number) {
    setTurns([]);
    props.start(mode, first);
  }
  if (turns.length === props.order.length)
    return <Summary {...props} turns={turns} restart={restart} />;
  function next(turn: Turn) {
    if (props.mode === 'say') props.keep(turn);
    setTurns([...turns, turn]);
  }
  return (
    <Trial
      key={props.mode + turns.length}
      {...props}
      index={turns.length}
      next={next}
      switchToEar={() => restart('hear')}
    />
  );
}

/** Each word owns its microphone, playback and abort signal until the next trial. */
function Trial({
  group,
  order,
  index,
  mode,
  lang,
  reduced,
  onClose,
  next,
  switchToEar,
}: Props & { index: number; next: (turn: Turn) => void; switchToEar: () => void }) {
  const tr = say(lang);
  const target = order[index];
  const item = group.words[target];
  const byEar = mode === 'hear';
  const voice = useExamples(group);
  const { speaking, replaying, listening, prepare, canRecord } = voice;
  const [check, setCheck] = useState<Check>();
  const pending = check === 'pending';
  const done = !!check && !pending;
  const choice = typeof check === 'object' && 'choice' in check ? check.choice : undefined;
  const other = choice === undefined || choice === target ? undefined : group.words[choice];
  const wide = useWide();
  const body = useBody();
  const compact = useWindowDimensions().height < 680;
  const last = index === order.length - 1;
  const missing = !byEar && (!canRecord || voice.error === 'mic');
  const advance = () => next({ target, choice });
  const play = (slow = false) => voice.speak([line(item)], slow);
  const begin = useRef(byEar ? play : localServer && index === 0 ? prepare : undefined);
  useEffect(() => {
    begin.current?.();
  }, []);
  function record() {
    if (listening) return voice.enough();
    if (!canRecord || pending || byEar) return;
    setCheck(undefined);
    voice.record((audio, signal) => {
      if (localServer) void checkSound(group, audio, signal, setCheck);
      else {
        setCheck('unavailable');
        signal.addEventListener('abort', () => setCheck(undefined), { once: true });
      }
    });
  }
  useKeys((key) => {
    if (focus() === 'control') return;
    if (key === 'Enter') {
      if (done) advance();
      else if (byEar) play();
      else record();
      return true;
    }
    const i = Number(key) - 1;
    if (byEar && !done && group.words[i] && voice.error !== 'audio') {
      setCheck({ choice: i });
      return true;
    }
  });
  const hidden = byEar && !done;
  const count = tr('Слово ', 'Word ') + (index + 1) + tr(' из ', ' of ') + order.length;
  return (
    <View style={[s.body, body]}>
      <Scene
        id={id}
        size="low"
        reduced={reduced}
        head={
          <View style={s.head}>
            <Close label={tr('К звукам', 'Back to sounds')} onPress={onClose} floats={!wide} />
            <View style={s.progress}>
              <Meter
                value={index + Number(done)}
                total={order.length}
                label={count}
                floats={!wide}
              />
            </View>
            <Text style={[s.name, !wide && s.clock]}>
              {index + 1}/{order.length}
            </Text>
          </View>
        }
        figure={
          <Performer
            presenter={{ id, reduced }}
            size="fill"
            doing="mic"
            talking={speaking && !replaying}
            busy={listening ? 'hear' : pending ? 'think' : undefined}
          />
        }
      >
        <Pressable
          accessibilityRole="button"
          disabled={listening}
          onPress={() => play()}
          accessibilityLabel={
            hidden
              ? tr('Послушать слово', 'Play the word')
              : tr('Послушать ', 'Listen to ') + item.word
          }
        >
          <Bubble>
            <View style={s.row}>
              <Loud on={voice.activeLine?.[1] === item.word} />
              {hidden ? (
                <Text style={s.name}>{tr('Послушать', 'Listen')}</Text>
              ) : (
                <Word item={item} large />
              )}
            </View>
            {!hidden ? <Text style={s.small}>{item[lang]}</Text> : null}
          </Bubble>
        </Pressable>
      </Scene>
      <Sheet dense={compact}>
        <ScrollView style={ui.scroll} contentContainerStyle={[ui.content, compact && ui.short]}>
          {byEar && done ? (
            <Text
              style={[s.name, { color: other ? c.goldText : c.rightInk }]}
              accessibilityLiveRegion="polite"
            >
              {other
                ? tr('Звучало «', 'You heard “') +
                  item.word +
                  tr('». Сравни с «', '”. Compare with “') +
                  other.word +
                  tr('».', '”.')
                : tr('Верно! Это «', 'That’s right! It’s “') + item.word + tr('».', '”.')}
            </Text>
          ) : (
            <>
              <Text accessibilityRole="header" style={s.title}>
                {byEar
                  ? tr('Какое слово звучит?', 'Which word do you hear?')
                  : tr('Произнеси слово', 'Say the word')}
              </Text>
              <View style={ui.actions}>
                <Pill
                  label={
                    byEar
                      ? tr('Ещё раз', 'Play again')
                      : tr('Звук «' + item.sound + '»', 'Sound “' + item.sound + '”')
                  }
                  icon={byEar ? 'volume-medium' : 'pulse'}
                  color={c.soundText}
                  onPress={() => (byEar ? play() : voice.speak([fragment(item), fragment(item)]))}
                  disabled={listening}
                />
                <Pill
                  label={tr('Медленно', 'Slowly')}
                  icon="speedometer-outline"
                  color={c.soundText}
                  onPress={() => play(true)}
                  disabled={listening}
                />
              </View>
            </>
          )}
          <VoiceError error={voice.error} lang={lang} />
          {byEar ? (
            <>
              {group.words.map((word, i) => (
                <ExampleKey
                  key={word.word}
                  item={word}
                  lang={lang}
                  answer={hidden}
                  disabled={hidden && voice.error === 'audio'}
                  playing={done && voice.activeLine?.[1] === word.word}
                  tone={done && i === target ? 'right' : i === choice ? 'wrong' : 'plain'}
                  onPress={() => (hidden ? setCheck({ choice: i }) : voice.speak([line(word)]))}
                />
              ))}
            </>
          ) : !canRecord ? (
            <Text style={s.text}>
              {tr(
                'Здесь микрофон недоступен. Послушай слово и повтори вслух.',
                'The microphone is unavailable. Listen to the word and repeat it aloud.'
              )}
            </Text>
          ) : voice.error === 'mic' ? (
            <Pill
              label={tr('Попробовать снова', 'Try again')}
              icon="mic"
              color={c.main}
              onPress={record}
            />
          ) : check ? (
            <Feedback {...{ item, other, check, lang, voice, record }} />
          ) : (
            <>
              <Text style={s.text}>{tips[item.sound][lang]}</Text>
              <Microphone lang={lang} listening={listening} hearing="" onPress={record} />
            </>
          )}
        </ScrollView>
      </Sheet>
      <Foot
        low
        action={
          missing ? (
            <MainKey onPress={switchToEar}>{tr('На слух', 'Listen')}</MainKey>
          ) : done ? (
            <MainKey onPress={advance}>
              {last ? tr('Результат', 'Results') : tr('Дальше', 'Continue')}
            </MainKey>
          ) : undefined
        }
      >
        {!done && !listening && !missing ? (
          <Pill onPress={advance} label={tr('Пропустить', 'Skip')} />
        ) : null}
      </Foot>
    </View>
  );
}

const prompts = {
  quiet: bi('Слишком тихо. Поднеси микрофон ближе.', 'Too quiet. Move the microphone closer.'),
  noise: bi('Мешает шум. Попробуй в более тихом месте.', 'Too much noise. Try a quieter place.'),
  short: bi('Запись слишком короткая. Произнеси слово целиком.', 'Too short. Say the whole word.'),
  long: bi('Произнеси только одно слово.', 'Say just one word.'),
  different: bi(
    'Не удалось сопоставить слово с образцами. Повтори его целиком.',
    'The word did not match the examples. Say the whole word again.'
  ),
  bandwidth: bi(
    'Не хватает высоких частот. Попробуй отключить гарнитуру.',
    'High frequencies are missing. Try without a headset.'
  ),
  uncertain: bi(
    'Звук трудно различить. Скажи слово чуть медленнее.',
    'Hard to tell the sounds apart. Say the word a little more slowly.'
  ),
  unavailable: bi(
    'Послушай свою запись и сравни с образцом.',
    'Listen to your recording and compare it with the model.'
  ),
};

function Feedback({
  item,
  other,
  check,
  lang,
  voice,
  record,
}: {
  item: Example;
  other?: Example;
  check: Check;
  lang: Lang;
  voice: Voice;
  record: () => void;
}) {
  const tr = say(lang);
  if (check === 'pending')
    return (
      <View style={[ui.actions, ui.pending]}>
        <ActivityIndicator size="small" color={c.soundText} />
        <Text accessibilityLiveRegion="polite" style={s.text}>
          {tr('Сравниваю звуки…', 'Comparing sounds…')}
        </Text>
      </View>
    );
  const reason = check === 'unavailable' ? check : 'reason' in check ? check.reason : undefined;
  const close = !reason && !other;
  return (
    <>
      <View style={[ui.note, { backgroundColor: reason ? c.soft : other ? c.goldSoft : c.right }]}>
        <Text
          accessibilityLiveRegion="polite"
          style={[s.name, { color: close ? c.rightInk : other ? c.goldText : c.ink }]}
        >
          {reason
            ? tr('Без оценки', 'Not rated')
            : other
              ? tr(
                  'Звук ближе к «' + other.sound + '», чем к «' + item.sound + '»',
                  'Closer to “' + other.sound + '” than “' + item.sound + '”'
                )
              : tr(
                  'Звук «' + item.sound + '» близок к образцу',
                  '“' + item.sound + '” sounds close to the model'
                )}
        </Text>
        {reason || other ? (
          <Text style={s.text}>{reason ? prompts[reason][lang] : tips[item.sound][lang]}</Text>
        ) : null}
        {other ? (
          <Pill
            label={item.word + ' · ' + other.word}
            icon="volume-medium"
            color={c.soundText}
            onPress={() => voice.speak([line(item), line(other)], true)}
          />
        ) : null}
      </View>
      <View style={ui.actions}>
        {voice.canReplay ? (
          <Pill
            icon={voice.replaying ? 'stop' : 'play'}
            color={c.soundText}
            label={voice.replaying ? tr('Стоп', 'Stop') : tr('Моя запись', 'My recording')}
            onPress={voice.replaying ? voice.stop : voice.replay}
          />
        ) : null}
        <Pill label={tr('Повторить', 'Try again')} icon="mic" color={c.main} onPress={record} />
      </View>
    </>
  );
}

function Summary({
  group,
  mode,
  turns,
  saved,
  lang,
  onClose,
  restart,
  nextGroup,
}: Props & { turns: Turn[]; restart: Props['start'] }) {
  const tr = say(lang);
  const { rated, close, retry } = results(turns);
  const byEar = mode === 'hear';
  const voice = useExamples(group);
  const canSay = byEar && voice.canRecord;
  const compact = useWindowDimensions().height < 680;
  const focus = retry[0]?.target ?? turns.find((t) => t.choice === undefined)?.target;
  return (
    <>
      <ScrollView contentContainerStyle={s.center}>
        <View style={[s.wrap, compact && ui.short]}>
          <View style={s.row}>
            <Close label={tr('К звукам', 'Back to sounds')} onPress={onClose} />
            <Text style={s.tag}>
              {byEar ? tr('На слух', 'Listening') : tr('Произношение', 'Pronunciation')}
            </Text>
          </View>
          <Text accessibilityRole="header" style={s.title}>
            {rated
              ? (byEar
                  ? tr('Верно — ', 'Correct — ')
                  : tr('Близко к образцу — ', 'Close to the model — ')) +
                close +
                tr(' из ', ' of ') +
                rated
              : tr('Пока нет оценок', 'No ratings yet')}
          </Text>
          {rated < turns.length ? (
            <Text style={s.small}>
              {tr('Без оценки — ', 'Not rated — ') + (turns.length - rated)}
            </Text>
          ) : null}
          <Text style={s.small}>
            {byEar
              ? tr('Нажми на слово, чтобы послушать его снова.', 'Tap a word to hear it again.')
              : tr(
                  'Выбери слово, чтобы начать с него тренировку произношения.',
                  'Pick a word to start speaking practice with it.'
                )}
          </Text>
          <VoiceError error={voice.error} lang={lang} />
          {group.words.map((item, i) => {
            const tried = turns.filter((t) => t.target === i);
            const score = results(tried);
            const other = group.words[score.retry[0]?.choice ?? -1];
            return (
              <Key
                key={item.word}
                style={[ui.row, compact && ui.shortRow]}
                onPress={() => (byEar ? voice.speak([line(item)]) : restart('say', i))}
              >
                <View style={s.body}>
                  <Word item={item} />
                  <Text
                    style={[
                      s.small,
                      { color: !score.rated ? c.muted : other ? c.goldText : c.rightInk },
                    ]}
                  >
                    {!score.rated
                      ? tr('Без оценки', 'Not rated')
                      : byEar
                        ? tr('Верно — ', 'Correct — ') +
                          score.close +
                          tr(' из ', ' of ') +
                          score.rated
                        : other
                          ? tr('Ближе к «', 'Closer to “') + other.sound + tr('»', '”')
                          : tr('Близко к образцу', 'Close to the model')}
                  </Text>
                </View>
                <Ionicons
                  aria-hidden
                  color={c.soundText}
                  name={
                    byEar
                      ? voice.activeLine?.[1] === item.word
                        ? 'volume-high'
                        : 'volume-medium'
                      : 'mic'
                  }
                  size={24}
                />
              </Key>
            );
          })}
          {!byEar && !saved ? (
            <Text style={s.small}>
              {tr(
                'Не удалось сохранить повтор на этом устройстве.',
                'Could not save the review on this device.'
              )}
            </Text>
          ) : !byEar && retry.length ? (
            <Text style={s.small}>
              {tr(
                'Через три дня здесь появится повтор с другим словом.',
                'Come back in three days to review with a different word.'
              )}
            </Text>
          ) : null}
          <Pill
            label={tr('Ещё раз', 'Try again')}
            icon="refresh"
            color={c.main}
            onPress={() => restart(mode, focus)}
          />
        </View>
      </ScrollView>
      <View style={s.bottom}>
        <View style={s.wrap}>
          <MainKey onPress={canSay ? () => restart('say', focus) : nextGroup}>
            {canSay ? tr('Произнести', 'Speak') : tr('Следующая группа', 'Next group')}
          </MainKey>
        </View>
      </View>
    </>
  );
}

const ui = StyleSheet.create({
  scroll: { flexGrow: 0, minHeight: 0 },
  short: { gap: 5 },
  content: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 10,
  },
  actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6 },
  pending: { minHeight: 142, alignItems: 'center' },
  shortRow: { paddingVertical: 5 },
  note: { borderRadius: 18, padding: 14, gap: 6 },
  row: { ...StyleSheet.flatten(s.row), paddingHorizontal: 16, paddingVertical: 10 },
});
