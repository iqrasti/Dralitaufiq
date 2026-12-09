/** Build ILM-only graded portraits from the existing lecture-portrait exports.
 * Run from the repository root: node tools/lecture-pictures/export-ilm.mjs
 * The original shared portraits remain unchanged.
 */
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const names = ['quran-12', 'opening', 'companions', 'quran-4', 'brief', 'quran-10', 'quran-8', 'quran-5', 'sira-wide', 'hisn', 'talk-JsRAJ7MiamA'];
await mkdir('public/ilm-portraits', { recursive: true });
for (const name of names) {
  const source = `public/lecture-portraits/${name}-1600.webp`;
  for (const width of [480, 960, 1600]) {
    await sharp(source)
      .resize({ width, withoutEnlargement: true })
      .modulate({ saturation: 1.04 })
      .linear(1.025, -2)
      .sharpen({ sigma: 0.7, m1: 0.5, m2: 1 })
      .webp({ quality: 90 })
      .toFile(`public/ilm-portraits/${name}-${width}.webp`);
  }
}
