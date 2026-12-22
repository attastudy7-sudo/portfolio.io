// Image pipeline: source screenshots -> compressed WebP with descriptive names.
import sharp from 'sharp';
const map = {
  'BUILD A FULL STACK WEBSITE.jpeg': 'sesa.webp',
  'WEB SCRAPING .jpeg': 'motown.webp',
  'WEB DESIGN.jpeg': 'henna.webp',
  'CEPECOM-screenshot.jpeg': 'cepecom.webp',
};
for (const [src, out] of Object.entries(map)) {
  const info = await sharp(`../Images/${src}`).resize({ width: 720, withoutEnlargement: true }).webp({ quality: 72 }).toFile(`public/img/${out}`);
  console.log(out, info.width + 'x' + info.height, Math.round(info.size / 1024) + ' KB');
}
// Portrait: transparent cut-out. Source lives outside the repo for now (see README), output committed in public/img/portrait.webp.
