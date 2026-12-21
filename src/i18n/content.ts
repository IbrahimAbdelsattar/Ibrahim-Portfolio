import { useMemo } from "react";
import { ibrahimProfile } from "@/data/profile";
import { projects } from "@/data/projects";
import { certifications } from "@/data/certifications";
import type { Project, ProjectCategory, ProjectStatus } from "@/data/types";
import type { Locale } from "./locale";
import { useLocale } from "./LocaleProvider";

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

export const profileFor = (_locale: Locale): Profile => ibrahimProfile;

export const projectsFor = (_locale: Locale): Project[] => projects;

export const certificationsFor = (_locale: Locale): Certification[] => certifications;

export const categoryLabel = (category: ProjectCategory, _locale: Locale): string => category;

export const statusLabel = (status: ProjectStatus, _locale: Locale): string => status;

export const projectRoleLabel = (role: string, _locale: Locale): string => role;

export const architectureLabel = (item: string, _locale: Locale): string => item;

export const useProfile = (): Profile => profileFor(useLocale().locale);

export const useProjects = (): Project[] => {
  const { locale } = useLocale();
  return useMemo(() => projectsFor(locale), [locale]);
};

export const useCertifications = (): Certification[] => {
  const { locale } = useLocale();
  return useMemo(() => certificationsFor(locale), [locale]);
};
