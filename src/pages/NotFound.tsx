import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Reveal from "@/components/Reveal";
import { useLocale } from "@/i18n/LocaleProvider";

const NotFound = () => {
  const { m, to } = useLocale();
  return (
  <section className="min-h-[65dvh] flex items-center justify-center px-4 py-20">
    <Reveal className="text-center max-w-lg">
      <p className="eyebrow mb-4">{m.notFound.eyebrow}</p>
      <h1 className="mb-5 text-7xl sm:text-8xl font-bold gradient-text">404</h1>
      <p className="mb-8 text-lg text-muted-foreground">{m.notFound.text}</p>
      <Link to={to("/projects")} className="inline-flex items-center gap-2 rounded-full px-6 py-3 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
        <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" /> {m.notFound.cta}
      </Link>
    </Reveal>
  </section>
  );
};

export default NotFound;
