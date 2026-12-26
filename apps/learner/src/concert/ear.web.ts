import { pauses, type Ear, type Notice, type Pause } from './ear.ts';

const post = (path: string, body?: Blob, signal?: AbortSignal) =>
  fetch('/speech' + path, {
    method: 'POST',
    signal,
    redirect: 'error',
    ...(body && { headers: { 'Content-Type': body.type }, body }),
  });

let asked: Promise<boolean> | undefined;
let there = false;
const canRecord = () =>
  typeof MediaRecorder !== 'undefined' && !!globalThis.navigator?.mediaDevices?.getUserMedia;
/** Share one probe. A lesson opened offline must be able to reconnect later. */
export function findEar() {
  if (!canRecord()) return Promise.resolve(false);
  if (there) return Promise.resolve(true);
  if (asked) return asked;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);
  asked = post('/ready', undefined, controller.signal)
    .then(
      ({ status }) => (there = status === 204),
      () => false
    )
    .finally(() => {
      clearTimeout(timeout);
      asked = undefined;
    });
  return asked;
}

/** The model loads while the learner is still reading or speaking. */
export const wakeEar = () =>
  void findEar().then((found) => (found ? post('/warm').catch(() => undefined) : undefined));

/** So often the loudness is measured, in milliseconds. */
const OFTEN = 50;

/** Without a listener this is only a local recording. No transcript is requested. */
function open(tell?: (notice: Notice) => void, pause?: Pause) {
  const chunks: Blob[] = [];
  let stream: MediaStream | undefined;
  let recorder: MediaRecorder | undefined;
  let context: AudioContext | undefined;
  let timer: ReturnType<typeof setInterval> | undefined;
  let over = false;
  let final: Promise<Blob | undefined> | undefined;
  if (tell) wakeEar();

  function follow(input: MediaStream, notice: (event: Notice) => void) {
    context = new AudioContext();
    const meter = context.createAnalyser();
    meter.fftSize = 1024;
    context.createMediaStreamSource(input).connect(meter);
    const wave = new Float32Array(meter.fftSize);
    const check = pauses(pause);
    timer = setInterval(() => {
      meter.getFloatTimeDomainData(wave);
      const level = Math.sqrt(wave.reduce((sum, x) => sum + x * x, 0) / wave.length);
      const event = check(level, performance.now());
      if (event) notice(event);
    }, OFTEN);
  }
  function drop() {
    if (over) return;
    over = true;
    clearInterval(timer);
    try {
      if (recorder?.state === 'recording') recorder.stop();
    } catch {
      // Some recorders are already closed by the time a track error arrives.
    }
    stream?.getTracks().forEach((track) => track.stop());
    void context?.close().catch(() => undefined);
  }
  function failed() {
    if (over) return;
    drop();
    tell?.('refused');
  }
  async function begin() {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
    if (over) return stream.getTracks().forEach((track) => track.stop());
    recorder = new MediaRecorder(stream);
    recorder.addEventListener('dataavailable', ({ data }) => {
      if (data.size) chunks.push(data);
    });
    recorder.addEventListener('error', failed);
    recorder.start(250);
    if (tell && typeof AudioContext !== 'undefined') follow(stream, tell);
  }
  const ready = begin().catch(failed);
  const clip = () => new Blob(chunks, { type: recorder?.mimeType || chunks[0]?.type });
  /** A stopped recorder sends its last piece before 'stop'. Both replay and Whisper use it. */
  function take() {
    return (final ??= new Promise<Blob | undefined>((done) => {
      if (over || !recorder || recorder.state === 'inactive') {
        drop();
        return done(undefined);
      }
      const finish = () => {
        clearTimeout(limit);
        done(chunks.length ? clip() : undefined);
      };
      const limit = setTimeout(finish, 1000);
      recorder.addEventListener('stop', finish, { once: true });
      drop();
    }));
  }
  /** The recorder hands over what it still holds. */
  const rest = (from: MediaRecorder) =>
    new Promise<void>((done) => {
      if (from.state !== 'recording') return done();
      from.addEventListener('dataavailable', () => done(), { once: true });
      from.requestData();
    });

  return {
    metered: typeof AudioContext !== 'undefined',
    async text(last = false) {
      if (!tell) return '';
      let body: Blob | undefined;
      if (last) body = await take();
      else {
        await ready;
        if (over || !recorder) return '';
        await rest(recorder);
        if (!over) body = clip();
      }
      if (!body?.size) return '';
      const response = await post('', body);
      const data = response.ok ? await response.json() : undefined;
      return typeof data?.text === 'string' ? data.text.trim() : '';
    },
    drop,
    take,
  };
}

/** The listener on the computer of the learner, where there is one. */
export const localEar = (): Ear | undefined => (there ? { open } : undefined);

/** A recording and its pause detector work independently of server availability. */
export const localRecorder = (): Ear | undefined => (canRecord() ? { open } : undefined);

/** When the browser does its own dictation, only a learner who wants replay needs a recorder. */
export const localTake = () => (canRecord() ? open() : undefined);
