import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  publications as basePublications,
  leadershipPrograms as basePrograms,
  foundationalIntellectualWorks as baseWorks,
  type ProgramItem as BaseProgramItem,
  type FoundationalWork as BaseFoundationalWork,
} from "./content";
import {
  preprintsSeed,
  ideasSeed,
  newsSeed,
  type PaperItem,
  type IdeaItem,
  type NewsItem,
} from "./seed-papers";
import geneLatencyCover from "../assets/books/gene-latency.jpg";
import saudiSchoolCover from "../assets/books/saudi-school.jpg";
import lexiconCover from "../assets/books/lexicon.jpg";
import existentialCover from "../assets/books/existential.jpg";
import homelandCover from "../assets/books/homeland.jpg";
import articlesCover from "../assets/books/articles.jpg";

export type { PaperItem, IdeaItem, NewsItem };

export interface DynamicProgram extends BaseProgramItem {
  track?: string;
  level?: string;
  subtitle?: string;
  arabicSubtitle?: string;
  fee?: string;
  feeSar?: string;
  isFreeAfterTwoPaid?: boolean;
  format?: string;
  language?: string;
  outcomes?: string[];
  arabicOutcomes?: string[];
  perspectives?: string[];
  instructor?: string;
}

export interface DynamicWork extends BaseFoundationalWork {
  category?: string;
  language?: string;
  edition?: string;
  isbn?: string;
  legalDeposit?: string;
  coverImage?: string | undefined;
}

export interface CourseRegistration {
  id: string;
  referenceCode: string;
  createdAt: string;
  courseId: string;
  courseTitle: string;
  fullName: string;
  email: string;
  country: string;
  preferredLanguage: string;
  registrationType: "individual" | "institution";
  institutionName?: string | undefined;
  participants: number;
  notes?: string | undefined;
  status: "pending" | "confirmed" | "invoiced";
}

export interface InquirySubmission {
  id: string;
  referenceCode: string;
  createdAt: string;
  source: "contact" | "partnership" | "collaboration" | "newsletter" | "work";
  fullName: string;
  organization: string;
  email?: string | undefined;
  country?: string | undefined;
  subjectOrTrack: string;
  message: string;
  links?: string | undefined;
  publicNetworkConsent?: boolean | undefined;
  status: "new" | "reviewed" | "archived";
}

export interface CmsState {
  papers: PaperItem[];
  programs: DynamicProgram[];
  works: DynamicWork[];
  ideas: IdeaItem[];
  news: NewsItem[];
  registrations: CourseRegistration[];
  inquiries: InquirySubmission[];
  textOverrides: Record<string, string>;
  imageOverrides: Record<string, string>;
  adminPasscode: string;
}

const STORAGE_KEY = "alrohaimi_cms_v1";

