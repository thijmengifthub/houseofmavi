/**
 * Comprimeert bronfoto's naar JPEG van maximaal 300 KB, met de hoogst
 * mogelijke kwaliteit (binary search op de mozjpeg-quality).
 *
 * Gebruik:  npm run optimize:photos -- <bronmap> [doelmap]
 *   bronmap  map met originele foto's (jpg/png/webp/tiff)
 *   doelmap  standaard src/assets/photos
 *
 * Astro maakt hier bij de build automatisch responsive AVIF/WebP-varianten van.
 */
import { readdir, mkdir, writeFile } from 'node:fs/promises';
import { extname, basename, join, resolve } from 'node:path';
import sharp from 'sharp';

const MAX_BYTES = 300 * 1024;
const MAX_EDGE = 2000; // langste zijde in px

const [src, dest = 'src/assets/photos'] = process.argv.slice(2);
if (!src) {
  console.error('Gebruik: npm run optimize:photos -- <bronmap> [doelmap]');
  process.exit(1);
}

const encode = (input, quality) =>
  sharp(input)
    .rotate()
    .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality, mozjpeg: true, progressive: true, chromaSubsampling: '4:4:4' })
    .toBuffer();

await mkdir(dest, { recursive: true });
const files = (await readdir(src)).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f));

for (const file of files) {
  const input = join(src, file);
  let lo = 40, hi = 92, best = null, bestQ = 0;
  while (lo <= hi) {
    const q = Math.floor((lo + hi) / 2);
    const buf = await encode(input, q);
    if (buf.length <= MAX_BYTES) { best = buf; bestQ = q; lo = q + 1; } else { hi = q - 1; }
  }
  if (!best) {
    // Zelfs q40 is te groot: val terug op 4:2:0 subsampling.
    best = await sharp(input).rotate()
      .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 70, mozjpeg: true, progressive: true }).toBuffer();
    bestQ = 70;
  }
  const out = join(dest, basename(file, extname(file)) + '.jpg');
  await writeFile(out, best);
  console.log(`${file.padEnd(40)} q${bestQ}  ${(best.length / 1024).toFixed(0)} KB  -> ${resolve(out)}`);
}
