// GitHub Pages redirects directory requests without a trailing slash.
export function directoryHref(path: string | undefined) {
  return !path || path.endsWith("/") ? path : `${path}/`;
}
