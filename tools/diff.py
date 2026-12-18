"""Compare ref/clone screenshot pairs: mismatch share, a diff heatmap and a side-by-side image.
   python3 tools/diff.py [shotsDir]"""
import sys, os, glob
from PIL import Image, ImageChops, ImageOps

d = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', 'shots')
os.makedirs(os.path.join(d, 'diff'), exist_ok=True)
for ref in sorted(glob.glob(os.path.join(d, '*-ref.png'))):
    name = os.path.basename(ref)[:-8]
    clone = ref.replace('-ref.png', '-clone.png')
    if not os.path.exists(clone):
        continue
    a = Image.open(ref).convert('RGB')
    b = Image.open(clone).convert('RGB')
    w, h = max(a.width, b.width), max(a.height, b.height)
    A = Image.new('RGB', (w, h)); A.paste(a)
    B = Image.new('RGB', (w, h)); B.paste(b)
    diff = ImageChops.difference(A, B).convert('L')
    px = diff.load()
    hist = diff.histogram()
    total = w * h
    over = sum(hist[24:])  # pixels off by more than ~10% in brightness
    mean = sum(i * n for i, n in enumerate(hist)) / total
    heat = ImageOps.autocontrast(diff).point(lambda v: min(255, v * 3))
    heat.save(os.path.join(d, 'diff', f'{name}-diff.png'))
    side = Image.new('RGB', (w * 2 + 20, h), (255, 0, 255))
    side.paste(A, (0, 0)); side.paste(B, (w + 20, 0))
    s = 0.5 if w > 800 else 1
    side.resize((int(side.width * s), int(side.height * s))).save(os.path.join(d, 'diff', f'{name}-side.png'))
    print(f'{name:16s} size ref {a.size} clone {b.size}  off>10%: {100*over/total:5.2f}%  mean diff {mean:5.2f}')
