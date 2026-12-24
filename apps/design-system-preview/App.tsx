import React, { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  SafeAreaView,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  AppText,
  Button,
  Choice,
  CoursePath,
  Dialog,
  DSProvider,
  Feedback,
  Field,
  MascotStage,
  Matching,
  Progress,
  WordCard,
  tokens as t,
  type PathChapter,
  type PathLesson,
} from '../../packages/design-system/src';

// Metro resolves static native assets through require.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const portrait = require('../../assets/mascots/pocket-pals/studio/learner/avatar.png');
const AppRoot = Platform.OS === 'ios' ? SafeAreaView : View;
type Page = 'course' | 'words' | 'account' | 'components';
const words = [
  { pl: 'dom', ru: 'дом', en: 'house', example: 'To jest mój dom.' },
  { pl: 'dziękuję', ru: 'спасибо', en: 'thank you', example: 'Dziękuję za pomoc.' },
  { pl: 'cześć', ru: 'привет', en: 'hello', example: 'Cześć, jak się masz?' },
];
function initialParam(name: string) {
  return Platform.OS === 'web' ? new URLSearchParams(window.location.search).get(name) : null;
}
export default function App() {
  const { width, fontScale } = useWindowDimensions();
  const desktop = width >= 960;
  const [page, setPage] = useState<Page>((initialParam('page') as Page) || 'course');
  const [language, setLanguage] = useState(initialParam('lang') === 'en' ? 'en' : 'ru');
  const [scale, setScale] = useState(initialParam('scale') === '2' ? 2 : 1);
  const [reduce, setReduce] = useState(false);
  const [active, setActive] = useState<PathLesson | null>(null);
  const [inLesson, setInLesson] = useState(false);
  const [choice, setChoice] = useState('');
  const [checked, setChecked] = useState(false);
  const en = language === 'en';
  const tr = (ru: string, eng: string) => (en ? eng : ru);
  const names = en
    ? [
        'Greetings',
        'What is your name?',
        'Introduce yourself',
        'Listen to a dialogue',
        'New words',
        'Make a sentence',
        'A short story',
        'Topic review',
      ]
    : [
        'Приветствие',
        'Как тебя зовут?',
        'Представьтесь',
        'Слушаем диалог',
        'Новые слова',
        'Составьте фразу',
        'Короткая история',
        'Повторение темы',
      ];
  const chapters: PathChapter[] = [
    {
      id: 'fixture.chapter-1',
      title: tr('Первые знакомства', 'First introductions'),
      eyebrow: tr('A1 · Тема 1', 'A1 · Topic 1'),
      lessons: names.map((title, i) => ({
        id: `fixture.lesson-${i + 1}`,
        title,
        subtitle: tr('3 минуты', '3 minutes'),
        status: i < 2 ? 'completed' : i === 2 ? 'current' : 'locked',
        kind:
          i === 1
            ? 'conversation'
            : i === 3
              ? 'listening'
              : i === 4
                ? 'words'
                : i === 6
                  ? 'story'
                  : 'practice',
      })),
    },
    {
      id: 'fixture.chapter-2',
      title: tr('В городе', 'Around town'),
      eyebrow: tr('A1 · Тема 2', 'A1 · Topic 2'),
      planned: true,
      lessons: [
        tr('В кафе', 'At a café'),
        tr('Спросить дорогу', 'Ask for directions'),
        tr('В магазине', 'At the shop'),
        tr('Маленькое путешествие', 'A little trip'),
      ].map((title, i) => ({
        id: `fixture.next-${i}`,
        title,
        status: 'planned',
        kind: 'practice',
      })),
    },
  ];
  const nav = [
    { id: 'course' as const, label: tr('Курс', 'Course'), icon: 'footsteps-outline' as const },
    { id: 'words' as const, label: tr('Слова', 'Words'), icon: 'layers-outline' as const },
    { id: 'account' as const, label: tr('Профиль', 'Profile'), icon: 'person-outline' as const },
  ];
  function navigate(next: Page) {
    setPage(next);
    setInLesson(false);
    setActive(null);
  }
  return (
    <DSProvider textScale={scale}>
      <AppRoot style={s.root}>
        {desktop && (
          <View style={s.sidebar}>
            <AppText variant="heading" tone="primary" style={{ fontWeight: '800' }}>
              bubrolinguo
            </AppText>
            {nav.map((item) => (
              <NavItem
                key={item.id}
                {...item}
                selected={page === item.id}
                onPress={() => navigate(item.id)}
              />
            ))}
            <View style={{ flex: 1 }} />
            <Button
              variant="quiet"
              label={tr('Дизайн-система', 'Design system')}
              onPress={() => navigate('components')}
            />
            <AppText variant="caption" tone="muted">
              {tr('Интерактивное демо', 'Interactive demo')}
            </AppText>
          </View>
        )}
        <View style={s.main}>
          <View style={s.topbar}>
            {!desktop ? (
              <AppText variant="heading" tone="primary" style={{ fontWeight: '800', fontSize: 23, flexShrink: 1 }}>
                bubrolinguo
              </AppText>
            ) : (
              <AppText variant="label">
                {tr('Польский шаг за шагом', 'Polish, step by step')}
              </AppText>
            )}
            {Platform.OS === 'web' && !__DEV__ && (
              <Pressable
                accessibilityRole="link"
                accessibilityLabel={tr('Открыть персонажей', 'Open mascot playground')}
                onPress={() => window.location.assign('/mascots/')}
                style={s.castLink}
              >
                <Ionicons name="paw" size={22} color={t.color.primary} />
              </Pressable>
            )}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={tr('Открыть настройки демо', 'Open demo settings')}
              onPress={() => navigate('components')}
              style={s.demoBadge}
            >
              <AppText variant="caption" tone="muted">
                {tr('Демо', 'Demo')}
              </AppText>
            </Pressable>
          </View>
          {inLesson ? (
            <ScrollView contentContainerStyle={s.sheet}>
              <Button
                variant="quiet"
                label={tr('Вернуться к курсу', 'Back to course')}
                onPress={() => setInLesson(false)}
              />
              <Progress
                value={4}
                max={8}
                label={tr('Пример задания · 4 из 8', 'Sample exercise · 4 of 8')}
              />
              <AppText variant="heading">
                {tr('Как сказать «спасибо»?', 'How do you say “thank you”?')}
              </AppText>
              <AppText tone="muted">
                {tr('Выберите польское слово.', 'Choose the Polish word.')}
              </AppText>
              {['Dziękuję', 'Proszę', 'Cześć', 'Dobranoc'].map((label) => (
                <Choice
                  key={label}
                  label={label}
                  selected={choice === label}
                  statusLabel={
                    checked && choice === label
                      ? label === 'Dziękuję'
                        ? tr('Верно', 'Correct')
                        : tr('Нужен другой ответ', 'Try another answer')
                      : undefined
                  }
                  status={
                    checked && choice === label
                      ? label === 'Dziękuję'
                        ? 'correct'
                        : 'incorrect'
                      : 'neutral'
                  }
                  onPress={() => {
                    setChoice(label);
                    setChecked(false);
                  }}
                />
              ))}
              {checked && (
                <Feedback
                  kind={choice === 'Dziękuję' ? 'success' : 'error'}
                  title={
                    choice === 'Dziękuję'
                      ? tr('Верно!', 'Correct!')
                      : tr('Попробуем ещё раз', 'Let’s try again')
                  }
                >
                  <AppText>Dziękuję — {tr('спасибо', 'thank you')}.</AppText>
                </Feedback>
              )}
              <Button
                label={
                  checked
                    ? tr('Вернуться к маршруту', 'Back to the path')
                    : tr('Проверить', 'Check')
                }
                disabled={!choice}
                onPress={() => (checked ? setInLesson(false) : setChecked(true))}
              />
              <AppText variant="caption" tone="muted">
                {tr(
                  'Пример интерфейса. Учебный прогресс не изменяется.',
                  'Interface sample. Learning progress stays unchanged.'
                )}
              </AppText>
            </ScrollView>
          ) : page === 'course' ? (
            <CoursePath
              chapters={chapters}
              onOpenLesson={setActive}
              textScale={scale}
              mascotSource={portrait}
              startLabel={tr('НАЧАТЬ', 'START')}
              plannedLabel={tr('Запланировано', 'Planned')}
              completedLabel={tr('Пройдено', 'Completed')}
              lockedLabel={tr('Откроется позже', 'Available later')}
            />
          ) : page === 'words' ? (
            <Words en={en} />
          ) : page === 'account' ? (
            <Account en={en} />
          ) : (
            <ScrollView contentContainerStyle={s.sheet}>
              <AppText variant="heading">{tr('Дизайн-система', 'Design system')}</AppText>
              <AppText tone="muted">
                {tr(
                  'Состояния компонентов и настройки просмотра. Все данные демонстрационные.',
                  'Component states and preview settings. All data is illustrative.'
                )}
              </AppText>
              <Button
                variant="secondary"
                label={tr('Вернуться к курсу', 'Back to course')}
                onPress={() => navigate('course')}
              />
              <Choice
                label={tr('Крупный текст ×2', 'Large text ×2')}
                selected={scale === 2}
                onPress={() => setScale(scale === 1 ? 2 : 1)}
              />
              <Choice
                label={tr('Уменьшить движение', 'Reduce motion')}
                selected={reduce}
                onPress={() => setReduce(!reduce)}
              />
              <Button
                variant="secondary"
                label={en ? 'Русский интерфейс' : 'English interface'}
                onPress={() => setLanguage(en ? 'ru' : 'en')}
              />
              <ComponentGallery en={en} reduce={reduce} />
            </ScrollView>
          )}
          {!desktop && !inLesson && (
            <View style={[s.bottomNav, scale * fontScale > 1.5 && width < 480 && { flexDirection: 'column' }]}>
              {nav.map((item) => (
                <NavItem
                  key={item.id}
                  {...item}
                  compact={!(scale * fontScale > 1.5 && width < 480)}
                  selected={page === item.id}
                  onPress={() => navigate(item.id)}
                />
              ))}
            </View>
          )}
        </View>
        {desktop && page === 'course' && !inLesson && (
          <View style={s.aside}>
            <MascotStage
              staticSource={portrait}
              message={tr(
                'Cześć! Маленький шаг — уже начало.',
                'Cześć! One small step is a start.'
              )}
              reducedMotion={reduce}
            />
            <AppText variant="heading">
              {tr('Ваши слова — отдельно от курса', 'Your words, beyond the course')}
            </AppText>
            <AppText tone="muted">
              {tr(
                'Карточки и повторение доступны в разделе «Слова».',
                'Flashcards and practice are in Words.'
              )}
            </AppText>
            <Button
              variant="secondary"
              label={tr('К словам', 'Explore words')}
              onPress={() => navigate('words')}
            />
          </View>
        )}
        <Dialog
          closeLabel={en ? 'Close' : 'Закрыть'}
          open={!!active && !inLesson}
          title={active?.title || ''}
          onClose={() => setActive(null)}
        >
          <AppText>
            {tr(
              'Короткое занятие: выбор ответа, слова и польские фразы.',
              'A short practice: choices, vocabulary and Polish phrases.'
            )}
          </AppText>
          <AppText variant="caption" tone="muted">
            {tr('Демонстрационный сценарий · 3 минуты', 'Sample scenario · 3 minutes')}
          </AppText>
          <Button
            label={tr('Начать занятие', 'Start practice')}
            onPress={() => {
              setInLesson(true);
              setChoice('');
              setChecked(false);
            }}
          />
        </Dialog>
      </AppRoot>
    </DSProvider>
  );
}
function NavItem({
  label,
  icon,
  selected,
  onPress,
  compact = false,
}: {
  label: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  selected: boolean;
  onPress: () => void;
  compact?: boolean;
}) {
  const [focus, setFocus] = useState(false);
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      aria-selected={selected}
      accessibilityLabel={label}
      onPress={onPress}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      style={({ pressed }) => [
        s.navItem,
        compact && s.navCompact,
        selected && { backgroundColor: t.color.selected },
        focus && { borderColor: t.color.focus },
        pressed && { backgroundColor: t.color.divider },
      ]}
    >
      <Ionicons name={icon} size={25} color={selected ? t.color.primary : t.color.muted} />
      <AppText
        variant="caption"
        tone={selected ? 'primary' : 'muted'}
        style={{ fontWeight: selected ? '700' : '500', textAlign: 'center' }}
      >
        {label}
      </AppText>
    </Pressable>
  );
}
function Words({ en }: { en: boolean }) {
  const [search, setSearch] = useState(''),
    [practise, setPractise] = useState(false),
    [revealed, setRevealed] = useState(false),
    [answer, setAnswer] = useState(''),
    [rating, setRating] = useState('');
  return (
    <ScrollView contentContainerStyle={s.sheet}>
      <AppText variant="heading">{en ? 'Words' : 'Слова'}</AppText>
      <AppText tone="muted">
        {en
          ? 'A small sample of the independent word library.'
          : 'Небольшой пример самостоятельной библиотеки слов.'}
      </AppText>
      {practise ? (
        <>
          <Progress value={1} max={3} label={en ? 'Flashcards · 1 of 3' : 'Карточки · 1 из 3'} />
          <WordCard
            prompt={en ? 'house' : 'дом'}
            hint={en ? 'Recall the Polish word' : 'Вспомните польское слово'}
            revealed={revealed}
            answer="dom"
          />
          <Field
            label={en ? 'Your answer' : 'Ваш ответ'}
            value={answer}
            onChangeText={setAnswer}
            hint={en ? 'You can also answer in your head.' : 'Можно ответить мысленно.'}
          />
          <Button
            variant="secondary"
            label={en ? 'Show answer' : 'Показать ответ'}
            onPress={() => setRevealed(true)}
          />
          {revealed && (
            <>
              <AppText>{en ? 'How did recall feel?' : 'Как удалось вспомнить?'}</AppText>
              {(en
                ? ['Again', 'Hard', 'Good', 'Easy']
                : ['Ещё раз', 'Трудно', 'Хорошо', 'Легко']
              ).map((label) => (
                <Choice
                  key={label}
                  label={label}
                  selected={rating === label}
                  onPress={() => setRating(label)}
                />
              ))}
            </>
          )}
          {rating && (
            <AppText variant="caption" tone="muted">
              {en ? 'Sample rating selected: ' : 'В примере выбрано: '}
              {rating}
            </AppText>
          )}
          <Button
            variant="quiet"
            label={en ? 'Back to words' : 'К списку слов'}
            onPress={() => setPractise(false)}
          />
        </>
      ) : (
        <>
          <Button
            label={en ? 'Try flashcards' : 'Попробовать карточки'}
            onPress={() => {
              setPractise(true);
              setRevealed(false);
              setRating('');
            }}
          />
          <Field
            label={en ? 'Find a word' : 'Найти слово'}
            value={search}
            onChangeText={setSearch}
            placeholder="dom, дом, house"
          />
          {words
            .filter((word) =>
              `${word.pl} ${word.ru} ${word.en}`.toLowerCase().includes(search.toLowerCase())
            )
            .map((word) => (
              <View key={word.pl} style={s.wordRow}>
                <AppText variant="heading">{word.pl}</AppText>
                <AppText>{en ? word.en : word.ru}</AppText>
                <AppText variant="caption" tone="muted">
                  {word.example}
                </AppText>
              </View>
            ))}
          {!words.some((word) =>
            `${word.pl} ${word.ru} ${word.en}`.toLowerCase().includes(search.toLowerCase())
          ) && (
            <AppText>
              {en ? 'No matching words in this sample.' : 'В этом примере нет подходящих слов.'}
            </AppText>
          )}
        </>
      )}
    </ScrollView>
  );
}
function Account({ en }: { en: boolean }) {
  const [offline, setOffline] = useState(true);
  return (
    <ScrollView contentContainerStyle={s.sheet}>
      <AppText variant="heading">{en ? 'Profile' : 'Профиль'}</AppText>
      <AppText tone="muted">
        {en ? 'Account and connection state examples.' : 'Примеры состояний аккаунта и соединения.'}
      </AppText>
      <Feedback
        kind={offline ? 'warning' : 'error'}
        title={
          offline ? (en ? 'You are offline' : 'Нет сети') : en ? 'Sign in again' : 'Войдите снова'
        }
      >
        <AppText>
          {offline
            ? en
              ? 'This practice is saved on this device. We will sync it when you reconnect.'
              : 'Занятие сохранено на этом устройстве. Синхронизируем его, когда появится сеть.'
            : en
              ? 'Your saved practice stays on this device. Sign in to sync it.'
              : 'Сохранённое занятие остаётся на устройстве. Войдите, чтобы синхронизировать его.'}
        </AppText>
      </Feedback>
      <Button
        variant="secondary"
        label={en ? 'Show another state' : 'Показать другое состояние'}
        onPress={() => setOffline(!offline)}
      />
      <AppText variant="caption" tone="muted">
        {en
          ? 'Presentation fixture; no account, storage or network operation runs.'
          : 'Демонстрация интерфейса: вход, сохранение и сетевые операции не выполняются.'}
      </AppText>
    </ScrollView>
  );
}
function ComponentGallery({ en, reduce }: { en: boolean; reduce: boolean }) {
  const [value, setValue] = useState(''),
    [error, setError] = useState(false),
    [selected, setSelected] = useState(false),
    [modal, setModal] = useState(false);
  const [left, setLeft] = useState<string>(),
    [right, setRight] = useState<string>();
  return (
    <>
      <AppText variant="heading">{en ? 'Typography' : 'Типографика'}</AppText>
      <AppText>Zażółć gęślą jaźń. ĄĆĘŁŃÓŚŹŻ ąćęłńóśźż.</AppText>
      <AppText>Съешь ещё этих мягких французских булок. Learn Polish, one step at a time.</AppText>
      <AppText variant="heading">{en ? 'Buttons' : 'Кнопки'}</AppText>
      <Button label={en ? 'Continue' : 'Продолжить'} onPress={() => setModal(true)} />
      <Button
        variant="secondary"
        label={en ? 'Secondary action' : 'Дополнительное действие'}
        onPress={() => setModal(true)}
      />
      <Button label={en ? 'Not available' : 'Недоступно'} disabled />
      <Button label={en ? 'Saving' : 'Сохраняем'} loading />
      <Field
        label={en ? 'A longer answer' : 'Длинный ответ на польском языке'}
        value={value}
        onChangeText={setValue}
        error={
          error
            ? en
              ? 'Enter a word so we can continue.'
              : 'Введите слово, чтобы продолжить.'
            : undefined
        }
        hint={en ? 'Polish marks remain readable.' : 'Польские диакритики остаются читаемыми.'}
      />
      <Button
        variant="quiet"
        label={en ? 'Toggle input error' : 'Показать / скрыть ошибку'}
        onPress={() => setError(!error)}
      />
      <Choice
        label={en ? 'Selected answer' : 'Выбранный ответ'}
        selected={selected}
        onPress={() => setSelected(!selected)}
      />
      <Choice label="Dziękuję" selected status="correct" statusLabel={en ? 'Correct' : 'Верно'} />
      <Choice
        label="Proszę"
        selected
        status="incorrect"
        statusLabel={en ? 'Try another answer' : 'Нужен другой ответ'}
      />
      <Choice label={en ? 'Disabled choice' : 'Недоступный вариант'} disabled />
      <Feedback kind="error" title={en ? 'Let’s try again' : 'Попробуем ещё раз'}>
        <AppText>
          {en ? 'The correct spelling is dziękuję.' : 'Правильное написание — dziękuję.'}
        </AppText>
      </Feedback>
      <Matching
        left={[
          { id: 'l1', label: 'dom' },
          { id: 'l2', label: 'kot' },
        ]}
        right={[
          { id: 'r1', label: en ? 'cat' : 'кот' },
          { id: 'r2', label: en ? 'house' : 'дом' },
        ]}
        selectedLeftId={left}
        selectedRightId={right}
        onSelect={(side, id) => (side === 'left' ? setLeft(id) : setRight(id))}
      />
      <Progress value={3} max={8} label={en ? '3 of 8' : '3 из 8'} />
      <MascotStage
        staticSource={portrait}
        reducedMotion={reduce}
        message={en ? 'We can take this at your pace.' : 'Можно заниматься в своём темпе.'}
      />
      <Dialog
        closeLabel={en ? 'Close' : 'Закрыть'}
        open={modal}
        title={en ? 'Keep practising?' : 'Продолжим занятие?'}
        onClose={() => setModal(false)}
      >
        <AppText>
          {en
            ? 'This dialog supports keyboard focus and Escape.'
            : 'Этот диалог поддерживает клавиатурный фокус и Escape.'}
        </AppText>
        <Button label={en ? 'Continue' : 'Продолжить'} onPress={() => setModal(false)} />
      </Dialog>
    </>
  );
}
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: t.color.background, flexDirection: 'row' },
  main: { flex: 1, minWidth: 0 },
  sidebar: { width: 220, padding: 24, borderRightWidth: 1, borderColor: t.color.divider, gap: 16 },
  topbar: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 0,
    paddingBottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  castLink: {
    marginLeft: 'auto',
    width: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  demoBadge: {
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  aside: { width: 280, borderLeftWidth: 1, borderColor: t.color.divider, padding: 24, gap: 24 },
  sheet: {
    padding: 24,
    gap: 20,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingBottom: 48,
  },
  bottomNav: {
    flexDirection: 'row',
    padding: 8,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderColor: t.color.divider,
    backgroundColor: t.color.background,
    gap: 6,
  },
  navItem: {
    minHeight: 56,
    padding: 12,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  navCompact: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'column',
    paddingHorizontal: 4,
    paddingVertical: 6,
    gap: 3,
  },
  wordRow: { paddingVertical: 16, borderBottomWidth: 1, borderColor: t.color.divider, gap: 6 },
});
