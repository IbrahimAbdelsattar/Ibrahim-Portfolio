/**
 * Locale model for the bilingual site.
 *
 * English is the default and lives at the root (/about). Arabic mirrors every
 * route under /ar (/ar/about), so each language has its own shareable,
 * indexable URL and the locale is always derivable from the address alone.
 */
export type Locale = "en" | "ar";

export const DEFAULT_LOCALE: Locale = "en";
export const ARABIC_PREFIX = "/ar";

const AR_PREFIX_RE = /^\/ar(?=\/|$|\?|#)/;

export const localeFromPath = (pathname: string): Locale =>
  AR_PREFIX_RE.test(pathname) ? "ar" : "en";

export const dirFor = (locale: Locale): "rtl" | "ltr" => (locale === "ar" ? "rtl" : "ltr");

/** Removes the /ar prefix, returning the locale-neutral path ("/" for the home page). */
export const stripLocale = (path: string): string => {
  const stripped = path.replace(AR_PREFIX_RE, "");
  return stripped === "" || stripped.startsWith("?") || stripped.startsWith("#") ? `/${stripped}` : stripped;
};

/** Maps a locale-neutral path (which may carry ?query and #hash) into the given locale. */
export const localizePath = (path: string, locale: Locale): string => {
  const neutral = stripLocale(path);
  if (locale === DEFAULT_LOCALE) return neutral;
  const splitAt = neutral.search(/[?#]/);
  const pathname = splitAt === -1 ? neutral : neutral.slice(0, splitAt);
  const rest = splitAt === -1 ? "" : neutral.slice(splitAt);
  return `${ARABIC_PREFIX}${pathname === "/" ? "" : pathname}${rest}`;
};
