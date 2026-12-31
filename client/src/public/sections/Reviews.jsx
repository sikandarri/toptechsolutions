import { ArrowUpRight, Star } from 'lucide-react';
import { useSite } from '../site.jsx';
import { SocialLogo } from '../ui/BrandLogo.jsx';
import './reviews.css';

const NAMES = { fiverr: 'Fiverr', upwork: 'Upwork' };
const MIN_CARDS = 8; // enough cards to fill a wide screen before the row repeats

function Card({ review, hidden }) {
  const platform = NAMES[review.platform] ? review.platform : 'fiverr';
  const stars = Math.min(5, Math.max(1, Number(review.stars) || 5));
  const body = (
    <>
      <span className="rvw-top">
        <span className={`rvw-logo is-${platform}`} aria-hidden="true">
          <SocialLogo platform={platform} size={18} />
        </span>
        <span className="rvw-who">
          <strong>{review.name || `${NAMES[platform]} client`}</strong>
          {review.place ? <small>{review.place}</small> : null}
        </span>
        <span className="rvw-stars" role="img" aria-label={`${stars} out of 5 stars`}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Star key={n} size={14} aria-hidden="true" className={n <= stars ? 'is-on' : ''} />
          ))}
        </span>
      </span>
      <span className="rvw-text">{review.text}</span>
      {review.url ? (
        <span className="rvw-more">
          Read it on {NAMES[platform]} <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      ) : (
        <span className="rvw-more is-plain">From {NAMES[platform]}</span>
      )}
    </>
  );
  return review.url ? (
    <a href={review.url} target="_blank" rel="noopener noreferrer" className="rvw-card" tabIndex={hidden ? -1 : undefined}>
      {body}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <div className="rvw-card">{body}</div>
  );
}

/* One endless bar: a single strip that holds the cards twice and moves by exactly one copy. */
function Row({ reviews, direction }) {
  const set = Array.from({ length: Math.ceil(MIN_CARDS / reviews.length) }, () => reviews).flat();
  return (
    <div className={`rvw-row is-${direction}`}>
      <div className="rvw-strip" style={{ animationDuration: `${set.length * 7}s` }}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy ? 'true' : undefined}>
            {set.map((r, i) => (
              <li key={i} aria-hidden={!copy && i >= reviews.length ? 'true' : undefined}>
                <Card review={r} hidden={copy > 0 || i >= reviews.length} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/* Client reviews from Fiverr and Upwork in two moving bars: the upper one runs from left to right,
   the lower one from right to left. Reviews and links come from the admin; without a review the
   section is not shown. A review without its own link opens the profile from Social links. */
export function Reviews({ id, data = {} }) {
  const { social = [] } = useSite();
  const all = (data.items || []).filter((r) => String(r.text || '').trim()).map((r) => ({ ...r, url: r.url || social.find((s) => s.platform === r.platform)?.url || '' }));
  if (!all.length) return null;
  const upper = all.length < 4 ? all : all.filter((_, i) => i % 2 === 0);
  const lower = all.length < 4 ? [...all].reverse() : all.filter((_, i) => i % 2 === 1);
  return (
    <section id={id} className="rvw" aria-label={data.heading || 'Client reviews from Fiverr and Upwork'}>
      {data.heading ? <h2 className="page-container section-title rvw-title">{data.heading}</h2> : null}
      <Row reviews={upper} direction="right" />
      <Row reviews={lower} direction="left" />
    </section>
  );
}