function buildInitialState(): CmsState {
  const mappedBasePubs: PaperItem[] = basePublications.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    paperType: "Monograph",
    strand: "Center Monographs & Treatises",
    arabicStrand: "الأعمال والدراسات التأسيسية للمركز",
    category: p.category,
    arabicCategory: p.arabicCategory,
    date: p.year,
    year: p.year,
    author: p.author,
    status: "Published Center Monograph",
    arabicStatus: "إصدار مؤسسي منشور",
  }));

  const mappedPrograms: DynamicProgram[] = basePrograms.map((p) => ({
    ...p,
    track: "Professional and executive",
    level: "Executive",
    fee: "Institutional / Cohort Quoted",
    format: "In-person & Interactive Virtual",
    language: "Arabic & English",
    instructor: "Dr. Abdulmohsen H. Alrohaimi",
  }));

  const publicAndOpenCourses: DynamicProgram[] = [
    {
      id: "cognitive-sovereignty-foundations",
      title: "Cognitive Sovereignty: Foundations",
      arabicTitle: "السيادة الإدراكية: الأسس والمفاهيم",
      subtitle: "Understanding what systems decide in our name",
      arabicSubtitle: "فهم ما تقرره الأنظمة الخوارزمية نيابة عنا",
      description:
        "An open introduction to cognitive sovereignty: the human capacity to understand, interpret and, where needed, change what algorithmic systems decide on a person's behalf.",
      arabicDescription:
        "مقدمة مفتوحة حول السيادة الإدراكية: قدرة الإنسان على فهم وتفسير وتغيير ما تقرره الأنظمة الخوارزمية نيابة عنه.",
      audience: "General public, students, researchers, and professionals",
      arabicAudience: "الجمهور العام والباحثون والمهنيون",
      duration: "6 learning hours",
      arabicDuration: "6 ساعات تعليمية",
      outcomes: [
        "Explain cognitive sovereignty and its three working capacities: controlling interpretation, managing balance, and independence from unexamined influence.",
        "Recognise the three conditions under which tools turn into steering systems: over-reliance, untested trust and the absence of critical awareness.",
        "Compare this framework with epistemic autonomy, media and information literacy, and the debate on nudging.",
        "Apply a short personal routine for checking where a belief or choice came from.",
      ],
      arabicOutcomes: [
        "شرح السيادة الإدراكية وقدراتها الثلاث: التحكم في التفسير، وإدارة التوازن، والاستقلال عن التأثير غير المفحوص.",
        "تمييز الشروط الثلاثة التي تتحول فيها الأدوات إلى أنظمة توجيه.",
        "تطبيق روتين شخصي لفحص مصدر المعتقدات والاختيارات.",
      ],
      modules: [
        "What is perceived, and who arranges it",
        "From tool to steering system",
        "Three capacities of cognitive sovereignty",
        "Other ways of seeing the problem",
        "A personal practice: five-question routine",
      ],
      arabicModules: [
        "ما الذي يُدرك، ومن يرتبه؟",
        "من أداة إلى نظام توجيه",
        "القدرات الثلاث للسيادة الإدراكية",
        "طرق أخرى لرؤية المشكلة",
        "ممارسة شخصية: روتين الأسئلة الخمسة",
      ],
      track: "Public education",
      level: "Introductory",
      fee: "Free after enrolling in two paid courses",
      isFreeAfterTwoPaid: true,
      format: "Self-paced online, with optional live discussion",
      language: "Arabic or English",
      perspectives: [
        "Epistemic autonomy and relational accounts of autonomy",
        "Behavioural economics and the nudge debate (Thaler & Sunstein, 2008)",
        "Critiques of surveillance capitalism (Zuboff, 2019) & filter-bubble studies (Bruns, 2019)",
        "UNESCO Media and Information Literacy framework",
      ],
      instructor: "Dr. Abdulmohsen H. Alrohaimi",
    },
    {
      id: "interpretive-sovereignty",
      title: "Interpretive Sovereignty: Facts, Interpretations and Alternative Explanations",
      arabicTitle: "السيادة التفسيرية: الحقائق والتفسيرات والبدائل",
      subtitle: "A practical course in reading claims, including AI-generated ones",
      arabicSubtitle: "مساق عملي في قراءة الادعاءات بما فيها المولدة بالذكاء الاصطناعي",
      description:
        "A course in the discipline of interpretation: telling facts from interpretations, checking sources and evidence, and comparing alternative explanations before settling on one.",
      arabicDescription:
        "مساق في انضباط التفسير: التمييز بين الحقائق والتفسيرات، وفحص المصادر والأدلة، ومقارنة التفسيرات البديلة.",
      audience: "Students, analysts, journalists, and AI users",
      arabicAudience: "الطلبة والمحللون والإعلاميون ومستخدمو الذكاء الاصطناعي",
      duration: "8 learning hours",
      arabicDuration: "8 ساعات تعليمية",
      outcomes: [
        "Separate empirical facts from interpretive frames in media and AI outputs.",
        "Audit source chains and evidence quality systematically.",
        "Construct competing hypotheses before committing to an explanation.",
      ],
      arabicOutcomes: [
        "فصل الحقائق التجريبية عن الأطر التفسيرية في مخرجات الإعلام والذكاء الاصطناعي.",
        "تدقيق سلسلة المصادر وجودة الأدلة بشكل منهجي.",
      ],
      modules: [
        "Anatomy of a claim",
        "Facts vs. interpretive framing",
        "Auditing AI-generated syntheses",
        "Alternative explanations matrix",
      ],
      arabicModules: [
        "تشريح الادعاء المعرفي",
        "الحقائق مقابل التأطير التفسيري",
        "تدقيق مخرجات الذكاء الاصطناعي",
        "مصفوفة التفسيرات البديلة",
      ],
      track: "Public education",
      level: "Introductory",
      fee: "Free after enrolling in two paid courses",
      isFreeAfterTwoPaid: true,
      format: "Self-paced online",
      language: "Arabic or English",
      instructor: "Dr. Abdulmohsen H. Alrohaimi",
    },
    {
      id: "existential-resistance-literature-course",
      title: "Existential Resistance Literature",
      arabicTitle: "أدب المقاومة الوجودية",
      subtitle: "How literature protects the human in the age of algorithms",
      arabicSubtitle: "كيف يحمي الأدب الإنسان في عصر الخوارزميات",
      description:
        "A reading course on Existential Resistance Literature, the literary branch proposed in the author's manifesto, read alongside existentialist, resistance and dystopian traditions.",
      arabicDescription:
        "مساق قرائي في أدب المقاومة الوجودية مقروءاً جنباً إلى جنب مع التقاليد الوجودية وأدب المقاومة والديستوبيا.",
      audience: "Readers, writers, humanities scholars, and thinkers",
      arabicAudience: "القراء والكتاب وباحثو الإنسانيات",
      duration: "10 learning hours",
      arabicDuration: "10 ساعات تعليمية",
      outcomes: [
        "Analyze literature as an epistemic defense against algorithmic reductionism.",
        "Compare Existential Resistance Literature with classical existentialist and dystopian canons.",
      ],
      arabicOutcomes: [
        "تحليل الأدب كدفاع معرفي ضد الاختزال الخوارزمي.",
        "مقارنة أدب المقاومة الوجودية بالمدونات الوجودية والديستوبية.",
      ],
      modules: [
        "The founding manifesto",
        "Predictability vs. understandability",
        "Existentialist and dystopian dialogues",
        "Narrative as cognitive sovereignty",
      ],
      arabicModules: [
        "البيان التأسيسي",
        "القابلية للتنبؤ مقابل القابلية للفهم",
        "حوارات الوجودية والديستوبيا",
        "السرد بوصفه سيادة إدراكية",
      ],
      track: "Public education",
      level: "Introductory",
      fee: "20 USD (75 SAR) per participant",
      feeSar: "75 SAR",
      format: "Online seminar & reading circles",
      language: "Arabic or English",
      instructor: "Dr. Abdulmohsen H. Alrohaimi",
    },
    {
      id: "latency-to-emergence",
      title: "From Latency to Emergence: A Theory of Transformation",
      arabicTitle: "من الكمون إلى الانبثاق: نظرية في التحول",
      subtitle: "Why change happens in some cases and not in others",
      arabicSubtitle: "لماذا يحدث التحول في حالات ولا يحدث في أخرى",
      description:
        "An introduction to the Alrohaimi theory of transformation, which explains change through latency, perception and time held together by balance, integration and awareness, set beside other theories of change.",
      arabicDescription:
        "مقدمة إلى نظرية الرحيمي في التحول التي تفسر التغيير عبر الكمون والإدراك والزمن.",
      audience: "Change practitioners, researchers, and lifelong learners",
      arabicAudience: "ممارسو التغيير والباحثون",
      duration: "8 learning hours",
      arabicDuration: "8 ساعات تعليمية",
      outcomes: [
        "Understand the continuum from latent potential to visible institutional emergence.",
        "Compare the Alrohaimi transformation model with classical change-management theories.",
      ],
      arabicOutcomes: [
        "فهم المتصل من الإمكان الكامن إلى الانبثاق المؤسسي.",
        "مقارنة نموذج الرحيمي بنظريات إدارة التغيير الكلاسيكية.",
      ],
      modules: [
        "What is structured latency?",
        "Thresholds of emergence",
        "Qualitative time & balance",
        "Comparative theories of change",
      ],
      arabicModules: [
        "ما هو الكمون المنظم؟",
        "عتبات الانبثاق",
        "الزمن النوعي والتوازن",
        "نظريات التغيير المقارنة",
      ],
      track: "Public education",
      level: "Intermediate",
      fee: "20 USD (75 SAR) per participant",
      feeSar: "75 SAR",
      format: "Self-paced online",
      language: "Arabic or English",
      instructor: "Dr. Abdulmohsen H. Alrohaimi",
    },
  ];

  const baseCovers: Record<string, string> = {
    "fiw-001": saudiSchoolCover,
    "fiw-002": lexiconCover,
    "fiw-003": existentialCover,
  };

  const mappedWorks: DynamicWork[] = baseWorks.map((w, idx) => ({
    ...w,
    category: idx === 2 ? "Thought and literature" : "Leadership",
    language: "Arabic & English",
    coverImage: baseCovers[w.id],
  }));

  const additionalWorks: DynamicWork[] = [
    {
      id: "work-gene-latency",
      code: "WORK-01",
      coverImage: geneLatencyCover,
      title: {
        en: "Gene Latency: Rethinking the Functional Architecture of the Genome",
        ar: "الكمون الجيني: إعادة التفكير في البنية الوظيفية للجينوم",
      },
      classification: {
        en: "Scientific Book & Theoretical Framework",
        ar: "كتاب علمي وإطار نظري مقترح",
      },
      description: {
        en: "The book that sets out the gene latency framework in full: the paradox of a genome that preserves inactive information, the latency spectrum from active gene to pseudogene, seven axioms, and the proposed Law of Biological Latency.",
        ar: "الكتاب الذي يعرض إطار الكمون الجيني كاملاً: مفارقة الجينوم الذي يحفظ معلومات غير نشطة، وطيف الكمون، والبديهيات السبع، وقانون الكمون البيولوجي المقترح.",
      },
      scientificStatusNote: {
        en: "A proposed theoretical framework, offered for discussion and empirical testing.",
        ar: "إطار نظري مقترح مطروح للنقاش والاختبار التجريبي.",
      },
      roleInSystem: {
        en: "Sets out the biological foundations of the Alrohaimi Theory.",
        ar: "يضع الأسس البيولوجية لنظرية الرحيمي.",
      },
      supportedAreas: [
        { en: "Genomic Memory", ar: "الذاكرة الجينومية" },
        { en: "Pharmacogenomics", ar: "علم الصيدلة الجيني" },
      ],
      keyHighlights: [
        { en: "Latency Spectrum", ar: "طيف الكمون" },
        { en: "Seven Axioms", ar: "البديهيات السبع" },
        { en: "Law of Biological Latency", ar: "قانون الكمون البيولوجي" },
        { en: "CYP2B7 Evidence", ar: "شواهد CYP2B7" },
      ],
      category: "Science",
      language: "English (original); Arabic edition translated by the author",
      edition: "First edition, 1448 AH / 2026, Riyadh",
      isbn: "978-603-07-0934-2",
      legalDeposit: "1448/9053",
    },
    {
      id: "work-homeland",
      code: "WORK-05",
      coverImage: homelandCover,
      title: {
        en: "The Homeland Series (Trilogy)",
        ar: "ثلاثية الوطن",
      },
      classification: {
        en: "Novel Trilogy — Existential Resistance Literature",
        ar: "ثلاثية روائية — أدب المقاومة الوجودية",
      },
      description: {
        en: "A literary trilogy extending Existential Resistance Literature into narrative fiction, exploring memory, belonging, and human coherence amid rapid technological and civilizational change.",
        ar: "ثلاثية روائية تمتد بأدب المقاومة الوجودية إلى السرد الأدبي، مستكشفةً الذاكرة والانتماء والتماسك الإنساني.",
      },
      scientificStatusNote: {
        en: "Published Literary Work.",
        ar: "عمل أدبي منشور.",
      },
      roleInSystem: {
        en: "Applies existential resistance concepts in literary form.",
        ar: "تطبيق مفاهيم المقاومة الوجودية في قالب سردي روائي.",
      },
      supportedAreas: [
        { en: "Existential Resistance Literature", ar: "أدب المقاومة الوجودية" },
      ],
      keyHighlights: [
        { en: "Memory & Belonging", ar: "الذاكرة والانتماء" },
        { en: "Human Coherence", ar: "التماسك الإنساني" },
        { en: "Existential Narrative", ar: "السرد الوجودي" },
      ],
      category: "Thought and literature",
      language: "Arabic",
    },
    {
      id: "work-articles-book",
      code: "WORK-06",
      coverImage: articlesCover,
      title: {
        en: "From Culture of Change to Peak Impact",
        ar: "من ثقافة التغيير إلى قمة التأثير",
      },
      classification: {
        en: "Essays Built from «الوعي السعودي»",
        ar: "مقالات مستمدة من سلسلة «الوعي السعودي»",
      },
      description: {
        en: "A book built from the «الوعي السعودي» essays examining cultural readiness, institutional awareness, and sustainable civilizational impact.",
        ar: "كتاب مستمد من مقالات «الوعي السعودي» يتناول ثقافة التغيير والوعي المؤسسي وصناعة الأثر المستدام.",
      },
      scientificStatusNote: {
        en: "First Edition · Available on Samawy.",
        ar: "الطبعة الأولى · متاح على منصة سماوي.",
      },
      roleInSystem: {
        en: "Connects public intellectual discourse with institutional transformation.",
        ar: "يربط الخطاب الفكري العام بالتحول المؤسسي.",
      },
      supportedAreas: [
        { en: "Saudi Consciousness", ar: "الوعي السعودي" },
        { en: "Cultural Transformation", ar: "التحول الثقافي" },
      ],
      keyHighlights: [
        { en: "Saudi Consciousness", ar: "الوعي السعودي" },
        { en: "Culture of Change", ar: "ثقافة التغيير" },
        { en: "Sustainable Impact", ar: "الأثر المستدام" },
      ],
      category: "Thought and literature",
      language: "Arabic",
      edition: "First edition",
      isbn: "978-603-06-0333-6",
      legalDeposit: "1447/9163",
    },
  ];

  return {
    papers: [...preprintsSeed, ...mappedBasePubs],
    programs: [...publicAndOpenCourses, ...mappedPrograms],
    works: [...additionalWorks, ...mappedWorks],
    ideas: ideasSeed,
    news: newsSeed,
    registrations: [],
    inquiries: [],
    textOverrides: {},
    imageOverrides: {},
    adminPasscode: "Riyaadh@06741",
  };
}

