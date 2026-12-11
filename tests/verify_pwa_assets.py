#!/usr/bin/env python3
"""Verify PWA brand icon dimensions, opacity, W3C maskable safe zone, and multi-frame favicon.ico."""
import math
import os
import struct
import sys
import zlib


def parse_png(path):
    with open(path, "rb") as f:
        raw = f.read()
    assert raw[:8] == b"\x89PNG\r\n\x1a\n", f"Invalid PNG header: {path}"
    pos = 8
    idat = bytearray()
    width = height = bit_depth = color_type = None
    while pos < len(raw):
        length = struct.unpack(">I", raw[pos : pos + 4])[0]
        ctype = raw[pos + 4 : pos + 8]
        chunk = raw[pos + 8 : pos + 8 + length]
        pos += 12 + length
        if ctype == b"IHDR":
            width, height, bit_depth, color_type, _, _, interlace = struct.unpack(">IIBBBBB", chunk)
            assert bit_depth == 8 and interlace == 0, f"Unsupported PNG format in {path}"
        elif ctype == b"IDAT":
            idat.extend(chunk)
        elif ctype == b"IEND":
            break
    channels = {2: 3, 6: 4}[color_type]
    decompressed = zlib.decompress(bytes(idat))
    stride = width * channels
    pixels = bytearray(height * stride)
    in_pos = 0
    for y in range(height):
        filt = decompressed[in_pos]
        in_pos += 1
        row_start = y * stride
        for x in range(stride):
            val = decompressed[in_pos]
            in_pos += 1
            a = pixels[row_start + x - channels] if x >= channels else 0
            b = pixels[row_start - stride + x] if y > 0 else 0
            c = pixels[row_start - stride + x - channels] if (x >= channels and y > 0) else 0
            if filt == 0:
                recon = val
            elif filt == 1:
                recon = (val + a) & 0xFF
            elif filt == 2:
                recon = (val + b) & 0xFF
            elif filt == 3:
                recon = (val + ((a + b) >> 1)) & 0xFF
            elif filt == 4:
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                pr = a if (pa <= pb and pa <= pc) else (b if pb <= pc else c)
                recon = (val + pr) & 0xFF
            else:
                raise ValueError(f"Unsupported PNG filter: {filt}")
            pixels[row_start + x] = recon
    return width, height, color_type, channels, pixels


def verify_dir(root_dir):
    specs = [
        ("icon-192.png", 192, False, False),
        ("icon-512.png", 512, False, False),
        ("icon-512-maskable.png", 512, True, True),
        ("apple-touch-icon.png", 180, True, False),
    ]
    for name, expected, require_opaque, check_safe in specs:
        p = os.path.join(root_dir, name)
        assert os.path.exists(p), f"Missing {p}"
        w, h, color_type, ch, px = parse_png(p)
        assert (w, h) == (expected, expected), f"{name}: expected {expected}x{expected}, got {w}x{h}"
        min_alpha = 255
        if ch == 4:
            min_alpha = min(px[3::4])
        if require_opaque:
            assert min_alpha == 255, f"{name}: must be opaque (min_alpha={min_alpha})"
        msg = f"[PASS] {name}: {w}x{h}, {'RGBA' if ch == 4 else 'RGB'}, min_alpha={min_alpha}, {os.path.getsize(p)}B"
        if check_safe:
            cx, cy = (w - 1) / 2.0, (h - 1) / 2.0
            safe_r = 0.4 * w  # 80% inner circle diameter -> radius 204.8px for 512px
            max_r = 0.0
            for y in range(h):
                row = y * w * ch
                for x in range(w):
                    i = row + x * ch
                    if abs(px[i] - 17) > 3 or abs(px[i + 1] - 24) > 3 or abs(px[i + 2] - 19) > 3:
                        max_r = max(max_r, math.hypot(x - cx, y - cy))
            assert max_r <= safe_r, f"{name}: emblem exceeds maskable safe zone ({max_r:.2f} > {safe_r:.2f})"
            msg += f" | safe_zone_max_r={max_r:.2f}px <= {safe_r:.2f}px"
        print(msg)

    ico_path = os.path.join(root_dir, "favicon.ico")
    assert os.path.exists(ico_path), f"Missing {ico_path}"
    with open(ico_path, "rb") as f:
        ico = f.read()
    res, typ, count = struct.unpack("<HHH", ico[:6])
    assert res == 0 and typ == 1 and count >= 3, f"Invalid ICO header: {(res, typ, count)}"
    sizes = []
    for i in range(count):
        ew, eh, _, _, _, _, sz, off = struct.unpack("<BBBBHHII", ico[6 + i * 16 : 6 + (i + 1) * 16])
        assert ico[off : off + 8] == b"\x89PNG\r\n\x1a\n", f"ICO frame {i} is not PNG"
        sizes.append((ew, eh, sz))
    assert {s[0] for s in sizes} >= {16, 32, 48}, f"Missing standard favicon sizes: {sizes}"
    print(f"[PASS] favicon.ico: frames={sizes}, {len(ico)}B")


if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else "."
    verify_dir(target)
