/** Chrome swallows a sentence that comes so soon after a cancel, and reports nothing about it. */
const BREATH = 40;

type Reader = Pick<SpeechSynthesis, 'speak' | 'cancel'>;
/** When it was last cut off. A page has one reader for the lines and for the words. */
const cut = new WeakMap<Reader, number>();

export function hush(reader: Reader) {
  reader.cancel();
  cut.set(reader, Date.now());
}

/** Reads a sentence as soon as the browser is ready for it, if anybody still wants to hear it then. */
export function read(reader: Reader, sentence: SpeechSynthesisUtterance, wanted: () => boolean) {
  const wait = BREATH - (Date.now() - (cut.get(reader) ?? 0));
  // The first sentence has to begin inside the tap, or Safari on a phone keeps silent.
  if (wait <= 0) return reader.speak(sentence);
  setTimeout(() => {
    if (wanted()) reader.speak(sentence);
  }, wait);
}
