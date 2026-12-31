// Responsive image from a resolved media object: AVIF + WebP sources with srcset,
// explicit width/height (no layout shift) and lazy loading unless it is the LCP image.
export function Picture({ media, alt, sizes = '100vw', priority = false, className, imgClassName, hidden = false }) {
  if (!media) return null;
  return (
    <picture className={className} aria-hidden={hidden ? 'true' : undefined}>
      {media.sources.map((s) => (
        <source key={s.type} type={s.type} srcSet={s.srcset} sizes={sizes} />
      ))}
      <img
        src={media.url}
        width={media.width}
        height={media.height}
        alt={alt ?? media.alt ?? ''}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        className={imgClassName}
      />
    </picture>
  );
}
