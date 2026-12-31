import { ArrowRight } from 'lucide-react';
import { CardThumbnail } from './CardThumbnail.jsx';
import { CardGallery, industryGallery, serviceGallery } from './CardGallery.jsx';
import { SmartLink } from './SmartLink.jsx';
import { useSite } from '../site.jsx';
import { isPublicLink } from '../../../../shared/publicVisibility.js';
import './related-content.css';

// Photos for the site's own pages (Meet our team, Our process…), served from /related/.
const PAGE_PHOTOS = {
  '/about': ['hero-studio-v2', 'Team working together around a table in a bright office'],
  '/who-we-are': ['hero-studio-team', 'Team meeting around a shared table with laptops and notes'],
  '/challenges': ['blog-usability-notes', 'Two colleagues reviewing notes and requirements together'],
  '/custom-solutions': ['case-study-logistics', 'A custom dashboard on screen in a logistics office'],
  '/expertise': ['capability-engineering', 'Reviewing a finished website on a large monitor'],
  '/free-consultation': ['cap-research-v2', 'Two people talking through a project in a meeting area'],
  '/free-website-audit': ['blog-accessibility-review', 'Developer testing a website on a laptop'],
  '/industries': ['case-study-fintech', 'Working on a laptop in an office overlooking the city'],
  '/packages': ['capability-research', 'Talking directly with a client over a laptop'],
  '/portfolio': ['case-fintech-v2', 'Going through a dashboard together on a laptop'],
  '/process': ['blog-design-critique', 'Designers reviewing page layouts pinned to a wall'],
  '/technology': ['cap-engineering-v2', 'Developers reviewing code and a mobile layout on a monitor'],
  '/solutions': ['hero-studio-v2', 'Team working together around a table in a bright office'],
};

// The picture that belongs to a page: article cover, project screenshot, service photo or page photo.
function pictureOf(site, { path, kind, title }) {
  const slug = path.split('/').pop();
  if (PAGE_PHOTOS[path]) return { photo: PAGE_PHOTOS[path] };
  if (path.startsWith('/services/')) return { gallery: serviceGallery(slug)?.slice(0, 1) };
  if (path.startsWith('/portfolio/')) {
    const project = site.projects?.find((p) => p.slug === slug);
    return { media: project?.cover, alt: project?.coverAlt };
  }
  if (kind === 'Industry') return { gallery: industryGallery(title)?.slice(0, 1) };
  return { media: site.articles?.find((a) => a.slug === slug)?.cover };
}

// Pages that close with the dark banner show the related pages above it (see PageSections), so the
// banner still runs into the footer.
export function closesWithBanner(page) {
  const last = (page?.sections ?? []).filter((s) => s.visible !== false).at(-1);
  return last?.type === 'cta_banner';
}

/* Links to pages that belong together: services, industries, guides and case studies. The list is
   put together on the server (shared/internalLinks.js and the related pages set in the admin). */
export function RelatedContent({ path }) {
  const site = useSite();
  const related = (site.relatedContent?.[path] || []).filter((item) => isPublicLink(site, item.path));
  if (!related.length) return null;
  return (
    <section className="page-container tts-content-section rlc" aria-labelledby="related-heading">
      <h2 id="related-heading" className="section-title">
        Related services, guides and projects
      </h2>
      <ul className="rlc-grid">
        {related.map((item) => {
          const picture = pictureOf(site, item);
          return (
            <li key={item.path}>
              <SmartLink to={item.path} className="rlc-card">
                <span className="rlc-media">
                  {picture.photo ? (
                    <div className="tts-card-thumbnail rlc-photo">
                      <img src={`/related/${picture.photo[0]}.webp`} alt={picture.photo[1]} width="720" height="537" loading="lazy" decoding="async" />
                    </div>
                  ) : picture.gallery?.length ? (
                    <CardGallery images={picture.gallery} alt={item.title} host=".rlc-card" />
                  ) : (
                    <CardThumbnail media={picture.media} alt={picture.alt} topic={`${item.title} ${item.kind}`} />
                  )}
                </span>
                <span className="rlc-body">
                  <small>{item.kind}</small>
                  <strong>{item.title}</strong>
                  <span className="rlc-more">
                    {item.kind === 'Guide / article' ? 'Read the guide' : 'Learn more'} <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </span>
              </SmartLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
