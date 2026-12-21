import type { ProjectCategory, ProjectStatus } from "@/data/types";

/**
 * Arabic overlay for src/data/projects.ts, keyed by project id, in Egyptian
 * colloquial Arabic with technical terms in English.
 *
 * Only human-readable text is translated. Arrays follow the English order
 * (highlights, notes, related repositories) and must keep the same length.
 * When description is omitted, the English description equals the tagline,
 * so the Arabic tagline is reused.
 */
export interface ProjectTextAr {
  tagline: string;
  description?: string;
  problem?: string;
  highlights: string[];
  notes?: string[];
  /** Translated role of each related repository, in order. */
  relatedRepos?: string[];
}

export const projectsAr: Record<string, ProjectTextAr> = {
  "dawrly": {
    "tagline": "منصة AI لمطابقة الوظايف وفهم سوق الشغل في مصر والشرق الأوسط وشمال أفريقيا.",
    "description": "Dawrly منصة Enterprise لمطابقة الوظايف: بتسحب إعلانات الشغل، وبتنظمها في Index تقدر تدوّر فيه، وبتقيّمها على البروفايل بتاع المستخدم عشان تطلعله ترشيحات مترتبة. الـ Backend عبارة عن Service بـ FastAPI متقسمة Layers وشغالة على PostgreSQL مع pgvector، و Celery workers على Redis بتعمل الـ Scraping والـ Enrichment بعيد عن مسار الـ Request. الـ Frontend عبارة عن SPA بـ React 19 و TypeScript. والـ Repository فيه Documentation كاملة للـ Architecture بـ C4، و ER model للـ Database، و Sequence diagrams للـ Auth وترشيح الوظايف، و CI/CD pipeline بيعمل Deploy عن طريق Dokploy و Traefik.",
    "problem": "التدوير على شغل في مصر والمنطقة مشتت بين إعلانات مش متوحدة، والناس مش بتعرف تحكم بثقة إيه الوظايف اللي فعلًا مناسبة لبروفايلها.",
    "highlights": [
      "Backend بـ FastAPI متقسم Layers مع Storage على PostgreSQL و pgvector",
      "Async workers بـ Redis و Celery للـ Scraping والـ Enrichment بعيد عن مسار الـ Request",
      "Frontend بـ React 19 و TypeScript مع State management بـ Zustand",
      "AI gateway routing layer لـ Calls الموديلات (OmniRoute mesh)",
      "مجموعة كاملة من Diagrams الـ C4 والـ ER والـ Sequence والـ Activity جوه الـ Repository",
      "CI/CD بـ GitHub Actions بيعمل Deploy على Dokploy ورا Traefik",
      "Authentication بـ Clerk مع Auth-bridge sequence لـ Wajehni"
    ],
    "notes": [
      "مش Live دلوقتي؛ مفيش Deployment عام."
    ],
    "relatedRepos": [
      "Account/auth ecosystem مشترك"
    ]
  },
  "wajehni": {
    "tagline": "تعلّم بيتكيّف معاك، من Discovery assessment لحد Roadmap شخصية ومتابعة لتقدّمك.",
    "description": "Wajehni منصة تعلّم Adaptive بالـ AI، فيها Discovery assessment، و Roadmaps شخصية، ومصادر تعليمية، وامتحانات، ومتابعة للتقدّم، و Workspace للـ Admins. الـ Frontend بـ React و Vite متوصل بـ Backend بـ FastAPI فيه Routes للـ Agents والمنهج والتقييم والـ Mastery.",
    "problem": "كتالوجات الكورسات الثابتة مش بتتكيّف مع نقط قوة المتعلّم الحقيقية، فالطلبة بيخلّصوا البرامج من غير طريق واضح من التقييم لحد الشغل.",
    "highlights": [
      "Discovery assessment و Roadmaps شخصية",
      "Learning dashboard ومصادر وامتحانات وتقارير",
      "Routes للـ Mastery والـ Gamification",
      "Sign-in بـ Clerk و Control room للـ Admin"
    ]
  },
  "supplymind-ai": {
    "tagline": "Demand forecasting وذكاء المخزون لعمليات الـ Supply chain.",
    "description": "SupplyMind AI منصة Enterprise للـ Supply chain بتغطي الـ Forecasting، و Inventory optimization، والـ Explainability، و MLOps مع Real-time alerting. بتجمع بين Demand forecasting بموديلات Gradient-boosted و Retrieval-augmented generation و Multi-agent orchestration، وبتطلّع قرارات مخزون واضحة، زي الـ EOQ والـ Safety stock والـ Reorder point، بدل Forecasts خام. والـ Stack فيه FastAPI و React و PostgreSQL و LangGraph و ChromaDB و LLMs على OpenRouter.",
    "problem": "قرارات المخزون بتتاخد بالإحساس والـ Spreadsheets، فالتيمز يا إما بتطلب زيادة وتحبس فلوس، يا إما بتطلب ناقص ومستوى الخدمة يقع.",
    "highlights": [
      "موديلات XGBoost للـ Demand forecasting بتغذّي الـ Inventory policy",
      "ترشيحات أوتوماتيك للـ EOQ والـ Safety stock والـ Reorder point",
      "RAG layer على ChromaDB مع Explainable AI لكل ترشيح",
      "Multi-agent orchestration بـ LangGraph مع ملخصات Insights للإدارة",
      "Decision support بالشات على الداتا التشغيلية",
      "Service بـ FastAPI و Frontend بـ React و Persistence على PostgreSQL"
    ]
  },
  "mesdaq-ai": {
    "tagline": "كشف الأخبار المضللة بالعربي مع Credibility score وتفسيرات متولّدة.",
    "description": "Prototype لتحليل مصداقية الأخبار العربي، بيجمع بين موديل Local من عيلة BERT، وإشارات لغوية، وتوليد تفسيرات، وواجهة بـ React.",
    "highlights": [
      "بياخد نص الخبر بالعربي ويرجّع التصنيف والـ Confidence والـ Credibility score",
      "بيطلّع الـ Sentiment، ومؤشرات Clickbait من الكلمات المفتاحية، وعدد الكلمات، وعدد الـ Named entities لو حبيت",
      "بيولّد التفسيرات عن طريق OpenRouter، ومعاه مسار تفسير Local احتياطي",
      "بيحفظ تاريخ التحليلات والـ Metadata بتاعة التنبؤ وإحصائيات يومية"
    ],
    "notes": [
      "الـ Weights بتاعة الـ Classifier مش موجودة في الـ Repository. التحليل محتاج الموديل الـ Local المطابق، وتوليد التفسيرات مش بديل عنه.",
      "درجات التصنيف والتفسيرات المتولّدة مخرجات موديل، مش تحقق مستقل من صحة الخبر."
    ]
  },
  "eva-ai": {
    "tagline": "Clinical decision support بالـ Retrieval-augmented generation لحالات قصور الغدة الكظرية.",
    "description": "Eva AI سيستم Clinical decision support لحالات قصور الغدة الكظرية. بيسترجع السياق الطبي المناسب وبيقدّم دعم للقرار للدكاترة بدل ما يجاوب من الـ Weights بتاعة الموديل لوحدها، فالمخرجات بتفضل مربوطة بمصادر تقدر ترجعلها. والـ Repository فيه CI/CD pipeline بـ GitHub Actions، فالتغييرات بتتعمل لها Validation أوتوماتيك.",
    "problem": "التعامل مع قصور الغدة الكظرية معتمد جدًا على السياق، والدكاترة محتاجين Decision support بيستشهد بأدلة تقدر ترجعلها مش كلام متولّد وخلاص.",
    "highlights": [
      "Retrieval-augmented generation بيربط المخرجات بالسياق الطبي",
      "معمول مخصوص لدعم القرار في حالات قصور الغدة الكظرية",
      "CI/CD pipeline بـ GitHub Actions في الـ Repository"
    ],
    "notes": [
      "بحث في الـ Clinical decision support لقصور الغدة الكظرية؛ ومش بديل عن رأي الدكتور المتخصص."
    ]
  },
  "vox-mind": {
    "tagline": "منصة Research بلغتين لتحليل الكلام عشان الـ Screening المبدئي للصحة الإدراكية.",
    "description": "VoxMind بياخد كلام متسجّل بموافقة صاحبه، بالإنجليزي والعامية المصرية، ويحوّله لأدلة منظمة: Acoustic و Linguistic و Embeddings، ومعاها Research inference منفصل وتقارير مربوطة بالأدلة في Workspaces للمريض والدكتور والمستشفى والـ Developer. تطبيق Next.js ماسك الـ Identity والـ Consent والـ Orchestration، والـ Feature extraction بيتعمل في Python engine خاص (Uvicorn Local في الـ Development، و Service على Modal محمية بـ Token في Production). ومسار V2 بيستخدم Research decision engine بتلات فئات (سليم، و MCI، و Dementia) و Report writer منفصل بلغتين. وهو أداة Research، مش تشخيص طبي.",
    "problem": "التدهور الإدراكي المبكر ممكن يبان في الكلام، بس الدكاترة معندهمش أدوات بتحوّل التسجيلات لأدلة تقدر تتتبعها مع Consent و Governance مظبوطين.",
    "highlights": [
      "Evidence bundle من 799 خانة: 16 قيمة Acoustic/Timing، و15 قيمة Linguistic، و768 إحداثي من HuBERT متجمّد",
      "Research inference بتلات فئات مع مقارنات Extra Trees و Linear SVM و MLP، ومشروط بجودة الصوت واكتمال المهمة",
      "تقارير بلغتين للدكاترة مربوطة بالأدلة، وملخصات للمرضى مع Export لـ PDF و Word",
      "Consent gates منفصلة للتسجيل، ولنقل القياسات برّه، ولتوليد التقارير",
      "أربع Workspaces حسب الدور، والـ Identity والـ Clinical scope على السيرفر",
      "Screening مرحلي لكلام المريض بـ GPT-Live على WebRTC",
      "تطبيقات مصاحبة: Android Native (Kotlin و Jetpack Compose) و Flutter"
    ],
    "notes": [
      "الـ Scope بحثي بس: المكالمات العربي بتجمع القياسات ومش بتعمل تصنيف، والـ Clinical validation برّه الأدلة الحالية."
    ]
  },
  "trio-lms": {
    "tagline": "LMS للشركات معمول لمؤسسة شغالة في الإعاشة.",
    "description": "منصة Learning management للشركات معمولة لـ Trio Catering، بتجمع تعلّم الموظفين والإدارة والتقييمات والشهادات والتقارير، ومعاها مساعدة بالـ AI لو حبيت.",
    "highlights": [
      "إدارة الموظفين والأقسام والمسميات الوظيفية والـ Categories والكورسات والـ Modules والمواد التعليمية",
      "متابعة التسجيلات وتقدّم الفيديوهات والـ Quizzes والامتحانات المتجدولة وتقييم المهارات العملية",
      "إصدار الشهادات والتحقق منها، و Reporting و Export",
      "واجهات عربي وإنجليزي وصلاحيات حسب دور الموظف أو الـ Admin",
      "Routes اختيارية للـ Career والـ Copilot والـ Insights والـ Proctoring عن طريق AI service منفصلة"
    ],
    "relatedRepos": [
      "Prototype قديم للـ UI بداتا تجريبية"
    ]
  },
  "tea-tec": {
    "tagline": "منصة E-learning SaaS بلغتين والعربي الأول، مبنية على جلسات مركّزة وعملية.",
    "description": "TeaTec منصة E-learning SaaS بلغتين وحاطة العربي الأول، ومبنية على فكرة التعلّم المركّز: كل مجال بيتلخّص في جلسات مركّزة مدتها ساعتين، معاها Assessments تفاعلية وشهادات بتطلع أوتوماتيك. والمنتج فيه Web client وتطبيق Android Native، عشان المتعلّم يتنقل بين الكمبيوتر والموبايل من غير ما يضيّع تقدّمه.",
    "problem": "الناس بتسيب الكورسات الطويلة قبل ما تخلّصها، والمحتوى التقني بالعربي مش واخد حقه على منصات معمولة للإنجليزي الأول.",
    "highlights": [
      "جلسات مركّزة ساعتين لكل موضوع بدل Tracks طويلة",
      "Assessments تفاعلية مع كل جلسة",
      "شهادة بتطلع أوتوماتيك لما تخلّص",
      "واجهة بلغتين والعربي الأول",
      "تطبيق Android Native مطابق للمذاكرة على الموبايل"
    ],
    "relatedRepos": [
      "تطبيق Android Native"
    ]
  },
  "c-sat": {
    "tagline": "منصة Customer satisfaction لعمليات الإعاشة في الشركات والمصانع.",
    "description": "C-SaT منصة Enterprise لقياس رضا العملاء، معمولة لعمليات الإعاشة في الشركات والمصانع. فيها Frontend بـ React 19 و TypeScript ومتظبط بـ Tailwind CSS 4 على Vite 6، و API بـ Express 4، و PostgreSQL 16 للـ Persistence، و OmniRoute بيوفّر طبقة الـ AI. والـ CI/CD شغال على GitHub Actions.",
    "problem": "عمليات الإعاشة اللي بتخدم مصانع وشركات بتجمع آراء العملاء من قنوات منفصلة، ومفيش صورة واحدة تقدر تتصرف على أساسها.",
    "highlights": [
      "React 19 و TypeScript و Tailwind CSS 4 على Vite 6",
      "API بـ Express 4 مع Persistence على PostgreSQL 16",
      "AI layer بـ OmniRoute لتحليل الآراء",
      "CI/CD بـ GitHub Actions"
    ]
  },
  "jarvis": {
    "tagline": "Chief of staff بالـ AI، هولوجرامي وشغال من غير إيدين، للإدارة التنفيذية.",
    "description": "Workspace شخصي بالـ AI بيجمع Dashboard بـ React و Backend بـ FastAPI للشات مع الـ Agents، والتقارير، والتعامل بالصوت، والداتا الـ Live، والمزيكا، واستكشاف الـ Code graph.",
    "highlights": [
      "تنظيم Widgets للـ AI agent والصوت والمشاريع والكاليندر والتركيز والـ Instructor",
      "توجيه AI requests في الـ Backend عن طريق OmniRoute gateway",
      "Routes للأوامر الصوتية والـ TTS، و Endpoints للمعلومات الـ Live، و Workflows للـ Benchmark والتقارير",
      "واجهات 3D تفاعلية و Hand-tracking بـ Three.js و MediaPipe",
      "تقديم الـ Frontend المتبني والمزيكا المحلية ومخرجات Graphify الاختيارية من FastAPI"
    ]
  },
  "neuronix": {
    "tagline": "المظلة اللي تحتها Dawrly و Wajehni و Eva AI و VoxMind و Mesdaq AI.",
    "description": "الموقع الرسمي لمنظومة منتجات Neuronix AI، بيعرض منتجات متخصصة تحت براند واحد وفي نفس الوقت محافظ على هوية كل منتج.",
    "highlights": [
      "عرض Dawrly و Wajehni و EVA AI و Mesdaq AI و VoxMind من Product registry مشترك",
      "قوايم المنتجات وصفحة لكل منتج من Content منظم",
      "صفحات About و Solutions و Research و Contact",
      "توليد الـ Metadata والـ Sitemap والـ Robots للموقع",
      "ألوان وخطوط البراند في Design system stylesheet واحد"
    ]
  },
  "numerix": {
    "tagline": "منصة تفاعلية للـ Numerical analysis مع Solvers بتشرح خطوة بخطوة.",
    "description": "تطبيق تفاعلي لتعلّم الـ Numerical analysis، فيه Solvers، ومقارنة بين الطرق، و Visualizations للـ Errors، ومعامل رياضة إضافية.",
    "highlights": [
      "استكشف خمس طرق Root-finding وأربع طرق للـ Linear systems",
      "شوف جداول الـ Iterations، و Step playback، وعرض الـ Convergence، و Export لـ PDF",
      "قارن طرق الـ Root-finding في معمل المقارنة",
      "ذاكر صفحات الطرق، و Error geometry، و Equation playground",
      "صفحات Quiz و Whiteboard و Newton fractal"
    ],
    "relatedRepos": [
      "Numerical lab للديسكتوب",
      "Numerical lab على البراوزر",
      "Prototype لـ AI tutor"
    ]
  },
  "mr-nlp-rag": {
    "tagline": "RAG بالصوت والمستندات مع Embedding failover بيتكيّف.",
    "description": "Document assistant معمول بـ Streamlit بشكل Modular، بيجمع بين Local language generation، و Retrieval embeddings تقدر تظبطها، و Speech input/output.",
    "highlights": [
      "بيجاوب على أسئلة المستندات من الـ Context اللي اتسحب",
      "جرّب Sentence Transformers، أو Fallback مبني على Transformers، أو TF-IDF embeddings",
      "Whisper لتفريغ الصوت و gTTS للردود المنطوقة",
      "ظبّط بارامترات الـ Retrieval والـ Generation من الواجهة",
      "تحميل الموديل، و Indexing المستندات، والـ Retrieval، والـ UI كل واحد في Module لوحده"
    ]
  },
  "moderation-system": {
    "tagline": "Multi-label classification للكومنتات المسيئة مع Scoring بالـ Batch و Real-time.",
    "description": "مشروع Multi-label text classification بيعلّم على ست فئات من الكومنتات اللي ممكن تكون مؤذية، مع Inference لكومنت واحد أو لملف CSV كامل.",
    "highlights": [
      "بيتنبأ بـ Labels: toxic و severe_toxic و obscene و threat و insult و identity_hate",
      "تنضيف النص بالـ Preprocessing المبني على NLTK في app.py",
      "تحميل TF-IDF vectorizer وموديل Naive Bayes متدربين من ملفات Local أو URLs",
      "ارفع CSV فيه id و comment_text، وشوف الـ Predictions، واعمل Export للنتايج"
    ]
  },
  "arabic-sentiment": {
    "tagline": "Sentiment analysis للهجات العربي بطريقتين: Classical ML و Deep learning.",
    "description": "مشروع Text classification لمراجعات بالعربي والعامية المصرية، بيجمع بين تجارب في Notebooks وواجهة Streamlit بالعربي.",
    "highlights": [
      "تصنيف النص لسلبي أو محايد أو إيجابي بـ TF-IDF و Logistic Regression في الـ Web app",
      "مقارنة Classical classifiers وشبكة Keras مبنية على Embeddings في الـ Training notebook",
      "Exports منفصلة بـ Keras و TensorFlow Lite للتجارب العصبية"
    ],
    "notes": [
      "الـ Streamlit app محتاج logistic_model.pkl والـ TF-IDF vectorizer المطابق، وهما مش موجودين في الـ Repository."
    ]
  },
  "audio-gender-classification": {
    "tagline": "تصنيف جنس المتكلم من الصوت بالـ Deep learning من الـ Spectral features.",
    "description": "تجربة Audio classification مع Demo بـ Streamlit بتطلّع الـ Acoustic features وتتنبأ بالـ Binary labels اللي في داتا التدريب.",
    "highlights": [
      "ارفع تسجيلات WAV أو MP3 أو OGG للـ Inference",
      "استخراج متوسطات 13 MFCC و40 Mel-band، و Spectral centroid و Rolloff و Zero-crossing rate و RMS: يعني 57 Feature لكل تسجيل",
      "Scaling للـ Features بالـ Preprocessing artifact المحفوظ وتشغيل الـ DNN",
      "عرض الصوت المرفوع و Visualizations صوتية، ومقارنة SVM و XGBoost والتجارب العصبية في الـ Notebook"
    ]
  },
  "road-accident-severity": {
    "tagline": "XGBoost pipeline بيصنّف شدة الحوادث من داتا جغرافية وجوية.",
    "description": "واجهة Streamlit بتتنبأ بشدة الحادثة من أربع مستويات باستخدام XGBoost bundle محفوظ.",
    "highlights": [
      "بناء Inputs رقمية و Categorical و Boolean من الـ Training schema المحفوظ",
      "جمع ظروف المكان والطريق والجو والإضاءة",
      "تشغيل الموديل المحفوظ وفك الـ Severity المتوقعة بالـ Label encoder بتاع الـ Bundle"
    ]
  },
  "hr-performance": {
    "tagline": "التنبؤ بتقييم أداء الموظفين للـ HR analytics بموديلات Gradient-boosted.",
    "description": "تجربة Machine learning في الـ HR مع تطبيق Streamlit بيتنبأ بتقييم أداء الموظف من بيانات شغله.",
    "highlights": [
      "جمع القسم والمسمى الوظيفي والمكان والخبرة ونوع التعاقد ونظام الشغل والمرتب بالـ INR",
      "تطبيق Inputs متشفّرة يدوي على موديل XGBoost المحفوظ وعرض التقييم",
      "مقارنة Classical models و Dense neural networks في الـ Notebook"
    ],
    "notes": [
      "الـ Inference بيستخدم Category mappings يدوية و Feature لطول اسم المكان، ولازم التحويلات دي تطابق اللي اتعمل في التدريب."
    ]
  },
  "credit-card-fraud": {
    "tagline": "Fraud classification على داتا Imbalanced مع تقييم مظبوط.",
    "description": "مشروع Fraud classification على Notebook، مع واجهة Streamlit لفحص كل Transaction لوحدها.",
    "highlights": [
      "دخّل الـ 28 Feature بتوع الـ Transaction (V1–V28) والـ Amount",
      "توقّع الـ Class (سليمة أو Fraud) واعرض الـ Probability من الموديل",
      "مقارنة أكتر من Classifier و Dense neural network في الـ Notebook"
    ],
    "notes": [
      "الـ Inference app محتاج credit_card_fraud.pkl، وهو مش موجود في الـ Repository."
    ]
  },
  "customer-churn": {
    "tagline": "Retention modelling مع Cohort و Segmentation analysis.",
    "description": "Notebook بيستكشف تسرّب عملاء البنوك وبيقارن Classification models سهل تفسيرها لهدف الـ Churn.",
    "highlights": [
      "استكشاف الـ Demographics وبيانات الحسابات وتوزيعات الـ Churn",
      "تجهيز الـ Categorical features واستخدام SMOTE على داتا التدريب",
      "Tuning لـ Decision Tree و Random Forest بـ GridSearchCV",
      "فحص الـ Classification metrics والـ Confusion matrices ومنحنيات ROC وتفسيرات SHAP"
    ]
  },
  "purchase-intention": {
    "tagline": "التنبؤ بنية الشراء من بيانات الـ Session والتسويق.",
    "description": "مشروع Machine learning بيصنّف هل الـ Browsing session هتنتهي بشراء ولا لأ، مع واجهة Streamlit للـ Inference.",
    "highlights": [
      "جمع عدد زيارات الصفحات ومدتها، والـ Bounce/Exit rates، والـ Page value، والشهر، ونوع الزائر، وبيانات تانية عن الـ Session",
      "تطبيق الـ Encoders والـ Scaler المحفوظين و Gradient Boosting classifier",
      "مقارنة أكتر من Classifier، وتجارب بـ SMOTE، وموديل Dense neural في الـ Notebook"
    ]
  },
  "mall-segmentation": {
    "tagline": "تقسيم العملاء Unsupervised لحملات تسويق موجهة في الـ Retail.",
    "description": "Notebook للـ Unsupervised learning بيستكشف الـ Demographics وسلوك الشراء عند العملاء، وبعدين يقسّمهم بـ K-Means.",
    "highlights": [
      "استكشاف توزيعات السن والدخل والجنس والـ Spending score",
      "Scaling للـ Features قبل الـ Clustering",
      "مقارنة عدد الـ Clusters بـ Elbow و Silhouette analysis",
      "تعيين الـ Cluster labels وعرض شرايح العملاء"
    ]
  },
  "heart-attack-risk": {
    "tagline": "تصنيف مخاطر أمراض القلب من المؤشرات الطبية.",
    "description": "واجهة Streamlit بتحمّل MLP pipeline محفوظ وبتصنّف إجابات استبيان صحي. والـ Repository فيه كمان Notebook منفصل لتحليل السكر.",
    "highlights": [
      "جمع Inputs عن الـ Demographics ونمط الحياة والتاريخ الصحي وسهولة الوصول",
      "تمرير الـ DataFrame بتاع الاستبيان للـ Pipeline المحفوظ",
      "عرض الـ Class اللي الموديل بيتنبأ بيها"
    ],
    "notes": [
      "مش مؤكد إن Notebook السكر المرفق هو مصدر تدريب موديل القلب. ده Classifier تعليمي، مش تشخيص."
    ]
  },
  "diabetes-risk": {
    "tagline": "تصنيف مخاطر السكر طبيًا مع Exploratory analysis.",
    "description": "Demo بـ Streamlit بيطبّق Classifier محفوظ على بيانات صحية ونمط حياة، ومعاه Notebook للـ Exploratory analysis ومقارنة الموديلات.",
    "highlights": [
      "جمع الجنس والسن والضغط وأمراض القلب وتاريخ التدخين والـ BMI والـ HbA1c وسكر الدم",
      "تشغيل الموديل المحفوظ وعرض الـ Class المتوقعة والـ Probability المتاحة",
      "تجربة SMOTE ومقارنة Logistic Regression و Random Forest و Gradient Boosting في الـ Notebook"
    ],
    "notes": [
      "مخرجات الموديل التعليمي ده متتفهمش على إنها تشخيص طبي."
    ]
  },
  "retail-sales": {
    "tagline": "تحليل أداء المبيعات مقسّم حسب الـ Demographics بتاعة العملاء.",
    "description": "Notebook استكشافي لتحليلات الـ Retail مع Dashboard بـ Gradio لفحص المبيعات والـ Demographics وأنماط فئات المنتجات.",
    "highlights": [
      "حساب الـ KPIs بتاعة الـ Retail وتلخيص قيم الـ Transactions",
      "رسم المبيعات على مدار الوقت والإيرادات حسب فئة المنتج",
      "استكشاف توزيع الجنس، وعلاقة السن بالصرف، والكميات، والـ Correlations",
      "تشغيل واجهة Gradio بتاعة الـ Notebook لعرض نتايج التحليل"
    ]
  },
  "student-grade-prediction": {
    "tagline": "التنبؤ بأداء الطلبة من بياناتهم الدراسية والحضور.",
    "description": "Regression notebook لأداء الطلبة بيقارن موديلات للتنبؤ بالدرجة النهائية `G3`، وفيه مثال تفاعلي بـ Gradio.",
    "highlights": [
      "تحليل الـ Demographics بتاعة الطلبة وعادات المذاكرة والدرجات اللي قبل كده وعلاقتها بالدرجة النهائية",
      "مقارنة Linear Regression و Ridge و Lasso و Random Forest و Gradient Boosting و XGBoost",
      "تقييم الـ Predictions بـ Error metrics و R²",
      "Form بـ Gradio بيستخدم موديل Lasso محفوظ"
    ]
  },
  "traffic-accident-prediction": {
    "tagline": "Forecasting لعدد الحوادث بـ XGBoost مع تقارير على Streamlit.",
    "description": "Demo بـ Streamlit لشدة الحوادث، بيعيد بناء الـ One-hot feature schema من Dataset مرجعية في الـ Repository وبيشغّل XGBoost classifier محفوظ.",
    "highlights": [
      "جمع 14 Input عن السواق والعربية والتصادم والطريق والجو",
      "اشتقاق الـ Dummy columns المتوقعة من cleaned.csv بـ get_dummies(drop_first=True)",
      "مطابقة الـ Inputs المتشفّرة مع الـ Schema ده قبل التصنيف"
    ],
    "relatedRepos": [
      "تطبيق منفصل لشدة الحوادث مبني على Encoders"
    ]
  },
  "flight-reservation": {
    "tagline": "تطبيق حجز Desktop معمول بـ Python.",
    "description": "مشروع Desktop صغير بـ Tkinter لإنشاء وعرض وتعديل ومسح حجوزات طيران Local.",
    "highlights": [
      "إنشاء حجوزات فيها اسم المسافر ورقم الرحلة والمسار والتاريخ والكرسي",
      "عرض الحجوزات المحفوظة وفتح أي حجز لتعديله أو مسحه",
      "حفظ الداتا في SQLite database Local اسمها flights.db وبيجهّزها database.py"
    ],
    "notes": [
      "في Circular imports بين Modules الصفحات بتمنع التشغيل بالطريقة الموثّقة دلوقتي."
    ]
  },
  "email-intelligence-agent": {
    "tagline": "سحب الإيميلات أوتوماتيك وتحويلها لتقارير Excel منظمة.",
    "description": "Repository بـ Python فيه أداتين منفصلين بـ Streamlit: Demo لشات بالـ Streaming، وتطبيق لاستخراج الإيميلات وعمل Export.",
    "highlights": [
      "تشغيل الـ Demo الحواري الأصلي بـ API key بيتدخّل من الواجهة",
      "الاتصال بالـ Inbox عن طريق IMAP أو Gmail API لاستخراج الإيميلات",
      "فلترة الإيميلات وفحصها وعمل Export لملف Excel منسّق",
      "أداة الشات وأداة الإيميل كل واحدة Entry point لوحدها"
    ]
  },
  "gtc-ml-labs": {
    "tagline": "Machine learning labs من برنامج تدريب تحت إشراف.",
    "description": "مشروع من تدريب Machine learning في GTC بيستكشف داتا البيوت في كاليفورنيا، وفيه واجهة Streamlit لتقدير متوسط سعر البيت.",
    "highlights": [
      "جمع المكان وعمر البيت وعدد الأوض وأوض النوم والسكان والأسر والدخل والقرب من المحيط",
      "تحميل موديل LightGBM المحفوظ وعرض تقدير لمتوسط سعر البيت",
      "مقارنة Regression models خطية وشجرية و Ensemble وعصبية في الـ Notebook"
    ],
    "relatedRepos": [
      "Lab لـ Regression أسعار البيوت",
      "Lab لتصنيف السكر",
      "Lab لإلغاء حجوزات الفنادق",
      "Lab لكشف الـ Fraud"
    ]
  },
  "depi-data-science": {
    "tagline": "شغل Data science من مبادرة رواد مصر الرقمية.",
    "description": "مشروع Employee attrition بيجمع بين Exploratory analysis وتجارب Classification وواجهة تنبؤ بـ Streamlit وتقارير و Dashboards بـ Power BI.",
    "highlights": [
      "تحليل بيانات الموظفين وعلاقتها بالـ Attrition",
      "مقارنة Classifiers و Resampling strategies و Feature engineering و Hyperparameter search",
      "Form بـ Streamlit للبيانات الديموغرافية والوظيفية للموظف",
      "Dashboards منفصلة بـ Power BI للتحليل Univariate و Bivariate، وتقارير مكتوبة للمشروع"
    ],
    "notes": [
      "الـ Prediction app بتاع Streamlit محتاج final_model.pkl وهو مش موجود."
    ],
    "relatedRepos": [
      "شغل Track المشروع",
      "شغل Track الـ Assignments"
    ]
  },
  "bank-term-deposit": {
    "tagline": "نمذجة احتمال اشتراك العملاء في الودايع البنكية.",
    "description": "Notebook لتحليل التسويق البنكي بيقارن Classifiers للتنبؤ هل العميل هيشترك في وديعة ولا لأ.",
    "highlights": [
      "استكشاف بيانات العملاء ومتغيرات الحملات",
      "Encoding للـ Categorical features و MinMax scaling",
      "مقارنة Logistic Regression و SVC و K-Nearest Neighbors و Random Forest"
    ]
  },
  "depi-python-assignments": {
    "tagline": "مجموعة تمارين Python مبتدئين وبرامج تفاعلية صغيرة اتعملت في مبادرة رواد مصر الرقمية.",
    "highlights": [
      "تمرين على الـ Functions والـ Conditionals والـ Loops والـ Strings والـ Lists والـ Tuples والـ Dictionaries",
      "عدّ الحروف المتحركة، واختيار أكبر قيمة، وجمع الـ Tuples، ولعبة تخمين أرقام",
      "Calculator تفاعلي بيتعامل مع القسمة على صفر",
      "استكشاف الـ Comprehensions والـ Factorial وعدّ الحروف والـ Slicing وأنماط بسيطة"
    ]
  },
  "twitter-sentiment-analysis": {
    "tagline": "Notebook لتحليل النصوص و Fine-tuning لـ BERT لتصنيف الـ Sentiment لتلات فئات، مع أمثلة Deployment بـ Streamlit و Gradio جوه خلايا الـ Notebook.",
    "highlights": [
      "استكشاف وتنضيف نصوص التويتات والـ Sentiment labels",
      "Tokenization للداتا و Fine-tuning لـ BERT sequence classifier",
      "فحص الـ Classification metrics والـ Confusion matrices",
      "تجربة Inference تفاعلي بأمثلة Streamlit و Gradio جوه الـ Notebook"
    ],
    "notes": [
      "مفيش Checkpoint جاهز للتحميل للـ Classifier بعد الـ Fine-tuning في الـ Repository."
    ]
  },
  "calorie-expenditure": {
    "tagline": "مشروع للتنبؤ بالسعرات المحروقة، متسلّم كـ RAR archive.",
    "highlights": [
      "مواد المشروع كلها في Archive واحد تنزّله",
      "التسليم الأصلي متاح زي ما هو تفكّه وتشوفه"
    ],
    "notes": [
      "التسليم RAR archive، ولسه متأكدناش من الـ Model architecture اللي جواه ولا الـ Entry point."
    ]
  },
  "elevvo-ml-internship": {
    "tagline": "مجموعة تسليمات Machine learning tasks على هيئة ZIP archives.",
    "highlights": [
      "تسليمات منفصلة لـ Customer segmentation و Loan approval و Movie recommendation و Student performance و Archive لـ GTRSB task",
      "ملفات كل Task في Archive لوحده تنزّله"
    ],
    "notes": [
      "التسليمات ZIP archives، ولازم تشوف الـ Architecture والـ Metrics والـ Dependencies بتاعة كل موديل بعد ما تفكّها."
    ]
  },
  "hotel-booking-analysis": {
    "tagline": "Notebook من تدريب GTC بيستكشف داتا حجوزات الفنادق، وبيجهّز الـ Features، وبيعمل Stratified train/test split لتحليل الإلغاءات.",
    "highlights": [
      "فحص توزيعات الحجوزات والـ Missing values وبيانات الحجز",
      "استكشاف الأنماط حسب نوع الفندق وشرايح النزلاء وخصائص الحجز",
      "تجهيز الـ Dataset وتقسيم هدف الإلغاء للـ Modeling اللي جاي"
    ],
    "notes": [
      "الشغل الموجود بيغطي الاستكشاف والتجهيز بس؛ مفيش Cancellation classifier متدرب في الـ Repository."
    ]
  },
  "gtc-diabetes-prediction": {
    "tagline": "مشروع Classification من تدريب GTC مع واجهة Streamlit بتستخدم Logistic Regression و Scaler محفوظين.",
    "highlights": [
      "دخّل تمن Features: مرات الحمل، والجلوكوز، والضغط، وسُمك الجلد، والإنسولين، والـ BMI، والـ Diabetes pedigree function، والسن",
      "تطبيق الـ Scaler المتدرب قبل الـ Inference بـ Logistic Regression",
      "تجربة أكتر من Classifier بـ GridSearchCV في الـ Training notebook"
    ],
    "notes": [
      "مخرجات الموديل التعليمي ده متتفهمش على إنها تشخيص طبي."
    ]
  },
  "gtc-fraud-detection": {
    "tagline": "مشروع منظم لكشف Fraud الكريدت كارد، فيه Feature engineering و Stacking ensemble و Inference artifacts محفوظة و Dashboard بـ Streamlit.",
    "highlights": [
      "تدريب Pipeline فيه Median imputation و SMOTE و Stacking classifier",
      "دمج XGBoost و CatBoost و LightGBM كـ Base learners مع Logistic Regression كـ Final estimator",
      "تحميل الـ Preprocessing artifacts والـ Model pipeline المحفوظ و Threshold للـ Inference",
      "استكشاف Transactions فردية و Batch inputs و Monitoring على الـ Dashboard؛ والـ Transactions المتولّدة كعينات للعرض بس"
    ]
  },
  "profile-readme-generator": {
    "tagline": "Fork من Profile README generator بتاع Mauro de Souza: تطبيق Next.js بيجمّع محتوى بروفايل الـ Developer ويطلّع README.",
    "highlights": [
      "بناء محتوى البروفايل بـ Fields و Canvas components تقدر تعيد استخدامها",
      "صفحة Result للـ README المتجمّع",
      "صفحات Resources و Blog بأكتر من لغة جنب الـ Editor"
    ]
  },
  "profile-readme-templates": {
    "tagline": "Fork من مجموعة أمثلة Profile README من الـ Community و Markdown templates للإلهام والتعديل.",
    "highlights": [
      "تصفّح Templates تتعدّل وأمثلة فيها Multimedia",
      "استخدم الـ Profile index المتقسم عشان تشوف أساليب README مختلفة",
      "انسخ مثال وغيّر بياناته الشخصية واللينكات والصور وإعدادات الـ Widgets ببياناتك"
    ]
  },
  "traffic-severity-app": {
    "tagline": "Demo بـ Streamlit لتصنيف شدة الحوادث من فئات السواق والعربية والطريق والجو.",
    "highlights": [
      "جمع 14 Categorical attribute عن الحادثة",
      "استخدام الـ Label encoders المحفوظين لتجهيز الـ Inputs",
      "تشغيل XGBoost classifier محفوظ بـ JSON وعرض الـ Severity label"
    ]
  },
  "ibrahim-portfolio": {
    "tagline": "Portfolio بـ React بيعرض مشاريع AI و Data science والخلفية المهنية والشهادات وبيانات التواصل، مع Backend منفصل لـ Conversational assistant.",
    "highlights": [
      "تنقّل بين الرئيسية و About وكتالوج المشاريع وتفاصيلها والشهادات والتواصل",
      "عرض كروت المشاريع والـ Assets بتاعة الـ Portfolio",
      "Chatbot UI تفاعلي متوصل بـ FastAPI service منفصلة",
      "Datasets و Notebooks متأرشفة من مشاريع مختارة"
    ]
  },
  "mini-rag": {
    "tagline": "Repository بداية لمشروع صغير بـ Retrieval-augmented generation.",
    "highlights": [
      "فيه README و Git ignore rules و Editor settings كنقطة بداية"
    ],
    "notes": [
      "الموجود Documentation و Ignore rules و Editor settings بس؛ مفيش أي RAG app متنفّذ."
    ]
  },
  "teacher-knowledge-assistant": {
    "tagline": "واجهة Streamlit معمولة للإجابة على أسئلة تعليمية من المستندات، والتلخيص، وتوليد Quizzes، وتقييم الـ Retrieval.",
    "highlights": [
      "شاشات لرفع المستندات والإجابة على الأسئلة",
      "أدوات للتلخيص وتوليد الـ Quizzes",
      "عرض إعدادات الـ Retrieval والـ Pipeline metadata ورسومات التقييم"
    ],
    "notes": [
      "الـ Streamlit app بيعمل Import لـ Package اسمها src مش موجودة في النسخة دي."
    ]
  },
  "aliens-venture": {
    "tagline": "منصة مواهب و Recruiting بتجربتين منفصلين للمرشحين والـ Recruiters، وفيها أدوات للمسار المهني و Onboarding و Auth service بـ Express.",
    "highlights": [
      "Onboarding و Workspace routes منفصلة للمواهب والـ Hunters",
      "واجهات لـ Career board والـ CV والتمرين على الانترفيوهات والـ Mentors والـ Portfolio والـ Recruiters",
      "Data layer على Supabase و Auth routes على السيرفر",
      "Health endpoint بـ Express على /health و Auth endpoints تحت /api/auth"
    ]
  },
  "bodyiq": {
    "tagline": "Web app لمتابعة اللياقة بـ Backend على FastAPI و Frontend بـ HTML و CSS و JavaScript، وفيه شات وترشيحات بالـ AI.",
    "highlights": [
      "Signup و Signin وتعديل البروفايل و Password reset",
      "تسجيل تاريخ الوزن والـ Daily logs وإعدادات المستخدم",
      "صفحات Fitness calculator والتقدّم والـ Dashboard والترشيحات",
      "استدعاء OpenRouter لشات اللياقة وتوليد الترشيحات"
    ]
  },
  "numerix-ai-tutor": {
    "tagline": "Prototype لتعلّم الـ Numerical methods مع AI tutor بيرد بالـ Streaming و Numerical engine بـ TypeScript موجود قبل كده.",
    "highlights": [
      "أوضاع للشات: Tutor، وشرح الـ Solver، والـ Debugging، والـ Viva",
      "Streaming للردود من Supabase chat function شغالة على Lovable AI gateway",
      "حفظ تاريخ الشات في localStorage في البراوزر",
      "Routines للـ Root-finding والـ Linear systems للتطوير اللي جاي"
    ],
    "notes": [
      "الـ Tutor متنفّذ؛ لكن Routes الـ Solver والتعلّم والمقارنة والـ Lab والـ Quiz بتعرض Placeholders دلوقتي."
    ]
  },
  "numerical-desktop-lab": {
    "tagline": "تطبيق Tkinter لتجربة خوارزميات الـ Root-finding والـ Linear systems الصغيرة، مع تتبّع الـ Iterations ورسومات الـ Convergence.",
    "highlights": [
      "حل الجذور بـ Bisection و False Position و Newton-Raphson و Secant و Fixed Point iteration",
      "حل الـ Linear systems بـ Gaussian elimination أو Gauss-Jordan أو LU decomposition أو Cramer's rule",
      "فحص خطوات الـ Convergence ورسم مسار الـ Iterations في الواجهة"
    ]
  },
  "numerical-web-lab": {
    "tagline": "واجهة على البراوزر للـ Numerical methods، للـ Root finding والـ Linear systems، مبنية بـ Calculation engine محلي بـ TypeScript.",
    "highlights": [
      "تنقّل بين الـ Landing page وصفحة الـ Solver",
      "اختار من خمس طرق Root-finding وأربع طرق Linear systems",
      "دخّل بارامترات المسألة وشوف الجذور أو الحلول المحسوبة",
      "الـ Calculation routines منفصلة عن صفحة الـ Solver"
    ]
  },
  "trio-ui-prototype": {
    "tagline": "Prototype بـ React لـ Learning hub للشركات، فيه صفحات كورسات للموظفين و Workspace للـ Admin.",
    "highlights": [
      "عرض Dashboards الموظفين وقوايم الكورسات وتفاصيلها والشهادات",
      "صفحات Admin للموظفين والـ Categories والكورسات والـ Analytics",
      "Shared layouts و Route guards و Animation و Learning records تجريبية"
    ],
    "notes": [
      "المستخدمين والـ Auth والـ Learning records كلها Mock جوه البراوزر، والـ Repository ده منفصل عن Trio Academy اللي شغال على API."
    ]
  },
  "teatec-android": {
    "tagline": "تطبيق Android Native للـ E-learning بتاع TeaTec، معمول بـ Kotlin و Jetpack Compose ومتوصل بـ REST APIs على ASP.NET Core.",
    "highlights": [
      "تصفّح الكورسات والمحتوى على Android",
      "شاشات للـ Quizzes والشهادات وحساب الطالب",
      "Architecture بـ MVVM و Hilt و REST data layer",
      "دعم العربي والـ RTL layouts"
    ]
  },
  "codex-skills": {
    "tagline": "Fork من Skills catalog بتاع OpenAI، فيه تعليمات Tasks و References و Assets و Helper scripts لـ Codex workflows.",
    "highlights": [
      "تنظيم الـ Task skills جوه فولدرات الكتالوج",
      "كل Skill فيها SKILL.md ومعاها References و Scripts/Assets اختيارية",
      "Workflows للـ Development والـ Design والمستندات والـ Research وحاجات تانية"
    ]
  },
  "soliman-group": {
    "tagline": "الموقع الرسمي لـ Soliman Group وشركاتها، ومنها EFS و Proc و SSC.",
    "description": "الموقع الرسمي لـ Soliman Group وشركاتها، ومنها EFS و Proc و SSC. الـ Routes بـ Next.js بتوفّر صفحات للشركات والخدمات، مع Deployment workflow بـ Static export.",
    "highlights": [
      "هيكل الشركات وصفحة لكل Business",
      "صفحات التواصل والصفحات القانونية",
      "الـ Content منفصل عن الـ Page components",
      "Static export بـ Next.js مع Checks للـ Routes والـ Accessibility والـ SEO"
    ]
  },
  "searxng": {
    "tagline": "Fork من SearXNG، الـ Metasearch engine الـ Open-source اللي بيجمع النتايج من أكتر من Search service.",
    "highlights": [
      "البحث في Search engines متظبطة من واجهة واحدة",
      "Search categories و Preferences و Output formats اختيارية",
      "Search service Self-hosted تقدر تظبطها"
    ]
  },
  "hermes-agent": {
    "tagline": "Fork من Hermes Agent بتاع Nous Research، وهو AI assistant بـ CLI تفاعلي و Tool execution و Messaging gateway وأوامر للـ Scheduled tasks.",
    "description": "Fork من Hermes Agent بتاع Nous Research، وهو AI assistant بـ CLI تفاعلي و Tool execution و Messaging gateway وأوامر للـ Scheduled tasks. حق التأليف الأصلي لـ Nous Research والمساهمين فيه.",
    "highlights": [
      "CLI تفاعلي للـ Agent",
      "أوامر للـ Gateway والـ Scheduled tasks",
      "Assistant workflows مبنية على Tools و Skills"
    ]
  },
  "omniroute": {
    "tagline": "Fork من OmniRoute AI gateway.",
    "description": "Fork من OmniRoute AI gateway، بيوفّر Endpoint واحد للـ Routing بين Model providers، و Fallback policies، وإعدادات من Dashboard. حق التأليف الأصلي للمشروع الأصلي والمساهمين فيه.",
    "highlights": [
      "Gateway واحد لكل الـ Model providers",
      "إعدادات الـ Provider routing والـ Fallback",
      "Admin dashboard"
    ]
  },
  "openclaw": {
    "tagline": "Fork من OpenClaw، Personal AI assistant مفتوح المصدر فيه Gateway و Integrations مع تطبيقات الرسايل و Native clients.",
    "description": "Fork من OpenClaw، Personal AI assistant مفتوح المصدر فيه Gateway و Integrations مع تطبيقات الرسايل و Native clients. الـ Assistant الأصلي بيطوّره مشروع OpenClaw والمساهمين فيه.",
    "highlights": [
      "Gateway لـ Assistant شخصي أو مشترك",
      "Integrations مع قنوات الرسايل",
      "Model و Agent providers تقدر تظبطهم",
      "تطبيقات Native مصاحبة"
    ]
  },
  "github-profile": {
    "tagline": "الـ Profile repository اللي ورا صفحة حساب GitHub، بيعرض مشاريع مختارة واهتمامات تقنية ولينكات للـ Portfolio.",
    "highlights": [
      "مقدمة عن البروفايل ونظرة على التقنيات",
      "لينكات لـ Repositories مميزة",
      "لينكات للـ Portfolio والتواصل المهني"
    ]
  },
  "personal-memory-website": {
    "tagline": "Static website صغير لإهداء شخصي ومعرض ذكريات بالصور والفيديو.",
    "highlights": [
      "Landing page وصفحة إهداء ومعرض ذكريات",
      "عرض الصور والفيديوهات والصوت اللي مع الموقع",
      "Styling مخصوص للصفحات من غير Build framework"
    ]
  },
  "mizan": {
    "tagline": "تطبيق Android لإدارة الفلوس الشخصية Offline-first مع AI copilot.",
    "description": "MIZAN (ميزان) تطبيق Android Native لإدارة الفلوس الشخصية معمول بـ Jetpack Compose و Room. بيتابع الدخل والمصاريف والحسابات بأكتر من عملة والميزانيات والفواتير والديون وأهداف التوفير وهو Offline بالكامل، وبيخزّن المبالغ كـ Integers بأصغر وحدة للعملة عشان مفيش Rounding errors، وكل رقم بيعدّي على Accounting engine مركزي واحد. وفيه Natural-language parser بلغتين بيحوّل جمل زي \"صرفت 150 جنيه على الغدا النهارده\" أو اللي زيها بالإنجليزي لـ Transactions، و AI copilot بيدّي نصايح من الـ Ledger الحقيقي عن طريق أي Gateway متوافق مع OpenAI، ولو مفيش نت بيرجع لحسابات ثابتة.",
    "problem": "أغلب تطبيقات الفلوس محتاجة Cloud account وبتغلط في التحويلات والفلوس المرتجعة وسداد الكريدت كارد، فالناس عمرها ما بتاخد صورة تثق فيها عن الـ Cash flow بتاعها.",
    "highlights": [
      "Room database Offline-first كمصدر وحيد للحقيقة",
      "حسابات العملة بـ Integers و Accounting engine مركزي للتحويلات والمرتجعات وسداد الكروت",
      "إدخال الـ Transactions باللغة الطبيعية بالإنجليزي والعربي",
      "AI financial copilot مع Health score من 0 لـ 100 تقدر تفهمه وكشف للصرف الغريب",
      "Donut chart للصرف و Bar chart أسبوعي و Calendar heatmap",
      "واجهة بلغتين وبتدعم EGP و USD و EUR و SAR و AED"
    ]
  },
  "autonomous-vehicle-object-detection": {
    "tagline": "Object detection على الطريق بـ YOLO11 مع ONNX inference و MLOps gates و Benchmarks تتعاد بنفس النتيجة.",
    "description": "Pipeline لـ Object detection في مشاهد الطريق مبني على YOLO11 مع PyTorch و OpenCV و ONNX Runtime. بيدرّب موديلات مرشحة ويقارن بينها، وبيعمل Benchmark للـ Inference كامل على الـ CPU، وبيسجّل كل Run بالـ Hashes والـ Latency percentiles، ومبيرقّيش أي موديل غير لما يعدّي Quality و Parity و Runtime gates واضحة متسجلة في MLflow. والـ README بيعرض النتايج بأمانة: الـ YOLO11s package المختار بيوصل لـ 29.21 FPS على الـ CPU workload المتسجل، لكن الـ Holdout recall 22.96%، فلسه Development candidate.",
    "problem": "Demos الـ Detection كتير بتعرض السرعة من غير ما توضّح الموديل بيعتمد عليه قد إيه، وده بيخبّي الفرق بين Prototype وحاجة آمنة تتركّب على كاميرا عربية.",
    "highlights": [
      "تدريب YOLO11 ومقارنة الموديلات على 96 صورة فيها 1,691 Object متعلّم عليه",
      "ONNX Runtime inference على الـ CPU بسرعة 29.21 FPS على الـ Workload المتسجل",
      "MLflow tracking مع Quality و Parity و Runtime promotion gates و Atomic rollback",
      "115 Automated test و Live preview بالـ Webcam على Windows",
      "Metrics لكل Class و Error analysis منشورين مع الموديل"
    ],
    "notes": [
      "Development candidate بس: الـ Holdout recall 22.96%، ولسه متأكدناش إنه ينفع لكاميرات العربيات."
    ]
  },
  "srcl": {
    "tagline": "منصة عربي RTL لقوايم الجاهزية قبل الشيفتات، لمشرفين ومديرين مواقع الإعاشة.",
    "description": "SRCL منصة ويب عربي RTL بتستخدمها شركة إعاشة في مواقع عملائها. المشرفين بيملوا Checklist فيها 68 سؤال في 10 أقسام في أول كل شيفت، والمديرين والـ Admins بيتابعوا الجاهزية ويحلّوا البنود اللي اتعلّم عليها ويديروا الحسابات. وفيه Background worker بيبعت تذكيرات متجدولة على Telegram والإيميل طول الشيفت لحد ما التقرير يتبعت أو الشيفت يخلص. والمنصة Self-hosted على Dokploy مع PostgreSQL.",
    "problem": "تسليم الشيفتات على الورق أو في الشات بيخلي المديرين مش عارفين أنهي مواقع جاهزة وأنهي مشاكل محدش تابعها.",
    "highlights": [
      "Checklist فيها 68 سؤال في 10 أقسام ببنود على حسب الحالة",
      "Workflows حسب الدور للمشرف والمدير والـ Admin",
      "Reminder worker موثوق بيستخدم Telegram و Resend مع Webhook delivery tracking",
      "PostgreSQL مع Migrations مترتبة ومتأمّنة بـ Checksums",
      "Self-hosted على Dokploy، ومعاه Build بديل على Cloudflare Workers"
    ]
  },
  "nexahr": {
    "tagline": "HRIS بلغتين فيه 14 Module، و Role-based access، ومجموعة UML كاملة.",
    "description": "NexaHR سيستم Full-stack لإدارة الموظفين (HRIS) معمول كمشروع لمادة Software Engineering II في MTI. بيغطي 14 HR module، منها الحضور، والموافقة على الأجازات، والـ Onboarding، والـ Tasks، والأداء، ومحاكاة المرتبات بالجنيه، مع Role-based access control وواجهات بالعامية المصرية (RTL) والإنجليزي. والـ Repository فيه مجموعة UML كاملة: Use case و Activity و Sequence و Class و ER و State machine و Component و Deployment diagrams، ومعاهم Traceability matrix من الـ Requirements للكود.",
    "highlights": [
      "14 HRIS module مع Workflows للأجازات والحضور والـ Onboarding",
      "Role-based access control مع صفحات مرتبات سرية",
      "واجهات بالعامية المصرية (RTL) والإنجليزي (LTR)",
      "Clean architecture من خمس Layers",
      "مجموعة UML و ER كاملة مع Traceability matrix"
    ]
  },
  "scarfy": {
    "tagline": "متجر E-commerce و Admin dashboard لبراند Premium للأوشحة والطُرح.",
    "description": "Scarfy (سكارفي) منصة E-commerce كاملة لبراند Premium للأوشحة والطُرح. الزباين بيتصفحوا المنتجات، ويعملوا Wishlist، ويديروا الـ Cart ويعملوا Checkout، والـ Admin dashboard بيدير المنتجات والأقمشة والأوردرات والأرباح. شغال بـ Frontend على React و Vite مع Express server، و PostgreSQL عن طريق Drizzle ORM، و Firebase authentication، و Features بـ Gemini على السيرفر.",
    "highlights": [
      "Storefront فيه Wishlist و Cart و Checkout",
      "Admin dashboard للمنتجات والأقمشة والأوردرات والأرباح",
      "حسابات للعملاء وصفحات بروفايل",
      "Gemini integration على السيرفر"
    ]
  },
  "trio-business-card-generator": {
    "tagline": "Business card generator مع vCard QR codes شغالة Offline و Export بجودة عالية.",
    "description": "Business card generator داخلي لـ TRIO Catering، واحدة من شركات Soliman Group. بيعمل الكروت من Templates بالطول والعرض، وبيولّد vCard 3.0 QR codes من غير نت، وبيعمل Export لصور و PDFs بجودة عالية.",
    "highlights": [
      "توليد vCard 3.0 QR codes Offline",
      "Templates للكروت بالطول والعرض",
      "Export لصور و PDF بجودة عالية"
    ]
  },
  "openwa": {
    "tagline": "Fork من OpenWA، WhatsApp API gateway مجاني ومفتوح المصدر و Self-hosted.",
    "description": "Fork من OpenWA، Gateway Self-hosted بيتيح رسايل WhatsApp عن طريق REST API، مع Web dashboard للـ Sessions والـ Webhooks والـ API keys. حق التأليف الأصلي للـ Maintainers بتوع OpenWA.",
    "highlights": [
      "REST API لرسايل WhatsApp",
      "Dashboard للـ Sessions والـ Webhooks والـ API keys",
      "أكتر من Session في نفس الوقت و MCP server للـ AI agents"
    ]
  }
};

