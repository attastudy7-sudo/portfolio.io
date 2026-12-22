// Desktop captures of the live sites (1440px layout viewport, scaled .7) -> WebP at one fixed 1008x624 (~1.615:1) so every browser window fits identically.
import sharp from 'sharp';
const SRC = process.argv[2];
const crop = { left: 0, top: 6, width: 1008, height: 624 };
const jobs = [['screenshot-1797884702662-27.jpg', 'sesa'], ['screenshot-1797884778353-32.jpg', 'motown'], ['screenshot-1797884732083-29.jpg', 'henna'], ['screenshot-1797884743886-30.jpg', 'cepecom']];
for (const [file, out] of jobs) {
  const info = await sharp(`${SRC}/${file}`).extract(crop).webp({ quality: 80 }).toFile(`public/img/${out}.webp`);
  console.log(out, `${info.width}x${info.height}`, Math.round(info.size / 1024) + ' KB');
}
