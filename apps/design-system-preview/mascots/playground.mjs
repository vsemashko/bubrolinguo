import { sampleMotion } from './motion.mjs';
import { castMembers, pose, durations, stillPhase } from './studio/index.mjs';
import { hasArchive } from './archive.mjs';

const $ = (id) => document.getElementById(id);
const preferences = matchMedia('(prefers-reduced-motion: reduce)');
const query = new URLSearchParams(location.search);
const classic =
  hasArchive && (query.get('style') === 'classic' || query.get('variant') === 'Vector');
const studio =
  !classic &&
  query.get('style') !== 'archive' &&
  (!query.has('character') || castMembers.some((actor) => actor.id === query.get('character'))) &&
  (!query.has('reaction') || Object.hasOwn(durations, query.get('reaction')));
const reactions = {
  signature: ['Signature', 'Oto ja!', 62617],
  welcome: ['Hello', 'Cześć!', 62299],
  correct: ['Correct', 'Świetnie!', 61982],
  try_again: ['Retry', 'Jeszcze raz!', 61759],
  encourage: ['Encourage', 'Dasz radę!', 62314],
  lesson_complete: ['Celebrate', 'Brawo!', 62977],
  idea: ['Idea', 'Mam pomysł!', 61888],
  surprise: ['Surprise', 'Ojej!', 62860],
  listen: ['Listen', 'Słucham!', 62143],
  streak: ['Streak', 'Tak trzymaj!', 62227],
  goodbye: ['Goodbye', 'Do zobaczenia!', 63010],
  idle: ['Idle', '…', 62386],
};
const names = ['Teodor', 'Dzejson', 'Profesor', 'Szarlotka', 'Bociana', 'Karolina', 'Rudek'];
const colors = ['#f8ebce', '#e4ebf3', '#e2edda', '#f8e5e3', '#e2edf0', '#e0eee9', '#fbebd9'];
const time = (ms) => (ms / 1000).toFixed(2) + ' s';
let stillsOnly = false;
const reduced = () => preferences.matches || stillsOnly;
let cast, vectors, character, clip, draw, rig, runtime, events;
let revision = 0,
  clock = 0,
  position = 0,
  request = 0;
const stage = $('stage');
const sprite = $('sprite');
const vector = $('vector');
const play = $('play');
const seek = $('seek');

function option(text, onClick, image, symbol) {
  const button = document.createElement('button');
  button.type = 'button';
  if (image) {
    const img = new Image();
    img.alt = '';
    img.src = image;
    button.append(img);
  }
  if (symbol) {
    const icon = document.createElement('i');
    icon.ariaHidden = 'true';
    icon.textContent = String.fromCodePoint(symbol);
    button.append(icon);
  }
  const label = document.createElement('span');
  label.textContent = text;
  button.append(label);
  button.onclick = onClick;
  return button;
}

function pressed(group, index) {
  [...$(group).children].forEach((el, i) => el.setAttribute('aria-pressed', String(i === index)));
}

function updatePlay() {
  const end = position >= clip.durationMs;
  play.ariaLabel = request ? 'Pause' : end ? 'Replay' : 'Play';
  play.title = play.ariaLabel;
  play.firstElementChild.textContent = String.fromCodePoint(request ? 62611 : end ? 62740 : 62662);
}

function show(ms) {
  position = Math.min(clip.durationMs, Math.max(0, ms));
  seek.value = position;
  $('time').textContent = time(position) + ' / ' + time(clip.durationMs);
  draw?.(position);
  if (studio && !request) {
    pressed(
      'variations',
      clip.beats.findIndex(([, t]) => Math.abs(position - t * clip.durationMs) < 1)
    );
  }
}

function pause() {
  cancelAnimationFrame(request);
  request = 0;
  if (clip) updatePlay();
}

function tick(now) {
  const elapsed = Math.max(0, now - clock) * Number($('speed').value);
  clock = now;
  const next = position + elapsed;
  show($('loop').ariaPressed === 'true' ? next % clip.durationMs : next);
  if (position === clip.durationMs) pause();
  else request = requestAnimationFrame(tick);
}

