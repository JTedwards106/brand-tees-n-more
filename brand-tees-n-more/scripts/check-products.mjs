import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const productsPath = path.join(projectRoot, "src", "backend", "products.json");
const publicRoot = path.join(projectRoot, "public");
const validSize = /^(XXS|XS|S|M|L|XL|XXL|XXXL|\d{1,2}(\.5)?)$/;
const errors = [];
const warnings = [];

let products;
try {
  products = JSON.parse(await readFile(productsPath, "utf8"));
} catch (error) {
  console.error(`Invalid product JSON at ${path.relative(projectRoot, productsPath)}: ${error.message}`);
  process.exit(1);
}

if (!Array.isArray(products)) {
  console.error("Invalid product JSON: expected the top-level value to be an array.");
  process.exit(1);
}

async function checkImage(productId, field, src) {
  if (typeof src !== "string" || !src.startsWith("/")) {
    errors.push(`${productId}: ${field} must be a root-relative path starting with "/".`);
    return;
  }

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(src.slice(1));
  } catch {
    errors.push(`${productId}: ${field} contains invalid URL encoding: ${src}`);
    return;
  }

  const filePath = path.resolve(publicRoot, decodedPath);
  const relativePath = path.relative(publicRoot, filePath);
  if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    errors.push(`${productId}: ${field} points outside public/: ${src}`);
    return;
  }

  try {
    if (!(await stat(filePath)).isFile()) {
      errors.push(`${productId}: ${field} is not a file in public/: ${src}`);
    }
  } catch {
    errors.push(`${productId}: ${field} does not exist in public/: ${src}`);
  }
}

const seenIds = new Set();
for (const [index, product] of products.entries()) {
  const label = typeof product?.id === "string" ? product.id : `product at index ${index}`;

  if (typeof product?.id !== "string" || !/^[a-z0-9-]+$/.test(product.id)) {
    errors.push(`${label}: id must contain only lowercase letters, numbers, and hyphens.`);
  }
  if (seenIds.has(product?.id)) {
    errors.push(`${label}: duplicate product id.`);
  }
  seenIds.add(product?.id);

  if (typeof product?.price !== "number" || !Number.isFinite(product.price) || product.price <= 0) {
    errors.push(`${label}: price must be a positive number.`);
  }

  if (!Array.isArray(product?.sizes)) {
    errors.push(`${label}: sizes must be an array of supported size strings.`);
  } else {
    for (const size of product.sizes) {
      if (typeof size !== "string" || !validSize.test(size)) {
        errors.push(`${label}: invalid size "${size}"; use XXS through XXXL or a numeric size (optionally ending in .5).`);
      }
    }
    if (product.inStock === false && product.sizes.length > 0) {
      warnings.push(`${label}: inStock is false but sizes is not empty.`);
    }
    if (product.inStock === true && product.sizes.length === 0) {
      errors.push(`${label}: inStock is true but sizes is empty.`);
    }
  }

  await checkImage(label, "image", product?.image);
  if (product?.galleryImages !== undefined) {
    if (!Array.isArray(product.galleryImages)) {
      errors.push(`${label}: galleryImages must be an array when provided.`);
    } else {
      for (const [galleryIndex, image] of product.galleryImages.entries()) {
        await checkImage(label, `galleryImages[${galleryIndex}].src`, image?.src);
      }
    }
  }
}

for (const warning of warnings) console.warn(`Warning: ${warning}`);
if (errors.length > 0) {
  for (const error of errors) console.error(`Error: ${error}`);
  console.error(`Products check failed with ${errors.length} error(s) and ${warnings.length} warning(s).`);
  process.exitCode = 1;
} else {
  console.log(`Products check passed: ${products.length} products; ${warnings.length} warning(s).`);
}
