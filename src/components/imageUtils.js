/**
 * Helper to generate optimized image paths from base path
 * Usage: const paths = getOptimizedPaths('/optimized-images/hero');
 * Returns { avifSrc: '/optimized-images/hero.avif', webpSrc: '/optimized-images/hero.webp', src: '/optimized-images/hero.png' }
 */
export function getOptimizedPaths(basePath) {
  const base = basePath.replace(/\.(png|jpg|jpeg|webp|avif)$/i, '');
  return {
    avifSrc: `${base}.avif`,
    webpSrc: `${base}.webp`,
    src: `${base}.png`, // fallback
  };
}