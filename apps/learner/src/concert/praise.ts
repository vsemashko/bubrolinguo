import type { Actor } from './schema.ts';

/** What each of them says to a right answer. No word tells whether the learner is a he or a she. */
const words: Record<Actor, string[]> = {
  karolina: ['Super!', 'Ekstra!', 'Jest hit!', 'Tak trzymaj!', 'Rewelacja!', 'Na antenę z tym!'],
  teodor: [
    'Co do milimetra!',
    'Równiutko!',
    'Solidna robota!',
    'Stoi jak mur!',
    'Idealnie prosto!',
  ],
  rudek: ['No, nieźle.', 'Może być.', 'Niech będzie.', 'O, proszę.', 'Nawet dobrze.'],
  professor: ['Znakomicie!', 'Wybornie!', 'Otóż to!', 'Celująco!', 'W rzeczy samej!'],
  szarlotka: ['Hurra!', 'As!', 'Gem, set, mecz!', 'Ale pycha!', 'Punkt dla ciebie!'],
  bociana: ['Bosko!', 'Brawo! Bis!', 'Cudownie!', 'Co za występ!', 'Maestria!'],
  dzejson: ['Jest moc!', 'Mistrzostwo!', 'Petarda!', 'Szacun!', 'Forma rośnie!'],
};
const rounds: Record<number, string> = { 5: 'Pięć z rzędu!', 10: 'Dziesięć z rzędu!' };

/** `n` is the number of the answer in the lesson, `run` how many were right in a row. */
export const praise = (actor: Actor, n: number, run: number) =>
  rounds[run] ?? words[actor][n % words[actor].length];
