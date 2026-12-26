/** An app of its own has no server beside it, so its progress stays on the device. */
export const share = (_key: string, _act: (from: string, to: string) => void) => ({
  changed: () => undefined as void,
  stop: () => undefined as void,
});