export const categoryLabelsAr: Record<ProjectCategory, string> = {
  "AI Products": "منتجات AI",
  "Generative AI & Agents": "Generative AI و Agents",
  "Machine Learning": "Machine Learning",
  "NLP & Speech": "NLP والكلام",
  "Data Science": "Data Science",
  "Full-Stack Systems": "سيستمز Full-Stack",
  "Developer Tools": "أدوات للـ Developers",
  "Research & Coursework": "أبحاث وشغل دراسي",
};

export const statusLabelsAr: Record<ProjectStatus, string> = {
  Production: "شغال في Production",
  "Active Development": "شغالين عليه",
  Research: "Research",
  Prototype: "Prototype",
  Scaffold: "هيكل مبدئي",
  "Archived Submission": "تسليم متأرشف",
  Completed: "خلص",
};

/** Project roles; titles that are standard job titles stay in English. */
export const roleLabelsAr: Record<string, string> = {
  Founder: "Founder",
  Student: "طالب",
  "Fork owner; upstream authors credited": "صاحب الـ Fork، والفضل لأصحاب المشروع الأصلي",
};

/** Architecture entries that are descriptions rather than product names. */
export const architectureLabelsAr: Record<string, string> = {
  "AI assistant": "AI assistant",
  "AI gateway routing": "AI gateway routing",
  "ASP.NET Core API integration": "Integration مع ASP.NET Core API",
  "Acoustic and linguistic features": "Acoustic و Linguistic features",
  "Android client": "تطبيق Android",
  "Arabic RTL": "واجهة عربي RTL",
  "Cloudflare Workers (alternate)": "Cloudflare Workers (بديل)",
  "Extra Trees / SVM / MLP research classifiers": "Research classifiers: Extra Trees / SVM / MLP",
  "Frozen HuBERT embeddings": "HuBERT embeddings متجمّدة",
  "HostGator deployment scripts": "Deployment scripts على HostGator",
  "Natural-language transaction parser": "Parser للـ Transactions باللغة الطبيعية",
  "Python extraction engine": "Extraction engine بـ Python",
  "Reminder worker": "Reminder worker",
};
