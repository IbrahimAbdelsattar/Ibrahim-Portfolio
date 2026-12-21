import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github, Lock, Layers, Cpu, Database, Boxes, Plug, User } from "lucide-react";
import ProjectCover from "@/components/project/ProjectCover";
import TechBadge from "@/components/project/TechBadge";
import ProjectStatusBadge from "@/components/project/ProjectStatusBadge";
import ProjectCard from "@/components/ProjectCard";
import type { ProjectArchitecture } from "@/data/types";
import Reveal from "@/components/Reveal";
import { useLocale } from "@/i18n/LocaleProvider";
import { stripIsolates } from "@/i18n/bidi";
import { architectureLabel, categoryLabel, projectRoleLabel, useProjects } from "@/i18n/content";

const ARCHITECTURE_SECTIONS: {
  key: keyof ProjectArchitecture;
  icon: typeof Layers;
}[] = [
  { key: "frontend", icon: Layers },
  { key: "backend", icon: Boxes },
  { key: "ai", icon: Cpu },
  { key: "database", icon: Database },
  { key: "infrastructure", icon: Boxes },
  { key: "integrations", icon: Plug },
];

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { m, locale, to } = useLocale();
  const t = m.projectDetail;
  const projects = useProjects();
  const project = slug ? projects.find((candidate) => candidate.id === slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [slug]);

  // Per-project document metadata so each case study is independently
  // discoverable and linkable.
  useEffect(() => {
    if (!project) {
      document.title = stripIsolates(`${t.notFoundTitle}${m.meta.titleSuffix}`);
      return;
    }
    document.title = stripIsolates(`${project.title}${m.meta.titleSuffix}`);
    const meta = document.querySelector('meta[name="description"]');
    const previous = meta?.getAttribute("content") ?? null;
    meta?.setAttribute("content", stripIsolates(project.tagline));
    return () => {
      if (previous !== null) meta?.setAttribute("content", previous);
    };
  }, [project, t, m]);

  if (!project) {
    return (
      <>
        <div className="container mx-auto px-4 lg:px-8 py-24 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">{t.notFoundTitle}</h1>
          <p className="text-muted-foreground mb-8">
            {t.notFoundText}
          </p>
          <Link
            to={to("/projects")}
            className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 font-medium bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" /> {t.backToAll}
          </Link>
        </div>
      </>
    );
  }

  const architecture = project.architecture ?? {};
  const relatedProjects = projects.filter((candidate) => candidate.id !== project.id &&
    (project.relatedRepos?.some((repo) => repo.slug === candidate.repository) ||
      candidate.category === project.category)).slice(0, 3);

  return (
    <>
      <article className="py-10 sm:py-16 overflow-x-clip">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <Link
            to={to("/projects")}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
            {t.allProjects}
          </Link>

          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <ProjectStatusBadge status={project.status} />
              <span className="text-xs font-medium text-primary/80">{categoryLabel(project.category, locale)}</span>
              <span className="text-xs text-muted-foreground">{project.year}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              {project.title}
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
              {project.tagline}
            </p>
            <p className="font-mono text-xs text-muted-foreground mt-4 break-all"><bdi dir="ltr">{project.repository}</bdi></p>

            <div className="flex flex-wrap gap-3 mt-6">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  {t.liveProduct}
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 font-medium border border-primary/40 text-primary hover:bg-primary/10 transition-all"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  {t.sourceCode}
                </a>
              )}
              {project.sourcePrivate && (
                <span className="inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 font-medium border border-border text-muted-foreground">
                  <Lock className="w-4 h-4" aria-hidden="true" />
                  {t.sourcePrivate}
                </span>
              )}
            </div>
          </header>

          {project.upstreamUrl && <Reveal>
            <section className="glass-card rounded-2xl p-5 mb-8">
              <h2 className="text-sm font-semibold mb-2">{t.upstreamTitle}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">{t.upstreamText}</p>
              <a href={project.upstreamUrl} target="_blank" rel="noopener noreferrer" dir="ltr" className="inline-flex items-center gap-2 text-sm text-primary hover:underline break-all">
                {project.upstreamUrl.replace("https://github.com/", "")} <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </section>
          </Reveal>}

          <Reveal>
            <div className="glass-card rounded-3xl overflow-hidden mb-10">
              <ProjectCover
                src={project.image}
                alt={project.title}
                className="h-56 sm:h-72 w-full"
              />
            </div>
          </Reveal>

          {project.role && (
            <Reveal>
              <div className="flex items-center gap-3 glass-card rounded-2xl px-5 py-4 mb-10">
                <User className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                <p className="text-sm text-muted-foreground">
                  <span className="text-foreground font-medium">{t.role} </span>
                  {projectRoleLabel(project.role, locale)}
                </p>
              </div>
            </Reveal>
          )}

          {project.problem && (
            <Reveal>
              <section className="mb-10">
                <h2 className="text-xl font-bold text-foreground mb-3">{t.problem}</h2>
                <p className="text-muted-foreground leading-relaxed">{project.problem}</p>
              </section>
            </Reveal>
          )}

          <Reveal>
            <section className="mb-10">
              <h2 className="text-xl font-bold text-foreground mb-3">{t.overview}</h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                {project.description}
              </p>
            </section>
          </Reveal>

          {project.highlights.length > 0 && (
            <Reveal>
              <section className="mb-10">
                <h2 className="text-xl font-bold text-foreground mb-4">{t.capabilities}</h2>
                <ul className="space-y-3">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      />
                      <span className="text-muted-foreground leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}

          {Object.keys(architecture).length > 0 && (
            <Reveal>
              <section className="mb-10">
                <h2 className="text-xl font-bold text-foreground mb-4">{t.architecture}</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {ARCHITECTURE_SECTIONS.map(({ key, icon: Icon }) => {
                    const items = architecture[key];
                    if (!items?.length) return null;
                    return (
                      <div key={key} className="glass-card rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <Icon className="w-4 h-4 text-primary" aria-hidden="true" />
                          <h3 className="text-sm font-semibold text-foreground">{t.architectureSections[key]}</h3>
                        </div>
                        <ul className="space-y-1.5">
                          {items.map((item) => (
                            <li
                              key={item}
                              className="text-sm text-muted-foreground before:content-['·'] before:me-2 before:text-primary"
                            >
                              {architectureLabel(item, locale)}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </section>
            </Reveal>
          )}

          <Reveal>
            <section className="mb-10">
              <h2 className="text-xl font-bold text-foreground mb-4">{t.technology}</h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <TechBadge key={tech} tech={tech} />
                ))}
              </div>
            </section>
          </Reveal>

          {project.relatedRepos && project.relatedRepos.length > 0 && (
            <Reveal>
              <section className="mb-10">
                <h2 className="text-xl font-bold text-foreground mb-4">{t.relatedRepos}</h2>
                <ul className="space-y-2">
                  {project.relatedRepos.map((repo) => (
                    <li
                      key={repo.slug}
                      className="glass-card rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground break-words">
                          <bdi dir="ltr">{repo.slug}</bdi>
                        </p>
                        <p className="text-xs text-muted-foreground">{repo.role}</p>
                      </div>
                      {repo.url ? (
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                        >
                          <Github className="w-3.5 h-3.5" aria-hidden="true" />
                          {t.view}
                        </a>
                      ) : (
                        <span className="shrink-0 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          {t.private}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}

          <nav className="flex flex-wrap justify-between items-center gap-4 pt-8 border-t border-border/40">
            <Link
              to={to("/projects")}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
              {t.backToAll}
            </Link>
            <Link
              to={to("/contact")}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              {t.contactCta}
            </Link>
          </nav>

          {project.notes?.length > 0 && <Reveal className="mt-10">
            <section className="glass-card rounded-2xl p-5 sm:p-6">
              <h2 className="text-lg font-semibold mb-3">{t.notes}</h2>
              <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed">{project.notes.map((note) => <li key={note}>{note}</li>)}</ul>
            </section>
          </Reveal>}

          {relatedProjects.length > 0 && <section className="mt-16">
            <h2 className="text-2xl font-semibold tracking-tight mb-6">{t.keepExploring}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{relatedProjects.map((related, index) => <ProjectCard key={related.id} {...related} index={index} />)}</div>
          </section>}
        </div>
      </article>
    </>
  );
};

export default ProjectDetail;
