import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const loopback = ['127.0.0.1', '::1', '::ffff:127.0.0.1'];

/** `tailscale serve` names the user of the other device, and drops such a name when it is sent in. */
function fromOwner(headers, owner) {
  return (
    !!owner &&
    headers['tailscale-user-login'] === owner &&
    /^[a-z0-9-]+\.[a-z0-9-]+\.ts\.net(:\d+)?$/.test(headers.host) &&
    headers.origin === 'https://' + headers.host
  );
}

function fromHere(headers, port) {
  const suffix = port === 80 ? '' : ':' + port;
  return (
    ['localhost', '127.0.0.1', '[::1]'].some((host) => headers.host === host + suffix) &&
    headers.origin === 'http://' + headers.host &&
    !headers.forwarded &&
    !headers['x-forwarded-for']
  );
}

/** Only a page served by this very server may call it: here, or on another device of its `owner`. */
export function sameOrigin({ headers, socket, owner }) {
  return (
    loopback.includes(socket.localAddress) &&
    loopback.includes(socket.remoteAddress) &&
    (fromHere(headers, socket.localPort) || fromOwner(headers, owner)) &&
    (!headers['sec-fetch-site'] || headers['sec-fetch-site'] === 'same-origin')
  );
}

async function askTailscale() {
  const { stdout } = await promisify(execFile)('tailscale', ['status', '--json', '--peers=false'], {
    timeout: 5000,
  });
  const { Self, User } = JSON.parse(stdout);
  return User[Self.UserID].LoginName;
}

/** Whose computer this is in Tailscale. Nobody while Tailscale is off, so it is asked again. */
export function createOwner(ask = askTailscale) {
  let known;
  return async () => (known ??= await ask().catch(() => undefined));
}

/** The JSON body, or the status that explains why there is none. */
export async function readJson(req, limit) {
  if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json')
    return { status: 415 };
  try {
    const chunks = [];
    let size = 0;
    for await (const chunk of req.iterator({ destroyOnReturn: false })) {
      size += chunk.length;
      if (size > limit) {
        req.resume();
        return { status: 413 };
      }
      chunks.push(chunk);
    }
    return { data: JSON.parse(Buffer.concat(chunks).toString('utf8')) };
  } catch {
    return { status: 400 };
  }
}
