export interface PaperItem {
  id: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  paperType: string;
  strand: string;
  arabicStrand: string;
  category: string;
  arabicCategory: string;
  date: string;
  year: string;
  author: string;
  status: string;
  arabicStatus: string;
  doi?: string;
  bibtexSlug?: string;
}

export interface IdeaItem {
  id: string;
  slug: string;
  badge: { en: string; ar: string };
  title: { en: string; ar: string };
  claim: { en: string; ar: string };
  explanation: { en: string; ar: string };
  whatIsNew: { en: string; ar: string };
  evidence: { en: string; ar: string };
  whatItOpens: { en: string; ar: string };
  referenceTitle: { en: string; ar: string };
  referenceUrl?: string;
}

export interface NewsItem {
  id: string;
  date: string;
  category: string;
  title: { en: string; ar: string };
  summary: { en: string; ar: string };
  body: { en: string; ar: string };
  link?: string;
}

export const preprintsSeed: PaperItem[] = [
  // Strand 1: Gene latency and genomic memory
  {
    id: "pp-gene-latency-framework",
    title: {
      en: "Gene Latency: A Conceptual Framework for the Latent Functional Architecture of the Genome",
      ar: "الكمون الجيني: إطار مفاهيمي للبنية الوظيفية الكامنة للجينوم",
    },
    description: {
      en: "The framework's founding paper: why genomes keep structurally intact elements whose execution is suspended. Built from a synthesis of genomics, evolutionary biology, pseudogene research and epigenetics; defines latency, recallability, biological context and biological memory.",
      ar: "الورقة التأسيسية للإطار: لماذا تحتفظ الجينومات بعناصر سليمة بنيوياً يتوقف تنفيذها، مع تعريف الكمون والاستدعاء والسياق والذاكرة البيولوجية.",
    },
    paperType: "Concept paper",
    strand: "Gene latency and genomic memory",
    arabicStrand: "الكمون الجيني والذاكرة الجينومية",
    category: "Research & Studies",
    arabicCategory: "البحوث والدراسات",
    date: "11 March 2026",
    year: "2026",
    author: "Abdulmohsen H. Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202603.0878.v1",
    bibtexSlug: "gene-latency-framework",
  },
  {
    id: "pp-biological-memory-genome",
    title: {
      en: "Biological Memory of the Genome: An Extension of the Gene Latency Framework",
      ar: "الذاكرة البيولوجية للجينوم: امتداد لإطار الكمون الجيني",
    },
    description: {
      en: "A theoretical extension: how genomes retain information accumulated across evolutionary time, treating latent elements as stored potential rather than discarded remnants.",
      ar: "امتداد نظري حول كيفية احتفاظ الجينومات بالمعلومات المتراكمة عبر الزمن التطوري باعتبار العناصر الكامنة إمكانات مخزنة.",
    },
    paperType: "Concept paper",
    strand: "Gene latency and genomic memory",
    arabicStrand: "الكمون الجيني والذاكرة الجينومية",
    category: "Research & Studies",
    arabicCategory: "البحوث والدراسات",
    date: "12 March 2026",
    year: "2026",
    author: "Abdulmohsen H. Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202603.0883.v1",
    bibtexSlug: "biological-memory-genome",
  },
  {
    id: "pp-latency-spectrum",
    title: {
      en: "A Latency Spectrum Framework for Interpreting Genomic Memory Across Biological Time",
      ar: "إطار طيف الكمون لتفسير الذاكرة الجينومية عبر الزمن البيولوجي",
    },
    description: {
      en: "Replaces the on/off binary with a graded spectrum described by five dimensions: depth, capacity, retrieval cost, fidelity and duration.",
      ar: "يستبدل الثنائية (تشغيل/إيقاف) بطيف متدرج عبر خمسة أبعاد: العمق والسعة وتكلفة الاسترجاع والدقة والمدة.",
    },
    paperType: "Concept paper",
    strand: "Gene latency and genomic memory",
    arabicStrand: "الكمون الجيني والذاكرة الجينومية",
    category: "Models & Theories",
    arabicCategory: "النماذج والنظريات",
    date: "27 February 2026",
    year: "2026",
    author: "Abdulmohsen H. Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202602.1963.v1",
    bibtexSlug: "latency-spectrum",
  },
  {
    id: "pp-pseudogenes-biological-time",
    title: {
      en: "Pseudogenes and the Hidden Dimension of Biological Time",
      ar: "الجينات الكاذبة والبعد الخفي للزمن البيولوجي",
    },
    description: {
      en: "Reads pseudogenes as possible traces of earlier regulatory states that may constrain later responses, not merely disabled remnants.",
      ar: "قراءة الجينات الكاذبة بوصفها آثاراً محتملة لحالات تنظيمية سابقة قد تقيد الاستجابات اللاحقة وليست مجرد بقايا معطلة.",
    },
    paperType: "Concept paper",
    strand: "Gene latency and genomic memory",
    arabicStrand: "الكمون الجيني والذاكرة الجينومية",
    category: "Research & Studies",
    arabicCategory: "البحوث والدراسات",
    date: "5 March 2026",
    year: "2026",
    author: "Abdulmohsen H. Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202603.0410.v1",
    bibtexSlug: "pseudogenes-biological-time",
  },
  {
    id: "pp-ai-lens-gene-latency",
    title: {
      en: "Artificial Intelligence as a Conceptual Lens on Gene Latency and Genomic Memory",
      ar: "الذكاء الاصطناعي بوصفه عدسة مفاهيمية للكمون الجيني والذاكرة الجينومية",
    },
    description: {
      en: "Borrows the latent-space idea from AI models to read gene latency: structured information that shapes outputs without continuous activation.",
      ar: "استعارة فكرة الفضاء الكامن في نماذج الذكاء الاصطناعي لفهم الكمون الجيني كمعلومات منظمة تشكل المخرجات دون تنشيط مستمر.",
    },
    paperType: "Concept paper",
    strand: "Gene latency and genomic memory",
    arabicStrand: "الكمون الجيني والذاكرة الجينومية",
    category: "Models & Theories",
    arabicCategory: "النماذج والنظريات",
    date: "5 March 2026",
    year: "2026",
    author: "Abdulmohsen H. Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202603.0454.v1",
    bibtexSlug: "ai-lens-gene-latency",
  },
  {
    id: "pp-latency-architecture-intelligence",
    title: {
      en: "Latency as the Hidden Architecture of Intelligence: Linking Genomic Memory, AI Latent Spaces, and Human Cognitive Sovereignty",
      ar: "الكمون كبنية خفية للذكاء: الربط بين الذاكرة الجينومية والفضاءات الكامنة للذكاء الاصطناعي والسيادة الإدراكية",
    },
    description: {
      en: "The paper joining the project's two strands: latency as one principle across genome, AI and human cognition, with the meaning gap arising when output velocity outruns latent depth.",
      ar: "ورقة تربط بين مساري المشروع: الكمون كمبدأ واحد عبر الجينوم والذكاء الاصطناعي والإدراك البشري، وفجوة المعنى حين تسبق سرعة المخرجات العمق الكامن.",
    },
    paperType: "Concept paper",
    strand: "Gene latency and genomic memory",
    arabicStrand: "الكمون الجيني والذاكرة الجينومية",
    category: "Models & Theories",
    arabicCategory: "النماذج والنظريات",
    date: "9 April 2026",
    year: "2026",
    author: "Abdulmohsen H. Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202604.0658.v1",
    bibtexSlug: "latency-architecture-intelligence",
  },

  // Strand 2: Experimental evidence from pharmacogenomics
  {
    id: "pp-cyp2b7-polymorphic-rescue",
    title: {
      en: "Polymorphic Rescue of a Human Cytochrome P450 Pseudogene (CYP2B7) Reveals Functional Enzyme Activity in a Subset of Individuals",
      ar: "الإنقاذ متعدد الأشكال لجين سيتوكروم P450 الكاذب (CYP2B7) يكشف عن نشاط إنزيمي وظيفي لدى فئة من الأفراد",
    },
    description: {
      en: "Experimental work: the stop codon that classifies CYP2B7 as a pseudogene is itself polymorphic; expressed in insect cells, the full-length variant showed bupropion hydroxylation activity while the stop-codon version did not.",
      ar: "عمل تجريبي يثبت أن كودون التوقف المصنف لـ CYP2B7 كجين كاذب متعدد الأشكال، وأن النسخة الكاملة أظهرت نشاطاً إنزيمياً.",
    },
    paperType: "Research paper",
    strand: "Experimental evidence from pharmacogenomics",
    arabicStrand: "الأدلة التجريبية من علم الصيدلة الجيني",
    category: "Research & Studies",
    arabicCategory: "البحوث والدراسات",
    date: "27 February 2026",
    year: "2026",
    author: "Abdulmohsen Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202602.1853.v1",
    bibtexSlug: "cyp2b7-polymorphic-rescue",
  },
  {
    id: "pp-ethanol-cyp2b6",
    title: {
      en: "Ethanol Enhances CYP2B6 and CYP2B7 mRNA Expression in Hepatic and Intestinal Cell Models: Evidence for CAR-Dependent Regulation",
      ar: "الإيثانول يعزز التعبير عن mRNA لـ CYP2B6 وCYP2B7 في نماذج الخلايا الكبدية والمعوية",
    },
    description: {
      en: "Hepatic and intestinal cell models linking ethanol exposure to increased CYP2B6 expression, consistent with a CAR-dependent regulatory pathway.",
      ar: "نماذج خلوية كبدية ومعوية تربط التعرض للإيثانول بزيادة التعبير الجيني وفق مسار تنظيمي معتمد على CAR.",
    },
    paperType: "Research paper",
    strand: "Experimental evidence from pharmacogenomics",
    arabicStrand: "الأدلة التجريبية من علم الصيدلة الجيني",
    category: "Research & Studies",
    arabicCategory: "البحوث والدراسات",
    date: "28 January 2026",
    year: "2026",
    author: "Abdulmohsen H Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202601.2147.v1",
    bibtexSlug: "ethanol-cyp2b6",
  },
  {
    id: "pp-statin-transporters",
    title: {
      en: "Genetic Polymorphisms in Drug Transporter Genes (ABCB1, OATP1B1) and Their Impact on Statin Pharmacokinetics and Myopathy Risk",
      ar: "التعدد الشكلي الجيني في جينات نواقل الأدوية (ABCB1, OATP1B1) وأثره على حركية الستاتين ومخاطر الاعتلال العضلي",
    },
    description: {
      en: "A prospective cohort of 110 patients on atorvastatin or simvastatin, with intensive pharmacokinetic evaluation in 40 of them and six-month follow-up for muscle toxicity.",
      ar: "دراسة استباقية على 110 مرضى يتناولون أتورفاستاتين أو سيمفاستاتين مع تقييم حركي دوائي مكثف ومتابعة لستة أشهر.",
    },
    paperType: "Research paper",
    strand: "Experimental evidence from pharmacogenomics",
    arabicStrand: "الأدلة التجريبية من علم الصيدلة الجيني",
    category: "Research & Studies",
    arabicCategory: "البحوث والدراسات",
    date: "12 January 2026",
    year: "2026",
    author: "Abdulmohsen H Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202601.0803.v1",
    bibtexSlug: "statin-transporters",
  },

  // Strand 3: Perceptual integrity, trust and governance
  {
    id: "pp-cognitive-balance-perceptual-integrity",
    title: {
      en: "From Cognitive Balance to Perceptual Integrity: A Proposed Theory of Conscious Leadership in Human–AI Interaction",
      ar: "من التوازن الإدراكي إلى النزاهة الإدراكية: نظرية مقترحة للقيادة الواعية في التفاعل بين الإنسان والذكاء الاصطناعي",
    },
    description: {
      en: "The founding paper of this strand: cognitive balance as the equilibrium among environment, memory, systems and the human agent, with perceptual integrity as its measurable manifestation. Randomised online experiment, 602 participants.",
      ar: "الورقة التأسيسية لهذا المسار: التوازن الإدراكي بين البيئة والذاكرة والأنظمة والفاعل البشري مع تجربة عشوائية شملت 602 مشارك.",
    },
    paperType: "Research paper",
    strand: "Perceptual integrity, trust and governance",
    arabicStrand: "النزاهة الإدراكية والثقة والحوكمة",
    category: "Research & Studies",
    arabicCategory: "البحوث والدراسات",
    date: "6 April 2026",
    year: "2026",
    author: "Abdulmohsen Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202604.0352.v1",
    bibtexSlug: "cognitive-balance-perceptual-integrity",
  },
  {
    id: "pp-beyond-optimization",
    title: {
      en: "Beyond Optimization: Perceptual Integrity as a Foundation for Human–AI Coherence",
      ar: "ما وراء التحسين: النزاهة الإدراكية كأساس للاتساق بين الإنسان والذكاء الاصطناعي",
    },
    description: {
      en: "An experiment comparing algorithmic imposition with interpretive autonomy: imposition lowers perceptual integrity, and integrity mediates the link between decision structure and trust.",
      ar: "تجربة تقارن بين الفرض الخوارزمي والاستقلالية التفسيرية وأثرهما على النزاهة الإدراكية والثقة.",
    },
    paperType: "Research paper",
    strand: "Perceptual integrity, trust and governance",
    arabicStrand: "النزاهة الإدراكية والثقة والحوكمة",
    category: "Research & Studies",
    arabicCategory: "البحوث والدراسات",
    date: "8 April 2026",
    year: "2026",
    author: "Abdulmohsen H. Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202604.0491.v1",
    bibtexSlug: "beyond-optimization",
  },
  {
    id: "pp-perceptual-integrity-trust",
    title: {
      en: "Perceptual Integrity Governs Trust Under Algorithmic Decision-Making",
      ar: "النزاهة الإدراكية تحكم الثقة في ظل صناعة القرار الخوارزمي",
    },
    description: {
      en: "A focused statement of the result: perceptual integrity as the cognitive mechanism linking decision structure to trust, so integration does not rest on performance accuracy alone.",
      ar: "بيان مركز للنتيجة: النزاهة الإدراكية هي الآلية المعرفية التي تربط بنية القرار بالثقة.",
    },
    paperType: "Research paper",
    strand: "Perceptual integrity, trust and governance",
    arabicStrand: "النزاهة الإدراكية والثقة والحوكمة",
    category: "Research & Studies",
    arabicCategory: "البحوث والدراسات",
    date: "6 May 2026",
    year: "2026",
    author: "Abdulmohsen H. Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202605.0303.v1",
    bibtexSlug: "perceptual-integrity-trust",
  },
  {
    id: "pp-human-centered-governance",
    title: {
      en: "Human-Centered Governance: Reconstituting Cognitive Sovereignty in the Age of Algorithmic Systems",
      ar: "الحوكمة المتمحورة حول الإنسان: إعادة بناء السيادة الإدراكية في عصر الأنظمة الخوارزمية",
    },
    description: {
      en: "Defines the meaning gap as the divergence between what a system outputs and what a person understands, and builds a ten-principle governance framework making cognitive sovereignty a condition for sustainable systems.",
      ar: "يعرف فجوة المعنى ويبني إطار حوكمة من عشرة مبادئ يجعل السيادة الإدراكية شرطاً لاستدامة الأنظمة.",
    },
    paperType: "Concept paper",
    strand: "Perceptual integrity, trust and governance",
    arabicStrand: "النزاهة الإدراكية والثقة والحوكمة",
    category: "Models & Theories",
    arabicCategory: "النماذج والنظريات",
    date: "6 April 2026",
    year: "2026",
    author: "Abdulmohsen H. Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202604.0357.v1",
    bibtexSlug: "human-centered-governance",
  },
  {
    id: "pp-beyond-measurement",
    title: {
      en: "Beyond Measurement: A Perception-Centered Theory of Health in the Digital Age",
      ar: "ما وراء القياس: نظرية متمركزة حول الإدراك للصحة في العصر الرقمي",
    },
    description: {
      en: "The framework applied to health: health quality emerges from the interaction of measurement and behaviour, moderated by perceptual integrity; when integrity weakens, people reach perceptual reduction, good metrics with lost meaning.",
      ar: "تطبيق الإطار على الصحة الرقمية حيث تنشأ جودة الصحة من تفاعل القياس والسلوك بتوسط النزاهة الإدراكية.",
    },
    paperType: "Research paper",
    strand: "Perceptual integrity, trust and governance",
    arabicStrand: "النزاهة الإدراكية والثقة والحوكمة",
    category: "Research & Studies",
    arabicCategory: "البحوث والدراسات",
    date: "31 March 2026",
    year: "2026",
    author: "Abdulmohsen H. Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202603.2436.v1",
    bibtexSlug: "beyond-measurement",
  },

  // Strand 4: Conscious leadership and civilizational transformation
  {
    id: "pp-saudi-school",
    title: {
      en: "The Saudi School of Conscious Leadership: A Perception-Based Model Derived from a Civilizational Continuum",
      ar: "المدرسة السعودية للقيادة الواعية: نموذج إدراكي مستمد من متصل حضاري",
    },
    description: {
      en: "The School's theoretical basis: leadership as perceptual balance across three interdependent dimensions, the individual, societal systems and transformation over time, rather than a function of authority or control.",
      ar: "الأساس النظري للمدرسة: القيادة بوصفها توازناً إدراكياً عبر الفرد والأنظمة المجتمعية والتحول عبر الزمن.",
    },
    paperType: "Research paper",
    strand: "Conscious leadership and civilizational transformation",
    arabicStrand: "القيادة الواعية والتحول الحضاري",
    category: "Models & Theories",
    arabicCategory: "النماذج والنظريات",
    date: "3 April 2026",
    year: "2026",
    author: "Abdulmohsen H. Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202604.0311.v1",
    bibtexSlug: "saudi-school",
  },
  {
    id: "pp-collective-cognition",
    title: {
      en: "Conscious Leadership as Collective Cognition: A Conceptual Framework from Large-Scale Institutional Transformation",
      ar: "القيادة الواعية بوصفها إدراكاً جمعياً: إطار مفاهيمي من التحول المؤسسي واسع النطاق",
    },
    description: {
      en: "Reconceives leadership as shared interpretive structure rather than individual attribute, specifying three constructs: implicit decision frameworks, collective historical cognition and identity continuity mechanisms.",
      ar: "إعادة تصور القيادة كبنية تفسيرية مشتركة عبر أطر القرار الضمنية والإدراك التاريخي الجمعي وآليات استمرارية الهوية.",
    },
    paperType: "Concept paper",
    strand: "Conscious leadership and civilizational transformation",
    arabicStrand: "القيادة الواعية والتحول الحضاري",
    category: "Models & Theories",
    arabicCategory: "النماذج والنظريات",
    date: "27 February 2026",
    year: "2026",
    author: "Abdulmohsen Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202602.1910.v1",
    bibtexSlug: "collective-cognition",
  },
  {
    id: "pp-vision-2030-collective-cognition",
    title: {
      en: "Vision 2030 as a Natural Experiment of Collective Cognition Leadership: Evidence from Large-Scale National Transformation",
      ar: "رؤية 2030 بوصفها تجربة طبيعية لقيادة الإدراك الجمعي: شواهد من التحول الوطني واسع النطاق",
    },
    description: {
      en: "A conceptual-analytical reading of Saudi national transformation through organizational cognition and sensemaking, identifying an emergent normative dimension: collective moral consciousness.",
      ar: "قراءة تحليلية مفاهيمية للتحول الوطني السعودي عبر الإدراك التنظيمي وصناعة المعنى.",
    },
    paperType: "Research paper",
    strand: "Conscious leadership and civilizational transformation",
    arabicStrand: "القيادة الواعية والتحول الحضاري",
    category: "Research & Studies",
    arabicCategory: "البحوث والدراسات",
    date: "28 February 2026",
    year: "2026",
    author: "Abdulmohsen Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202602.2020.v1",
    bibtexSlug: "vision-2030-collective-cognition",
  },
  {
    id: "pp-leadership-bridging",
    title: {
      en: "The Leadership Bridging Model: A Perception-Centered Theory of Intergenerational Integration",
      ar: "نموذج التجسير القيادي: نظرية متمركزة حول الإدراك للتكامل بين الأجيال",
    },
    description: {
      en: "Shifts the analysis from generational identity to relational perception, treating generational difference as a structural resource for integrative leadership rather than a source of conflict.",
      ar: "ينقل التحليل من الهوية الجيلية إلى الإدراك العلائقي معاملاً الاختلاف الجيلي كمورد بنيوي للقيادة التكاملية.",
    },
    paperType: "Research paper",
    strand: "Conscious leadership and civilizational transformation",
    arabicStrand: "القيادة الواعية والتحول الحضاري",
    category: "Models & Theories",
    arabicCategory: "النماذج والنظريات",
    date: "30 March 2026",
    year: "2026",
    author: "Abdulmohsen H. Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202603.2282.v1",
    bibtexSlug: "leadership-bridging",
  },
  {
    id: "pp-lexicon-conscious-leadership",
    title: {
      en: "A Conceptual Lexicon of Conscious Leadership: A Cognitive Architecture for Meaning in Human–AI Systems",
      ar: "المعجم المفاهيمي للقيادة الواعية: بنية إدراكية للمعنى في أنظمة الإنسان والذكاء الاصطناعي",
    },
    description: {
      en: "Not isolated definitions but one interconnected architecture: cognitive balance, the meaning gap, leadership latency and cognitive governance, explaining how meaning forms, is disrupted and is restored.",
      ar: "بنية مفاهيمية مترابطة تشرح تشكل المعنى واضطرابه واستعادته عبر التوازن الإدراكي وفجوة المعنى وكمون القيادة.",
    },
    paperType: "Concept paper",
    strand: "Conscious leadership and civilizational transformation",
    arabicStrand: "القيادة الواعية والتحول الحضاري",
    category: "Books & References",
    arabicCategory: "الكتب والمراجع",
    date: "10 April 2026",
    year: "2026",
    author: "Abdulmohsen H. Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202604.0675.v1",
    bibtexSlug: "lexicon-conscious-leadership",
  },
  {
    id: "pp-alrohaimi-index",
    title: {
      en: "The Alrohaimi Index (CT): A Mathematical and Cognitive Framework for Civilizational Transformation in the Algorithmic Era",
      ar: "مؤشر الرحيمي (CT): إطار رياضي وإدراكي للتحول الحضاري في العصر الخوارزمي",
    },
    description: {
      en: "Models transformation as a non-linear, meaning-driven process: composite cognition (environment, memory, systems, human), qualitative time and effective latency, with meaning as an exponential rather than additive term. A proposed framework, not yet empirically validated.",
      ar: "ينمذج التحول كعملية غير خطية يقودها المعنى عبر الإدراك المركب والزمن النوعي والكمون الفعال.",
    },
    paperType: "Concept paper",
    strand: "Conscious leadership and civilizational transformation",
    arabicStrand: "القيادة الواعية والتحول الحضاري",
    category: "Tools & Indicators",
    arabicCategory: "الأدوات والمؤشرات",
    date: "24 April 2026",
    year: "2026",
    author: "Abdulmohsen H. Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202604.1746.v1",
    bibtexSlug: "alrohaimi-index",
  },
  {
    id: "pp-existential-resistance",
    title: {
      en: "Existential Resistance Literature: A Conceptual Framework for Preserving Human Coherence in Algorithmically Mediated Systems",
      ar: "أدب المقاومة الوجودية: إطار مفاهيمي لحفظ التماسك الإنساني في الأنظمة الوسيطة خوارزمياً",
    },
    description: {
      en: "The scholarly basis of the founding manifesto: resistance as a constructive process preserving meaning and interpretive depth against reductionist readings of the human.",
      ar: "الأساس العلمي للبيان التأسيسي: المقاومة كعملية بناءة تحفظ المعنى والعمق التفسيري في مواجهة الاختزال.",
    },
    paperType: "Research paper",
    strand: "Conscious leadership and civilizational transformation",
    arabicStrand: "القيادة الواعية والتحول الحضاري",
    category: "Research & Studies",
    arabicCategory: "البحوث والدراسات",
    date: "3 April 2026",
    year: "2026",
    author: "Abdulmohsen H. Alrohaimi",
    status: "Posted preprint — not peer-reviewed",
    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
    doi: "https://doi.org/10.20944/preprints202604.0298.v1",
    bibtexSlug: "existential-resistance",
  },
];

