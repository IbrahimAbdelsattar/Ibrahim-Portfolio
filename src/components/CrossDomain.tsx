import { Cloud, GitBranch, ShieldCheck, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import { useLocale } from "@/i18n/LocaleProvider";
import { useProfile } from "@/i18n/content";

/** One icon per area, in the order the areas appear in the profile data. */
const areaIcons: LucideIcon[] = [Cloud, GitBranch, ShieldCheck];

/** About-page section: the areas around the code that Ibrahim handles himself. */
const CrossDomain = () => {
  const { m } = useLocale();
  const ibrahimProfile = useProfile();
  return (
  <section className="mb-12 sm:mb-20" aria-labelledby="cross-domain-heading">
    <Reveal className="text-center mb-8 sm:mb-12">
      <h2 id="cross-domain-heading" className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
        {m.crossDomain.titleLead} <span className="gradient-text">{m.crossDomain.titleAccent}</span>
      </h2>
      <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
        {m.crossDomain.intro}
      </p>
    </Reveal>

    <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
      {ibrahimProfile.crossDomain.map((domain, index) => {
        const Icon = areaIcons[index] ?? ShieldCheck;
        return (
          <Reveal key={domain.area} delay={index * 0.05} className="card-surface h-full rounded-2xl">
            <div className="glass-card hover-glow rounded-2xl p-5 sm:p-6 h-full">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground text-lg">{domain.area}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{domain.summary}</p>
              <ul className="list-disc list-outside ps-5 space-y-2 text-sm text-muted-foreground">
                {domain.evidence.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        );
      })}
    </div>
  </section>
  );
};

export default CrossDomain;
