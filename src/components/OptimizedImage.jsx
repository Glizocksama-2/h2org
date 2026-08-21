import React from 'react';

/**
 * OptimizedImage - Reusable responsive image component with modern format negotiation
 * Uses HTML5 <picture> for AVIF → WebP → PNG fallback chain
 * Includes CLS prevention (explicit dimensions), lazy loading, and LCP priority support
 */
export function OptimizedImage({
  src,
  avifSrc,
  webpSrc,
  alt = '',
  width,
  height,
  priority = false,
  className = '',
  sizes = '100vw',
  loading = priority ? 'eager' : 'lazy',
  fetchPriority = priority ? 'high' : 'auto',
  decoding = priority ? 'sync' : 'async',
  style = {},
  onLoad,
  onError,
  ...props
}) {
  // Generate aspect ratio style for CLS prevention
  const aspectRatioStyle = (width && height) ? {
    aspectRatio: `${width} / ${height}`,
  } : {};

  // Build class names
  const imgClassName = [
    'optimized-image',
    priority ? 'priority' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <picture className={`optimized-picture ${className}`}>
      {avifSrc && (
        <source
          type="image/avif"
          srcSet={avifSrc}
          sizes={sizes}
        />
      )}
      {webpSrc && (
        <source
          type="image/webp"
          srcSet={webpSrc}
          sizes={sizes}
        />
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
        sizes={sizes}
        className={imgClassName}
        style={{
          ...aspectRatioStyle,
          width: '100%',
          height: 'auto',
          display: 'block',
          ...style,
        }}
        onLoad={onLoad}
        onError={onError}
        {...props}
      />
      <style dangerouslySetInnerHTML={{ __html: `
        .optimized-picture {
          display: block;
          line-height: 0;
          position: relative;
        }
        .optimized-image {
          object-fit: cover;
          transition: opacity 0.3s ease;
        }
        .optimized-image[loading="lazy"] {
          opacity: 0;
        }
        .optimized-image.loaded {
          opacity: 1;
        }
        .optimized-picture::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, #e2e8f0 25%, #cbd5e1 50%, #e2e8f0 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
          border-radius: inherit;
        }
        .optimized-image.loaded + .optimized-picture::before,
        .optimized-image:not([loading="lazy"]) + .optimized-picture::before {
          display: none;
        }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .section-dark .optimized-picture::before {
          background: linear-gradient(90deg, #334155 25%, #475569 50%, #334155 75%);
          background-size: 200% 100%;
        }
      ` }} />
    </picture>
  );
}

export default OptimizedImage;