export const ideasSeed: IdeaItem[] = [
  {
    id: "idea-gene-latency",
    slug: "gene-latency",
    badge: { en: "Proposed theoretical framework", ar: "إطار نظري مقترح" },
    title: { en: "Gene latency", ar: "الكمون الجيني" },
    claim: {
      en: "A silent gene is not proof of lost function: it may be a state whose structure is preserved, whose execution is suspended, and which can be recalled when the biological context allows.",
      ar: "الجين الصامت ليس دليلاً على فقدان الوظيفة: قد يكون حالة محفوظة البنية، معلقة التنفيذ، ويمكن استدعاؤها عندما يسمح السياق البيولوجي.",
    },
    explanation: {
      en: "The framework defines gene latency as a state in which a genetic element keeps its structural integrity and functional potential while remaining untranscribed or untranslated under present conditions. It replaces the active/inactive binary with a continuum: active, conditionally active, silent, latent, deep latent, pseudogene.",
      ar: "يعرّف الإطار الكمون الجيني بوصفه حالة يحتفظ فيها العنصر الجيني بسلامته البنيوية وإمكاناته الوظيفية مع بقائه غير منسوخ في الظروف الحالية.",
    },
    whatIsNew: {
      en: "A change in the unit of analysis: from asking whether a sequence has a function now, to asking how probable its execution is, in which context, and at what retrieval cost. Formulated as seven axioms and the proposed Law of Biological Latency.",
      ar: "تغيير وحدة التحليل من السؤال عن وجود وظيفة الآن إلى السؤال عن احتمال التنفيذ والسياق وتكلفة الاسترجاع.",
    },
    evidence: {
      en: "CYP2B7: the stop codon that classifies it as a pseudogene is itself polymorphic; when the full-length variant was expressed in insect cells it showed bupropion hydroxylation activity that the stop-codon version did not.",
      ar: "جين CYP2B7: كودون التوقف المصنف له كجين كاذب متعدد الأشكال، وأظهرت النسخة الكاملة نشاطاً إنزيمياً فعلياً.",
    },
    whatItOpens: {
      en: "Ranking genomic elements on a recallability scale instead of a binary classification, searching for pseudogenes that polymorphism restores, and reading drug response as a function of context.",
      ar: "ترتيب العناصر الجينومية على مقياس القابلية للاستدعاء والبحث عن الجينات الكاذبة القابلة للاستعادة.",
    },
    referenceTitle: {
      en: "Gene Latency: Rethinking the Functional Architecture of the Genome",
      ar: "الكمون الجيني: إعادة التفكير في البنية الوظيفية للجينوم",
    },
    referenceUrl: "/foundational-works",
  },
  {
    id: "idea-cognitive-sovereignty",
    slug: "cognitive-sovereignty",
    badge: { en: "Research strand with early experimental evidence", ar: "مسار بحثي بشواهد تجريبية أولية" },
    title: { en: "Cognitive sovereignty", ar: "السيادة الإدراكية" },
    claim: {
      en: "A person's sovereignty is not ownership of their data but the capacity to understand, interpret and change what is decided in their name.",
      ar: "سيادة الإنسان ليست مجرد امتلاك بياناته، بل قدرته على فهم وتفسير وتغيير ما يُتخذ من قرارات باسمه.",
    },
    explanation: {
      en: "Cognitive sovereignty protects the human interpretive layer when algorithmic systems mediate perception, choices, and institutional decisions.",
      ar: "تحمي السيادة الإدراكية طبقة التفسير الإنساني عندما تتوسط الأنظمة الخوارزمية الإدراك والاختيارات والقرارات المؤسسية.",
    },
    whatIsNew: {
      en: "Introduces Perceptual Integrity as the measurable cognitive mechanism mediating algorithmic decision structures and warranted human trust.",
      ar: "تقديم النزاهة الإدراكية كآلية معرفية قابلة للقياس تتوسط بين بنية القرار الخوارزمي والثقة الإنسانية المبررة.",
    },
    evidence: {
      en: "Randomised online experiment (n = 602) and comparative algorithmic imposition vs. interpretive autonomy experiments.",
      ar: "تجربة عشوائية عبر الإنترنت (602 مشارك) وتجارب مقارنة بين الفرض الخوارزمي والاستقلالية التفسيرية.",
    },
    whatItOpens: {
      en: "A ten-principle human-centered governance architecture for AI systems, healthcare metrics, and institutional decision-making.",
      ar: "بنية حوكمة متمركزة حول الإنسان من عشرة مبادئ لأنظمة الذكاء الاصطناعي والمؤسسات.",
    },
    referenceTitle: {
      en: "Human-Centered Governance: Reconstituting Cognitive Sovereignty",
      ar: "الحوكمة المتمحورة حول الإنسان: إعادة بناء السيادة الإدراكية",
    },
    referenceUrl: "/research",
  },
  {
    id: "idea-conscious-leadership",
    slug: "conscious-leadership",
    badge: { en: "Proposed research programme", ar: "برنامج بحثي مقترح" },
    title: { en: "Conscious leadership", ar: "القيادة الواعية" },
    claim: {
      en: "Leadership is a phenomenon emerging from a system — identity, temporal depth, perception, memory and institutions — not an attribute of a person.",
      ar: "القيادة ظاهرة تنبثق من منظومة — الهوية والعمق الزمني والإدراك والذاكرة والمؤسسات — وليست مجرد سمة فردية.",
    },
    explanation: {
      en: "The Saudi School of Conscious Leadership frames leadership as managing perceptual balance across the individual, societal systems, and transformation over time.",
      ar: "تصوغ المدرسة السعودية للقيادة الواعية القيادة كإدارة للتوازن الإدراكي عبر الفرد والأنظمة والتحول عبر الزمن.",
    },
    whatIsNew: {
      en: "Replaces trait-based and control-based leadership models with collective cognition, leadership latency, and intergenerational bridging.",
      ar: "استبدال نماذج القيادة القائمة على السيطرة بنماذج الإدراك الجمعي وكمون القيادة والتجسير بين الأجيال.",
    },
    evidence: {
      en: "Conceptual-analytical studies of Vision 2030 institutional transformation and the Conceptual Lexicon of Conscious Leadership.",
      ar: "دراسات تحليلية مفاهيمية للتحول المؤسسي في رؤية 2030 والمعجم المفاهيمي للقيادة الواعية.",
    },
    whatItOpens: {
      en: "Executive curricula, leadership latency diagnostics, and institutional succession frameworks.",
      ar: "مناهج تنفيذية وتشخيص كمون القيادة وأطر التعاقب المؤسسي.",
    },
    referenceTitle: {
      en: "The Saudi School of Conscious Leadership",
      ar: "المدرسة السعودية للقيادة الواعية",
    },
    referenceUrl: "/programs",
  },
  {
    id: "idea-civilizational-transformation",
    slug: "civilizational-transformation",
    badge: { en: "Proposed framework, not yet validated", ar: "إطار مقترح غير متحقق تجريبياً بعد" },
    title: { en: "Civilizational transformation", ar: "التحول الحضاري" },
    claim: {
      en: "Transformation is measured not by the projects delivered but by a society's move from receiving models to producing them.",
      ar: "لا يُقاس التحول بعدد المشاريع المنجزة، بل بانتقال المجتمع من تلقي النماذج إلى إنتاجها.",
    },
    explanation: {
      en: "The Alrohaimi Index (CT) models civilizational transformation as a non-linear, meaning-driven process combining composite cognition, qualitative time, and effective latency.",
      ar: "ينمذج مؤشر الرحيمي التحول الحضاري كعملية غير خطية يقودها المعنى عبر الإدراك المركب والزمن النوعي والكمون الفعال.",
    },
    whatIsNew: {
      en: "Treats meaning as an exponential rather than additive term in institutional and societal transformation equations.",
      ar: "معاملة المعنى كحد أسي وليس جمعياً في معادلات التحول المؤسسي والمجتمعي.",
    },
    evidence: {
      en: "Mathematical and cognitive formulation published as a preprint; open for empirical validation.",
      ar: "صياغة رياضية ومعرفية منشورة كمسودة بحثية ومفتوحة للتحقق التجريبي.",
    },
    whatItOpens: {
      en: "Prototype diagnostic dashboards and comparative transformation readiness indices.",
      ar: "لوحات تشخيصية أولية ومؤشرات مقارنة لجاهزية التحول.",
    },
    referenceTitle: {
      en: "The Alrohaimi Index (CT)",
      ar: "مؤشر الرحيمي للتحول الحضاري",
    },
    referenceUrl: "/theory",
  },
  {
    id: "idea-existential-resistance",
    slug: "existential-resistance",
    badge: { en: "A declared literary branch with a published reference", ar: "فرع أدبي معلن بمرجع منشور" },
    title: { en: "Existential Resistance Literature", ar: "أدب المقاومة الوجودية" },
    claim: {
      en: "When a person becomes more predictable than understandable, literature becomes a form of knowledge that recovers what has been reduced.",
      ar: "عندما يصبح الإنسان قابلاً للتنبؤ أكثر منه للفهم، يصبح الأدب شكلاً من أشكال المعرفة يستعيد ما تم اختزاله.",
    },
    explanation: {
      en: "A literary and philosophical branch articulated in the founding manifesto and extended through narrative works such as The Homeland Series.",
      ar: "فرع أدبي وفلسفي صيغ في البيان التأسيسي وامتد عبر أعمال روائية مثل ثلاثية الوطن.",
    },
    whatIsNew: {
      en: "Positions literary narrative as a structured epistemic defense against algorithmic reductionism.",
      ar: "وضع السرد الأدبي كدفاع معرفي منظم ضد الاختزالية الخوارزمية.",
    },
    evidence: {
      en: "Founding manifesto registered for printing licence (October 2026) and companion preprint framework.",
      ar: "البيان التأسيسي المسجل والورقة المفاهيمية المصاحبة.",
    },
    whatItOpens: {
      en: "Public education courses, literary criticism dialogues, and narrative-based cognitive sovereignty studies.",
      ar: "دورات تعليمية عامة وحوارات نقدية أدبية ودراسات في السيادة الإدراكية.",
    },
    referenceTitle: {
      en: "أدب المقاومة الوجودية — البيان التأسيسي",
      ar: "أدب المقاومة الوجودية — البيان التأسيسي",
    },
    referenceUrl: "/foundational-works",
  },
  {
    id: "idea-alrohaimi-theory",
    slug: "alrohaimi-theory",
    badge: { en: "Theory under development", ar: "نظرية قيد التطوير" },
    title: { en: "The Alrohaimi Theory — from latency to impact", ar: "نظرية الرحيمي — من الكمون إلى الأثر" },
    claim: {
      en: "Latency is one principle: structured potential preserved in a non-executing state, in the genome, in computational models, and in people and institutions.",
      ar: "الكمون مبدأ واحد: إمكانات منظمة محفوظة في حالة عدم تنفيذ، في الجينوم وفي النماذج الحاسوبية وفي الإنسان والمؤسسات.",
    },
    explanation: {
      en: "Unifies the Center's biological and cognitive-leadership strands into a single architecture: Latent Potential -> Cognition & Perception -> Meaning -> Decision -> Transformation -> Impact.",
      ar: "توحد مساري المركز البيولوجي والقيادي الإدراكي في بنية واحدة من الإمكان الكامن إلى الأثر المستدام.",
    },
    whatIsNew: {
      en: "Cross-domain formalization linking genomic recallability, AI latent spaces, and human/institutional emergence.",
      ar: "صياغة عابرة للتخصصات تربط بين القابلية للاستدعاء الجينومي والفضاءات الكامنة للذكاء الاصطناعي والانبثاق المؤسسي.",
    },
    evidence: {
      en: "21 preprints across 4 research strands plus foundational monographs.",
      ar: "21 مسودة بحثية عبر 4 مسارات بحثية إضافة إلى الأعمال التأسيسية.",
    },
    whatItOpens: {
      en: "International multidisciplinary research collaborations and empirical testing programmes.",
      ar: "تعاونات بحثية دولية متعددة التخصصات وبرامج اختبار تجريبية.",
    },
    referenceTitle: {
      en: "Alrohaimi Theory Overview",
      ar: "نظرة عامة على نظرية الرحيمي",
    },
    referenceUrl: "/theory",
  },
];

