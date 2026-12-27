/**
 * Prefix internal paths with Astro's configured BASE_URL so links and assets
 * work identically on user sites (`/`) and GitHub Pages subpaths (`/<repo>/`).
 */
export function withBase(path: string): string {
  if (!path) return import.meta.env.BASE_URL || '/';
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;

  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;

  if (!base) return normalized;
  return `${base}${normalized}`;
}

export function isActivePath(currentPath: string, targetPath: string): boolean {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const stripBase = (p: string) => {
    const withoutBase = base && p.startsWith(base) ? p.slice(base.length) : p;
    return (withoutBase || '/').replace(/\/+$/, '') || '/';
  };

  const curr = stripBase(currentPath);
  const target = stripBase(targetPath);

  if (target === '/') return curr === '/';
  return curr === target || curr.startsWith(`${target}/`);
}
