"""Exact PCM payload and signal checks, never a pronunciation certificate."""
import array,hashlib,io,math,sys,wave

def inspect_wav(raw):
    if len(raw)>5_000_000:raise ValueError('word WAV exceeds5MB')
    try:
        with wave.open(io.BytesIO(raw)) as wav:
            n=wav.getnframes();rate=wav.getframerate();channels=wav.getnchannels();width=wav.getsampwidth();pcm=wav.readframes(n)
    except (wave.Error,EOFError) as exc:raise ValueError('invalid WAV encoding') from exc
    if width!=2 or channels!=1 or rate!=22050:raise ValueError('expected mono22050Hz PCM16')
    if len(pcm)!=n*channels*width:raise ValueError('truncated WAV payload')
    if not 0.1<=n/rate<=10:raise ValueError('word duration outside0.1–10s')
    samples=array.array('h');samples.frombytes(pcm)
    if sys.byteorder!='little':samples.byteswap()
    peak=max(abs(x) for x in samples)/32768;rms=math.sqrt(sum(x*x for x in samples)/len(samples))/32768
    if peak<0.005 or rms<0.0005:raise ValueError('silent or near-silent WAV')
    return {'frames':n,'sampleRate':rate,'channels':channels,'sampleWidth':width,'durationSeconds':n/rate,'peak':peak,'rms':rms,'bytes':len(raw),'sha256':hashlib.sha256(raw).hexdigest()}