export const newsSeed: NewsItem[] = [
  {
    id: "news-2026-11-24-collab",
    date: "24 November 2026",
    category: "Announcement",
    title: {
      en: "Research collaboration and institutional partnership are now open",
      ar: "فتح باب التعاون البحثي والشراكات المؤسسية",
    },
    summary: {
      en: "The Center now receives collaboration proposals from researchers and research groups, and partnership requests from universities and research centres.",
      ar: "يستقبل المركز الآن مقترحات التعاون من الباحثين والمجموعات البحثية وطلبات الشراكة من الجامعات والمراكز.",
    },
    body: {
      en: "Researchers, academic groups, and institutions may submit proposals to test, critique, or extend the gene latency, cognitive sovereignty, and conscious leadership frameworks via the Partnerships & Collaboration portal.",
      ar: "يمكن للباحثين والمجموعات البحثية والمؤسسات تقديم مقترحات لاختبار أو تطوير أطر الكمون الجيني والسيادة الإدراكية والقيادة الواعية.",
    },
    link: "/partnerships",
  },
  {
    id: "news-2026-11-gene-latency-ar",
    date: "5 November 2026",
    category: "Book",
    title: {
      en: "The Arabic edition of Gene Latency is published",
      ar: "صدور الطبعة العربية من كتاب الكمون الجيني",
    },
    summary: {
      en: "The Arabic edition «الكمون الجيني: إعادة التفكير في البنية الوظيفية للجينوم», translated by the author from the English original: first edition, 1448 AH / 2026, Riyadh.",
      ar: "صدور الطبعة الأولى من كتاب «الكمون الجيني: إعادة التفكير في البنية الوظيفية للجينوم» بترجمة المؤلف في الرياض 1448هـ / 2026م.",
    },
    body: {
      en: "ISBN (Arabic edition): 978-603-07-0934-2 · Legal deposit: 1448/9053. Sets out the seven axioms and proposed Law of Biological Latency.",
      ar: "ردمك: 978-603-07-0934-2 · الإيداع النظامي: 1448/9053.",
    },
    link: "/foundational-works",
  },
  {
    id: "news-2026-11-articles-book",
    date: "2 November 2026",
    category: "Book",
    title: {
      en: "«من ثقافة التغيير إلى قمة التأثير» is published",
      ar: "صدور كتاب «من ثقافة التغيير إلى قمة التأثير»",
    },
    summary: {
      en: "A book built from the «الوعي السعودي» essays. First edition; ISBN 978-603-06-0333-6; legal deposit 1447/9163; available on the Samawy platform.",
      ar: "كتاب مستمد من مقالات «الوعي السعودي»، الطبعة الأولى، ردمك 978-603-06-0333-6، متاح على منصة سماوي.",
    },
    body: {
      en: "Collects essays from the Saudi Consciousness series examining cultural transformation, institutional awareness, and sustainable impact.",
      ar: "يجمع مقالات من سلسلة الوعي السعودي حول ثقافة التغيير والوعي المؤسسي والأثر المستدام.",
    },
    link: "/foundational-works",
  },
  {
    id: "news-2026-10-manifesto",
    date: "26 October 2026",
    category: "Book",
    title: {
      en: "«أدب المقاومة الوجودية — البيان التأسيسي» receives its printing licence",
      ar: "ترخيص طباعة كتاب «أدب المقاومة الوجودية — البيان التأسيسي»",
    },
    summary: {
      en: "The printing licence for the founding manifesto was issued on 26 October 2026 and registered with the Saudi Authority for Intellectual Property.",
      ar: "صدر ترخيص الطباعة للبيان التأسيسي في 26 أكتوبر 2026 وسُجل لدى الهيئة السعودية للملكية الفكرية.",
    },
    body: {
      en: "Establishes Existential Resistance Literature as a formal literary and philosophical branch preserving human coherence in algorithmically mediated systems.",
      ar: "يؤسس لأدب المقاومة الوجودية كفرع أدبي وفلسفي يحفظ التماسك الإنساني.",
    },
    link: "/foundational-works",
  },
  {
    id: "news-2026-05-perceptual-integrity",
    date: "6 May 2026",
    category: "Paper",
    title: {
      en: "New paper: Perceptual Integrity Governs Trust Under Algorithmic Decision-Making",
      ar: "ورقة جديدة: النزاهة الإدراكية تحكم الثقة في صناعة القرار الخوارزمي",
    },
    summary: {
      en: "A preprint posted on Preprints.org (not peer-reviewed) stating the core result of the perceptual integrity strand.",
      ar: "مسودة بحثية منشورة على Preprints.org تعرض النتيجة الجوهرية لمسار النزاهة الإدراكية.",
    },
    body: {
      en: "DOI: 10.20944/preprints202605.0303.v1. Demonstrates that perceptual integrity mediates the relationship between algorithmic decision structures and human trust.",
      ar: "توضح الدراسة أن النزاهة الإدراكية تتوسط العلاقة بين بنية القرار الخوارزمي وثقة الإنسان.",
    },
    link: "/research",
  },
  {
    id: "news-2026-04-alrohaimi-index",
    date: "24 April 2026",
    category: "Paper",
    title: {
      en: "New paper: The Alrohaimi Index (CT)",
      ar: "ورقة جديدة: مؤشر الرحيمي للتحول الحضاري (CT)",
    },
    summary: {
      en: "A proposed framework modelling transformation as a non-linear, meaning-driven process. Not yet empirically validated.",
      ar: "إطار مقترح ينمذج التحول كعملية غير خطية يقودها المعنى.",
    },
    body: {
      en: "DOI: 10.20944/preprints202604.1746.v1. Models composite cognition, qualitative time, and effective latency.",
      ar: "ينمذج الإدراك المركب والزمن النوعي والكمون الفعال.",
    },
    link: "/research",
  },
];
