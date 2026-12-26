#!/usr/bin/env python3
"""Makes the room around the desk for Realistic mode: python3 scripts/room.py   (needs numpy and Pillow)

Source: Brown Photostudio 02 and Oak Veneer 01 from Poly Haven, both CC0. Downloaded to refs/desk/ on first use.
Writes to public/desk/: day.hdr and night.hdr light the scene, day.jpg and night.jpg are the out-of-focus background, oak*.jpg is the desk.
Night is the same room relit in code: the window goes dark, the lamps that hang in the room are switched on.
"""
import json, os, sys, urllib.request
import numpy as np
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC, OUT = os.path.join(ROOT, 'refs/desk'), os.path.join(ROOT, 'public/desk')
W, H = 4096, 2048
TILT = float(os.environ.get('TILT', 0))
UA = {'User-Agent': 'laptop-color-preview/0.1'}
Image.MAX_IMAGE_PIXELS = None


def fetch(asset, path, *keys):
    path = os.path.join(SRC, path)
    if not os.path.exists(path):
        get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=120).read()
        f = json.loads(get(f'https://api.polyhaven.com/files/{asset}'))
        for k in keys: f = f[k]
        os.makedirs(SRC, exist_ok=True)
        with open(path, 'wb') as o: o.write(get(f['url']))
    return path


def read_hdr(path):
    b = open(path, 'rb').read(); i = b.index(b'\n\n') + 2; j = b.index(b'\n', i); _, h, _, w = b[i:j].split(); w, h = int(w), int(h); i = j + 1
    out = np.empty((h, 4, w), np.uint8)
    for y in range(h):
        assert b[i] == 2 and b[i + 1] == 2, 'expects run-length encoded rows'; i += 4
        for c in range(4):
            x = 0; row = bytearray()
            while x < w:
                n = b[i]
                if n > 128: row += b[i + 1:i + 2] * (n - 128); x += n - 128; i += 2
                else: row += b[i + 1:i + 1 + n]; x += n; i += n + 1
            out[y, c] = np.frombuffer(row, np.uint8)
    e = out[:, 3].astype(np.int32); f = np.where(e > 0, np.ldexp(1.0, e - 136), 0)
    return (out[:, :3].transpose(0, 2, 1) * f[..., None]).astype(np.float32)


def write_hdr(path, a):
    h, w, _ = a.shape; m, e = np.frexp(np.maximum(a.max(2), 1e-9)); s = np.where(a.max(2) < 1e-9, 0, m * 256 / np.maximum(a.max(2), 1e-9))
    px = np.concatenate([np.clip(a * s[..., None], 0, 255), np.clip(e + 128, 0, 255)[..., None]], 2).astype(np.uint8); o = bytearray(b'#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y %d +X %d\n' % (h, w))
    for y in range(h):
        o += bytes([2, 2, w >> 8, w & 255])
        for c in range(4):
            r = px[y, :, c].tobytes(); x = 0; lit = bytearray()
            def flush():
                nonlocal lit
                while lit: k = lit[:128]; o.append(len(k)); o.extend(k); lit = lit[128:]
            while x < w:
                n = 1
                while x + n < w and n < 127 and r[x + n] == r[x]: n += 1
                if n > 3: flush(); o.append(128 + n); o.append(r[x])
                else: lit += r[x:x + n]
                x += n
            flush()
    open(path, 'wb').write(o)


