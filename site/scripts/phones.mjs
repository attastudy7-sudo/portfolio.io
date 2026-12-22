// Phone-width captures of the live sites (390px layout viewport, scaled .75) -> cropped WebP, true phone proportion (~9:19.4).
import sharp from 'sharp';
const SRC = process.argv[2];
const crop = { left: 0, top: 6, width: 292, height: 628 };
const jobs = [['screenshot-1797884520551-23.jpg', 'm-sesa'], ['screenshot-1797884537778-24.jpg', 'm-motown'], ['screenshot-1797884547999-25.jpg', 'm-henna'], ['screenshot-1797884558007-26.jpg', 'm-cepecom']];
for (const [file, out] of jobs) {
  const info = await sharp(`${SRC}/${file}`).extract(crop).webp({ quality: 80 }).toFile(`public/img/${out}.webp`);
  console.log(out, `${info.width}x${info.height}`, Math.round(info.size / 1024) + ' KB');
}