function start() {
  if (!draw || reduced() || document.hidden) return;
  pause();
  if (position >= clip.durationMs) show(0);
  if (studio) pressed('variations', -1);
  clock = performance.now();
  request = requestAnimationFrame(tick);
  updatePlay();
}

function still(actor, event, t, box = '0 0 500 540') {
  const image = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${pose(actor, event, t, { shadow: false })}</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(image);
}

function studioCast() {
  return castMembers.map((actor) => ({
    ...actor,
    avatar: still(actor, 'welcome', 0, actor.crop ?? '86 30 330 330'),
    clips: Object.entries(durations).map(([event, durationMs]) => {
      const [label, line, ...beats] = actor.shots[event];
      return {
        event,
        durationMs,
        label,
        line,
        beats,
        variant: 1,
        posterTime: stillPhase(actor, event),
      };
    }),
  }));
}

function inspectBeat(index) {
  pause();
  show(clip.durationMs * clip.beats[index][1]);
  updatePlay();
  $('announcement').textContent = character.name + ' · ' + clip.beats[index][0];
}

function perform() {
  const actor = character;
  const selection = clip;
  $('together').href = 'cast.html?reaction=' + selection.event;
  $('personality').hidden = false;
  $('personality').textContent = selection.label;
  $('variations').replaceChildren(
    ...selection.beats.map(([title, t], index) =>
      option(title, () => inspectBeat(index), still(actor, selection.event, t))
    )
  );
  $('performance').removeAttribute('hidden');
  $('still').hidden = true;
  draw = (ms) => {
    // Both the drawing function and event are selected from the local cast.
    $('performance').innerHTML = pose(actor, selection.event, ms / selection.durationMs);
  };
  show(reduced() ? posterTime(selection) : 0);
  play.disabled = seek.disabled = reduced();
  updatePlay();
  if (!reduced()) start();
}

// One decoded body sheet per character and shared props for every take.
const images = new Map();
function loadImage(url) {
  if (!images.has(url)) {
    const image = new Image();
    image.src = url;
    images.set(
      url,
      image
        .decode()
        .then(() => image)
        .catch((error) => {
          images.delete(url);
          throw error;
        })
    );
  }
  return images.get(url);
}

function drawPose(canvas, atlas, props, skeleton, selection, ms) {
  const context = canvas.getContext('2d');
  const scale = canvas.width / 320;
  const { layers, lift, shift = 0 } = sampleMotion(skeleton, selection, ms);
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.clearRect(0, 0, 320, 320);
  context.fillStyle = 'rgba(116, 72, 32, ' + (0.15 - lift / 600) + ')';
  context.beginPath();
  context.ellipse(160 + shift, 299, 88 - lift / 2, 9, 0, 0, 2 * Math.PI);
  context.fill();
  for (const { layer, a, b, c, d, x, y, opacity = 1 } of layers) {
    const prop = layer >= 9;
    const tile = prop ? layer - 9 : layer;
    const columns = prop ? 4 : 3;
    context.save();
    context.globalAlpha = opacity;
    context.transform(a, b, c, d, x, y);
    context.drawImage(
      prop ? props : atlas,
      (tile % columns) * 320,
      Math.floor(tile / columns) * 320,
      320,
      320,
      0,
      0,
      320,
      320
    );
    context.restore();
  }
}

function posterTime(selection) {
  return (selection.posterTime ?? 0.48) * selection.durationMs;
}

async function sprites(selection, skeleton, ticket) {
  if (skeleton) {
    const [atlas, props] = await Promise.all([
      loadImage(selection.atlas),
      loadImage('pals/props.png'),
    ]);
    if (ticket !== revision) return;
    const buttons = $('variations').children;
    variations().forEach((take, index) => {
      const fallback = buttons[index]?.querySelector('img');
      if (!fallback) return;
      const preview = document.createElement('canvas');
      preview.width = preview.height = 144;
      preview.setAttribute('aria-hidden', 'true');
      drawPose(preview, atlas, props, skeleton, take, posterTime(take));
      fallback.replaceWith(preview);
    });
    sprite.width = sprite.height = Math.round(320 * Math.min(2, window.devicePixelRatio || 1));
    return (ms) => drawPose(sprite, atlas, props, skeleton, selection, ms);
  }

  // Classic clips have their own atlases. Do not retain them across takes.
  const atlas = new Image();
  atlas.src = selection.atlas;
  await atlas.decode();
  const context = sprite.getContext('2d');
  let previous;
  return (ms) => {
    const frame = selection.frames.findLast((f) => f.timeMs <= ms);
    if (frame === previous) return;
    previous = frame;
    const { x, y, width, height } = frame;
    sprite.width = width;
    sprite.height = height;
    context.drawImage(atlas, x, y, width, height, 0, 0, width, height);
  };
}

