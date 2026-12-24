/** Only a page served by this very server may call it. */
export function sameOrigin({ headers, socket }) {
  const loopback = ['127.0.0.1', '::1', '::ffff:127.0.0.1'];
  const suffix = socket.localPort === 80 ? '' : ':' + socket.localPort;
  return (
    loopback.includes(socket.localAddress) &&
    loopback.includes(socket.remoteAddress) &&
    ['localhost', '127.0.0.1', '[::1]'].some((host) => headers.host === host + suffix) &&
    headers.origin === 'http://' + headers.host &&
    !headers.forwarded &&
    !headers['x-forwarded-for'] &&
    (!headers['sec-fetch-site'] || headers['sec-fetch-site'] === 'same-origin')
  );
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
