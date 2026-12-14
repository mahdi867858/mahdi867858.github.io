export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefixes root-relative static asset paths (such as `/assets/...` or CV PDFs)
 * with `NEXT_PUBLIC_BASE_PATH` so deployments on GitHub Pages project subpaths
 * (e.g. `https://mahdi867858.github.io/<repo>/`) resolve assets reliably.
 */
export function assetPath(path: string): string {
  if (!path) return path;
  if (/^(https?:|data:|blob:|mailto:|tel:|#)/i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return BASE_PATH ? `${BASE_PATH}${normalized}` : normalized;
}
