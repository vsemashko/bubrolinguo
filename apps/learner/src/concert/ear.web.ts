import { pauses, type Ear, type Notice } from './ear.ts';

const post = (path: string, body?: Blob) =>
  fetch('/speech' + path, {
    method: 'POST',
    ...(body && { headers: { 'Content-Type': body.type }, body }),
  });

let asked: Promise<boolean> | undefined;
let there = false;
/** Asks the server of the page, once, whether it can take down speech. Only the local one can. */
export const findEar = () =>
  (asked ??=
    typeof MediaRecorder === 'undefined' || !navigator.mediaDevices
      ? Promise.resolve(false)
      : post('/ready').then(
          ({ status }) => (there = status === 204),
          () => false
        ));

/** The model loads while the learner is still reading or speaking. */
export const wakeEar = () =>
  void findEar().then((found) => (found ? post('/warm').catch(() => undefined) : undefined));

/** So often the loudness is measured, in milliseconds. */
const OFTEN = 50;

function open(tell: (notice: Notice) => void) {
  const chunks: Blob[] = [];
  let recorder: MediaRecorder | undefined;
  let context: AudioContext | undefined;
  let timer: ReturnType<typeof setInterval> | undefined;
  let over = false;
  wakeEar();

  function follow(stream: MediaStream) {
    context = new AudioContext();
    const meter = context.createAnalyser();
    meter.fftSize = 1024;
    context.createMediaStreamSource(stream).connect(meter);
    const wave = new Float32Array(meter.fftSize);
    const notice = pauses();
    timer = setInterval(() => {
      meter.getFloatTimeDomainData(wave);
      const level = Math.sqrt(wave.reduce((sum, x) => sum + x * x, 0) / wave.length);
      const event = notice(level, performance.now());
      if (event) tell(event);
    }, OFTEN);
  }
  const ready = navigator.mediaDevices
    .getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    })
    .then(
      (stream) => {
        if (over) return stream.getTracks().forEach((track) => track.stop());
        recorder = new MediaRecorder(stream);
        recorder.addEventListener('dataavailable', ({ data }) => chunks.push(data));
        recorder.start(250);
        follow(stream);
      },
      () => tell('refused')
    );
  /** The recorder hands over what it still holds. */
  const rest = (from: MediaRecorder) =>
    new Promise<void>((done) => {
      if (from.state !== 'recording') return done();
      from.addEventListener('dataavailable', () => done(), { once: true });
      from.requestData();
    });

  return {
    async text() {
      await ready;
      if (!recorder) return '';
      await rest(recorder);
      const response = await post('', new Blob(chunks, { type: recorder.mimeType }));
      const data = response.ok ? await response.json() : undefined;
      return typeof data?.text === 'string' ? data.text.trim() : '';
    },
    drop() {
      over = true;
      clearInterval(timer);
      if (recorder?.state === 'recording') recorder.stop();
      recorder?.stream.getTracks().forEach((track) => track.stop());
      void context?.close();
    },
  };
}

/** The listener on the computer of the learner, where there is one. */
export const localEar = (): Ear | undefined => (there ? { open } : undefined);
