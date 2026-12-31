import { TEXT_LINKS } from '../../../shared/internalLinks.js';

const SKIP = /^(?:a|h[1-6]|button|code|pre|figcaption|blockquote|th)$/;
const BLOCK = /^(?:p|li)$/;
const pathOf = (href) => String(href).split(/[?#]/)[0].replace(/\/+$/, '') || '/';

/*
  Adds links to our own pages inside running text: the first fitting phrase per page, at most one
  new link per paragraph and `max` per text. Never in headings, never twice to the same page, never
  to the page itself or to a page that is not public (yet). Links written by hand stay as they are.
*/
export function autoLink(html, { site, path = '', max = 6, used = new Set() } = {}) {
  const source = String(html ?? '');
  const open = new Set(site?.publicPaths ?? []);
  if (!source || !open.size) return source;
  // `used` is shared by all texts of one page.
  for (const to of [pathOf(path), ...[...source.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)].map((m) => pathOf(m[1]))]) used.add(to);
  const rules = TEXT_LINKS.filter(([, to]) => open.has(to) && !used.has(to));
  let skip = 0;
  let block = 0;
  let free = false; // the current paragraph has no link yet
  let added = 0;
  const parts = source.split(/(<[^>]+>)/);
  for (let i = 0; i < parts.length && added < max; i += 1) {
    const tag = /^<(\/?)([a-z][a-z0-9]*)/i.exec(parts[i]);
    if (tag) {
      const name = tag[2].toLowerCase();
      const step = tag[1] ? -1 : 1;
      if (SKIP.test(name)) {
        skip += step;
        if (name === 'a') free = false;
      }
      if (BLOCK.test(name)) {
        block += step;
        // A paragraph that already has a link by hand gets no second one.
        if (step > 0)
          free = !/<a\b/i.test(
            parts
              .slice(i, i + 40)
              .join('')
              .split(/<\/(?:p|li)>/i)[0],
          );
      }
      continue;
    }
    if (skip > 0 || block <= 0 || !free || !parts[i].trim()) continue;
    for (const [phrase, to] of rules) {
      if (used.has(to)) continue;
      const m = phrase.exec(parts[i]);
      if (!m) continue;
      parts[i] = `${parts[i].slice(0, m.index)}<a href="${to}">${m[0]}</a>${parts[i].slice(m.index + m[0].length)}`;
      used.add(to);
      added += 1;
      free = false;
      break;
    }
  }
  return parts.join('');
}
