#!/usr/bin/env node
/**
 * Build-time image optimization script for h2org
 * Converts PNG assets to AVIF, WebP, and compressed PNG formats
 * Uses sharp for high-performance image processing
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';
import crypto from 'crypto';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');

const INPUT_DIRS = [
  path.join(PROJECT_ROOT, 'src', 'assets', 'images'),
  path.join(PROJECT_ROOT, 'mockup_old', 'images'),
];

const OUTPUT_DIR = path.join(PROJECT_ROOT, 'public', 'optimized-images');

const OPTIONS = {
  avif: { quality: 65, effort: 4 },
  webp: { quality: 75, effort: 4 },
  png: { compressionLevel: 9, quality: 80 },
  resizeVariants: [640, 1280], // Responsive width breakpoints
};

/**
 * Compute MD5 hash of file for change detection
 */
function getFileHash(filePath) {
  const buffer = fs.readFileSync(filePath);
  return crypto.createHash('md5').update(buffer).format('hex');
}

/**
 * Ensure directory exists
 */
function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

/**
 * Convert a single image to all formats and sizes
 */
async function convertSingleImage(filePath, options) {
  const fileName = path.basename(filePath);
  const ext = path.extname(fileName).toLowerCase();
  const baseName = path.basename(fileName, ext);

  if (ext !== '.png' && ext !== '.jpg' && ext !== '.jpeg') {
    return { file: fileName, skipped: true, reason: 'Unsupported format' };
  }

  const results = {
    file: fileName,
    originalSize: fs.statSync(filePath).size,
    outputs: [],
  };

  const image = sharp(filePath);
  const metadata = await image.metadata();
  const { width: originalWidth, height: originalHeight } = metadata;

  // Generate AVIF
  const avifPath = path.join(OUTPUT_DIR, `${baseName}.avif`);
  await image
    .clone()
    .avif({ quality: options.avif.quality, effort: options.avif.effort })
    .toFile(avifPath);
  results.outputs.push({
    format: 'avif',
    path: avifPath,
    size: fs.statSync(avifPath).size,
  });

  // Generate WebP
  const webpPath = path.join(OUTPUT_DIR, `${baseName}.webp`);
  await image
    .clone()
    .webp({ quality: options.webp.quality, effort: options.webp.effort })
    .toFile(webpPath);
  results.outputs.push({
    format: 'webp',
    path: webpPath,
    size: fs.statSync(webpPath).size,
  });

  // Generate optimized PNG (fallback)
  const pngPath = path.join(OUTPUT_DIR, `${baseName}.png`);
  await image
    .clone()
    .png({ compressionLevel: options.png.compressionLevel, quality: options.png.quality })
    .toFile(pngPath);
  results.outputs.push({
    format: 'png',
    path: pngPath,
    size: fs.statSync(pngPath).size,
  });

  // Generate responsive variants (WebP only for size)
  if (options.resizeVariants) {
    for (const targetWidth of options.resizeVariants) {
      if (targetWidth < originalWidth) {
        const variantPath = path.join(OUTPUT_DIR, `${baseName}-${targetWidth}w.webp`);
        await image
          .clone()
          .resize(targetWidth)
          .webp({ quality: options.webp.quality, effort: options.webp.effort })
          .toFile(variantPath);
        results.outputs.push({
          format: 'webp',
          variant: `${targetWidth}w`,
          path: variantPath,
          size: fs.statSync(variantPath).size,
        });
      }
    }
  }

  return results;
}

/**
 * Process a directory of images
 */
async function processImageDirectory(inputDir, options) {
  if (!fs.existsSync(inputDir)) {
    console.log(`Directory not found: ${inputDir}`);
    return [];
  }

  const files = fs.readdirSync(inputDir)
    .filter(f => f.match(/\.(png|jpg|jpeg)$/i))
    .map(f => path.join(inputDir, f));

  console.log(`\nProcessing ${files.length} images in ${inputDir}...`);

  const results = [];
  for (const file of files) {
    try {
      const result = await convertSingleImage(file, options);
      results.push(result);
      if (result.skipped) {
        console.log(`  ⏭  ${result.file}: ${result.reason}`);
      } else {
        const best = result.outputs.reduce((a, b) => a.size < b.size ? a : b);
        const reduction = ((result.originalSize - best.size) / result.originalSize * 100).toFixed(1);
        console.log(`  ✓  ${result.file}: ${(result.originalSize / 1024).toFixed(1)}KB → ${(best.size / 1024).toFixed(1)}KB (${reduction}% smaller, best: ${best.format})`);
      }
    } catch (err) {
      console.error(`  ✗  ${path.basename(file)}: ${err.message}`);
      results.push({ file: path.basename(file), error: err.message });
    }
  }

  return results;
}

/**
 * Main execution
 */
async function main() {
  console.log('🖼️  h2org Image Optimization Script');
  console.log('=====================================');

  ensureDir(OUTPUT_DIR);

  let allResults = [];
  for (const inputDir of INPUT_DIRS) {
    const results = await processImageDirectory(inputDir, OPTIONS);
    allResults = allResults.concat(results);
  }

  // Summary
  const successful = allResults.filter(r => !r.skipped && !r.error);
  const totalOriginal = successful.reduce((sum, r) => sum + r.originalSize, 0);
  const totalOptimized = successful.reduce((sum, r) => {
    const best = r.outputs.reduce((a, b) => a.size < b.size ? a : b);
    return sum + best.size;
  }, 0);
  const overallReduction = ((totalOriginal - totalOptimized) / totalOriginal * 100).toFixed(1);

  console.log('\n=====================================');
  console.log('📊  Summary');
  console.log('=====================================');
  console.log(`Total images processed: ${successful.length}`);
  console.log(`Original total size:    ${(totalOriginal / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Optimized total size:   ${(totalOptimized / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Overall reduction:      ${overallReduction}%`);
  console.log(`\nOutput directory: ${OUTPUT_DIR}`);
  console.log('✅  Optimization complete!');
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});