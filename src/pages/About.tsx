import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Target, Code2, Sparkles, Cpu, Layers, Terminal, Cloud, ShieldCheck } from "lucide-react";
import SkillBadge from "@/components/SkillBadge";
import AnimatedTabs, { AnimatedTabPanel } from "@/components/AnimatedTabs";
import Reveal from "@/components/Reveal";
import EngineeringSDLC from "@/components/EngineeringSDLC";
import CrossDomain from "@/components/CrossDomain";
import { useLocale } from "@/i18n/LocaleProvider";
import { useProfile } from "@/i18n/content";

// Engineering areas lead; programming languages are listed last on purpose.
const skillGroups = [
  { value: "cloud", icon: Cloud, items: ["Docker", "Dokploy", "Traefik", "GitHub Actions CI/CD", "Vercel", "Google Cloud (GKE, Cloud Run)", "Kubernetes", "Supabase", "Modal", "Cloudflare Workers", "Linux / VPS"] },
  { value: "security", icon: ShieldCheck, items: ["Security reviews", "Row-level security (RLS)", "Rate limiting", "Secrets management", "Dependency advisories", "Clerk / JWT auth", "Signed service calls"] },
  { value: "genai", icon: Sparkles, items: ["Generative AI", "LLMs", "RAG Systems", "LangChain", "Vector DBs (FAISS/Chroma)", "Hugging Face", "BERT", "Transformers", "Librosa (Audio AI)", "LangGraph", "Claude Code", "Codex", "MCP"] },
  { value: "ml", icon: Layers, items: ["Deep Learning", "Machine Learning", "PyTorch", "TensorFlow", "Scikit-Learn", "XGBoost", "LightGBM", "Computer Vision", "OpenCV"] },
  { value: "dataops", icon: Terminal, items: ["Pandas", "NumPy", "Power BI", "Matplotlib", "Seaborn", "FastAPI", "Flask", "Streamlit", "Git/GitHub", "PostgreSQL"] },
  { value: "languages", icon: Code2, items: ["Python", "SQL", "TypeScript", "JavaScript", "Kotlin", "Dart", "C++", "Java", "R"] },
] as const;

