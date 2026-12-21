/** Public profile facts shared by About and the portfolio persona. */
export const ibrahimProfile = {
  "name": "Ibrahim Abdelsattar",
  "fullName": "Ibrahim Abdelsattar",
  "title": "Full Stack AI Engineer",
  "subtitle": "AI-native Full Stack AI Engineer: I take a product through the whole software development life cycle, from requirements to production, working with AI models and coding agents at every stage.",
  "location": "Cairo, Egypt",
  "email": "ibrahimabdelsattar042@gmail.com",
  "github": "https://github.com/IbrahimAbdelsattar",
  "linkedin": "https://www.linkedin.com/in/ibrahim-abdelsattar/",
  "kaggle": "https://www.kaggle.com/ibrahimabdelsattar10",
  "portfolio": "https://www.ibrahim-abdelsattar.cloud/",
  "education": {
    "institution": "MTI University (Modern University for Technology and Information)",
    "degree": "Bachelor of Computer Science & Artificial Intelligence",
    "gpa": "3.5 / 4.0",
    "period": "Oct 2023 - Expected 2027",
    "periodAr": "أكتوبر 2023 – التخرج المتوقع 2027",
    "details": "Specialized in Artificial Intelligence, Deep Learning, Algorithms, and Data Engineering."
  },
  "experiences": [
    {
      "role": "Full Stack AI Engineer",
      "company": "EFS",
      "period": "Jun 2026 – Present",
      "periodAr": "يونيو 2026 – حتى الآن",
      "summary": "Full Stack AI Engineer at EFS (Soliman Group) since June 2026, building internal web platforms and AI tools for the group's businesses.",
      "description": [
        "Full Stack AI Engineer at EFS, part of Soliman Group, since June 2026.",
        "Built the Soliman Group corporate website, the SRCL Arabic shift-readiness checklist platform for catering sites, and the TRIO business card generator."
      ]
    },
    {
      "role": "Machine Learning Workshop Instructor",
      "company": "Minders",
      "period": "Nov 2025 - Dec 2026",
      "periodAr": "نوفمبر 2025 - ديسمبر 2026",
      "description": [
        "Delivered AI workshops covering Machine Learning, Deep Learning, and Neural Networks for Minders' 2026 season.",
        "Mentored students on hands-on AI projects, model tuning, and deployment best practices.",
        "Received a Certificate of Appreciation as a Workshop Instructor for season '26."
      ],
      "summary": "Delivered AI workshops covering Machine Learning, Deep Learning, and Neural Networks for Minders' 2026 season, mentoring students on hands-on projects. Recognized with a Certificate of Appreciation as a Workshop Instructor."
    },
    {
      "role": "AI Engineer Intern",
      "company": "HAMS.AI",
      "period": "Sep 2025 - Nov 2025",
      "periodAr": "سبتمبر 2025 - نوفمبر 2025",
      "description": [
        "Designed, trained, and fine-tuned ML & DL models with optimized dataset preprocessing for production scalability.",
        "Implemented model monitoring and retraining pipelines to maintain high accuracy in production environments."
      ],
      "summary": "Designed, trained, and fine-tuned ML & DL models with optimized dataset preprocessing for production scalability. Implemented model monitoring and retraining pipelines to maintain high accuracy in production environments."
    },
    {
      "role": "AI Engineer Trainee",
      "company": "Digital Egypt Pioneers Initiative (DEPI)",
      "period": "Nov 2024 - May 2025",
      "periodAr": "نوفمبر 2024 - مايو 2025",
      "description": [
        "Hands-on intensive specialization in Artificial Intelligence, Machine Learning, and Data Engineering.",
        "Developed end-to-end ML solutions using Python, SQL, and interactive dashboards with MLOps principles."
      ],
      "summary": "Hands-on intensive specialization in Artificial Intelligence, Machine Learning, and Data Engineering. Developed end-to-end ML solutions using Python, SQL, and interactive dashboards with MLOps principles."
    },
    {
      "role": "Freelance Data Scientist & AI Consultant",
      "company": "Self-Employed",
      "period": "Jun 2024 - Present",
      "periodAr": "يونيو 2024 - حتى الآن",
      "description": [
        "Architecting custom Generative AI, RAG chatbots, dialectal Arabic NLP systems, and predictive ML models for international clients.",
        "Automating business workflows and deploying models to cloud/VPS infrastructure."
      ],
      "summary": "Architecting custom Generative AI, RAG chatbots, dialectal Arabic NLP systems, and predictive ML models for international clients. Automating business workflows and deploying models to cloud/VPS infrastructure."
    },
    {
      "role": "AI Instructor",
      "company": "4Mind",
      "period": "Feb 2025 – Jul 2025",
      "periodAr": "فبراير 2025 – يوليو 2025",
      "description": [
        "Taught core computer science, machine learning algorithms, and AI fundamentals to emerging tech talent."
      ],
      "summary": "Taught core computer science, machine learning algorithms, and AI fundamentals to emerging tech talent."
    }
  ],
  "engineering": {
    "summary": "I work as a Full Stack AI Engineer across the whole software development life cycle (SDLC). AI models and coding agents carry a large share of the implementation, while I own the spec, the architecture, the review and what goes to production.",
    "sdlc": [
      {
        "phase": "Requirements & specs",
        "detail": "I turn an idea into written specs, user stories and task lists with AI, using spec-driven development (Spec Kit) before any code is written."
      },
      {
        "phase": "Architecture & design",
        "detail": "I design services, data models and integrations, and document them with C4, ER and sequence diagrams that both agents and people can follow."
      },
      {
        "phase": "Implementation",
        "detail": "Coding agents implement against the spec across web, backend, mobile and AI services, and I review every change before it lands."
      },
      {
        "phase": "Testing & review",
        "detail": "Unit, integration and end-to-end tests, AI-assisted code review, small pull requests and one commit per finished change, so any bug traces to a single commit."
      },
      {
        "phase": "Deployment & CI/CD",
        "detail": "Containerized services shipped through GitHub Actions to Dokploy, Vercel, Kubernetes on GKE and serverless runners on Modal."
      },
      {
        "phase": "Security & operations",
        "detail": "Security reviews, performance passes, dependency advisories and database egress and cost tuning after launch."
      }
    ],
    "aiModels": [
      "Claude (via Claude Code)",
      "OpenAI GPT models, including realtime voice over WebRTC",
      "Google Gemini",
      "Open-weight models via Hugging Face",
      "Whisper speech-to-text",
      "Multi-provider routing with fallback models"
    ],
    "agents": [
      {
        "kind": "Coding agents",
        "detail": "Claude Code and Codex for implementation, refactors, audits and pull requests."
      },
      {
        "kind": "Product agents",
        "detail": "LangGraph multi-agent orchestration in SupplyMind AI, and AI mentor agents with a default fallback model in Wajehni."
      },
      {
        "kind": "Automation agents",
        "detail": "Scheduled agents that research, write weekly briefings and keep repositories, including this portfolio, up to date."
      },
      {
        "kind": "Self-hosted & tool-using agents",
        "detail": "Running and adapting open agent frameworks such as Hermes Agent, and agents connected to tools through MCP."
      }
    ],
    "soloDelivery": [
      "Full-stack web platforms with auth, billing, admin dashboards and AI features",
      "Native Android and Flutter clients sharing one backend",
      "AI services: RAG, speech analysis, forecasting and multi-agent workflows",
      "Infrastructure: CI/CD, containers, self-hosted and cloud deployments"
    ]
  },
  "crossDomain": [
    {
      "area": "Cloud",
      "summary": "I pick where each part runs and deploy it myself, from a self-hosted VPS to managed and serverless platforms.",
      "evidence": [
        "Self-hosted deployments with Dokploy and Traefik for Wajehni, Dawrly, VoxMind and OpenWA",
        "Vercel for web frontends, including this portfolio",
        "Google Cloud: a GKE (Kubernetes) deploy workflow, and a Cloud Run path I later retired",
        "Managed and serverless services: Supabase, Modal for sandboxed code execution, Cloudflare Workers and Bunny video delivery"
      ]
    },
    {
      "area": "DevOps",
      "summary": "I treat delivery as part of the product: automated pipelines, reproducible containers and changes small enough to review and roll back.",
      "evidence": [
        "GitHub Actions CI/CD across projects such as Dawrly, Trio C-SaT and Eva AI",
        "Docker containers, environment-based configuration and launch switches for unfinished features",
        "Small pull requests with one commit per finished change, and quick reverts when a change misbehaves",
        "Performance and cost work: database egress optimization, duplicate-request removal and page-load (LCP/CLS) tuning"
      ]
    },
    {
      "area": "Cyber Security",
      "summary": "I review and harden what I ship, so security is part of the lifecycle rather than an afterthought.",
      "evidence": [
        "Security reviews on Wajehni and VoxMind: Supabase row-level security lock-down, access gates, rate limits and patched dependency advisories",
        "Secrets hygiene: removed deployment credentials from a repository and made the backend refuse to start on a default JWT signing key outside development",
        "Signed service-to-service calls with shared nonces for the code runner",
        "Auth and abuse resistance: Clerk sessions, uniform password-reset answers, hardened browser policy and safer uploads and content access"
      ]
    }
  ],
  "skills": {
    "languages": [
      "Python",
      "SQL",
      "TypeScript",
      "JavaScript",
      "C++",
      "Java",
      "R"
    ],
    "genAiAndNlp": [
      "Generative AI",
      "RAG Systems",
      "Large Language Models (LLMs)",
      "LangChain",
      "Vector DBs (FAISS, ChromaDB)",
      "Hugging Face Transformers",
      "BERT",
      "Prompt Engineering",
      "Librosa Audio AI",
      "Knowledge Graphs"
    ],
    "machineLearning": [
      "Deep Learning",
      "Machine Learning",
      "PyTorch",
      "TensorFlow",
      "Scikit-Learn",
      "XGBoost",
      "LightGBM",
      "Computer Vision",
      "OpenCV",
      "SMOTE (Imbalanced Data)",
      "Clustering (K-Means)",
      "Time Series Forecasting"
    ],
    "cloudAndDevOps": [
      "Docker",
      "Dokploy",
      "Traefik",
      "GitHub Actions CI/CD",
      "Vercel",
      "Google Cloud (GKE, Cloud Run)",
      "Kubernetes",
      "Supabase",
      "Modal",
      "Cloudflare Workers",
      "Linux / VPS"
    ],
    "security": [
      "Security reviews",
      "Row-level security (RLS)",
      "Rate limiting",
      "Secrets management",
      "Dependency advisories",
      "Clerk / JWT auth",
      "Signed service calls"
    ],
    "dataAndOps": [
      "Pandas",
      "NumPy",
      "Power BI",
      "Docker",
      "Dokploy",
      "FastAPI",
      "Flask",
      "Streamlit",
      "Git & GitHub",
      "PostgreSQL",
      "Linux / VPS Deployment",
      "MLOps"
    ]
  }
} as const;