interface CmsContextValue {
  state: CmsState;
  hydrated: boolean;
  // Papers
  addPaper: (paper: Omit<PaperItem, "id">) => void;
  updatePaper: (id: string, patch: Partial<PaperItem>) => void;
  deletePaper: (id: string) => void;
  // Programs / Courses
  addProgram: (program: Omit<DynamicProgram, "id">) => void;
  updateProgram: (id: string, patch: Partial<DynamicProgram>) => void;
  deleteProgram: (id: string) => void;
  // Works / Books
  addWork: (work: Omit<DynamicWork, "id">) => void;
  updateWork: (id: string, patch: Partial<DynamicWork>) => void;
  deleteWork: (id: string) => void;
  // Ideas
  addIdea: (idea: Omit<IdeaItem, "id">) => void;
  updateIdea: (id: string, patch: Partial<IdeaItem>) => void;
  deleteIdea: (id: string) => void;
  // News
  addNews: (item: Omit<NewsItem, "id">) => void;
  updateNews: (id: string, patch: Partial<NewsItem>) => void;
  deleteNews: (id: string) => void;
  // Registrations
  addRegistration: (
    reg: Omit<CourseRegistration, "id" | "referenceCode" | "createdAt" | "status">,
  ) => CourseRegistration;
  updateRegistrationStatus: (id: string, status: CourseRegistration["status"]) => void;
  deleteRegistration: (id: string) => void;
  getConfirmedPaidCount: (email: string) => number;
  // Inquiries
  addInquiry: (
    inq: Omit<InquirySubmission, "id" | "referenceCode" | "createdAt" | "status">,
  ) => InquirySubmission;
  updateInquiryStatus: (id: string, status: InquirySubmission["status"]) => void;
  deleteInquiry: (id: string) => void;
  // Site-wide Visual Text & Image Overrides
  visualEditMode: boolean;
  setVisualEditMode: (enabled: boolean) => void;
  setTextOverride: (originalText: string, newText: string) => void;
  removeTextOverride: (originalText: string) => void;
  setImageOverride: (originalSrc: string, newSrc: string) => void;
  removeImageOverride: (originalSrc: string) => void;
  // Admin & Backup
  setAdminPasscode: (code: string) => void;
  exportJson: () => string;
  importJson: (raw: string) => boolean;
  resetToDefaults: () => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CmsState>(buildInitialState);
  const [hydrated, setHydrated] = useState(false);
  const [visualEditMode, setVisualEditModeState] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CmsState>;
        const defaults = buildInitialState();
        const defaultCovers = new Map(defaults.works.map((w) => [w.id, w.coverImage]));
        const hydratedWorks = Array.isArray(parsed.works)
          ? parsed.works.map((w) => ({
              ...w,
              coverImage:
                !w.coverImage || w.coverImage.startsWith("/images/books/")
                  ? defaultCovers.get(w.id)
                  : w.coverImage,
            }))
          : defaults.works;
        setState({
          papers: Array.isArray(parsed.papers) ? parsed.papers : defaults.papers,
          programs: Array.isArray(parsed.programs) ? parsed.programs : defaults.programs,
          works: hydratedWorks,
          ideas: Array.isArray(parsed.ideas) ? parsed.ideas : defaults.ideas,
          news: Array.isArray(parsed.news) ? parsed.news : defaults.news,
          registrations: Array.isArray(parsed.registrations) ? parsed.registrations : [],
          inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
          textOverrides: parsed.textOverrides && typeof parsed.textOverrides === "object" ? parsed.textOverrides : {},
          imageOverrides: parsed.imageOverrides && typeof parsed.imageOverrides === "object" ? parsed.imageOverrides : {},
          adminPasscode:
            !parsed.adminPasscode || parsed.adminPasscode === "alrohaimi2026"
              ? defaults.adminPasscode
              : parsed.adminPasscode,
        });
      }
    } catch {
      // Fallback to defaults if localStorage is unavailable or corrupt
    }
    setHydrated(true);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setState(JSON.parse(e.newValue) as CmsState);
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const persist = (updater: (prev: CmsState) => CmsState) => {
    setState((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  };

  const uid = (prefix: string) =>
    `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  const value: CmsContextValue = {
    state,
    hydrated,
    addPaper: (paper) =>
      persist((s) => ({
        ...s,
        papers: [{ ...paper, id: uid("paper") }, ...s.papers],
      })),
    updatePaper: (id, patch) =>
      persist((s) => ({
        ...s,
        papers: s.papers.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      })),
    deletePaper: (id) =>
      persist((s) => ({ ...s, papers: s.papers.filter((p) => p.id !== id) })),

    addProgram: (program) =>
      persist((s) => ({
        ...s,
        programs: [{ ...program, id: uid("course") }, ...s.programs],
      })),
    updateProgram: (id, patch) =>
      persist((s) => ({
        ...s,
        programs: s.programs.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      })),
    deleteProgram: (id) =>
      persist((s) => ({ ...s, programs: s.programs.filter((p) => p.id !== id) })),

    addWork: (work) =>
      persist((s) => ({
        ...s,
        works: [{ ...work, id: uid("work") }, ...s.works],
      })),
    updateWork: (id, patch) =>
      persist((s) => ({
        ...s,
        works: s.works.map((w) => (w.id === id ? { ...w, ...patch } : w)),
      })),
    deleteWork: (id) =>
      persist((s) => ({ ...s, works: s.works.filter((w) => w.id !== id) })),

    addIdea: (idea) =>
      persist((s) => ({
        ...s,
        ideas: [{ ...idea, id: uid("idea") }, ...s.ideas],
      })),
    updateIdea: (id, patch) =>
      persist((s) => ({
        ...s,
        ideas: s.ideas.map((i) => (i.id === id ? { ...i, ...patch } : i)),
      })),
    deleteIdea: (id) =>
      persist((s) => ({ ...s, ideas: s.ideas.filter((i) => i.id !== id) })),

    addNews: (item) =>
      persist((s) => ({
        ...s,
        news: [{ ...item, id: uid("news") }, ...s.news],
      })),
    updateNews: (id, patch) =>
      persist((s) => ({
        ...s,
        news: s.news.map((n) => (n.id === id ? { ...n, ...patch } : n)),
      })),
    deleteNews: (id) =>
      persist((s) => ({ ...s, news: s.news.filter((n) => n.id !== id) })),

    addRegistration: (reg) => {
      const created: CourseRegistration = {
        ...reg,
        id: uid("enr"),
        referenceCode: `ENR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString(),
        status: reg.registrationType === "institution" ? "invoiced" : "pending",
      };
      persist((s) => ({
        ...s,
        registrations: [created, ...s.registrations],
      }));
      return created;
    },
    updateRegistrationStatus: (id, status) =>
      persist((s) => ({
        ...s,
        registrations: s.registrations.map((r) => (r.id === id ? { ...r, status } : r)),
      })),
    deleteRegistration: (id) =>
      persist((s) => ({
        ...s,
        registrations: s.registrations.filter((r) => r.id !== id),
      })),
    getConfirmedPaidCount: (email) => {
      const normalized = email.trim().toLowerCase();
      if (!normalized) return 0;
      const confirmedCourseIds = new Set(
        state.registrations
          .filter(
            (r) =>
              r.email.trim().toLowerCase() === normalized &&
              r.status === "confirmed",
          )
          .map((r) => r.courseId),
      );
      return confirmedCourseIds.size;
    },

    addInquiry: (inq) => {
      const created: InquirySubmission = {
        ...inq,
        id: uid("inq"),
        referenceCode: `INQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString(),
        status: "new",
      };
      persist((s) => ({
        ...s,
        inquiries: [created, ...s.inquiries],
      }));
      return created;
    },
    updateInquiryStatus: (id, status) =>
      persist((s) => ({
        ...s,
        inquiries: s.inquiries.map((i) => (i.id === id ? { ...i, status } : i)),
      })),
    deleteInquiry: (id) =>
      persist((s) => ({
        ...s,
        inquiries: s.inquiries.filter((i) => i.id !== id),
      })),

    visualEditMode,
    setVisualEditMode: (enabled) => setVisualEditModeState(enabled),
    setTextOverride: (originalText, newText) =>
      persist((s) => ({
        ...s,
        textOverrides: { ...s.textOverrides, [originalText]: newText },
      })),
    removeTextOverride: (originalText) =>
      persist((s) => {
        const next = { ...s.textOverrides };
        delete next[originalText];
        return { ...s, textOverrides: next };
      }),
    setImageOverride: (originalSrc, newSrc) =>
      persist((s) => ({
        ...s,
        imageOverrides: { ...s.imageOverrides, [originalSrc]: newSrc },
      })),
    removeImageOverride: (originalSrc) =>
      persist((s) => {
        const next = { ...s.imageOverrides };
        delete next[originalSrc];
        return { ...s, imageOverrides: next };
      }),

    setAdminPasscode: (code) =>
      persist((s) => ({ ...s, adminPasscode: code.trim() || "Riyaadh@06741" })),

    exportJson: () => JSON.stringify(state, null, 2),
    importJson: (raw) => {
      try {
        const parsed = JSON.parse(raw) as Partial<CmsState>;
        if (!parsed.papers || !parsed.programs || !parsed.works) return false;
        persist((s) => ({
          ...s,
          papers: parsed.papers ?? s.papers,
          programs: parsed.programs ?? s.programs,
          works: parsed.works ?? s.works,
          ideas: parsed.ideas ?? s.ideas,
          news: parsed.news ?? s.news,
          registrations: parsed.registrations ?? s.registrations,
          inquiries: parsed.inquiries ?? s.inquiries,
          textOverrides: parsed.textOverrides ?? s.textOverrides,
          imageOverrides: parsed.imageOverrides ?? s.imageOverrides,
        }));
        return true;
      } catch {
        return false;
      }
    },
    resetToDefaults: () => {
      const defaults = buildInitialState();
      persist(() => defaults);
    },
  };

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error("useCms must be used inside CmsProvider");
  return ctx;
}

export function generateBibtex(paper: PaperItem): string {
  const key = paper.bibtexSlug || paper.id.replace(/[^a-zA-Z0-9_-]/g, "");
  return `@article{${key},
  author  = {${paper.author}},
  title   = {${paper.title.en}},
  year    = {${paper.year}},
  journal = {Preprints.org},
  doi     = {${paper.doi ? paper.doi.replace("https://doi.org/", "") : "N/A"}},
  url     = {${paper.doi || "https://alrohaimicenter.org/research"}},
  note    = {${paper.status}}
}`;
}

export function generateRis(paper: PaperItem): string {
  return [
    "TY  - JOUR",
    `TI  - ${paper.title.en}`,
    `AU  - ${paper.author}`,
    `PY  - ${paper.year}`,
    `DA  - ${paper.date}`,
    "JO  - Preprints.org",
    paper.doi ? `DO  - ${paper.doi.replace("https://doi.org/", "")}` : "",
    paper.doi ? `UR  - ${paper.doi}` : "",
    `N1  - ${paper.status}`,
    "ER  - ",
  ]
    .filter(Boolean)
    .join("\n");
}
