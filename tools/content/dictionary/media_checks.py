"""Bounded PNG decode validation for original dictionary illustration exports."""
import struct,zlib

def png_dimensions(raw):
    if len(raw)>20_000_000 or raw[:8]!=b'\x89PNG\r\n\x1a\n':raise ValueError('invalid/oversized PNG')
    offset=8;header=None;compressed=[];ended=False
    while offset<len(raw):
        if offset+12>len(raw):raise ValueError('truncated PNG chunk')
        length=struct.unpack('>I',raw[offset:offset+4])[0];kind=raw[offset+4:offset+8]
        end=offset+12+length
        if end>len(raw):raise ValueError('truncated PNG payload')
        payload=raw[offset+8:offset+8+length];crc=struct.unpack('>I',raw[offset+8+length:end])[0]
        if zlib.crc32(kind+payload)&0xffffffff!=crc:raise ValueError('PNG checksum mismatch')
        if kind==b'IHDR':
            if header is not None or offset!=8 or length!=13:raise ValueError('invalid PNG header placement')
            header=struct.unpack('>IIBBBBB',payload)
        elif kind==b'IDAT':compressed.append(payload)
        elif kind==b'IEND':
            if length or end!=len(raw):raise ValueError('invalid PNG end')
            ended=True;break
        elif kind[:1].isupper() and kind!=b'PLTE':raise ValueError('unsupported critical PNG chunk')
        offset=end
    if not header or not ended or not compressed:raise ValueError('PNG lacks required chunks')
    width,height,depth,color,compression,filter_method,interlace=header
    if not 1<=width<=4096 or not 1<=height<=4096:raise ValueError('PNG dimensions outside export bounds')
    if depth!=8 or color not in (2,6) or compression or filter_method or interlace:raise ValueError('only noninterlaced8-bit RGB/RGBA PNG supported')
    bpp=3 if color==2 else 4;stride=width*bpp+1;expected=stride*height
    if expected>50_000_000:raise ValueError('PNG decoded size exceeds limit')
    decoder=zlib.decompressobj();decoded=decoder.decompress(b''.join(compressed),expected+1)
    if len(decoded)!=expected or not decoder.eof or decoder.unused_data:raise ValueError('PNG data size/stream invalid')
    if any(decoded[i] not in range(5) for i in range(0,len(decoded),stride)):raise ValueError('invalid PNG scanline filter')
    return width,height
