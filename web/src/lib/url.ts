/**
 * Prefix an internal path with the site's base path.
 * withBase("/blog/") gives "/aasanchez/blog/" on GitHub Pages and "/blog/" on a custom domain.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
