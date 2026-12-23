import { useReducedMotionPreference } from "@/hooks/use-reduced-motion";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Fragment, Suspense, useLayoutEffect } from "react";
import { lazyWithReload } from "./lib/chunkReload";
import { MotionConfig, motion } from "framer-motion";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { LocaleProvider, useLocale } from "./i18n/LocaleProvider";
import { ARABIC_PREFIX, localizePath } from "./i18n/locale";
import { stripIsolates } from "./i18n/bidi";

const About = lazyWithReload(() => import("./pages/About"));
const Projects = lazyWithReload(() => import("./pages/Projects"));
const ProjectDetail = lazyWithReload(() => import("./pages/ProjectDetail"));
const Certifications = lazyWithReload(() => import("./pages/Certifications"));
const Contact = lazyWithReload(() => import("./pages/Contact"));
const NotFound = lazyWithReload(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const SITE_URL = "https://www.ibrahim-abdelsattar.cloud";
const pageTitleKeys = ["about", "projects", "certifications", "contact"] as const;

/** Points search engines at both language versions of the current page. */
const setAlternateLinks = (neutralPath: string) => {
  for (const hreflang of ["en", "ar", "x-default"] as const) {
    let link = document.head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${hreflang}"]`);
    if (!link) {
      link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = hreflang;
      document.head.appendChild(link);
    }
    link.href = `${SITE_URL}${localizePath(neutralPath, hreflang === "ar" ? "ar" : "en")}`;
  }
};

const PageRoutes = () => {
  const location = useLocation();
  const { m, locale, neutralPath } = useLocale();
  const reducedMotion = useReducedMotionPreference();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = `${SITE_URL}${location.pathname}`;
    setAlternateLinks(neutralPath);
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", locale === "ar" ? "ar_EG" : "en_US");
    if (neutralPath.startsWith("/projects/")) return;
    document.querySelector('meta[name="description"]')?.setAttribute("content", stripIsolates(m.meta.description));
    const section = neutralPath.split("/")[1];
    const key = pageTitleKeys.find((candidate) => candidate === section);
    document.title = stripIsolates(!section
      ? m.meta.homeTitle
      : `${key ? m.meta.pageTitles[key] : m.meta.pageTitles.notFound}${m.meta.titleSuffix}`);
  }, [location.pathname, neutralPath, locale, m]);

  return <Layout>
      <motion.div key={location.pathname} initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}>
        <Suspense fallback={<div className="container mx-auto px-4 py-24 min-h-[65vh]" role="status" aria-label={m.meta.loadingPage}><div className="h-3 w-28 rounded-full bg-primary/20 mb-8" /><div className="h-12 w-2/3 max-w-lg rounded-2xl bg-muted/40 mb-5" /><div className="h-4 w-1/2 rounded-full bg-muted/30" /></div>}>
          <Routes location={location}>
            {/* Every page exists twice: English at the root, Arabic under /ar. */}
            {["", ARABIC_PREFIX].map((prefix) => <Fragment key={prefix || "en"}>
              <Route path={prefix || "/"} element={<Home />} /><Route path={`${prefix}/about`} element={<About />} />
              <Route path={`${prefix}/projects`} element={<Projects />} /><Route path={`${prefix}/projects/:slug`} element={<ProjectDetail />} />
              <Route path={`${prefix}/certifications`} element={<Certifications />} /><Route path={`${prefix}/contact`} element={<Contact />} />
            </Fragment>)}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </motion.div>
  </Layout>;
};

const App = () => {
  const reducedMotion = useReducedMotionPreference();
  return (
  <MotionConfig reducedMotion={reducedMotion ? "always" : "never"}>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <LocaleProvider>
          <PageRoutes />
        </LocaleProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </MotionConfig>
  );
};

export default App;
