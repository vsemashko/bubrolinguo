import React, { useEffect, useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Performer } from '../mascots/Mascot';
import { Bubble, Loud, Said } from '../ui/Bubble';
import { MainKey, Pill } from '../ui/Key';
import { c } from '../ui/paint';
import { Text } from '../ui/Text';
import { useWide } from '../ui/Theme';
import { useWayBack } from '../ui/useWayBack';
import { Close, Meter, s } from './design';
import { Microphone } from './Field';
import { Foot } from './Foot';
import { split } from './grade';
import { focus, useKeys } from './keys';
import { rateTake, readings, tally, type Rating } from './pronunciation';
import { PronunciationNote } from './PronunciationNote';
import { Scene, Sheet, useBody } from './Scene';
import { actors, type Lang } from './schema';
import { useVoice } from './voice';

type Props = { clips: Record<string, string>; lang: Lang; reduced?: boolean; onClose: () => void };
const total = readings.length;
const ignore = () => undefined;

/** The text is known in advance. No speech recognition, transcript, teacher or saved session. */
function ReadLine({
  clips,
  lang,
  reduced,
  onClose,
  index,
  next,
}: Props & {
  index: number;
  next: (rating?: Rating) => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const [actor, phrase] = readings[index];
  const id = actors[actor];
  const [rating, setRating] = useState<Rating>();
  const voice = useVoice(ignore, clips);
  const { prepare, listening, speaking, replaying, canAssess, error } = voice;
  useEffect(() => prepare(), [prepare]);
  const wide = useWide();
  const body = useBody();
  const pending = rating?.band === 'pending';
  const finished = !!rating && !pending;
  const play = (slow = false, text: string = phrase) =>
    speaking && !replaying ? voice.stop() : voice.speak([[actor, text]], slow);
  function record() {
    if (listening) return voice.enough();
    if (!canAssess || pending) return;
    setRating(undefined);
    voice.record(
      (audio, signal) => void rateTake(audio, split(phrase).join(' '), signal, setRating)
    );
  }
  useKeys((key) => {
    if (key !== 'Enter' || focus() === 'control') return;
    if (finished) next(rating);
    else record();
    return true;
  });
  const counter = tr('Фраза ', 'Phrase ') + (index + 1) + tr(' из ', ' of ') + total;
  return (
    <View style={[s.body, body]}>
      <Scene
        id={id}
        reduced={reduced}
        size="low"
        head={
          <View style={s.head}>
            <Close label={tr('К занятиям', 'Back to practice')} onPress={onClose} floats={!wide} />
            <View style={s.progress}>
              <Meter
                value={index + Number(finished)}
                total={total}
                label={counter}
                floats={!wide}
              />
            </View>
            <Text style={[s.name, !wide && s.clock]}>
              {index + 1}/{total}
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
          disabled={listening || !voice.canSpeak}
          accessibilityLabel={tr('Послушать ', 'Listen to ') + phrase}
          onPress={() => play()}
        >
          <Bubble>
            <Said length={phrase.length}>
              <Loud on={speaking && !replaying} /> {phrase}
            </Said>
          </Bubble>
        </Pressable>
      </Scene>
      <Sheet>
        <ScrollView style={ui.scroll} contentContainerStyle={ui.content}>
          <Text style={s.title}>{tr('Прочитай вслух', 'Read aloud')}</Text>
          <View style={ui.row}>
            <Pill
              icon="volume-medium"
              label={tr('Образец', 'Model answer')}
              onPress={() => play()}
              disabled={listening || !voice.canSpeak}
              color={c.soundText}
            />
            <Pill
              icon="speedometer-outline"
              label={tr('Медленно', 'Slowly')}
              onPress={() => play(true)}
              disabled={listening || !voice.canSpeak}
              color={c.soundText}
            />
          </View>
          {rating ? (
            <PronunciationNote
              rating={rating}
              lang={lang}
              hear={(word) => play(true, word)}
              scripted
            />
          ) : null}
          {error ? (
            <Text style={s.small} accessibilityRole="alert">
              {error === 'mic'
                ? tr(
                    'Разреши доступ к микрофону и попробуй снова.',
                    'Allow microphone access and try again.'
                  )
                : error === 'silent'
                  ? tr('Не слышно голоса. Попробуй ещё раз.', 'No voice detected. Try again.')
                  : tr('Не получилось воспроизвести запись.', 'Playback unavailable.')}
            </Text>
          ) : null}
          {!canAssess ? (
            voice.checking ? (
              <Text style={s.small}>{tr('Проверяю подключение…', 'Connecting…')}</Text>
            ) : (
              <View>
                <Text style={s.small}>
                  {tr(
                    'Для проверки нужен локальный сервис речи и доступ к микрофону.',
                    'This check needs the local speech service and microphone access.'
                  )}
                </Text>
                <Pill
                  icon="refresh"
                  label={tr('Подключиться снова', 'Reconnect')}
                  onPress={voice.reconnect}
                  color={c.soundText}
                />
              </View>
            )
          ) : finished ? (
            <View style={ui.row}>
              {voice.canReplay ? (
                <Pill
                  color={c.soundText}
                  icon={replaying ? 'stop' : 'play'}
                  label={replaying ? tr('Стоп', 'Stop') : tr('Моя запись', 'My recording')}
                  onPress={replaying ? voice.stop : voice.replay}
                />
              ) : null}
              <Pill color={c.main} icon="mic" label={tr('Ещё раз', 'Try again')} onPress={record} />
            </View>
          ) : !pending ? (
            <Microphone lang={lang} listening={listening} hearing="" onPress={record} />
          ) : null}
          {!rating ? (
            <Text style={ui.disclosure}>
              {tr(
                'Запись обрабатывается локально и не сохраняется.',
                'The recording is processed locally and is not saved.'
              )}
            </Text>
          ) : null}
        </ScrollView>
      </Sheet>
      <Foot
        low
        action={
          finished ? (
            <MainKey onPress={() => next(rating)}>
              {index === total - 1 ? tr('Результат', 'Results') : tr('Дальше', 'Continue')}
            </MainKey>
          ) : undefined
        }
      >
        {canAssess && !finished && !listening ? (
          <Pill label={tr('Пропустить', 'Skip')} onPress={() => next()} />
        ) : null}
      </Foot>
    </View>
  );
}

/** Only the last attempt at each phrase counts. All results disappear when this page closes. */
export function PronunciationCheck(props: Props) {
  const { lang, onClose } = props;
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const [answers, setAnswers] = useState<(Rating | undefined)[]>([]);
  const [index, setIndex] = useState(0);
  useWayBack(onClose);
  useKeys((key) => {
    if (key !== 'Escape') return;
    onClose();
    return true;
  });
  function next(rating?: Rating) {
    if (answers.length === total) {
      if (rating) setAnswers(answers.map((r, i) => (i === index ? rating : r)));
      setIndex(total);
    } else {
      setAnswers([...answers, rating]);
      setIndex(index + 1);
    }
  }
  const { close, judged, skipped } = tally(answers);
  return (
    <SafeAreaView style={s.root}>
      {index < total ? (
        <ReadLine key={index} index={index} next={next} {...props} />
      ) : (
        <>
          <ScrollView contentContainerStyle={s.center}>
            <View style={s.wrap}>
              <Text style={s.tag}>{tr('Произношение', 'Pronunciation')}</Text>
              <Text style={s.title}>
                {judged
                  ? tr('Близко к образцу — ', 'Close to the model — ') +
                    close +
                    tr(' из ', ' of ') +
                    judged
                  : tr('Пока нет оценок', 'No ratings yet')}
              </Text>
              <Text style={s.small}>
                {(skipped ? tr('Без оценки — ', 'Unrated — ') + skipped + '. ' : '') +
                  tr('Нажми на фразу, чтобы попробовать ещё раз.', 'Tap a line to try it again.')}
              </Text>
              {readings.map(([, text], i) => {
                const band = answers[i]?.band;
                const [label, color] =
                  band === 'close'
                    ? [tr('Близко к образцу', 'Close to the model'), c.rightInk]
                    : band === 'fair'
                      ? [tr('Есть различия', 'Some differences'), c.soundText]
                      : band === 'practice'
                        ? [tr('Стоит повторить', 'Worth another try'), c.goldText]
                        : [tr('Без оценки', 'Not rated'), c.muted];
                return (
                  <Pressable
                    key={text}
                    accessibilityRole="button"
                    style={[s.card, s.row]}
                    onPress={() => setIndex(i)}
                  >
                    <View style={s.body}>
                      <Text style={s.name}>{text}</Text>
                      <Text style={[s.small, { color }]}>{label}</Text>
                    </View>
                    <Ionicons accessible={false} color={c.soundText} name="mic" size={24} />
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>
          <View style={s.bottom}>
            <View style={s.wrap}>
              <MainKey onPress={onClose}>{tr('К занятиям', 'Back to practice')}</MainKey>
            </View>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const ui = StyleSheet.create({
  scroll: { flexGrow: 0 },
  content: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 12,
  },
  row: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap' },
  disclosure: { ...StyleSheet.flatten(s.small), textAlign: 'center' },
});
