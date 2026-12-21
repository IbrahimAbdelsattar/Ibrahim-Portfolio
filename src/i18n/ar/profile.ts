import { ibrahimProfile } from "@/data/profile";
import type { Profile } from "../content";

/**
 * Arabic overlay for src/data/profile.ts, in Egyptian colloquial Arabic with
 * technical terms in English. Keep the same order as the English arrays:
 * sections are matched by position (icons, SDLC phases, areas). Contact
 * details, links and the skill lists are reused from the English file.
 */
export const profileAr: Profile = {
  ...ibrahimProfile,
  name: "إبراهيم عبد الستار",
  fullName: "إبراهيم عبد الستار",
  title: "Full Stack AI Engineer",
  subtitle:
    "Full Stack AI Engineer و AI-native: بمشّي المنتج في الـ SDLC كلها، من الـ Requirements لحد Production، وبستعين بموديلات AI والـ Coding Agents في كل مرحلة.",
  location: "القاهرة، مصر",
  education: {
    ...ibrahimProfile.education,
    institution: "جامعة MTI (الجامعة الحديثة للتكنولوجيا والمعلومات)",
    degree: "بكالوريوس Computer Science و Artificial Intelligence",
    period: ibrahimProfile.education.periodAr,
    details: "متخصص في Artificial Intelligence و Deep Learning والـ Algorithms و Data Engineering.",
  },
  experiences: [
    {
      role: "Full Stack AI Engineer",
      company: "EFS",
      period: "يونيو 2026 – لحد دلوقتي",
      periodAr: "يونيو 2026 – لحد دلوقتي",
      summary:
        "Full Stack AI Engineer في EFS (Soliman Group) من يونيو 2026، ببني منصات ويب داخلية وأدوات AI لشركات المجموعة.",
      description: [
        "شغال Full Stack AI Engineer في EFS، واحدة من شركات Soliman Group، من يونيو 2026.",
        "بنيت الموقع الرسمي لـ Soliman Group، ومنصة SRCL العربي لقوايم الجاهزية قبل الشيفتات في مواقع الإعاشة، ومولّد الـ Business cards بتاع TRIO.",
      ],
    },
    {
      role: "Machine Learning Workshop Instructor",
      company: "Minders",
      period: "نوفمبر 2025 - ديسمبر 2026",
      periodAr: "نوفمبر 2025 - ديسمبر 2026",
      description: [
        "قدّمت ورش AI عن Machine Learning و Deep Learning والـ Neural Networks في موسم 2026 بتاع Minders.",
        "تابعت مع الطلبة في مشاريع AI عملية، و Model tuning، وأحسن طرق الـ Deployment.",
        "خدت شهادة تقدير كـ Workshop Instructor عن موسم '26.",
      ],
      summary:
        "قدّمت ورش AI عن Machine Learning و Deep Learning والـ Neural Networks في موسم 2026 بتاع Minders، وتابعت مع الطلبة في مشاريع عملية، وخدت شهادة تقدير كـ Workshop Instructor.",
    },
    {
      role: "AI Engineer Intern",
      company: "HAMS.AI",
      period: "سبتمبر 2025 - نوفمبر 2025",
      periodAr: "سبتمبر 2025 - نوفمبر 2025",
      description: [
        "صمّمت ودرّبت وعملت Fine-tuning لموديلات ML و DL، مع تحسين الـ Preprocessing للداتا عشان تستحمل الـ Scale في Production.",
        "عملت Pipelines لمتابعة الموديلات وإعادة تدريبها عشان الدقة تفضل عالية في Production.",
      ],
      summary:
        "صمّمت ودرّبت وعملت Fine-tuning لموديلات ML و DL، مع تحسين الـ Preprocessing للداتا عشان تستحمل الـ Scale في Production، وعملت Pipelines لمتابعة الموديلات وإعادة تدريبها.",
    },
    {
      role: "AI Engineer Trainee",
      company: "مبادرة رواد مصر الرقمية (DEPI)",
      period: "نوفمبر 2024 - مايو 2025",
      periodAr: "نوفمبر 2024 - مايو 2025",
      description: [
        "تخصص عملي مكثف في Artificial Intelligence و Machine Learning و Data Engineering.",
        "عملت حلول ML كاملة بـ Python و SQL و Dashboards تفاعلية على مبادئ MLOps.",
      ],
      summary:
        "تخصص عملي مكثف في Artificial Intelligence و Machine Learning و Data Engineering، عملت فيه حلول ML كاملة بـ Python و SQL و Dashboards تفاعلية على مبادئ MLOps.",
    },
    {
      role: "Freelance Data Scientist & AI Consultant",
      company: "شغل حر",
      period: "يونيو 2024 - لحد دلوقتي",
      periodAr: "يونيو 2024 - لحد دلوقتي",
      description: [
        "بصمم حلول Generative AI مخصوصة، و RAG Chatbots، وسيستمز NLP للهجات العربي، وموديلات ML للتنبؤ لعملاء من برّه مصر.",
        "بعمل Automation لشغل الشركات وبعمل Deploy للموديلات على Cloud و VPS.",
      ],
      summary:
        "بصمم حلول Generative AI مخصوصة، و RAG Chatbots، وسيستمز NLP للهجات العربي، وموديلات ML للتنبؤ لعملاء من برّه مصر، وبعمل Automation و Deploy على Cloud و VPS.",
    },
    {
      role: "AI Instructor",
      company: "4Mind",
      period: "فبراير 2025 – يوليو 2025",
      periodAr: "فبراير 2025 – يوليو 2025",
      description: ["درّست أساسيات Computer Science والـ Algorithms بتاعة Machine Learning ومبادئ AI لمواهب تقنية لسه بتبدأ."],
      summary: "درّست أساسيات Computer Science والـ Algorithms بتاعة Machine Learning ومبادئ AI لمواهب تقنية لسه بتبدأ.",
    },
  ],
  engineering: {
    summary:
      "شغال Full Stack AI Engineer على الـ SDLC كلها. موديلات AI والـ Coding Agents بيشيلوا جزء كبير من الـ Implementation، وأنا ماسك الـ Spec والـ Architecture والـ Review وكل اللي بيوصل لـ Production.",
    sdlc: [
      {
        phase: "الـ Requirements والـ Specs",
        detail:
          "بحوّل الفكرة لـ Specs مكتوبة و User Stories و Task lists بمساعدة AI، بـ Spec-driven development (Spec Kit) قبل ما أكتب سطر كود.",
      },
      {
        phase: "الـ Architecture والـ Design",
        detail:
          "بصمم الـ Services والـ Data models والـ Integrations، وبوثّقهم بـ Diagrams زي C4 و ER و Sequence يفهمها الناس والـ Agents.",
      },
      {
        phase: "الـ Implementation",
        detail:
          "الـ Coding Agents بتنفّذ على حسب الـ Spec في الويب والـ Backend والموبايل وخدمات AI، وأنا براجع كل تغيير قبل ما يدخل.",
      },
      {
        phase: "الـ Testing والـ Review",
        detail:
          "Unit و Integration و End-to-end tests، و Code review بمساعدة AI، و Pull Requests صغيرة و Commit واحد لكل تغيير بيخلص، عشان أي Bug يترجع لـ Commit واحد.",
      },
      {
        phase: "الـ Deployment و CI/CD",
        detail:
          "Services في Containers بتطلع عن طريق GitHub Actions على Dokploy و Vercel و Kubernetes على GKE، و Serverless runners على Modal.",
      },
      {
        phase: "الـ Security والتشغيل",
        detail:
          "Security reviews، وتحسين الـ Performance، ومتابعة الـ Dependency advisories، وظبط الـ Egress والتكلفة بتاعة الـ Database بعد الإطلاق.",
      },
    ],
    aiModels: [
      "Claude (عن طريق Claude Code)",
      "موديلات OpenAI GPT، ومنها الـ Realtime voice على WebRTC",
      "Google Gemini",
      "موديلات Open-weight من Hugging Face",
      "Whisper لتحويل الكلام لنص",
      "Multi-provider routing مع موديلات Fallback",
    ],
    agents: [
      {
        kind: "Coding Agents",
        detail: "Claude Code و Codex للـ Implementation والـ Refactoring والـ Audits والـ Pull Requests.",
      },
      {
        kind: "Agents جوّه المنتجات",
        detail:
          "Multi-agent orchestration بـ LangGraph في SupplyMind AI، و AI Mentor Agents بموديل Fallback افتراضي في Wajehni.",
      },
      {
        kind: "Agents للـ Automation",
        detail:
          "Agents متجدولة بتعمل Research وبتكتب تقارير أسبوعية وبتحدّث الـ Repositories، ومنها الـ Portfolio ده.",
      },
      {
        kind: "Agents Self-hosted وبتستخدم Tools",
        detail:
          "بشغّل وبعدّل Agent frameworks مفتوحة المصدر زي Hermes Agent، و Agents متوصلة بالـ Tools عن طريق MCP.",
      },
    ],
    soloDelivery: [
      "منصات ويب Full-stack فيها Auth و Billing و Admin dashboards و Features بالـ AI",
      "تطبيقات Android Native و Flutter شغالين على نفس الـ Backend",
      "خدمات AI: RAG، وتحليل الكلام، والـ Forecasting، و Multi-agent workflows",
      "الـ Infrastructure: CI/CD، و Containers، و Deployments Self-hosted أو على الـ Cloud",
    ],
  },
  crossDomain: [
    {
      area: "Cloud",
      summary:
        "بحدد كل جزء هيشتغل فين وبعمله Deploy بنفسي، من VPS Self-hosted لحد منصات Managed و Serverless.",
      evidence: [
        "Deployments Self-hosted بـ Dokploy و Traefik لـ Wajehni و Dawrly و VoxMind و OpenWA",
        "Vercel للـ Web frontends، ومنها الـ Portfolio ده",
        "Google Cloud: Workflow للـ Deploy على GKE (Kubernetes)، ومسار Cloud Run بطّلته بعد كده",
        "خدمات Managed و Serverless: Supabase، و Modal لتشغيل الكود في Sandbox، و Cloudflare Workers، و Bunny لتوصيل الفيديو",
      ],
    },
    {
      area: "DevOps",
      summary:
        "بتعامل مع الـ Delivery على إنه جزء من المنتج: Pipelines أوتوماتيك، و Containers تتعاد بنفس الشكل، وتغييرات صغيرة سهل تتراجع وترجع فيها.",
      evidence: [
        "CI/CD بـ GitHub Actions في مشاريع زي Dawrly و Trio C-SaT و Eva AI",
        "Docker containers، و Configuration على حسب الـ Environment، و Launch switches للـ Features اللي لسه مخلصتش",
        "Pull Requests صغيرة و Commit واحد لكل تغيير بيخلص، و Revert سريع لو حاجة باظت",
        "شغل على الـ Performance والتكلفة: تقليل الـ Database egress، وشيل الـ Requests المتكررة، وظبط سرعة تحميل الصفحات (LCP/CLS)",
      ],
    },
    {
      area: "Cyber Security",
      summary: "براجع وبقفّل الثغرات في اللي بطلّعه، عشان الـ Security تبقى جزء من الدورة مش حاجة بتيجي بعدين.",
      evidence: [
        "Security reviews على Wajehni و VoxMind: قفل الـ Row-level security في Supabase، و Access gates، و Rate limits، وتحديث الـ Dependencies اللي فيها ثغرات",
        "نظافة الـ Secrets: شلت Deployment credentials من Repository، وخليت الـ Backend يرفض يشتغل بـ JWT signing key افتراضي برّه الـ Development",
        "Service-to-service calls متوقّعة بـ Nonces مشتركة للـ Code runner",
        "حماية الـ Auth من الإساءة: Clerk sessions، وردود موحّدة لطلبات الـ Password reset، و Browser policy متقفلة كويس، و Uploads ووصول للمحتوى أأمن",
      ],
    },
  ],
};
