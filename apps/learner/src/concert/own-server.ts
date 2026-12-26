/** The local server, opened on this computer or through `tailscale serve` on another device. */
export const ownServer = (host: string) =>
  ['localhost', '127.0.0.1', '[::1]'].includes(host) || host.endsWith('.ts.net');
