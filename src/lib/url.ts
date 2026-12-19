/**
 * Prefix a site path such as "/images/portrait.svg" with the base path from
 * astro.config.mjs, so it works when the site is served from a sub-path.
 * Full URLs (https://...) are returned unchanged.
 */
export function withBase(path: string): string {
  if (/^[a-z]+:\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}
