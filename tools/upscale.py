#!/usr/bin/env python3
"""Upscale a photo ×4 with Real-ESRGAN (x4plus), on the CPU, without PyTorch.

    python3 tools/upscale.py in.png out.png

Used by tools/import-brochure-images.py when a photo is narrower than its
brochure slot needs for 300 ppi print. The model is the official
Real-ESRGAN x4plus (BSD-3-Clause, commercial use allowed) from the
Real-ESRGAN v0.2.5.0 release; it is downloaded once into
~/.cache/touchstone-esrgan and never committed. Runtime: the `ncnn` package
from PyPI (pip install ncnn numpy pillow).
"""
import io, os, sys, urllib.request, zipfile

import numpy as np
from PIL import Image

RELEASE = ("https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/"
           "realesrgan-ncnn-vulkan-20220424-ubuntu.zip")
CACHE = os.path.join(os.path.expanduser("~"), ".cache", "touchstone-esrgan")
NAME = "realesrgan-x4plus"
TILE, PAD, SCALE = 200, 12, 4


def model_files():
    p, b = (os.path.join(CACHE, NAME + e) for e in (".param", ".bin"))
    if not (os.path.exists(p) and os.path.exists(b)):
        os.makedirs(CACHE, exist_ok=True)
        z = zipfile.ZipFile(io.BytesIO(urllib.request.urlopen(RELEASE, timeout=300).read()))
        for src, dst in (("models/%s.param" % NAME, p), ("models/%s.bin" % NAME, b)):
            open(dst, "wb").write(z.read(src))
    return p, b


def _net():
    import ncnn
    net = ncnn.Net()
    net.opt.use_vulkan_compute = False
    net.opt.num_threads = os.cpu_count() or 2
    p, b = model_files()
    net.load_param(p)
    net.load_model(b)
    return net, ncnn


def upscale4(im, log=None):
    """Return `im` (PIL) enlarged ×4, processed in overlapping tiles."""
    net, ncnn = _net()
    src = np.asarray(im.convert("RGB"), dtype=np.float32) / 255.0      # H W C
    h, w, _ = src.shape
    out = np.zeros((h * SCALE, w * SCALE, 3), dtype=np.float32)
    tiles = [(y, x) for y in range(0, h, TILE) for x in range(0, w, TILE)]
    for n, (y, x) in enumerate(tiles, 1):
        y0, x0 = max(0, y - PAD), max(0, x - PAD)
        y1, x1 = min(h, y + TILE + PAD), min(w, x + TILE + PAD)
        patch = np.ascontiguousarray(src[y0:y1, x0:x1].transpose(2, 0, 1))   # C H W
        ex = net.create_extractor()
        ex.input("data", ncnn.Mat(patch))
        _, res = ex.extract("output")
        res = np.array(res).transpose(1, 2, 0)                                 # H W C
        ty, tx = (y - y0) * SCALE, (x - x0) * SCALE
        th, tw = (min(h, y + TILE) - y) * SCALE, (min(w, x + TILE) - x) * SCALE
        out[y * SCALE:y * SCALE + th, x * SCALE:x * SCALE + tw] = res[ty:ty + th, tx:tx + tw]
        if log:
            log("  upscale tile %d/%d" % (n, len(tiles)))
    return Image.fromarray((np.clip(out, 0, 1) * 255.0 + 0.5).astype(np.uint8))


if __name__ == "__main__":
    a, b = sys.argv[1:3]
    upscale4(Image.open(a), log=print).save(b)
    print("saved", b)
