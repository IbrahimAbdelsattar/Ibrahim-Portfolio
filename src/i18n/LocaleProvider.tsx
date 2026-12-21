import { createContext, useContext, useLayoutEffect, useMemo, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { dirFor, localeFromPath, localizePath, stripLocale, type Locale } from "./locale";
import { messages, type Messages } from "./messages";

interface LocaleContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  /** UI copy for the active locale. */
  m: Messages;
  /** Localizes an internal, locale-neutral path such as "/projects". */
  to: (path: string) => string;
  /** The current page's locale-neutral path, e.g. "/projects/dawrly". */
  neutralPath: string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

/** Derives the locale from the URL and keeps <html lang/dir> in sync with it. */
export const LocaleProvider = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);
  const dir = dirFor(locale);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = dir;
  }, [locale, dir]);

  const value = useMemo<LocaleContextValue>(() => ({
    locale,
    dir,
    m: messages[locale],
    to: (path: string) => localizePath(path, locale),
    neutralPath: stripLocale(pathname),
  }), [locale, dir, pathname]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
};

export const useLocale = (): LocaleContextValue => {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocale must be used inside <LocaleProvider>");
  return value;
};
