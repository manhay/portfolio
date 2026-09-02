#!/usr/bin/env python3
"""
Strip a flat light background out of an image and save it as a transparent PNG.

    python3 tools/remove-bg.py raw-cat.png assets/cat.png

Works by flood-filling inward from the edges, so only background CONNECTED to
the border is removed. Light pixels enclosed by the subject (the cat's eyes,
the pink paw pads) are left alone.
"""
import sys
from collections import deque

try:
    from PIL import Image
except ImportError:
    sys.exit("Pillow needed:  python3 -m pip install --user Pillow")

TOLERANCE = 10  # per-channel; raise for dark subjects, keep low for pale ones
#              (a pale translucent subject on a pale ground needs ~10, not 40,
#               or the fill leaks through the subject and hollows it out)


def main(src, dst, tol=TOLERANCE):
    im = Image.open(src).convert("RGBA")
    w, h = im.size
    px = im.load()

    # sample the four corners; the most common is the background colour
    corners = [px[0, 0], px[w - 1, 0], px[0, h - 1], px[w - 1, h - 1]]
    bg = max(set(corners), key=corners.count)

    def is_bg(p):
        return (abs(p[0] - bg[0]) + abs(p[1] - bg[1]) + abs(p[2] - bg[2])) <= tol * 3

    seen = bytearray(w * h)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if is_bg(px[x, y]):
                q.append((x, y)); seen[y * w + x] = 1
    for y in range(h):
        for x in (0, w - 1):
            if is_bg(px[x, y]):
                q.append((x, y)); seen[y * w + x] = 1

    cleared = 0
    while q:
        x, y = q.popleft()
        px[x, y] = (px[x, y][0], px[x, y][1], px[x, y][2], 0)
        cleared += 1
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = x + dx, y + dy
            if 0 <= nx < w and 0 <= ny < h and not seen[ny * w + nx] and is_bg(px[nx, ny]):
                seen[ny * w + nx] = 1
                q.append((nx, ny))

    im = im.crop(im.getbbox() or (0, 0, w, h))   # trim the empty margin
    im.save(dst)
    print(f"{src} -> {dst}  ({cleared} px cleared, cropped to {im.size[0]}x{im.size[1]})")


if __name__ == "__main__":
    if len(sys.argv) not in (3, 4):
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2],
         int(sys.argv[3]) if len(sys.argv) == 4 else TOLERANCE)
