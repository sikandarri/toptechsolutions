import { Picture } from './Picture.jsx';
import './photo-banner.css';

// The photo is cropped to the banner's height, so it is drawn wider than the banner itself.
const SIZES = '(min-width: 64rem) 94rem, 160vw';

/*
  Page title banner: a rounded card with a photo behind the text and a dark shade over it.
  `media` is a photo chosen in the admin. Without one the built-in `photo` is used:
  { wide, wideWidth, wideHeight, medium, mediumWidth, phone }, with an upright cut for phones.
  The photo is decorative, so it has no alternative text.
*/
export function PhotoBanner({ media, photo, className = '', children }) {
  return (
    <div className={`phb ${className}`}>
      {media ? (
        <Picture media={media} alt="" priority sizes={SIZES} className="phb-photo" />
      ) : (
        <picture className="phb-photo">
          <source media="(max-width: 47.99rem)" srcSet={photo.phone} />
          <img
            src={photo.wide}
            srcSet={`${photo.medium} ${photo.mediumWidth}w, ${photo.wide} ${photo.wideWidth}w`}
            sizes={SIZES}
            width={photo.wideWidth}
            height={photo.wideHeight}
            alt=""
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      )}
      <div className="phb-copy">{children}</div>
    </div>
  );
}
