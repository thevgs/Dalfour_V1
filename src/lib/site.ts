export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || "https://cream.ae";
}

export function absoluteUrl(path: string) {
  const base = getSiteUrl().replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
