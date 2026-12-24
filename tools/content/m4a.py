"""Dependency-free structural checks for delivered AAC clips (.m4a)."""
import hashlib
import struct


def boxes(raw, start=0, end=None):
    """Yield (kind, payload start, payload end) and reject truncated files."""
    end = len(raw) if end is None else end
    while start < end:
        if start + 8 > end:
            raise ValueError("truncated M4A box")
        size, kind = struct.unpack(">I4s", raw[start:start + 8])
        if size < 8 or start + size > end:
            raise ValueError("truncated or unsupported M4A box")
        yield kind, start + 8, start + size
        start += size


def inspect_m4a(raw):
    """Return delivery facts. This checks the container, not pronunciation."""
    top = {kind: (a, b) for kind, a, b in boxes(raw)}
    if not {b"ftyp", b"moov", b"mdat"} <= top.keys():
        raise ValueError("incomplete M4A file")
    if top[b"mdat"][1] - top[b"mdat"][0] < 64:
        raise ValueError("M4A has no audio data")
    moov = raw[slice(*top[b"moov"])]
    if b"mp4a" not in moov:
        raise ValueError("expected AAC audio")
    header = next((moov[a:b] for kind, a, b in boxes(moov) if kind == b"mvhd"), None)
    if not header or header[0] != 0:
        raise ValueError("unsupported M4A header")
    timescale, duration = struct.unpack(">II", header[12:20])
    if not timescale or not 0.1 <= duration / timescale <= 60:
        raise ValueError("clip duration outside 0.1-60 s")
    return {"durationMs": round(duration * 1000 / timescale), "bytes": len(raw),
            "sha256": hashlib.sha256(raw).hexdigest()}