// The local Rive player and artboard are the same ones used for Teodor's v14 review.
async function vectorFrames(selection, ticket) {
  runtime ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'vector/rive.js';
    script.onload = () => resolve(window.rive);
    script.onerror = reject;
    document.head.append(script);
  });
  const rive = await runtime;
  if (ticket !== revision) return;
  rive.RuntimeLoader.setWasmUrl(new URL('vector/rive.wasm', location.href).href);
  rive.RuntimeLoader.setWasmFallbackUrl(new URL('vector/rive_fallback.wasm', location.href).href);
  await new Promise((resolve, reject) => {
    rig = new rive.Rive({
      src: 'vector/teodor.riv',
      canvas: vector,
      artboard: 'Teodor',
      animations: selection.event,
      autoplay: false,
      layout: new rive.Layout({ fit: rive.Fit.Contain, alignment: rive.Alignment.Center }),
      onLoad: resolve,
      onLoadError: reject,
    });
  });
  return (ms) => rig.scrub(selection.event, ms / 1000);
}

async function select(next) {
  const ticket = ++revision;
  pause();
  rig?.cleanup();
  rig = null;
  draw = null;
  clip = next;
  const isVector = !clip.atlas;
  seek.max = clip.durationMs;
  show(0);
  updatePlay();
  sprite.hidden = vector.hidden = true;
  if (!studio) $('still').src = clip.still;
  $('still').hidden = false;
  play.disabled = seek.disabled = true;
  $('loop').disabled = $('speed').disabled = reduced();
  $('status').textContent = '';
  $('speech').textContent = clip.line || reactions[clip.event][1];
  pressed('variations', variations().indexOf(next));
  $('announcement').textContent = [
    character.name,
    reactions[clip.event][0],
    clip.label || clip.variant,
  ].join(', ');
  const params = new URLSearchParams({
    character: character.id,
    reaction: clip.event,
    variant: clip.variant,
  });
  if (classic) params.set('style', 'classic');
  else if (!studio) params.set('style', 'archive');
  else params.delete('variant');
  history.replaceState(null, '', '?' + params);
  if (studio) {
    params.set('style', 'archive');
    $('switch').href = '?' + params;
    perform();
    return;
  }
  const alternate = new URLSearchParams(params);
  if (classic) alternate.set('style', 'archive');
  else alternate.set('style', 'classic');
  if (isVector) alternate.delete('variant');
  $('switch').href = '?' + alternate;
  if (reduced() && classic) return;
  try {
    const render = isVector
      ? await vectorFrames(next, ticket)
      : await sprites(next, character.rig, ticket);
    if (ticket !== revision) return;
    draw = render;
    show(reduced() ? posterTime(next) : 0);
    (isVector ? vector : sprite).hidden = false;
    $('still').hidden = true;
    if (reduced()) return;
    play.disabled = seek.disabled = false;
    start();
  } catch {
    if (ticket !== revision) return;
    draw = null;
    $('status').textContent = 'Showing the still pose. Select another variation or try again.';
  }
}

function variations(event = clip.event) {
  const choices = character.clips.filter((c) => c.event === event);
  if (classic && character.id === 'teodor-mostowski')
    choices.push(...vectors.filter((c) => c.event === event));
  return choices;
}

function reaction(event, variant = clip?.variant) {
  if (studio) {
    pressed('events', events.indexOf(event));
    select(variations(event)[0]);
    return;
  }
  const choices = variations(event);
  const items = choices.map((c) => {
    const label = !classic ? c.label : c.atlas ? 'Take ' + c.variant : 'Vector';
    const button = option(label, () => select(c), c.still);
    button.title = label + ' · ' + time(c.durationMs);
    return button;
  });
  $('variations').replaceChildren(...items);
  $('next').hidden = choices.length < 2;
  pressed('events', events.indexOf(event));
  select(choices.find((c) => String(c.variant) === String(variant)) ?? choices[0]);
}

