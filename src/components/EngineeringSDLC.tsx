import { ClipboardList, Network, Code2, TestTube2, Rocket, ShieldCheck, Bot, Cpu, User, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import SkillBadge from "@/components/SkillBadge";
import { useLocale } from "@/i18n/LocaleProvider";
import { useProfile } from "@/i18n/content";

/** One icon per SDLC phase, in the order the phases appear in the profile data. */
export const sdlcIcons: LucideIcon[] = [ClipboardList, Network, Code2, TestTube2, Rocket, ShieldCheck];

/** About-page section: how Ibrahim runs the whole SDLC with AI models and agents. */
const EngineeringSDLC = () => {
  const { m } = useLocale();
  const { engineering } = useProfile();
  return (
  <section className="mb-12 sm:mb-20" aria-labelledby="sdlc-heading">
    <Reveal className="text-center mb-8 sm:mb-12">
      <h2 id="sdlc-heading" className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
        {m.sdlc.titleLead} <span className="gradient-text">{m.sdlc.titleAccent}</span>
      </h2>
      <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">{engineering.summary}</p>
    </Reveal>

    <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
      {engineering.sdlc.map((step, index) => {
        const Icon = sdlcIcons[index] ?? Code2;
        return (
          <li key={step.phase} className="h-full list-none">
            <Reveal delay={index * 0.05} className="card-surface h-full rounded-2xl">
              <div className="glass-card hover-glow rounded-2xl p-5 sm:p-6 h-full">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-base sm:text-lg leading-snug">
                    <span className="text-primary me-1">{index + 1}.</span>
                    {step.phase}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.detail}</p>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>

    <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
      <Reveal className="h-full">
        <div className="card-surface h-full rounded-2xl">
          <div className="glass-card rounded-2xl p-5 sm:p-6 h-full">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-primary" /> {m.sdlc.aiModels}
            </h3>
            <div className="flex flex-wrap gap-2">
              {engineering.aiModels.map((model, index) => (
                <SkillBadge key={model} name={model} index={index} />
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.05} className="h-full">
        <div className="card-surface h-full rounded-2xl">
          <div className="glass-card rounded-2xl p-5 sm:p-6 h-full">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Bot className="w-5 h-5 text-primary" /> {m.sdlc.agents}
            </h3>
            <ul className="space-y-3 text-sm">
              {engineering.agents.map((agent) => (
                <li key={agent.kind} className="text-muted-foreground">
                  <strong className="text-foreground">{agent.kind}:</strong> {agent.detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="h-full">
        <div className="card-surface h-full rounded-2xl">
          <div className="glass-card rounded-2xl p-5 sm:p-6 h-full">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-primary" /> {m.sdlc.solo}
            </h3>
            <ul className="space-y-3 text-sm">
              {engineering.soloDelivery.map((item) => (
                <li key={item} className="flex gap-2 text-muted-foreground">
                  <span className="text-primary">✔</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
  );
};

export default EngineeringSDLC;
