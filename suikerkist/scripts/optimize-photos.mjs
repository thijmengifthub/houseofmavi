/**
 * Zet originele foto's klaar als hoogwaardige bronbestanden in src/assets/photos.
 *
 * Er wordt bewust NIET hard gecomprimeerd: dit zijn de "masters". Astro maakt
 * bij de build zelf de lichte, responsive varianten (AVIF/WebP/JPEG) per
 * schermbreedte. Zo blijft de fotografie scherp op grote schermen en laadt een
 * telefoon toch alleen een klein bestand.
 *
 * Gebruik:  npm run optimize:photos -- <bronmap> [doelmap]
 *   bronmap  map met originele foto's (jpg/png/webp/tiff/heic)
 *   doelmap  standaard src/assets/photos
 */
import { readdir, mkdir, writeFile } from 'node:fs/promises';
import { extname, basename, join, resolve } from 'node:path';
import sharp from 'sharp';

const MAX_EDGE = 3200; // langste zijde in px (ruim genoeg voor retina-schermen)
const QUALITY = 90; // visueel verliesvrij

const [src, dest = 'src/assets/photos'] = process.argv.slice(2);
if (!src) {
  console.error('Gebruik: npm run optimize:photos -- <bronmap> [doelmap]');
  process.exit(1);
}

await mkdir(dest, { recursive: true });
const files = (await readdir(src)).filter((f) => /\.(jpe?g|png|webp|tiff?|heic)$/i.test(f));

for (const file of files) {
  const input = join(src, file);
  const meta = await sharp(input).metadata();
  const buf = await sharp(input)
    .rotate()
    .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: QUALITY, mozjpeg: true, progressive: true, chromaSubsampling: '4:4:4' })
    .toBuffer();
  const out = join(dest, basename(file, extname(file)) + '.jpg');
  await writeFile(out, buf);
  console.log(`${file.padEnd(40)} ${meta.width}×${meta.height}  ${(buf.length / 1024).toFixed(0)} KB  -> ${resolve(out)}`);
}
