// Shrinks heavy photos in public/ to at most 1600px and about 300 KB.
// WebP/AVIF files are rewritten in place. PNG/JPEG photos get a .webp copy and the
// references in src/ are updated. Safe to run again: files under the limit are skipped.
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join } from "node:path";
import sharp from "sharp";

const LIMIT = 300 * 1024;
const PNG_JPEG_LIMIT = 200 * 1024;
const CONCURRENCY = 4;
const attempts = [
  { width: 1600, quality: 78 },
  { width: 1600, quality: 68 },
  { width: 1400, quality: 62 },
  { width: 1200, quality: 58 },
];

async function listFiles(directory, pattern) {
  const entries = await readdir(directory, { withFileTypes: true, recursive: true });
  return entries
    .filter((entry) => entry.isFile() && pattern.test(entry.name))
    .map((entry) => join(entry.parentPath, entry.name));
}

async function shrink(source, format) {
  let output;
  for (const { width, quality } of attempts) {
    const image = sharp(source).rotate().resize({ width, height: width, fit: "inside", withoutEnlargement: true });
    output = await (format === "avif" ? image.avif({ quality: quality - 18 }) : image.webp({ quality })).toBuffer();
    if (output.length <= LIMIT) break;
  }
  return output;
}

const sourceFiles = new Map();
for (const file of [...(await listFiles("src", /\.(tsx?|jsx?|css)$/)), "next.config.ts"]) {
  sourceFiles.set(file, await readFile(file, "utf8"));
}
const isReferenced = (url) => [...sourceFiles.values()].some((text) => text.includes(url));

const images = [
  ...(await listFiles("public/images", /\.(png|jpe?g|webp|avif)$/i)),
  ...(await listFiles("public/hero-images", /\.(png|jpe?g|webp|avif)$/i)),
].filter((file) => !file.includes(join("images", "social")));

const renames = [];
let before = 0;
let after = 0;

async function handle(file) {
  const { size } = await stat(file);
  const extension = extname(file).toLowerCase();
  const inPlace = extension === ".webp" || extension === ".avif";
  if (size <= (inPlace ? LIMIT : PNG_JPEG_LIMIT)) return;

  const url = file.replaceAll("\\", "/").replace(/^public/, "");
  if (!inPlace && !isReferenced(url)) return;

  const source = await readFile(file);
  const output = await shrink(source, extension === ".avif" ? "avif" : "webp");
  if (output.length >= size * 0.95) return;

  let target = file;
  if (!inPlace) {
    target = `${file.slice(0, -extension.length)}.webp`;
    if (existsSync(target)) target = `${file.slice(0, -extension.length)}-photo.webp`;
    renames.push([url, target.replaceAll("\\", "/").replace(/^public/, "")]);
  }
  await writeFile(target, output);
  before += size;
  after += output.length;
}

const queue = [...images];
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (queue.length) {
    const file = queue.shift();
    try {
      await handle(file);
    } catch (error) {
      console.warn(`Skipped ${file}: ${error.message}`);
    }
  }
}));

for (const [file, original] of sourceFiles) {
  const updated = renames.reduce((text, [from, to]) => text.replaceAll(from, to), original);
  if (updated !== original) await writeFile(file, updated);
}

console.log(`${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB, ${renames.length} photos converted to WebP`);
