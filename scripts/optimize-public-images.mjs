import { readdir, rename, stat } from "node:fs/promises";
import { join, extname } from "node:path";
import sharp from "sharp";

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await walk(path);
    } else if (entry.isFile() && /\.(png|jpe?g|webp|avif)$/i.test(entry.name)) {
      const info = await stat(path);
      if (info.size < 500 * 1024) continue;
      try {
        const input = await sharp(path).rotate();
        const extension = extname(path).toLowerCase();
        if (extension === ".png") {
          await input.png({ compressionLevel: 9, adaptiveFiltering: true, palette: true }).toFile(`${path}.optimized`);
        } else if (extension === ".jpg" || extension === ".jpeg") {
          await input.jpeg({ quality: 82, progressive: true, mozjpeg: true }).toFile(`${path}.optimized`);
        } else if (extension === ".webp") {
          await input.webp({ quality: 82, effort: 5 }).toFile(`${path}.optimized`);
        } else {
          await input.avif({ quality: 55, effort: 5 }).toFile(`${path}.optimized`);
        }
        await rename(`${path}.optimized`, path);
        console.log(path);
      } catch (error) {
        console.warn(`Skipped ${path}: ${error.message}`);
      }
    }
  }
}

await walk("public/images");
