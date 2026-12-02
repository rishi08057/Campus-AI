import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const RASTER_EXTS = new Set([".png", ".jpg", ".jpeg"]);
const SIZE_THRESHOLD_BYTES = 150 * 1024;

async function collectFiles(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }

  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(fullPath)));
    } else if (entry.isFile() && RASTER_EXTS.has(path.extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }
  return files;
}

function formatKb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function optimizeImage(filePath) {
  const info = await stat(filePath);
  const relPath = path.relative(process.cwd(), filePath);

  if (info.size <= SIZE_THRESHOLD_BYTES) {
    console.log(`[skip] ${relPath} (${formatKb(info.size)} <= 150 KB)`);
    return;
  }

  const parsed = path.parse(filePath);
  const webpPath = path.join(parsed.dir, `${parsed.name}.webp`);
  const avifPath = path.join(parsed.dir, `${parsed.name}.avif`);

  await sharp(filePath).webp({ quality: 82 }).toFile(webpPath);
  await sharp(filePath).avif({ quality: 58 }).toFile(avifPath);

  const webpInfo = await stat(webpPath);
  const avifInfo = await stat(avifPath);

  console.log(
    `[optimized] ${relPath}: ${formatKb(info.size)} -> WebP ${formatKb(webpInfo.size)}, AVIF ${formatKb(avifInfo.size)}`
  );
}

async function main() {
  const files = await collectFiles(PUBLIC_DIR);
  if (files.length === 0) {
    console.log("No PNG/JPG raster assets found in public/. Nothing to optimize yet.");
    return;
  }

  console.log(`Scanning ${files.length} raster image(s) in public/...`);
  for (const file of files) {
    await optimizeImage(file);
  }
}

main().catch((err) => {
  console.error("Image optimization failed:", err);
  process.exit(1);
});
