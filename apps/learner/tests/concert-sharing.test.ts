import test from 'node:test';
import assert from 'node:assert/strict';
import { initial, type Profile } from '../src/concert/engine.ts';
import { createSharing, type Ask } from '../src/concert/sharing.ts';

const some = (p: Partial<Profile>): Profile => ({ ...initial('ru'), ...p });
type Server = {
  count: number;
  off: boolean;
  asked: number;
  readonly profile?: Profile;
  forget: () => void;
  ask: Ask;
};
/** What the server does, see scripts/course-progress.mjs. */
function server(): Server {
  let kept: { rev: string; profile: Profile } | undefined;
  const it: Server = {
    count: 0,
    off: false,
    asked: 0,
    get profile() {
      return kept?.profile;
    },
    forget: () => void (kept = undefined),
    ask: async ({ known, profile }) => {
      it.asked++;
      if (it.off) throw Error('offline');
      if (known !== (kept?.rev ?? null))
        return kept ? { rev: kept.rev, profile: kept.profile } : { rev: null };
      if (!profile) return undefined;
      kept = { rev: 'rev' + ++it.count, profile: JSON.parse(JSON.stringify(profile)) };
      return { rev: kept.rev };
    },
  };
  return it;
}
function device(ask: Ask, profile: Profile = initial('ru')) {
  const store = new Map([['course', JSON.stringify(profile)]]);
  const seen: Profile[] = [];
  const sharing = createSharing({
    key: 'course',
    load: (key) => store.get(key) ?? null,
    save: (key, value) => void store.set(key, value),
    ask,
    act: (_, to) => seen.push(JSON.parse(to)),
  });
  return {
    seen,
    look: sharing.look,
    get profile(): Profile {
      return JSON.parse(store.get('course')!);
    },
    learn: (p: Partial<Profile>) =>
      store.set('course', JSON.stringify({ ...JSON.parse(store.get('course')!), ...p })),
  };
}

test('the phone goes on where the Mac has stopped, and the other way round', async () => {
  const s = server();
  const mac = device(s.ask, some({ completed: ['a'], mistakes: ['x'] }));
  const phone = device(s.ask);
  await mac.look();
  await phone.look();
  assert.deepEqual(phone.profile, mac.profile);
  assert.equal(phone.seen.length, 1);
  assert.equal(mac.seen.length, 0, 'nothing new for the Mac');

  phone.learn({ completed: ['b', 'a'], mistakes: [] });
  await phone.look();
  await mac.look();
  assert.deepEqual(mac.profile, phone.profile);
  assert.deepEqual(mac.profile.mistakes, []);
});

test('a new device writes nothing down, and a rest costs one question', async () => {
  const s = server();
  await device(s.ask).look();
  assert.equal(s.profile, undefined);
  const mac = device(s.ask, some({ completed: ['a'] }));
  await mac.look();
  s.asked = 0;
  await mac.look();
  assert.equal(s.asked, 1);
  assert.equal(s.count, 1);
});

test('both have gone on without a connection, and both keep it', async () => {
  const s = server();
  const mac = device(s.ask, some({ completed: ['a'], mistakes: ['x', 'y'] }));
  const phone = device(s.ask);
  await mac.look();
  await phone.look();
  s.off = true;
  mac.learn({ completed: ['b', 'a'], mistakes: ['y'] });
  phone.learn({ completed: ['c', 'a'], mistakes: ['x', 'y', 'z'] });
  await mac.look();
  await phone.look();
  s.off = false;
  await mac.look();
  await phone.look();
  await mac.look();
  assert.deepEqual(mac.profile, phone.profile);
  assert.deepEqual([...mac.profile.completed].sort(), ['a', 'b', 'c']);
  assert.deepEqual([...mac.profile.mistakes].sort(), ['y', 'z']);
});

test('an answer that comes while the server is being asked is sent too', async () => {
  const s = server();
  let phone: ReturnType<typeof device>;
  let once = true;
  const slow: Ask = async (x) => {
    const reply = await s.ask(x);
    if (once) phone.learn({ completed: ['b', 'a'] });
    once = false;
    return reply;
  };
  phone = device(slow, some({ completed: ['a'] }));
  const first = phone.look();
  void phone.look();
  await first;
  assert.deepEqual(s.profile?.completed, ['b', 'a']);
});

test('a server that has lost its copy gets it back', async () => {
  const s = server();
  const mac = device(s.ask, some({ completed: ['a'] }));
  await mac.look();
  s.forget();
  await mac.look();
  assert.deepEqual(s.profile, mac.profile);
  assert.deepEqual(mac.profile.completed, ['a']);
});

test('what this version cannot read is left alone', async () => {
  const mac = device(
    async () => ({ rev: 'x', profile: { completed: 1 } as never }),
    some({ completed: ['a'] })
  );
  await mac.look();
  assert.deepEqual(mac.profile.completed, ['a']);
  assert.equal(mac.seen.length, 0);
});

test('whatever two devices do apart, they agree when they meet, and then fall silent', async () => {
  let seed = 7;
  const random = (n: number) => (seed = (seed * 48271) % 2147483647) % n;
  const name = () => 'abcdefgh'[random(8)];
  /** Something a learner could have done meanwhile. */
  function live(p: Profile): Partial<Profile> {
    const id = name();
    const word = { [id]: { step: random(5), due: 100 + random(40) } };
    const s = { lesson: { id, tasks: [{ id: name() }] }, log: Array(random(4)).fill({ id }) };
    return [
      { completed: [...new Set([id, ...p.completed])] },
      { mistakes: [...new Set([id, ...p.mistakes])] },
      { mistakes: p.mistakes.filter((x) => x !== id) },
      { memory: { ...p.memory, ...word } },
      { study: { ...p.study, [id]: random(2) === 0 } },
      { sessions: { ...p.sessions, [id]: s as never }, last: id },
      { sessions: {}, last: undefined },
      { level: 1 + random(20) / 10 },
      { drafts: random(2) ? { ...p.drafts, [id]: id } : {} },
      { paused: random(2) ? { listen: random(100) } : {} },
    ][random(10)];
  }
  const s = server();
  const devices = [device(s.ask), device(s.ask), device(s.ask)];
  for (let day = 0; day < 300; day++) {
    for (const d of devices) for (let i = random(4); i > 0; i--) d.learn(live(d.profile));
    const before = devices.flatMap((d) => d.profile.completed);
    for (const d of [...devices, ...devices]) await d.look();
    const written = s.count;
    for (const d of devices) {
      await d.look();
      assert.deepEqual(d.profile, devices[0].profile, 'day ' + day);
    }
    assert.equal(s.count, written, 'day ' + day);
    assert(before.every((id) => devices[0].profile.completed.includes(id)));
  }
});
