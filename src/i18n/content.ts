import { useMemo } from "react";
import { ibrahimProfile } from "@/data/profile";
import { projects } from "@/data/projects";
import { certifications } from "@/data/certifications";
import type { Project, ProjectCategory, ProjectStatus } from "@/data/types";
import type { Locale } from "./locale";
import { useLocale } from "./LocaleProvider";
import { isolateDeep, isolateLatin } from "./bidi";
import { profileAr } from "./ar/profile";
import { architectureLabelsAr, categoryLabelsAr, projectsAr, roleLabelsAr, statusLabelsAr } from "./ar/projects";
import { certificationIssuersAr, certificationTitlesAr } from "./ar/certifications";

/**
 * Locale-aware access to the site's data files. English data stays the single
 * source of truth for structure (ids, URLs, images, technology lists); other
 * locales overlay only the human-readable text.
 */

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : T extends object
      ? { readonly [K in keyof T]: Widen<T[K]> }
      : T;

export type Profile = Widen<typeof ibrahimProfile>;
export type Certification = (typeof certifications)[number];

// Links and addresses are used as hrefs, so they must stay free of bidi marks.
const arabicProfile = isolateDeep(profileAr, ["email", "github", "linkedin", "kaggle", "portfolio"]);

export const profileFor = (locale: Locale): Profile => (locale === "ar" ? arabicProfile : ibrahimProfile);

/** Overlays the Arabic text of one project; missing translations fall back to English. */
const localizeProject = (project: Project): Project => {
  const text = projectsAr[project.id];
  if (!text) return project;
  const pick = <T,>(translated: T[] | undefined, original: T[] | undefined) =>
    translated && original && translated.length === original.length ? translated : original;
  return isolateDeep({
    ...project,
    tagline: text.tagline,
    description: text.description ?? (project.description === project.tagline ? text.tagline : project.description),
    problem: text.problem ?? project.problem,
    highlights: pick(text.highlights, project.highlights) ?? [],
    notes: pick(text.notes, project.notes),
    relatedRepos: project.relatedRepos?.map((repo, index) => ({
      ...repo,
      // "role" is skipped by isolateDeep below (it is the project's job title), so isolate here.
      role: isolateLatin(text.relatedRepos?.[index] ?? repo.role),
    })),
  }, URL_FIELDS);
};

/** Project fields that hold machine-readable values rather than display text. */
const URL_FIELDS = ["id", "repository", "sourceKind", "upstreamUrl", "category", "status", "tier", "year",
  "githubUrl", "liveUrl", "image", "images", "slug", "url", "technologies", "architecture", "role"];

const arabicProjects = projects.map(localizeProject);

export const projectsFor = (locale: Locale): Project[] => (locale === "ar" ? arabicProjects : projects);

const arabicCertifications: Certification[] = certifications.map((certification) => ({
  ...certification,
  title: isolateLatin(certificationTitlesAr[certification.title] ?? certification.title),
  issuer: isolateLatin(certificationIssuersAr[certification.issuer] ?? certification.issuer),
}));

export const certificationsFor = (locale: Locale): Certification[] =>
  locale === "ar" ? arabicCertifications : certifications;

export const categoryLabel = (category: ProjectCategory, locale: Locale): string =>
  locale === "ar" ? isolateLatin(categoryLabelsAr[category] ?? category) : category;

export const statusLabel = (status: ProjectStatus, locale: Locale): string =>
  locale === "ar" ? isolateLatin(statusLabelsAr[status] ?? status) : status;

export const projectRoleLabel = (role: string, locale: Locale): string =>
  locale === "ar" ? isolateLatin(roleLabelsAr[role] ?? role) : role;

export const architectureLabel = (item: string, locale: Locale): string =>
  locale === "ar" ? isolateLatin(architectureLabelsAr[item] ?? item) : item;

export const useProfile = (): Profile => profileFor(useLocale().locale);

export const useProjects = (): Project[] => {
  const { locale } = useLocale();
  return useMemo(() => projectsFor(locale), [locale]);
};

export const useCertifications = (): Certification[] => {
  const { locale } = useLocale();
  return useMemo(() => certificationsFor(locale), [locale]);
};