def lens(a, deg):
    """Out-of-focus disc of the given radius, widened toward the poles as the projection asks."""
    h, w, _ = a.shape; R = deg / 180 * h; ys = int(np.ceil(R)); lat = np.cos((np.arange(h) + .5) / h * np.pi - np.pi / 2); out = np.zeros_like(a, np.float64); tot = np.zeros((h, 1, 1))
    pad = int(min(w // 2 - 1, np.ceil(R / .12))); c = np.cumsum(np.concatenate([np.zeros((h, 1, 3)), np.concatenate([a[:, -pad:], a, a[:, :pad + 1]], 1)], 1, dtype=np.float64), 1)
    for d in range(-ys, ys + 1):
        s = np.clip(np.arange(h) + d, 0, h - 1); half = np.sqrt(max(R * R - d * d, .25)) / np.maximum(lat, .12); k = np.minimum(half.astype(int), pad - 1)
        x = np.arange(w)[None] + pad; row = c[s[:, None], x + k[:, None] + 1] - c[s[:, None], x - k[:, None]]; out += row; tot += (2 * k + 1)[:, None, None]
    return (out / tot).astype(np.float32)


def shrink(a, n): h, w, _ = a.shape; return a.reshape(h // n, n, w // n, n, 3).mean((1, 3))
lum = lambda a: a @ np.array([.2126, .7152, .0722], np.float32)


def lower(a, deg=TILT):
    """Moves the picture down by a few degrees, so more of the room shows above the desk."""
    e = np.pi / 2 - (np.arange(H) + .5) / H * np.pi; src = np.clip((np.pi / 2 - (e + np.radians(deg) * np.cos(e))) / np.pi * H - .5, 0, H - 1); i = src.astype(int); f = (src - i)[:, None, None]
    return a[i] * (1 - f) + a[np.minimum(i + 1, H - 1)] * f


def calm(a, top=7):
    """Spreads tiny, very bright lights over a wider patch. The same light reaches the desk, with far less noise."""
    over = np.maximum(lum(a) - top, 0)[..., None] / np.maximum(lum(a), 1e-4)[..., None] * a; return a - over + lens(over, 3)


def angle(x, y):
    """Angle in degrees between every pixel and the pixel x, y."""
    lon, lat = (np.arange(W) + .5) / W * 2 * np.pi, np.pi / 2 - (np.arange(H) + .5) / H * np.pi; a, b = (x + .5) / W * 2 * np.pi, np.pi / 2 - (y + .5) / H * np.pi
    return np.degrees(np.arccos(np.clip(np.sin(lat)[:, None] * np.sin(b) + np.cos(lat)[:, None] * np.cos(b) * np.cos(lon[None] - a), -1, 1))).astype(np.float32)


# lamps that are in the photo, as pixels of the 4096 px panorama: x, y, light on the walls, brightness of the bulb
PENDANTS = [(4080, 782, 1, 1), (104, 744, .8, 1), (184, 828, 1, 1), (240, 806, .8, 1), (280, 878, .9, 1)]
STRING = [(1708, 766), (1818, 794), (1922, 814), (1980, 820), (2012, 876), (2066, 826), (2096, 820), (1774, 850), (1858, 880), (1912, 886)]
FLOOR = [(1216, 1040, 1.6, .7)]
WARM = np.array([1, .60, .27], np.float32)


def night(day):
    x, y = np.meshgrid(np.arange(W), np.arange(H)); L = lum(day)
    window = (x > 2160) & (x < 3090) & (y > 420) & (y < 1215) & (L > .9); soft = np.clip(lens(np.repeat(window[..., None], 3, 2).astype(np.float32), .35), 0, 1)
    room = day * np.minimum(1, .75 / np.maximum(L, 1e-4))[..., None]  # nothing in the room may glow on its own
    light = np.ones((H, W, 1), np.float32) * np.array([.034, .041, .060], np.float32)
    for lx, ly, k, _ in PENDANTS: light += (k * .52 / (1 + (angle(lx, ly + 90) / 13) ** 2) ** 1.5)[..., None] * WARM
    for lx, ly in STRING: light += (.05 / (1 + (angle(lx, ly) / 7) ** 2) ** 1.5)[..., None] * WARM
    for lx, ly, k, _ in FLOOR: light += (k * .5 / (1 + (angle(lx, ly + 40) / 11) ** 2) ** 1.5)[..., None] * WARM
    out = room * light * 1.5; dusk = np.minimum(day, 6)[..., :] ** .8 * np.array([.026, .046, .095], np.float32); out = out * (1 - soft) + dusk * soft
    for lx, ly, _, b in PENDANTS: out += (np.clip(1.5 - angle(lx, ly) / .42, 0, 1) * 16 * b)[..., None] * (WARM * .75 + .25)
    for lx, ly in STRING: out += (np.clip(1.5 - angle(lx, ly) / .2, 0, 1) * 9)[..., None] * (WARM * .85 + .15)
    for lx, ly, _, b in FLOOR: out += (np.clip(1.5 - angle(lx, ly) / .8, 0, 1) * 8 * b)[..., None] * (WARM * .8 + .2)
    return out


NIGHT = 1.8  # exposure of the night picture


def kitchen_light(a):
    """Soft ceiling light left of the desk. Only the lighting has it, the background picture does not."""
    return a + (np.clip((15 - angle(218, 500)) / 5, 0, 1) * 3.2)[..., None] * np.array([1, .84, .67], np.float32)


def photo(path, a):
    """Display-ready picture: same curve as the page (Khronos neutral), which the page inverts again."""
    c = a * .9; x = c.min(2, keepdims=True); c = c - np.where(x < .08, x - 6.25 * x * x, .04); p = c.max(2, keepdims=True); n = 1 - .0576 / np.maximum(p + .24 - .76, .05); c = np.where(p < .76, c, c * n / np.maximum(p, 1e-6))
    c = np.clip(c, 0, 1); c = np.where(c <= .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055); rng = np.random.default_rng(1); Image.fromarray((np.clip(c + (rng.random(c.shape) - .5) / 255, 0, 1) * 255 + .5).astype(np.uint8)).save(path, quality=90, subsampling=0, optimize=True)


def main():
    os.makedirs(OUT, exist_ok=True); cache = os.path.join(SRC, 'room.npy'); src = fetch('brown_photostudio_02', 'room_4k.hdr', 'hdri', '4k', 'hdr')
    if not os.path.exists(cache): np.save(cache, read_hdr(src))
    day = np.load(cache); y0, y1 = 1000, 1300; wall = np.median(lum(day[700:900, 700:1100])); day = day * (.36 / wall); print('wall', wall, 'max', day.max(), 'window', np.median(lum(day[700:1000, 2700:2900])))
    looks = {'day': day, 'night': kitchen_light(night(day)) * NIGHT}
    for name, a in looks.items():
        a = lower(a); print(name, 'mean light', (lum(a) * np.sin((np.arange(H) + .5) / H * np.pi)[:, None]).mean() * np.pi / 2)
        write_hdr(os.path.join(OUT, f'{name}.hdr'), shrink(calm(a), 4)); photo(os.path.join(OUT, f'{name}.jpg'), shrink(lens(a if name == 'day' else lower(night(day)) * NIGHT, BLUR), 2))
    if '--oak' in sys.argv or not os.path.exists(os.path.join(OUT, 'oak.jpg')):
        for f, key, q in (('oak', 'Diffuse', 86), ('oak_normal', 'nor_gl', 86), ('oak_rough', 'Rough', 80)):
            im = Image.open(fetch('oak_veneer_01', f'{f}.jpg', key, '4k', 'jpg')).convert('RGB'); s = im.width; t = int(s * 1220 / 1830); im = im.crop((0, 0, t, t)).resize((2048, 2048), Image.LANCZOS)
            if f == 'oak': c = np.asarray(im, np.float32); c = c.mean((0, 1)) + (c - c.mean((0, 1))) * .5; g = c.mean(2, keepdims=True); im = Image.fromarray(np.clip((g + (c - g) * .85) * 1.08, 0, 255).astype(np.uint8))  # calmer grain, a little lighter
            im.save(os.path.join(OUT, f'{f}.jpg'), quality=q, optimize=True)
    for f in sorted(os.listdir(OUT)): print(f, os.path.getsize(os.path.join(OUT, f)))


BLUR = float(os.environ.get('BLUR', .9))
if __name__ == '__main__': main()
