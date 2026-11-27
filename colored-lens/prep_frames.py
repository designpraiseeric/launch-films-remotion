"""Recreate public/frames from the app's frames folder: 1.5x Lanczos upscale + light unsharp, plus a greyscale copy of pal-select.
usage: python prep_frames.py /path/to/colored_lens/app/frames"""
import sys, glob, os
from PIL import Image, ImageFilter, ImageOps
src = sys.argv[1]; os.makedirs('public/frames', exist_ok=True)
for f in glob.glob(os.path.join(src, '*.jpg')):
    im = Image.open(f).convert('RGB'); w, h = im.size
    im.resize((int(w*1.5), int(h*1.5)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.6, percent=45, threshold=2)).save('public/frames/' + os.path.basename(f), quality=93)
ImageOps.grayscale(Image.open('public/frames/pal-select.jpg')).convert('RGB').save('public/frames/pal-select-grey.jpg', quality=93)
