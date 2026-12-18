/**
 * Prepends Astro's configured BASE_URL to internal routes so the site works
 * seamlessly both on GitHub Pages subpaths (e.g. /repo-name/) and on a custom
 * root domain (https://www.theupperlimbclinic.co.uk/).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}