const About = () => {
  const { m, locale } = useLocale();
  const t = m.about;
  const ibrahimProfile = useProfile();
  const [activeSkillTab, setActiveSkillTab] = useState<string>(skillGroups[0].value);
  // Columns swap sides in RTL, so they slide in from their own edge.
  const edge = locale === "ar" ? -1 : 1;
  return (
    <>
      <section className="py-12 sm:py-20 overflow-x-clip">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              <span>{ibrahimProfile.title}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4 text-balance">
              {t.titleLead} <span className="gradient-text">{t.titleAccent}</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.intro}
            </p>
          </motion.div>

          {/* Overview & Experience */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12 sm:mb-20">
            {/* Left Column: Work Experience */}
            <motion.div
              initial={{ opacity: 0, x: -30 * edge }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Briefcase className="w-6 h-6 text-primary" />
                {t.workExperience}
              </h2>
              <div className="space-y-6">
                {ibrahimProfile.experiences.map((job, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="card-surface h-full">
                      <div className="glass-card rounded-xl p-5 sm:p-6 hover-glow h-full ">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:justify-between mb-2 ">
                          <div className="min-w-0">
                            <h3 className="font-semibold text-foreground text-base sm:text-lg leading-snug">{job.role}</h3>
                            <p className="text-primary font-medium text-sm sm:text-base">{job.company}</p>
                          </div>
                          <span className="text-xs text-muted-foreground self-start sm:self-auto shrink-0 bg-secondary/50 px-3 py-1.5 rounded-full border border-border">
                            {job.period}
                          </span>
                        </div>
                        <ul className="list-disc list-outside pl-5 space-y-1 text-sm text-muted-foreground mt-3 ">
                          {job.description.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Bio & Core Focus */}
            <motion.div
              initial={{ opacity: 0, x: 30 * edge }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Bio / Overview */}
              <div className="card-surface">
                <div className="glass-card rounded-2xl p-5 sm:p-8 ">
                  <div className="flex items-center gap-4 mb-6 ">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center">
                      <Cpu className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-foreground">{t.howIWork}</h2>
                      <p className="text-primary text-sm font-medium">{t.howIWorkTagline}</p>
                    </div>
                  </div>
                  <div className="text-muted-foreground leading-relaxed space-y-4 text-sm md:text-base ">
                    <p>
                      {t.howIWorkLead1} <strong className="text-foreground">{t.howIWorkRole}</strong>{t.howIWorkBody1}
                    </p>

                    <h3 className="text-foreground font-semibold text-base mt-4 mb-2">{t.practiceTitle}</h3>
                    <ul className="space-y-2">
                      {t.practice.map((item) => (
                        <li key={item.title} className="flex gap-2">
                          <span className="text-primary font-bold">🔹</span>
                          <div>
                            <strong className="text-foreground">{item.title}</strong> {item.text}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Why Work With Me */}
              <div className="card-surface">
                <div className="glass-card rounded-xl p-5 sm:p-6 hover-glow ">
                  <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2 ">
                    <Target className="w-6 h-6 text-primary" />
                    {t.whyTitle}
                  </h3>
                  <div className="space-y-3 text-sm ">
                    {t.why.map((item) => (
                      <div key={item.title} className="flex gap-3">
                        <span className="text-primary">✔️</span>
                        <p className="text-muted-foreground"><strong className="text-foreground">{item.title}</strong> {item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* SDLC with AI */}
          <EngineeringSDLC />

          {/* Cloud, DevOps and Security */}
          <CrossDomain />

          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 sm:mb-20"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8 sm:mb-12">
              {t.education}
            </h2>
            <div className="card-surface max-w-3xl mx-auto">
              <div className="glass-card rounded-2xl p-5 sm:p-8 flex flex-col sm:flex-row items-start gap-4 sm:gap-6 hover-glow ">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0 ">
                  <GraduationCap className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
                </div>
                <div className=" min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground">{t.educationSchool}</h3>
                  <p className="text-primary font-medium text-sm sm:text-base">{ibrahimProfile.education.degree}</p>
                  <div className="flex flex-wrap gap-2 sm:gap-4 mt-3 text-xs sm:text-sm text-muted-foreground">
                    <span className="flex items-center gap-1 font-semibold text-foreground"><Target className="w-4 h-4 text-primary"/> {t.gpaLabel} {ibrahimProfile.education.gpa}</span>
                    <span className="flex items-center gap-1"><Briefcase className="w-4 h-4"/> {ibrahimProfile.education.period}</span>
                    <span className="flex items-center gap-1">📍 {ibrahimProfile.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Skills Section */}
          <Reveal className="mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-6 sm:mb-8">
              {t.toolsLead} <span className="gradient-text">{t.toolsAccent}</span>
            </h2>

            <div className="max-w-3xl mx-auto">
              <AnimatedTabs
                id="about-skills"
                ariaLabel={t.skillsTabsLabel}
                tabs={skillGroups.map(({ value }) => ({ value, label: t.skillGroups[value] }))}
                value={activeSkillTab}
                onChange={setActiveSkillTab}
              />
              <div className="mt-4 sm:mt-6 glass-card rounded-2xl p-5 sm:p-8 min-h-[220px]">
                {skillGroups.map((group) => (
                  <AnimatedTabPanel
                    key={group.value}
                    tabValue={group.value}
                    activeValue={activeSkillTab}
                  >
                    <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <group.icon className="w-5 h-5 text-primary" />
                      {t.skillGroups[group.value]}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill, index) => (
                        <SkillBadge key={skill} name={t.skillNames[skill] ?? skill} index={index} />
                      ))}
                    </div>
                  </AnimatedTabPanel>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default About;
