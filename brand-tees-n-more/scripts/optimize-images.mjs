import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = path.join(projectRoot, "source-images", "BrandTeesandMore");
const outputRoot = path.join(projectRoot, "public", "images", "products");
const supportedExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);

function slug(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function findImages(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await findImages(fullPath)));
    } else if (supportedExtensions.has(path.extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }

  return files;
}

function getOutputNames(files) {
  const baseNames = new Map();
  for (const file of files) {
    const name = `${slug(path.parse(file).name)}.webp`;
    baseNames.set(name, (baseNames.get(name) ?? 0) + 1);
  }

  const usedNames = new Set();
  const outputNames = new Map();
  for (const file of files) {
    const baseName = `${slug(path.parse(file).name)}.webp`;
    const relativeDirectory = path.relative(sourceRoot, path.dirname(file));
    const prefix = slug(relativeDirectory.split(path.sep).join("-"));
    const candidateBase =
      baseNames.get(baseName) === 1 ? baseName : `${prefix}-${baseName}`;
    const extension = path.extname(candidateBase);
    const stem = candidateBase.slice(0, -extension.length);
    let outputName = candidateBase;
    let suffix = 2;

    while (usedNames.has(outputName)) {
      outputName = `${stem}-${suffix}${extension}`;
      suffix++;
    }

    usedNames.add(outputName);
    outputNames.set(file, outputName);
  }
  return outputNames;
}

function formatBytes(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

const files = (await findImages(sourceRoot)).sort();
await mkdir(outputRoot, { recursive: true });
const outputNames = getOutputNames(files);
const results = [];

for (const sourcePath of files) {
  const outputName = outputNames.get(sourcePath);
  const outputPath = path.join(outputRoot, outputName);
  const sourceStats = await stat(sourcePath);
  let outputStats;

  try {
    outputStats = await stat(outputPath);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  if (!outputStats || outputStats.mtimeMs <= sourceStats.mtimeMs) {
    await sharp(sourcePath)
      .rotate()
      .resize({
        width: 1200,
        height: 1200,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 80 })
      .toFile(outputPath);
    outputStats = await stat(outputPath);
  }

  results.push({
    "Original name": path.relative(sourceRoot, sourcePath),
    "New name": outputName,
    "Original size": formatBytes(sourceStats.size),
    "New size": formatBytes(outputStats.size),
  });
}

console.table(results);
