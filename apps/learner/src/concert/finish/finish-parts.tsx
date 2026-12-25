import React, { useEffect, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Key, type Glyph } from '../../ui/Key';
import { after, motion, theatre, web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { hasPicture, Picture } from '../../ui/Picture';
import { Span, Text } from '../../ui/Text';
import { Art } from './Art';
import { onClick, polish } from '../call/call-parts';
import { s } from '../design';
import { currentTask, said, type Answer, type Profile, type Session } from '../engine';
import { chosen, comesBack, many, slipsOf, tied, type Learned, type Slip } from './finish-facts';
import { local, type Lang } from '../schema';
import { Spoken } from '../Spoken';
import { back } from './stage-art';
import type { useVoice } from '../voice';

/** Reads a Polish text aloud. */
type Say = (text: string) => void;

const tones = {
  wrong: { ground: c.wrong, ink: c.wrongInk },
  gold: { ground: c.goldSoft, ink: c.goldText },
  calm: { ground: c.soft, ink: c.muted },
};
type List = {
  id: string;
  icon: Glyph;
  tone: keyof typeof tones;
  title: string;
  note?: string;
  content: ReactNode;
};

/** What there is to read after a lesson: the mistakes, unchecked answers, a chat. */
export function listsOf(
  session: Session,
  profile: Profile,
  lang: Lang,
  now: number,
  { voice, say, reduced }: { voice: ReturnType<typeof useVoice>; say: Say; reduced?: boolean }
): List[] {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const { lesson, log } = session;
  const found: List[] = [];
  // Two players must not see each other's mistakes.
  const slips = lesson.id === 'duel' ? [] : slipsOf(session, lang);
  if (slips.length) {
    const n = slips.length;
    const back = comesBack(session, profile, now);
    found.push({
      id: 'slips',
      icon: 'search',
      tone: 'wrong',
      title: tr(
        `Разобрать ${n} ${many(n, 'ошибку', 'ошибки', 'ошибок')}`,
        `Look at ${n} ${n === 1 ? 'mistake' : 'mistakes'}`
      ),
      note: back && returns(back, lang),
      content: <Slips slips={slips} say={say} />,
    });
  }
  const unchecked = lesson.kind === 'call' ? [] : log.filter((a) => a.verdict === 'compare');
  if (unchecked.length) {
    const n = unchecked.length;
    found.push({
      id: 'unchecked',
      icon: 'create',
      tone: 'gold',
      title: tr('Сравнить с примером', 'Compare with an example'),
      note: tr(
        `${n} ${many(n, 'ответ', 'ответа', 'ответов')} без проверки`,
        `${n} unchecked ${n === 1 ? 'answer' : 'answers'}`
      ),
      content: <Unchecked session={session} answers={unchecked} lang={lang} say={say} />,
    });
  }
  if (['guided', 'roleplay'].includes(lesson.kind))
    found.push({
      id: 'chat',
      icon: 'chatbubbles',
      tone: 'calm',
      title: tr('Перечитать разговор', 'Read the chat again'),
      content: <Chat {...{ session, reduced, voice, say }} />,
    });
  return found;
}

/** When the expressions that went wrong come back, and which ones, if they fit into a line. */
function returns({ names, days }: { names: string[]; days: number }, lang: Lang) {
  const n = names.length;
  const list = names.join(', ');
  const short = list.length < 18;
  if (lang === 'en')
    return `${days > 1 ? `In ${days} days` : 'Tomorrow'} again: ${short ? list : n + ' expressions'}`;
  const when = days > 1 ? `Через ${days} ${many(days, 'день', 'дня', 'дней')}` : 'Завтра';
  const what = short ? list : `${n} ${many(n, 'выражение', 'выражения', 'выражений')}`;
  return `${when} повторим: ${what}`;
}

/** One line of the result that opens. */
export function Fold({
  list: { icon, tone, title, note },
  open,
  onPress,
}: {
  list: List;
  open: boolean;
  onPress: () => void;
}) {
  return (
    <Key lip={3} aria-expanded={open} onPress={onClick(onPress)} style={ui.fold}>
      <View style={[ui.badge, { backgroundColor: tones[tone].ground }]}>
        <Ionicons aria-hidden name={icon} size={21} color={tones[tone].ink} />
      </View>
      <View style={ui.grows}>
        <Text style={ui.name}>{title}</Text>
        {note ? <Text style={s.small}>{note}</Text> : null}
      </View>
      <Ionicons aria-hidden name={open ? 'chevron-up' : 'chevron-down'} size={20} color={c.muted} />
    </Key>
  );
}

/** A Polish sentence that can be played, with the part it is about in the colour of a right answer. */
function Heard({ text: [head, part, tail], say }: { text: [string, string, string]; say?: Say }) {
  return (
    <Pressable disabled={!say} accessibilityRole="button" onPress={() => say?.(head + part + tail)}>
      <Text style={s.name} {...(say && polish)}>
        {say ? <Ionicons aria-hidden name="volume-medium" size={20} color={c.sound} /> : null}
        {say ? ' ' : null}
        {head}
        <Span style={{ color: c.rightInk }}>{part}</Span>
        {tail}
      </Text>
    </Pressable>
  );
}

/** What went wrong in the lesson. This is where one really learns. */
const Slips = ({ slips, say }: { slips: Slip[]; say: Say }) =>
  slips.map(({ id, heard, ask, text, polish: spoken, shows, why }) => (
    <View key={id} style={[s.card, ui.slip]}>
      <View style={ui.grows}>
        {heard ? <Heard text={[heard, '', '']} say={say} /> : null}
        {ask ? <Text style={s.small}>{ask}</Text> : null}
        {text ? <Heard text={text} say={spoken ? say : undefined} /> : null}
        <Text selectable style={s.text}>
          {why}
        </Text>
      </View>
      {shows && hasPicture(shows) ? <Picture name={shows} style={ui.thumb} /> : null}
    </View>
  ));

/** Answers that nobody has checked, each beside a good one to compare with. */
function Unchecked({
  session,
  answers,
  lang,
  say,
}: {
  session: Session;
  answers: Answer[];
  lang: Lang;
  say: Say;
}) {
  return answers.map(({ id, ...input }) => {
    const task = currentTask({ ...session, queue: [id] });
    const sample = 'sample' in task ? task.sample : 'answers' in task ? task.answers[0] : undefined;
    return (
      <View key={id} style={s.card}>
        <Text style={s.small}>{local(task.prompt, lang)}</Text>
        <Text selectable style={s.text}>
          {said(task, input)}
        </Text>
        {sample ? (
          <View style={ui.sample}>
            <Text style={s.small}>
              {lang === 'ru' ? 'Можно, например, так:' : 'One way to say it:'}
            </Text>
            <Heard text={['', sample, '']} say={say} />
          </View>
        ) : null}
      </View>
    );
  });
}

/** The whole chat to read again. */
function Chat({
  session,
  reduced,
  voice,
  say,
}: {
  session: Session;
  reduced?: boolean;
  voice: ReturnType<typeof useVoice>;
  say: Say;
}) {
  const { lesson, log } = session;
  const theirs = (text: string) => (
    <Spoken
      line={[lesson.actor, text]}
      reduced={reduced}
      talking={voice.activeLine?.[1] === text}
      reached={voice.reached}
      onPlay={() => say(text)}
    >
      {() => text}
    </Spoken>
  );
  return log.map((a, i) => {
    const asked = lesson.tasks.find((t) => t.id === a.id)?.lines?.at(-1)?.[1];
    return (
      <View key={i} style={{ gap: 12 }}>
        {asked ? theirs(asked) : null}
        <View style={ui.mine}>
          <Text selectable style={[s.text, { color: c.rightInk }]}>
            {a.text}
          </Text>
        </View>
        {a.reply ? theirs(a.reply) : null}
      </View>
    );
  });
}

/** How long a picture plays before the next one has its turn. */
const TURN = 4200;
/** New words for the album. Their cards turn over one after another, and then they take turns. */
export function NewWords({
  words,
  low,
  wait,
  still,
  say,
}: {
  words: Learned[];
  /** There is little room: smaller pictures, and no translations. */
  low: boolean;
  /** When the first card turns, in milliseconds. */
  wait: number;
  still: boolean;
  say: Say;
}) {
  const shown = chosen(words, hasPicture);
  const drawn = shown.some(({ pl }) => hasPicture(pl));
  const [playing, setPlaying] = useState(-1);
  const { length } = shown;
  useEffect(() => {
    if (still || !drawn) return;
    const next = () => setPlaying((n) => (n + 1) % length);
    let timer = setTimeout(function turn() {
      next();
      timer = setTimeout(turn, TURN);
      // The first one begins when it lies face up.
    }, wait + 500);
    return () => clearTimeout(timer);
  }, [still, drawn, length, wait]);
  return (
    <View style={ui.words}>
      {shown.map(({ name, pl, note }, i) => (
        <Pressable
          key={name}
          accessibilityRole="button"
          accessibilityLabel={pl + ' – ' + note}
          onPress={onClick(() => {
            setPlaying(i);
            say(pl);
          })}
          style={[ui.word, low && ui.lowWord, !drawn && ui.plain]}
        >
          {drawn ? (
            <View style={ui.card}>
              <View style={[ui.side, theatre.turns, after(1, wait + i * 160)]}>
                <Picture name={pl} live={playing === i} style={ui.picture} />
              </View>
              <View style={[ui.side, ui.back, theatre.covers, after(1, wait + i * 160)]}>
                <Art box="0 0 120 90" stretch draw={back} />
              </View>
            </View>
          ) : null}
          <View style={[ui.texts, motion.appear, after(1, wait + 120 + i * 160)]}>
            <Text style={[ui.pl, /\S{14}/.test(pl) && ui.long, !drawn && ui.bare]}>{pl}</Text>
            {!low || !drawn ? <Text style={ui.note}>{tied(note)}</Text> : null}
          </View>
        </Pressable>
      ))}
      {words.length > length ? <Text style={ui.others}>+{words.length - length}</Text> : null}
    </View>
  );
}

const ui = StyleSheet.create({
  grows: { flex: 1, gap: 4 },
  fold: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 56,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  badge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { fontSize: 18, lineHeight: 24, fontWeight: '700' },
  slip: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  thumb: { width: 96, borderRadius: 14 },
  sample: { gap: 4, borderTopWidth: 2, borderColor: c.outline, paddingTop: 10 },
  mine: {
    alignSelf: 'flex-end',
    maxWidth: '86%',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderBottomRightRadius: 6,
    backgroundColor: c.right,
  },
  words: { flexDirection: 'row', justifyContent: 'center', gap: 10 },
  word: { flex: 1, maxWidth: 176, gap: 6 },
  others: { alignSelf: 'center', fontSize: 20, lineHeight: 26, fontWeight: '800', color: c.muted },
  lowWord: { maxWidth: 128 },
  // A word whose picture is not drawn yet does without an empty frame.
  plain: {
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 6,
    borderRadius: 16,
    backgroundColor: c.freshSoft,
  },
  card: { width: '100%', aspectRatio: 4 / 3 },
  side: { ...StyleSheet.absoluteFillObject, borderRadius: 16, overflow: 'hidden' },
  back: { backgroundColor: c.fresh, opacity: 0 },
  picture: { borderRadius: 16 },
  texts: { alignItems: 'center' },
  pl: { fontSize: 16, lineHeight: 20, fontWeight: '800', textAlign: 'center' },
  bare: { color: c.fresh },
  // A very long word stays in one piece.
  long: { fontSize: 13, letterSpacing: -0.2 },
  note: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
    color: c.muted,
    textAlign: 'center',
    ...web({ textWrap: 'balance' }),
  },
});
