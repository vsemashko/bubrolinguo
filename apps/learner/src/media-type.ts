const extensions: Record<string, string> = {
  'audio/wav': '.wav',
  'audio/mp4': '.m4a',
};

/** The iOS player picks a decoder from the file extension, so it must match the format. */
export const extensionFor = (mimeType: string) => extensions[mimeType] ?? '.bin';
