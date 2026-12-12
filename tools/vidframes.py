"""把视频抽成「联系表」供看图分析（仅作美术参考，帧图不进作品、不发布）。

用法：
  python tools/vidframes.py <品牌> "<YouTube 链接 或 ytsearch1:关键词>" [--every 3] [--max 600] [--start 0]
输出：docs/brand/_frames/<品牌>/<视频id>/sheet_00.jpg …（每张 4x4=16 帧，帧上印时间码）+ meta.json
"""
import argparse, json, os, subprocess, sys, glob, shutil
import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageFont

FF = 'F:/dev/ffmpeg/ffmpeg.exe' if os.path.exists('F:/dev/ffmpeg/ffmpeg.exe') else imageio_ffmpeg.get_ffmpeg_exe()
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

ap = argparse.ArgumentParser()
ap.add_argument('brand')
ap.add_argument('src')
ap.add_argument('--every', type=float, default=3.0, help='每隔几秒取一帧')
ap.add_argument('--max', type=float, default=600, help='最多处理多少秒')
ap.add_argument('--start', type=float, default=0)
a = ap.parse_args()

info = json.loads(subprocess.check_output(['yt-dlp', '--no-warnings', '-J', '--no-playlist', a.src if not a.src.startswith('ytsearch') else a.src], text=True, encoding='utf-8'))
if info.get('_type') == 'playlist':
    info = info['entries'][0]
vid = info['id']
out = os.path.join(ROOT, 'docs', 'brand', '_frames', a.brand, vid)
os.makedirs(out, exist_ok=True)
os.makedirs('F:/_vtmp', exist_ok=True)
tmp = f'F:/_vtmp/{vid}.mp4'
if not os.path.exists(tmp):
    subprocess.check_call(['yt-dlp', '--no-warnings', '-f', 'bv*[height<=480][ext=mp4]/b[height<=480]/worst', '-o', tmp,
                           '--download-sections', f'*{a.start}-{a.start + a.max}', '--force-keyframes-at-cuts',
                           '--ffmpeg-location', FF, info['webpage_url']])
fdir = f'F:/_vtmp/{vid}_f'
os.makedirs(fdir, exist_ok=True)
subprocess.check_call([FF, '-loglevel', 'error', '-y', '-i', tmp, '-vf', f'fps=1/{a.every},scale=320:-2', os.path.join(fdir, 'f_%04d.jpg')])
frames = sorted(glob.glob(os.path.join(fdir, 'f_*.jpg')))
try:
    font = ImageFont.truetype('C:/Windows/Fonts/consola.ttf', 14)
except Exception:
    font = ImageFont.load_default()
sheets = []
for si in range(0, len(frames), 16):
    group = frames[si:si + 16]
    w, h = Image.open(group[0]).size
    sheet = Image.new('RGB', (w * 4, h * 4), (0, 0, 0))
    for k, f in enumerate(group):
        im = Image.open(f)
        d = ImageDraw.Draw(im)
        t = a.start + (si + k) * a.every
        label = f'{int(t // 60):02d}:{int(t % 60):02d}'
        d.rectangle([0, 0, 50, 17], fill=(0, 0, 0))
        d.text((3, 1), label, fill=(255, 255, 0), font=font)
        sheet.paste(im, ((k % 4) * w, (k // 4) * h))
    p = os.path.join(out, f'sheet_{si // 16:02d}.jpg')
    sheet.save(p, quality=82)
    sheets.append(os.path.relpath(p, ROOT))
shutil.rmtree(fdir, ignore_errors=True)
os.remove(tmp)
meta = {'id': vid, 'title': info.get('title'), 'url': info.get('webpage_url'), 'channel': info.get('channel'),
        'duration': info.get('duration'), 'start': a.start, 'every': a.every, 'sheets': sheets}
json.dump(meta, open(os.path.join(out, 'meta.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(json.dumps(meta, ensure_ascii=False))
