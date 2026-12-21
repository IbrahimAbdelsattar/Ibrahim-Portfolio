import { useReducedMotionPreference } from "@/hooks/use-reduced-motion";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Fragment, lazy, Suspense, useLayoutEffect } from "react";
import { MotionConfig, motion } from "framer-motion";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { LocaleProvider, useLocale } from "./i18n/LocaleProvider";
import { ARABIC_PREFIX } from "./i18n/locale";

const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Certifications = lazy(() => import("./pages/Certifications"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const SITE_URL = "https://www.ibrahim-abdelsattar.cloud";
const pageTitleKeys = ["about", "projects", "certifications", "contact"] as const;

const PageRoutes = () => {
  const location = useLocation();
  const { m, neutralPath } = useLocale();
  const reducedMotion = useReducedMotionPreference();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = `${SITE_URL}${location.pathname}`;
    if (neutralPath.startsWith("/projects/")) return;
    const section = neutralPath.split("/")[1];
    const key = pageTitleKeys.find((candidate) => candidate === section);
    document.title = !section
      ? m.meta.homeTitle
      : `${key ? m.meta.pageTitles[key] : m.meta.pageTitles.notFound}${m.meta.titleSuffix}`;
  }, [location.pathname, neutralPath, m]);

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