function choose(person, event = clip?.event, variant = clip?.variant) {
  character = person;
  const index = cast.indexOf(person);
  $('name').textContent = person.name;
  $('personality').hidden = !person.personality;
  $('personality').textContent = person.personality || '';
  stage.style.setProperty('--stage', person.color ?? colors[index]);
  pressed('cast', index);
  reaction(event, variant);
}

function motionChanged() {
  $('system').textContent = preferences.matches ? 'Set by your device' : '';
  $('reduce').disabled = preferences.matches;
  $('reduce').checked = reduced();
  if (clip) select(clip);
}

async function init() {
  if (classic) {
    document.body.classList.add('classic');
    document.querySelector('h1').textContent = 'Original cast';
    $('switch').textContent = 'Pocket Pals';
    $('movie').hidden = true;
  }
  if (studio) {
    document.body.classList.add('studio');
    $('choices').textContent = 'Inspect a pose';
    $('variations').setAttribute('aria-label', 'Inspect a pose');
    $('next').hidden = false;
    $('next').firstChild.textContent = 'Next pose ';
    $('loop').ariaPressed = 'true';
    $('together').hidden = false;
    $('movie').href = 'cast.mp4';
    cast = studioCast();
  } else {
    $('latest').hidden = false;
    if (!classic) $('switch').textContent = 'Original cast';
    const files = classic ? ['cast.json', 'vector/clips.json'] : ['pocket-pals.json'];
    [cast, vectors] = await Promise.all(
      files.map(async (url) => {
        const response = await fetch(url);
        if (!response.ok) throw Error(url);
        return response.json();
      })
    );
  }
  // The films and the original cast exist only where the archive folder does.
  if (!hasArchive) $('movie').hidden = true;
  if (!hasArchive && !studio) $('switch').hidden = true;
  cast.forEach((person, i) => {
    const button = option(person.short ?? names[i], () => choose(person), person.avatar);
    button.ariaLabel = person.name;
    button.title = person.name;
    $('cast').append(button);
  });
  events = Object.keys(reactions).filter((event) => cast[0].clips.some((c) => c.event === event));
  for (const event of events) {
    const [label, , icon] = reactions[event];
    $('events').append(option(label, () => reaction(event), null, icon));
  }
  const person = cast.find((p) => p.id === query.get('character')) ?? cast[0];
  const event = query.get('reaction');
  motionChanged();
  choose(
    person,
    events.includes(event) ? event : classic ? 'lesson_complete' : events[0],
    query.get('variant')
  );
  $('next').onclick = () => {
    if (studio) {
      const next = clip.beats.findIndex(([, t]) => t * clip.durationMs > position + 1);
      inspectBeat(next < 0 ? 0 : next);
      return;
    }
    const takes = variations();
    select(takes[(takes.indexOf(clip) + 1) % takes.length]);
  };
  play.onclick = () => (request ? pause() : start());
  seek.oninput = () => {
    pause();
    show(Number(seek.value));
    updatePlay();
  };
  $('loop').onclick = () => {
    const loop = $('loop');
    loop.ariaPressed = String(loop.ariaPressed !== 'true');
    if (!request && loop.ariaPressed === 'true') start();
  };
  $('scale').onclick = () => {
    const small = stage.classList.toggle('compact');
    $('scale').ariaPressed = String(small);
    $('scale').lastElementChild.textContent = small ? 'Full size' : 'Lesson size';
    $('scale').title = $('scale').ariaLabel = small
      ? 'Return to full size'
      : 'Preview at lesson size';
  };
  $('reduce').onchange = () => {
    stillsOnly = $('reduce').checked;
    motionChanged();
  };
  preferences.addEventListener('change', motionChanged);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) pause();
  }).observe(stage);
  window.addEventListener('pagehide', () => {
    pause();
    if (rig) rig.pause();
  });
}

init().catch(() => {
  $('status').textContent = 'Could not load the cast. Reload the preview to retry.';
});
