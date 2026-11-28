// Generates web-sized photos from the full-resolution originals.
//
//   npm run images
//
// Reads photos/originals/*.jpg (gitignored) and writes, for each photo:
//   public/photos/<name>-<width>.webp and .jpg   (widths up to the original's width)
// plus src/data/photos.json, which lists each photo's sizes and dimensions.
// The generated files are committed so the GitHub Actions build never needs the originals.

import { readdir, mkdir, writeFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const root = new URL("..", import.meta.url).pathname;
const originalsDir = join(root, "photos/originals");
const outDir = join(root, "public/photos");
const manifestPath = join(root, "src/data/photos.json");
const widths = [640, 1280, 2048];

await mkdir(outDir, { recursive: true });
await mkdir(join(root, "src/data"), { recursive: true });

const files = (await readdir(originalsDir)).filter((f) => /\.jpe?g$/i.test(f)).sort();
const manifest = {};

for (const file of files) {
  const name = basename(file, extname(file));
  const input = join(originalsDir, file);
  const meta = await sharp(input).metadata();
  // Keep orientation (EXIF) so portrait shots are not rotated.
  const base = sharp(input).rotate();
  const sizes = widths.filter((w) => w < meta.width).concat(Math.min(meta.width, widths.at(-1)));
  const unique = [...new Set(sizes)].sort((a, b) => a - b);

  for (const width of unique) {
    const pipeline = base.clone().resize({ width, withoutEnlargement: true });
    await pipeline.clone().webp({ quality: 80 }).toFile(join(outDir, `${name}-${width}.webp`));
    await pipeline.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(join(outDir, `${name}-${width}.jpg`));
  }

  const rotated = meta.orientation && meta.orientation >= 5;
  manifest[name] = {
    widths: unique,
    width: rotated ? meta.height : meta.width,
    height: rotated ? meta.width : meta.height,
  };
  console.log(`${name}: ${unique.join(", ")}px`);
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log(`wrote ${files.length} photos to public/photos and src/data/photos.json`);

// Social preview (Open Graph / Twitter): the home page's B&W profile, cropped to 1200x630.
const ogSource = join(originalsDir, "DSC09879_bw_landscape.jpg");
await sharp(ogSource)
  .rotate()
  .resize({ width: 1200, height: 630, fit: "cover", position: "attention" })
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile(join(root, "public/og.jpg"));
console.log("wrote public/og.jpg (1200x630)");
