/**
 * The eleven pictures of the ʿilm page (lib/ilm.ts `pic`), one per science, 4:3.
 *
 *   node tools/ilm-pictures/export.mjs <folder of graded 1600x1200 PNGs named <science>.png>
 *
 * Writes src/assets/ilm/<science>.jpg (the master, q93) and public/ilm-portraits/<science>-{800,1200,1600}.webp.
 * The lecture portraits they come from (src/assets/lectures/edited, public/lecture-portraits) stay
 * untouched.
 *
 * How the graded PNGs were made (2026-12-09):
 * 1. Crop the lecture master (1600x900) to the 4:3 box below: the framing phones showed in mockup G
 *    (object-fit cover plus its CSS zoom), now baked in so no breakpoint can bring the centre's logo
 *    back into frame. Each box was checked by eye for the logo and for him looking himself.
 * 2. Upscayl, remacri-4x, `-t 128` (the default tile gives black output on this Iris Xe).
 * 3. Downscale to 1600x1200 (Lanczos).
 * 4. PhotoCraft (photocraft-cli run): image.adjustments.curves {points [[0,0],[64,58],[192,198],[255,255]]},
 *    image.adjustments.vibrance {vibrance 8}, filter.sharpen.smartSharpen {amount 60, radius 0.8, reduceNoise 20}.
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

/* science: [lecture master, crop box x0, y0, x1, y1 on its 1600x900] */
export const PICKS = {
  quran: ['quran-12', 325, 25, 1248, 717],
  aqidah: ['opening', 312, 34, 1139, 654],
  hadith: ['companions', 338, 25, 1262, 717],
  mustalah: ['quran-4', 298, 25, 1221, 717],
  jarh: ['brief', 300, 36, 1100, 636],
  fiqh: ['quran-10', 290, 41, 1040, 603],
  usul: ['quran-8', 312, 34, 1139, 654],
  qawaid: ['quran-5', 312, 34, 1139, 654],
  sirah: ['sira-wide', 338, 25, 1262, 717],
  adab: ['hisn', 325, 25, 1248, 717],
  arabic: ['talk-JsRAJ7MiamA', 420, 25, 1343, 717],
};

const graded = process.argv[2];
if (!graded) throw new Error('Usage: node tools/ilm-pictures/export.mjs <graded folder>');
await mkdir('src/assets/ilm', { recursive: true });
await mkdir('public/ilm-portraits', { recursive: true });
for (const name of Object.keys(PICKS)) {
  const master = await sharp(path.join(graded, `${name}.png`)).resize(1600, 1200, { fit: 'cover' }).toBuffer();
  await sharp(master).jpeg({ quality: 93, mozjpeg: true }).toFile(`src/assets/ilm/${name}.jpg`);
  for (const w of [800, 1200, 1600]) {
    await sharp(master).resize(w, null, { kernel: 'lanczos3' }).webp({ quality: 86, smartSubsample: true }).toFile(`public/ilm-portraits/${name}-${w}.webp`);
  }
  console.log(`${name}: master + 800/1200/1600 webp`);
}
