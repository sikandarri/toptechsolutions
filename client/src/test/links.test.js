import { describe, expect, it } from 'vitest';
import { autoLink } from '../../../server/src/lib/autolink.js';
import { buildRelatedContent } from '../../../shared/serviceArchitecture.js';
import { LINK_LABELS, RELATED_LIMIT, RELATED_PAGES } from '../../../shared/internalLinks.js';
import { PAGE_SEO, PROJECT_SEO, SERVICE_SEO } from '../../../database/seeds/seo-content.js';
import { buildHead, headTags } from '../../../shared/seo.js';

const site = { publicPaths: ['/services/seo-services', '/ecommerce-website-development', '/services/custom-software-development'] };
const links = (html) => [...html.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)].map((m) => [m[1], m[2]]);

describe('links inside texts', () => {
  it('links the first fitting words, once per page and once per paragraph', () => {
    const out = autoLink('<p>An online store needs technical SEO.</p><p>Good SEO services help.</p><p>Another online store.</p>', { site, path: '/blog' });
    expect(links(out)).toEqual([
      ['/ecommerce-website-development', 'online store'],
      ['/services/seo-services', 'SEO services'],
    ]);
  });
  it('leaves headings, existing links, the page itself and unpublished pages alone', () => {
    const html =
      '<h2>Custom software</h2><p>Read <a href="/contact">our custom software page</a>, custom software again.</p><p>Technical SEO on <strong>your</strong> site and mobile apps.</p>';
    expect(autoLink(html, { site, path: '/services/seo-services' })).toBe(html);
  });
  it('stops at the limit', () => {
    expect(links(autoLink('<p>online store</p><p>technical SEO</p><p>custom software</p>', { site, max: 2 }))).toHaveLength(2);
  });
});

describe('link plan', () => {
  const all = [...new Set([...Object.keys(RELATED_PAGES), ...Object.values(RELATED_PAGES).flat()])];
  it('knows every page it links to and never links a page to itself', () => {
    const known = new Set([...Object.keys(RELATED_PAGES), '/packages']);
    expect(all.filter((p) => !known.has(p))).toEqual([]);
    for (const [from, list] of Object.entries(RELATED_PAGES)) {
      expect(list, from).not.toContain(from);
      expect(new Set(list).size, from).toBe(list.length);
    }
  });
  it('gives every page at least two links in, and shows only public pages', () => {
    const targets = Object.fromEntries(all.map((p) => [p, { title: p, kind: 'Related page' }]));
    const plan = { pages: RELATED_PAGES, labels: LINK_LABELS, limit: RELATED_LIMIT };
    const related = buildRelatedContent([], targets, {}, plan);
    const incoming = (path) => Object.values(related).filter((list) => list.some((x) => x.path === path)).length;
    // Contact and consultation are linked from the menu and every banner.
    expect(all.filter((p) => !['/contact', '/blog', '/guides', '/about'].includes(p) && incoming(p) < 2)).toEqual([]);
    delete targets['/technology'];
    expect(JSON.stringify(buildRelatedContent([], targets, {}, plan))).not.toContain('/technology"');
  });
});

describe('search texts', () => {
  const texts = [...Object.values(SERVICE_SEO), ...Object.values(PAGE_SEO), ...Object.values(PROJECT_SEO)];
  it('have a unique title and description in the length search engines show', () => {
    const titles = texts.map((t) => t[0]).filter(Boolean);
    const descriptions = texts.map((t) => t[1]).filter(Boolean);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    expect(titles.filter((t) => t.length > 63)).toEqual([]);
    expect(descriptions.filter((d) => d.length < 130 || d.length > 160)).toEqual([]);
  });
  it('reach the page head as keywords and picture text', () => {
    const service = { title: 'SEO', slug: 'seo-services', metaKeywords: ['technical SEO', 'SEO audit'], image: { url: '/a.webp' }, imageAlt: 'A dashboard' };
    const tags = headTags(buildHead({ site: { brand: { name: 'T' }, seo: { baseUrl: 'https://e.test' } }, route: { kind: 'service', service }, path: '/services/seo-services' }));
    const value = (key) => tags.find((t) => (t.attrs.name || t.attrs.property) === key)?.attrs.content;
    expect(value('keywords')).toBe('technical SEO, SEO audit');
    expect(value('og:image:alt')).toBe('A dashboard');
  });
});
