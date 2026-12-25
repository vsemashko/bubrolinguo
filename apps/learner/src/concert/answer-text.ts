import { local, type Lang, type Option, type Picture, type Task } from './schema.ts';

const names = {
  bus: 'autobus',
  train: 'pociąg',
  bike: 'rower',
  bag: 'plecak',
  book: 'książka',
  chair: 'krzesło',
  phone: 'telefon',
  window: 'okno',
  door: 'drzwi',
  table: 'stół',
} satisfies Record<Picture, string>;

function optionText(option: Option, lang: Lang) {
  if (typeof option === 'string' || 'ru' in option) return local(option, lang);
  if ('audio' in option) return option.audio;
  return 'image' in option ? names[option.image] : option.shows;
}

/** The right answer in words, whatever the exercise is made of. */
export function keyText(t: Task, lang: Lang) {
  if ('options' in t) return t.correct.map((i) => optionText(t.options[i], lang)).join(' · ');
  if ('pairs' in t)
    return t.pairs.map((pair) => pair.map((o) => optionText(o, lang)).join(' → ')).join('\n');
  return 'answers' in t ? t.answers[0] : t.sample;
}
