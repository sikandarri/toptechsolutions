import { publicDestination, sameOriginPath } from '../../../shared/serviceArchitecture.js';
import sanitizeHtmlLib from 'sanitize-html';
import { safeUrl, sanitizeContent as sanitizeContentShared } from '../../../shared/sections.js';

// Restricted rich text: structure and emphasis, simple tables, and figures whose image comes
// from this site (/blog-images/ or the media library). No scripts, styles, iframes or handlers.
const SITE_IMAGE = /^\/(blog-images|media)\/[a-z0-9][a-z0-9/._-]*\.(webp|avif|png|jpe?g)$/i;
const RICH_OPTIONS = {
  allowedTags: [
    'p',
    'br',
    'strong',
    'b',
    'em',
    'i',
    'u',
    'h2',
    'h3',
    'h4',
    'ul',
    'ol',
    'li',
    'a',
    'blockquote',
    'figure',
    'figcaption',
    'img',
    'table',
    'caption',
    'thead',
    'tbody',
    'tr',
    'th',
    'td',
  ],
  allowedAttributes: { a: ['href', 'target', 'rel'], img: ['src', 'alt', 'width', 'height', 'loading', 'decoding'], th: ['scope'], blockquote: ['class'] },
  allowedClasses: { blockquote: ['quick-answer', 'tip'] },
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  transformTags: {
    b: 'strong',
    i: 'em',
    div: 'p',
    h1: 'h2',
    a: (tagName, attribs) => {
      const href = safeUrl(attribs.href);
      // An unsafe address is dropped; the text stays as a link-less anchor.
      if (!href) return { tagName: 'a', attribs: {} };
      const external = /^https?:\/\//i.test(href);
      return { tagName: 'a', attribs: external ? { href, target: '_blank', rel: 'noopener noreferrer' } : { href } };
    },
  },
  exclusiveFilter: (frame) =>
    (frame.tag === 'p' && !frame.text.trim() && !frame.mediaChildren?.length) || (frame.tag === 'img' && !SITE_IMAGE.test(String(frame.attribs?.src || ''))),
};

export function sanitizeRichText(html) {
  return sanitizeHtmlLib(String(html ?? ''), RICH_OPTIONS).trim();
}

// Public HTML only: keep stored editor text intact and revalidate each destination.
export function publicRichText(html, site) {
  return sanitizeHtmlLib(String(html ?? ''), {
    ...RICH_OPTIONS,
    transformTags: {
      ...RICH_OPTIONS.transformTags,
      a: (tagName, attribs) => {
        const original = sameOriginPath(safeUrl(attribs.href), site?.seo?.baseUrl);
        const href = publicDestination(original, site?.publicRedirects, site?.seo?.baseUrl);
        // A link to one of our own pages that is not public (for example an article that is
        // scheduled for later) stays plain text until the page is there. Downloads, anchors and
        // static files are kept exactly as they were authored.
        const own = /^\/(?!\/)[^.]*$/.test(String(href).split(/[?#]/)[0]) && !/^\/(?:media|assets|admin|api)(?:\/|$)/.test(href);
        if (!href || (own && Array.isArray(site?.publicPaths) && !site.publicPaths.includes(href.split(/[?#]/)[0].replace(/\/+$/, '') || '/')))
          return { tagName: 'a', attribs: {} };
        return RICH_OPTIONS.transformTags.a(tagName, { ...attribs, href });
      },
    },
  })
    .replace(/<a>([\s\S]*?)<\/a>/g, '$1')
    .trim();
}

export function plainText(value, max = 500) {
  return sanitizeHtmlLib(String(value ?? ''), { allowedTags: [], allowedAttributes: {} })
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max);
}

export function sanitizeContent(content) {
  return sanitizeContentShared(content, { sanitizeHtml: sanitizeRichText });
}

export { safeUrl };
