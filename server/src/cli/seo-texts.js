import { query, queryOne } from '../db.js';
import { MEDIA_ALTS, PAGE_SEO, PROJECT_SEO, SERVICE_SEO } from '../../../database/seeds/seo-content.js';

// Starter titles that are replaced; any other title was written in the admin and stays.
const OLD_TITLES = [
  'Blog — Software Development Insights | TopTechSolutions',
  'Our Expertise | TopTechSolutions',
  'Website Design & Development for Every Industry | TopTechSolutions',
  'Free Consultation — Website, Software & Digital Marketing | TopTechSolutions',
  'Free Website Audit — Instant Check + Expert Review | TopTechSolutions',
];

// Fills in search titles, descriptions and picture texts. A title is only written where none was
// set; a description only where it is missing or has a length that search engines cut or skip
// (under 130 or over 160 characters); a picture text only where it is missing or just a title.
export async function writeSeoTexts(conn) {
  const done = { services: 0, pages: 0, projects: 0, pictures: 0 };
  const badLength = (column) => `(CHAR_LENGTH(${column}) < 130 OR CHAR_LENGTH(${column}) > 160)`;

  for (const [slug, [title, description, alt]] of Object.entries(SERVICE_SEO)) {
    const result = await query(
      `UPDATE services SET meta_title = IF(meta_title = '', ?, meta_title), meta_description = IF(${badLength('meta_description')}, ?, meta_description),
         image_alt = IF(image_alt = '', ?, image_alt), updated_at = updated_at WHERE slug = ?`,
      [title, description, alt, slug],
      conn,
    );
    done.services += result.affectedRows;
  }

  for (const [slug, [title, description]] of Object.entries(PAGE_SEO)) {
    const page = await queryOne('SELECT id, meta_title, meta_description FROM pages WHERE slug = ? FOR UPDATE', [slug], conn);
    if (!page) continue;
    const newTitle = title && (!page.meta_title || OLD_TITLES.includes(page.meta_title)) ? title : page.meta_title;
    const length = page.meta_description.length;
    const newDescription = description && (length < 130 || length > 160) ? description : page.meta_description;
    if (newTitle === page.meta_title && newDescription === page.meta_description) continue;
    await query('UPDATE pages SET meta_title = ?, meta_description = ?, seo_updated_at = UTC_TIMESTAMP() WHERE id = ?', [newTitle, newDescription, page.id], conn);
    done.pages += 1;
  }

  // Finished case studies may now appear in search results.
  for (const [slug, [title, description, alt]] of Object.entries(PROJECT_SEO)) {
    const result = await query(
      `UPDATE projects SET noindex = 0, meta_title = IF(meta_title = '', ?, meta_title), meta_description = IF(meta_description = '', ?, meta_description),
         summary = IF(summary = '' OR summary = category, ?, summary), cover_alt = IF(CHAR_LENGTH(cover_alt) < 10 AND ? <> '', ?, cover_alt)
       WHERE slug = ? AND status = 'published'`,
      [title, description, description.replace(/^Case study: (.)/, (_, c) => c.toUpperCase()), alt, alt, slug],
      conn,
    );
    done.projects += result.affectedRows;
  }

  for (const [part, alt] of Object.entries(MEDIA_ALTS)) {
    const result = await query('UPDATE media_assets SET alt_text = ? WHERE storage_key LIKE ? AND CHAR_LENGTH(alt_text) < 62', [alt, `%${part}%`], conn);
    done.pictures += result.affectedRows;
  }
  return done;
}
