/**
 * English UI copy. This object defines the shape every other locale must match.
 * Content that lives in data files (profile, projects, certifications) is
 * localized separately in src/i18n/content.
 */
export const en = {
  meta: {
    siteName: "Ibrahim Abdelsattar",
    homeTitle: "Ibrahim Abdelsattar — Full Stack AI Engineer",
    titleSuffix: " — Ibrahim Abdelsattar",
    description:
      "Ibrahim Abdelsattar, Full Stack AI Engineer. I build and ship complete products across the whole software development life cycle with AI models and agents, from architecture and code to cloud deployment, DevOps and security.",
    pageTitles: {
      about: "About",
      projects: "Projects",
      certifications: "Certifications",
      contact: "Contact",
      notFound: "Page not found",
    },
    loadingPage: "Loading page",
  },
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    certifications: "Certifications",
    contact: "Contact",
    goHome: "Go to home",
    brand: "Ibrahim",
    toggleTheme: "Toggle theme",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    /** Label of the switch, written in the language it switches to. */
    switchLanguage: "العربية",
    switchLanguageAria: "اقرأ الموقع بالعربية",
    switchLanguageShort: "ع",
  },
  layout: {
    skipToContent: "Skip to content",
    backToTop: "Back to top",
  },
  footer: {
    rights: "All rights reserved.",
    email: "Email",
  },
  home: {
    greeting: "Hi, I'm Ibrahim Abdelsattar",
    heroTitleLead: "From Idea to",
    heroTitleAccent: "Production Software",
    heroIntro:
      "I'm a Full Stack AI Engineer, not a single-stack developer. I run the whole software development life cycle with AI models and agents: requirements, architecture, code, tests, deployment, security and operations, often on my own.",
    viewWork: "View Work",
    downloadCv: "Download CV",
    portraitAlt: "Ibrahim Abdelsattar",
    floatingSdlcTitle: "Full SDLC",
    floatingSdlcText: "Idea to production",
    floatingAiTitle: "AI-Native",
    floatingAiText: "Models & agents",
    techStackLabel: "Technology stack",
    whoIAm: "Who I Am",
    whoIAmLead: "I am a",
    whoIAmRole: "Full Stack AI Engineer",
    whoIAmBody:
      " at EFS (Soliman Group), studying Computer Science & AI at MTI University. I don't define myself by one stack: I take products through the whole software development life cycle with AI models and agents, from adaptive learning with Wajehni and speech analysis with VoxMind to supply-chain intelligence with SupplyMind AI, across web, mobile, cloud and security. I also teach AI workshops and mentor students on hands-on projects.",
    readMore: "Read More About Me",
    howIBuildLead: "How I",
    howIBuildAccent: "Build Software",
    howIBuildText: "The whole software development life cycle, run with AI models and agents",
    featuredLead: "Featured",
    featuredAccent: "Projects",
    featuredText: "Products I designed, built and shipped end to end",
    viewAllProjects: "View All Projects",
    stats: {
      explored: "Repositories explored",
      public: "Public repositories",
      technologies: "Technologies used",
    },
    testimonialsTitle: "What People Say",
    testimonials: [
      {
        name: "Abdullah Wagih",
        role: "Data Scientist",
        text: "Ibrahim was a student in my AI and Machine Learning course, and his dedication and passion for the subject were evident from the start. He consistently went above and beyond the course requirements, demonstrating a strong grasp of complex concepts. Ibrahim's final project was a great example of his skills... I'm confident that his talent and work ethic will make him a valuable asset to any team.",
        initials: "AW",
      },
      {
        name: "Mohamed Osama",
        role: "Co-Founder & CTO | PoC Solutions",
        text: "I had the privilege of being Ibrahim’s instructor during the NLP scholarship. He showed excellent knowledge of NLP, strong commitment, and great teamwork skills. Ibrahim was always reliable, proactive, and added real value to the project. I highly recommend him for any opportunity in AI and NLP.",
        initials: "MO",
      },
      {
        name: "Ali Ehab",
        role: "Data Scientist | ML Engineer",
        text: "I spent the better part of a year working with Ibrahim Abdelsattar on various Projects, starting from Data Analysis to LLMs projects. A hardworking Data scientist who seeks innovation and always eager to learn and adapt to new techniques of AI.",
        initials: "AE",
      },
    ],
    /** Shown under translated testimonials; empty in the original language. */
    testimonialsNote: "",
    ctaTitle: "Ready to bring your ideas to life?",
    ctaText:
      "Whether it's a full product, an AI feature or the cloud and security work around it, I can take it from idea to production.",
    ctaButton: "Let's Work Together",
  },
  about: {
    titleLead: "About",
    titleAccent: "Ibrahim Abdelsattar",
    intro:
      "A Full Stack AI Engineer who owns the whole product: I turn an idea into requirements, architecture, code, tests and a running, secured deployment, with AI models and agents doing a large share of the work under my direction.",
    workExperience: "Work Experience",
    howIWork: "How I Work",
    howIWorkTagline: "Software Engineering, not a single stack",
    howIWorkLead1: "I describe myself as a",
    howIWorkRole: "Full Stack AI Engineer",
    howIWorkBody1:
      " rather than a framework or language specialist. The language is a detail of the job; what I deliver is a working product: web platforms, mobile apps, AI services and the infrastructure that keeps them running.",
    practiceTitle: "What that looks like in practice:",
    practice: [
      {
        title: "Whole lifecycle, often solo:",
        text: "I write the spec, design the system, build the frontend, backend and data layer, test it, deploy it and keep it secure, without needing a separate team for each step.",
      },
      {
        title: "AI-native delivery:",
        text: "I plan and review while coding agents implement, using spec-driven development, small reviewable pull requests and one commit per finished change.",
      },
      {
        title: "Complex systems, not demos:",
        text: "Products like Wajehni, VoxMind and SupplyMind AI combine auth, billing, AI agents, sandboxed code execution, mobile clients and multi-service deployments.",
      },
    ],
    whyTitle: "Why Work With Me?",
    why: [
      {
        title: "Production, not prototypes:",
        text: "Containerized services, CI/CD, migrations, monitoring and rollback-friendly commits.",
      },
      {
        title: "Speed with AI:",
        text: "Agents handle the volume of the work, so a full feature, from spec to deployed and reviewed, moves fast without skipping tests or review.",
      },
      {
        title: "One owner, end to end:",
        text: "Product, architecture, code, cloud, DevOps and security handled by one person who understands how they fit together.",
      },
    ],
    education: "Education",
    educationSchool: "MTI University",
    gpaLabel: "GPA",
    toolsLead: "Tools &",
    toolsAccent: "Technologies",
    skillsTabsLabel: "Browse skills by category",
    skillGroups: {
      cloud: "Cloud & DevOps",
      security: "Security",
      genai: "GenAI & Agents",
      ml: "Machine Learning",
      dataops: "Data & MLOps",
      languages: "Languages",
    },
    /** Display names for skill badges whose English name is plain prose. */
    skillNames: {} as Record<string, string>,
  },
  sdlc: {
    titleLead: "The Whole",
    titleAccent: "SDLC, Built with AI",
    aiModels: "AI Models I Work With",
    agents: "Agents I Work With",
    solo: "What I Ship Without a Team",
  },
  crossDomain: {
    titleLead: "Beyond the Code:",
    titleAccent: "Cloud, DevOps & Security",
    intro:
      "Software engineering doesn't stop at writing code. These are the areas around it that I handle myself, taken from real work in my repositories.",
  },
  projects: {
    eyebrow: "The work archive",
    titleLead: "Ideas into systems.",
    titleAccent: "One project at a time.",
    intro:
      "AI products, full-stack platforms, research notebooks, and the tools behind them. Explore the complete GitHub collection, with upstream credit on every fork.",
    statRepositories: "Repositories",
    statDisciplines: "Disciplines",
    statForks: "Upstream forks",
    searchPlaceholder: "Find a project, repository, or technology…",
    searchLabel: "Search projects",
    clearSearch: "Clear search",
    sourceLabel: "Repository type",
    sourceAll: "All repositories",
    sourceProject: "Projects & collections",
    sourceFork: "Upstream forks",
    sortLabel: "Sort projects",
    sortFeatured: "Featured first",
    sortNewest: "Newest first",
    sortName: "Name A–Z",
    filterLabel: "Filter projects by category",
    filterAll: "All",
    filterFeatured: "Featured",
    showingPrefix: "Showing",
    showingOf: "of",
    showingSuffix: "repositories",
    showingSuffixFiltered: "matching repositories",
    reset: "Reset",
    emptyTitle: "No matches this time",
    emptyText: "Try a technology, a repository name, or another category.",
    clearFilters: "Clear all filters",
    loadMore: "Explore more projects",
  },
  projectCard: {
    featured: "Featured",
    fork: "Fork",
    caseStudy: "Case study",
    caseStudyFor: "for",
    live: "Live",
    openLive: "Open {title} live",
    code: "Code",
    viewSource: "View {title} source on GitHub",
    private: "Private",
    privateTitle: "Source code is not publicly available",
  },
  projectDetail: {
    notFoundTitle: "Project not found",
    notFoundText: "That project is not in the archive. It may have been renamed or removed.",
    backToAll: "Back to all projects",
    allProjects: "All projects",
    liveProduct: "Live product",
    sourceCode: "Source code",
    sourcePrivate: "Source kept private",
    upstreamTitle: "Upstream project",
    upstreamText: "This repository is a fork. Original authorship belongs to the upstream project and its contributors.",
    role: "Role:",
    problem: "The problem",
    overview: "Overview",
    capabilities: "Key capabilities",
    architecture: "Architecture",
    architectureSections: {
      frontend: "Frontend",
      backend: "Backend",
      ai: "AI / ML",
      database: "Data",
      infrastructure: "Infrastructure",
      integrations: "Integrations",
    },
    technology: "Technology",
    relatedRepos: "Related repositories",
    view: "View",
    private: "Private",
    contactCta: "Want something like this built? Get in touch",
    notes: "Project notes",
    keepExploring: "Keep exploring",
  },
  certifications: {
    titleLead: "My",
    titleAccent: "Certifications",
    intro: "Professional certifications and courses that have enhanced my expertise in AI, machine learning, and data science",
    viewCertificate: "View {title} certificate",
    certificateAlt: "{title} certificate",
    close: "Close certification",
  },
  contact: {
    titleLead: "Get In",
    titleAccent: "Touch",
    intro: "Have a project in mind or want to collaborate? Feel free to reach out!",
    formTitle: "Send a Message",
    name: "Your Name",
    namePlaceholder: "John Doe",
    email: "Your Email",
    emailPlaceholder: "john@example.com",
    message: "Message",
    messagePlaceholder: "Tell me about your project...",
    sending: "Sending...",
    send: "Send Message",
    successTitle: "Message sent",
    successText: "Thank you for reaching out. You can also contact me directly by email.",
    errorTitle: "Message not sent",
    errorText: "Your text is still in the form. Try again, or email me at ibrahimabdelsattar042@gmail.com.",
    infoTitle: "Contact Information",
    emailLabel: "Email",
    location: "Location",
    locationValue: "Egypt",
    availability: "Available for remote work and collaborations worldwide.",
  },
  notFound: {
    eyebrow: "Page not found",
    text: "This page is outside the map. Let's get you back to the work.",
    cta: "Explore projects",
  },
};

/** Recursively widens literal types so translations can hold any string. */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { [K in keyof T]: Widen<T[K]> }
      : T;

export type Messages = Widen<typeof en>;

/** Fills {placeholders} in a message. */
export const format = (template: string, values: Record<string, string>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
