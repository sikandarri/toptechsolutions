import { ArrowRight } from 'lucide-react';
import { CardThumbnail } from './CardThumbnail.jsx';
import { CardGallery, industryGallery, serviceGallery } from './CardGallery.jsx';
import { SmartLink } from './SmartLink.jsx';
import { useSite } from '../site.jsx';
import { isPublicLink } from '../../../../shared/publicVisibility.js';
import './related-content.css';

// The picture that belongs to a page: article cover, project screenshot or service photo.
function pictureOf(site, { path, kind, title }) {
  const slug = path.split('/').pop();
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
                  {picture.gallery?.length ? (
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
