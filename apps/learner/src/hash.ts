import * as Crypto from 'expo-crypto';
export async function sha256(bytes: Uint8Array) {
  const hash = await Crypto.digest(Crypto.CryptoDigestAlgorithm.SHA256, new Uint8Array(bytes));
  return [...new Uint8Array(hash)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
export async function verifyCanonicalBundle(value: unknown) {
  const b = value as { bundleCanonical?: string; bundleSha256?: string };
  if (!b.bundleCanonical || !b.bundleSha256)
    throw new Error('Session has no verifiable content digest');
  if ((await sha256(new TextEncoder().encode(b.bundleCanonical))) !== b.bundleSha256)
    throw new Error('Session content checksum mismatch');
  return { ...JSON.parse(b.bundleCanonical), bundleSha256: b.bundleSha256 };
}
