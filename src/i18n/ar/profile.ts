import { ibrahimProfile } from "@/data/profile";
import type { Profile } from "../content";

/**
 * Arabic overlay for src/data/profile.ts. Keep the same order as the English
 * arrays: sections are matched by position (icons, SDLC phases, areas).
 * Contact details, links and the skill lists are reused from the English file.
 */
export const profileAr: Profile = {
  ...ibrahimProfile,
  name: "إبراهيم عبد الستار",
  fullName: "إبراهيم عبد الستار",
  title: "مهندس برمجيات",
  subtitle:
    "مهندس برمجيات AI-native: أقود المنتج عبر دورة حياة تطوير البرمجيات (SDLC) كاملةً، من المتطلبات حتى Production، مستعينًا بنماذج AI والـ Coding Agents في كل مرحلة.",
  location: "القاهرة، مصر",
  education: {
    ...ibrahimProfile.education,
    institution: "جامعة MTI (الجامعة الحديثة للتكنولوجيا والمعلومات)",
    degree: "بكالوريوس علوم الحاسب والذكاء الاصطناعي",
    period: ibrahimProfile.education.periodAr,
    details: "تخصص في الذكاء الاصطناعي، و Deep Learning، والخوارزميات، و Data Engineering.",
  },
  experiences: [
    {
      role: "Full Stack AI Engineer",
      company: "EFS",
      period: "يونيو 2026 – حتى الآن",
      periodAr: "يونيو 2026 – حتى الآن",
      summary:
        "Full Stack AI Engineer في EFS (Soliman Group) منذ يونيو 2026، أبني منصات ويب داخلية وأدوات AI لشركات المجموعة.",
      description: [
        "أعمل Full Stack AI Engineer في EFS، إحدى شركات Soliman Group، منذ يونيو 2026.",
        "بنيت الموقع الرسمي لـ Soliman Group، ومنصة SRCL العربية لقوائم الجاهزية قبل الورديات في مواقع الإعاشة، ومولّد كروت البيزنس الخاص بـ TRIO.",
      ],
    },
    {
      role: "محاضر ورش Machine Learning",
      company: "Minders",
      period: "نوفمبر 2025 - ديسمبر 2026",
      periodAr: "نوفمبر 2025 - ديسمبر 2026",
      description: [
        "قدّمت ورش AI تغطي Machine Learning و Deep Learning والشبكات العصبية (Neural Networks) ضمن موسم 2026 في Minders.",
        "أشرفت على الطلاب في مشاريع AI عملية، وضبط النماذج (Model tuning)، وأفضل ممارسات الـ Deployment.",
        "حصلت على شهادة تقدير كمحاضر ورش عمل عن موسم '26.",
      ],
      summary:
        "قدّمت ورش AI تغطي Machine Learning و Deep Learning والشبكات العصبية ضمن موسم 2026 في Minders، وأشرفت على الطلاب في مشاريع عملية، وحصلت على شهادة تقدير كمحاضر ورش عمل.",
    },
    {
      role: "AI Engineer Intern",
      company: "HAMS.AI",
      period: "سبتمبر 2025 - نوفمبر 2025",
      periodAr: "سبتمبر 2025 - نوفمبر 2025",
      description: [
        "صمّمت ودرّبت نماذج ML و DL وعملت لها Fine-tuning، مع تحسين المعالجة المسبقة للبيانات لتتحمل التوسع في Production.",
        "نفّذت Pipelines لمراقبة النماذج وإعادة تدريبها للحفاظ على دقة عالية في بيئات Production.",
      ],
      summary:
        "صمّمت ودرّبت نماذج ML و DL وعملت لها Fine-tuning، مع تحسين المعالجة المسبقة للبيانات لتتحمل التوسع في Production، ونفّذت Pipelines لمراقبة النماذج وإعادة تدريبها.",
    },
    {
      role: "AI Engineer Trainee",
      company: "مبادرة رواد مصر الرقمية (DEPI)",
      period: "نوفمبر 2024 - مايو 2025",
      periodAr: "نوفمبر 2024 - مايو 2025",
      description: [
        "تخصص عملي مكثّف في الذكاء الاصطناعي و Machine Learning و Data Engineering.",
        "طوّرت حلول ML متكاملة باستخدام Python و SQL و Dashboards تفاعلية وفق مبادئ MLOps.",
      ],
      summary:
        "تخصص عملي مكثّف في الذكاء الاصطناعي و Machine Learning و Data Engineering، طوّرت خلاله حلول ML متكاملة باستخدام Python و SQL و Dashboards تفاعلية وفق مبادئ MLOps.",
    },
    {
      role: "Data Scientist ومستشار AI مستقل",
      company: "عمل حر",
      period: "يونيو 2024 - حتى الآن",
      periodAr: "يونيو 2024 - حتى الآن",
      description: [
        "أصمّم حلول Generative AI مخصّصة، و RAG Chatbots، وأنظمة NLP للهجات العربية، ونماذج ML تنبؤية لعملاء دوليين.",
        "أؤتمت مسارات العمل في الشركات وأنشر النماذج على بنية Cloud و VPS.",
      ],
      summary:
        "أصمّم حلول Generative AI مخصّصة، و RAG Chatbots، وأنظمة NLP للهجات العربية، ونماذج ML تنبؤية لعملاء دوليين، وأؤتمت مسارات العمل وأنشر النماذج على Cloud و VPS.",
    },
    {
      role: "محاضر AI",
      company: "4Mind",
      period: "فبراير 2025 – يوليو 2025",
      periodAr: "فبراير 2025 – يوليو 2025",
      description: ["درّست أساسيات علوم الحاسب، وخوارزميات Machine Learning، ومبادئ AI لمواهب تقنية ناشئة."],
      summary: "درّست أساسيات علوم الحاسب، وخوارزميات Machine Learning، ومبادئ AI لمواهب تقنية ناشئة.",
    },
  ],
  engineering: {
    summary:
      "أعمل مهندس برمجيات عبر دورة حياة تطوير البرمجيات (SDLC) كاملةً. تتولى نماذج AI والـ Coding Agents جزءًا كبيرًا من التنفيذ، بينما أتحمّل أنا مسؤولية الـ Spec والـ Architecture والمراجعة وكل ما يصل إلى Production.",
    sdlc: [
      {
        phase: "المتطلبات والـ Specs",
        detail:
          "أحوّل الفكرة إلى Specs مكتوبة و User Stories وقوائم مهام بمساعدة AI، باتباع Spec-driven development (Spec Kit) قبل كتابة أي سطر من الكود.",
      },
      {
        phase: "الـ Architecture والتصميم",
        detail:
          "أصمّم الخدمات ونماذج البيانات والتكاملات، وأوثّقها بمخططات C4 و ER و Sequence يفهمها البشر والـ Agents على حد سواء.",
      },
      {
        phase: "التنفيذ",
        detail:
          "تنفّذ الـ Coding Agents العمل وفق الـ Spec عبر الويب والـ Backend والموبايل وخدمات AI، وأراجع كل تغيير قبل دمجه.",
      },
      {
        phase: "الاختبار والمراجعة",
        detail:
          "اختبارات Unit و Integration و End-to-end، و Code review بمساعدة AI، و Pull Requests صغيرة مع Commit واحد لكل تغيير مكتمل، حتى يمكن تتبّع أي Bug إلى Commit بعينه.",
      },
      {
        phase: "الـ Deployment و CI/CD",
        detail:
          "خدمات في Containers تُطلَق عبر GitHub Actions إلى Dokploy و Vercel و Kubernetes على GKE، و Serverless runners على Modal.",
      },
      {
        phase: "الأمان والتشغيل",
        detail:
          "مراجعات أمنية، وتحسينات للأداء، ومتابعة تنبيهات أمان الـ Dependencies، وضبط Egress قاعدة البيانات وتكلفتها بعد الإطلاق.",
      },
    ],
    aiModels: [
      "Claude (عبر Claude Code)",
      "نماذج OpenAI GPT، ومنها الصوت الفوري عبر WebRTC",
      "Google Gemini",
      "نماذج Open-weight عبر Hugging Face",
      "Whisper لتحويل الكلام إلى نص",
      "توجيه بين عدة مزوّدين مع نماذج Fallback",
    ],
    agents: [
      {
        kind: "Coding Agents",
        detail: "Claude Code و Codex للتنفيذ وإعادة الهيكلة (Refactoring) والمراجعات والـ Pull Requests.",
      },
      {
        kind: "Agents داخل المنتجات",
        detail:
          "تنسيق Multi-agent باستخدام LangGraph في SupplyMind AI، و AI Mentor Agents مع نموذج Fallback افتراضي في Wajehni.",
      },
      {
        kind: "Agents للأتمتة",
        detail:
          "Agents مجدولة تبحث وتكتب تقارير أسبوعية وتحافظ على تحديث المستودعات، ومنها هذا الـ Portfolio.",
      },
      {
        kind: "Agents مستضافة ذاتيًا وتستخدم الأدوات",
        detail:
          "تشغيل أُطر Agents مفتوحة المصدر وتطويعها مثل Hermes Agent، و Agents متصلة بالأدوات عبر MCP.",
      },
    ],
    soloDelivery: [
      "منصات ويب Full-stack فيها مصادقة، ودفع، ولوحات إدارة، وخصائص AI",
      "تطبيقات Android Native و Flutter تشترك في Backend واحد",
      "خدمات AI: RAG، وتحليل الكلام، والتنبؤ، و Multi-agent workflows",
      "البنية التحتية: CI/CD، و Containers، ونشر مستضاف ذاتيًا أو على الـ Cloud",
    ],
  },
  crossDomain: [
    {
      area: "Cloud",
      summary:
        "أحدّد أين يعمل كل جزء وأتولى نشره بنفسي، من VPS مستضاف ذاتيًا إلى منصات Managed و Serverless.",
      evidence: [
        "نشر مستضاف ذاتيًا باستخدام Dokploy و Traefik لمشاريع Wajehni و Dawrly و VoxMind و OpenWA",
        "Vercel لواجهات الويب، ومنها هذا الـ Portfolio",
        "Google Cloud: سير عمل للنشر على GKE (Kubernetes)، ومسار Cloud Run أوقفته لاحقًا",
        "خدمات Managed و Serverless: Supabase، و Modal لتشغيل الكود في Sandbox، و Cloudflare Workers، و Bunny لتوصيل الفيديو",
      ],
    },
    {
      area: "DevOps",
      summary:
        "أتعامل مع التسليم كجزء من المنتج: Pipelines مؤتمتة، و Containers قابلة لإعادة الإنتاج، وتغييرات صغيرة يسهل مراجعتها والتراجع عنها.",
      evidence: [
        "CI/CD عبر GitHub Actions في مشاريع مثل Dawrly و Trio C-SaT و Eva AI",
        "Docker Containers، وإعدادات تعتمد على متغيرات البيئة، ومفاتيح إطلاق للخصائص غير المكتملة",
        "Pull Requests صغيرة مع Commit واحد لكل تغيير مكتمل، و Revert سريع عند أي خلل",
        "تحسين الأداء والتكلفة: تقليل Egress قاعدة البيانات، وإزالة الطلبات المكررة، وضبط سرعة تحميل الصفحات (LCP/CLS)",
      ],
    },
    {
      area: "الأمن السيبراني",
      summary: "أراجع ما أطلقه وأقوّيه، ليكون الأمان جزءًا من دورة الحياة لا أمرًا لاحقًا.",
      evidence: [
        "مراجعات أمنية على Wajehni و VoxMind: إحكام Row-level security في Supabase، وبوابات وصول، و Rate limits، وسدّ ثغرات الـ Dependencies",
        "نظافة الـ Secrets: إزالة بيانات اعتماد النشر من أحد المستودعات، وجعل الـ Backend يرفض التشغيل بمفتاح توقيع JWT افتراضي خارج بيئة التطوير",
        "استدعاءات موقّعة بين الخدمات (Service-to-service) باستخدام Nonces مشتركة لمشغّل الكود",
        "مقاومة إساءة الاستخدام في المصادقة: جلسات Clerk، وردود موحّدة لطلبات إعادة تعيين كلمة المرور، وسياسات متصفح محصّنة، ورفع ملفات ووصول أكثر أمانًا للمحتوى",
      ],
    },
  ],
};
