import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  FileText,
  GraduationCap,
  Inbox,
  Lightbulb,
  Lock,
  LogOut,
  Newspaper,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Trash2,
  Download,
  Upload,
  CheckCircle2,
  X,
  ArrowUpRight,
  Users,
  MousePointer,
} from "lucide-react";
import { useCms, type PaperItem, type DynamicProgram, type DynamicWork, type IdeaItem, type NewsItem } from "../lib/cms-store";
import { useLanguage, SectionLabel } from "../components/site";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Portal — Alrohaimi Center" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPortal,
});

type AdminTab = "papers" | "courses" | "works" | "ideas" | "news" | "network" | "responses" | "visual" | "settings";

function AdminPortal() {
  const { lang } = useLanguage();
  const ar = lang === "ar";
  const cms = useCms();
  const navigate = useNavigate();

  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return sessionStorage.getItem("alrohaimi-admin-unlocked") === "1";
  });
  const [passcodeInput, setPasscodeInput] = useState("");
  const [authError, setAuthError] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("papers");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  // Modal state for Add/Edit
  const [editingPaper, setEditingPaper] = useState<Partial<PaperItem> | null>(null);
  const [editingCourse, setEditingCourse] = useState<Partial<DynamicProgram> | null>(null);
  const [editingWork, setEditingWork] = useState<Partial<DynamicWork> | null>(null);
  const [editingIdea, setEditingIdea] = useState<Partial<IdeaItem> | null>(null);
  const [editingNews, setEditingNews] = useState<Partial<NewsItem> | null>(null);
  const [addingNetworkMember, setAddingNetworkMember] = useState<{
    fullName: string;
    organization: string;
    country: string;
    subjectOrTrack: string;
    links: string;
  } | null>(null);

  const [responseSubTab, setResponseSubTab] = useState<"registrations" | "inquiries">("registrations");
  const [inquiryFilter, setInquiryFilter] = useState<string>("all");
  const [newPasscode, setNewPasscode] = useState("");
  const [importText, setImportText] = useState("");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (passcodeInput.trim() === cms.state.adminPasscode) {
      setUnlocked(true);
      setAuthError(false);
      sessionStorage.setItem("alrohaimi-admin-unlocked", "1");
    } else {
      setAuthError(true);
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    sessionStorage.removeItem("alrohaimi-admin-unlocked");
    setPasscodeInput("");
  };

  if (!unlocked) {
    return (
      <div className="grid min-h-[75vh] place-items-center bg-[#fbf9f5] px-5 py-20">
        <div className="w-full max-w-md rounded-3xl border border-[#0c1836]/10 bg-white p-8 shadow-xl md:p-10">
          <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#0c1836] text-[#dfbe7a]">
            <Lock size={26} />
          </div>
          <h1 className="mt-6 text-center font-display text-2xl font-black text-[#0c1836]">
            {ar ? "بوابة الإدارة والتحكم" : "Center Admin Portal"}
          </h1>
          <p className="mt-2 text-center text-xs leading-relaxed text-[#4e5e7b]">
            {ar
              ? "أدخل رمز الدخول لإدارة الأبحاث والدورات والكتب والأخبار ومراجعة الطلبات."
              : "Enter the admin passcode to add, edit, or remove papers, courses, books, ideas, news, and view submissions."}
          </p>
          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0c1836]">
                {ar ? "رمز الدخول" : "Admin Passcode"}
              </label>
              <input
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="••••••••••••"
                className="mt-2 h-12 w-full rounded-xl border border-[#0c1836]/15 bg-[#fbf9f5] px-4 text-sm text-[#0c1836] outline-none focus:border-[#b88a3b]"
                required
              />
              {authError && (
                <p className="mt-1.5 text-xs font-semibold text-rose-600">
                  {ar ? "رمز الدخول غير صحيح" : "Incorrect passcode. Please try again."}
                </p>
              )}
            </div>
            <button
              type="submit"
              className="h-12 w-full rounded-xl bg-[#0c1836] text-sm font-bold text-[#dfbe7a] transition hover:bg-[#162752]"
            >
              {ar ? "دخول إلى لوحة التحكم" : "Unlock Admin Portal"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const q = search.toLowerCase().trim();

  const filteredPapers = cms.state.papers.filter(
    (p) =>
      !q ||
      p.title.en.toLowerCase().includes(q) ||
      p.title.ar.includes(q) ||
      p.strand.toLowerCase().includes(q) ||
      (p.doi || "").toLowerCase().includes(q),
  );

  const filteredCourses = cms.state.programs.filter(
    (c) =>
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.arabicTitle.includes(q) ||
      (c.track || "").toLowerCase().includes(q),
  );

  const filteredWorks = cms.state.works.filter(
    (w) =>
      !q ||
      w.title.en.toLowerCase().includes(q) ||
      w.title.ar.includes(q) ||
      w.code.toLowerCase().includes(q) ||
      (w.category || "").toLowerCase().includes(q),
  );

  const filteredIdeas = cms.state.ideas.filter(
    (i) =>
      !q ||
      i.title.en.toLowerCase().includes(q) ||
      i.title.ar.includes(q) ||
      i.claim.en.toLowerCase().includes(q),
  );

  const filteredNews = cms.state.news.filter(
    (n) =>
      !q ||
      n.title.en.toLowerCase().includes(q) ||
      n.title.ar.includes(q) ||
      n.category.toLowerCase().includes(q),
  );

  const tabs: { id: AdminTab; label: string; count: number; icon: typeof FileText }[] = [
    { id: "papers", label: ar ? "الأبحاث والأوراق" : "Research & Papers", count: cms.state.papers.length, icon: FileText },
    { id: "courses", label: ar ? "الدورات والبرامج" : "Courses", count: cms.state.programs.length, icon: GraduationCap },
    { id: "works", label: ar ? "الكتب والأعمال" : "Books & Works", count: cms.state.works.length, icon: BookOpen },
    { id: "ideas", label: ar ? "الأفكار" : "Ideas", count: cms.state.ideas.length, icon: Lightbulb },
    { id: "news", label: ar ? "الأخبار" : "News", count: cms.state.news.length, icon: Newspaper },
    {
      id: "network",
      label: ar ? "الشبكة البحثية" : "Research Network",
      count: cms.state.inquiries.filter((i) => i.publicNetworkConsent && i.status === "reviewed").length,
      icon: Users,
    },
    {
      id: "responses",
      label: ar ? "الردود والتسجيلات" : "Responses & Registrations",
      count: cms.state.registrations.length + cms.state.inquiries.length,
      icon: Inbox,
    },
    {
      id: "visual",
      label: ar ? "تعديل نصوص وصور الموقع" : "Site Text & Images",
      count: Object.keys(cms.state.textOverrides).length + Object.keys(cms.state.imageOverrides).length,
      icon: MousePointer,
    },
    { id: "settings", label: ar ? "الإعدادات والنسخ" : "Settings & Backup", count: 0, icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#fbf9f5] py-10 lg:py-14">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#0c1836] px-5 py-3 text-xs font-bold text-[#dfbe7a] shadow-2xl">
            <CheckCircle2 size={16} />
            <span>{toast}</span>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-[#0c1836]/10 pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <SectionLabel>{ar ? "إدارة المحتوى الديناميكي" : "Dynamic Content Management"}</SectionLabel>
            <h1 className="font-display text-3xl font-black text-[#0c1836]">
              {ar ? "لوحة تحكم مركز الرحيمي" : "Alrohaimi Center Admin Portal"}
            </h1>
            <p className="mt-1 text-xs text-[#4e5e7b]">
              {ar
                ? "أي إضافة أو تعديل أو حذف هنا ينعكس فوراً على صفحات الموقع."
                : "Changes made here reflect immediately across Research, Courses, Works, Ideas, News, and Search."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                cms.setVisualEditMode(true);
                navigate({ to: "/" });
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#b88a3b] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#996515]"
            >
              <MousePointer size={14} />
              <span>{ar ? "تعديل الموقع مباشرة" : "Edit Website Live"}</span>
            </button>
            <Link
              to="/research"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0c1836]/15 bg-white px-4 py-2 text-xs font-bold text-[#0c1836] hover:border-[#b88a3b]"
            >
              <span>{ar ? "معاينة الأبحاث" : "View Live Site"}</span>
              <ArrowUpRight size={14} />
            </Link>
            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
            >
              <LogOut size={14} />
              <span>{ar ? "قفل الجلسة" : "Lock Portal"}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setActiveTab(t.id);
                  setSearch("");
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition ${
                  active
                    ? "bg-[#0c1836] text-[#dfbe7a] shadow-md"
                    : "border border-[#0c1836]/10 bg-white text-[#0c1836] hover:bg-[#f5f0e6]"
                }`}
              >
                <Icon size={14} />
                <span>{t.label}</span>
                {t.id !== "settings" && (
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                      active ? "bg-[#dfbe7a]/20 text-[#dfbe7a]" : "bg-[#f5f0e6] text-[#4e5e7b]"
                    }`}
                  >
                    {t.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Search + Add Toolbar */}
        {activeTab !== "settings" && activeTab !== "responses" && activeTab !== "network" && activeTab !== "visual" && (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-md flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4e5e7b]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={ar ? "ابحث هنا..." : "Filter items..."}
                className="h-11 w-full rounded-xl border border-[#0c1836]/15 bg-white pl-10 pr-4 text-sm text-[#0c1836] outline-none focus:border-[#b88a3b]"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                if (activeTab === "papers")
                  setEditingPaper({
                    paperType: "Research paper",
                    strand: "Perceptual integrity, trust and governance",
                    arabicStrand: "النزاهة الإدراكية والثقة والحوكمة",
                    category: "Research & Studies",
                    arabicCategory: "البحوث والدراسات",
                    date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
                    year: String(new Date().getFullYear()),
                    author: "Abdulmohsen H. Alrohaimi",
                    status: "Posted preprint — not peer-reviewed",
                    arabicStatus: "مسودة بحثية منشورة — غير محكمة بعد",
                    title: { en: "", ar: "" },
                    description: { en: "", ar: "" },
                    doi: "",
                  });
                if (activeTab === "courses")
                  setEditingCourse({
                    track: "Public education",
                    level: "Introductory",
                    duration: "8 learning hours",
                    arabicDuration: "8 ساعات تعليمية",
                    fee: "20 USD (75 SAR) per participant",
                    format: "Self-paced online",
                    language: "Arabic or English",
                    instructor: "Dr. Abdulmohsen H. Alrohaimi",
                    outcomes: [],
                    arabicOutcomes: [],
                    modules: [],
                    arabicModules: [],
                    title: "",
                    arabicTitle: "",
                    subtitle: "",
                    arabicSubtitle: "",
                    description: "",
                    arabicDescription: "",
                    audience: "",
                    arabicAudience: "",
                  });
                if (activeTab === "works")
                  setEditingWork({
                    code: `WORK-0${cms.state.works.length + 1}`,
                    category: "Science",
                    language: "Arabic & English",
                    title: { en: "", ar: "" },
                    classification: { en: "Scientific Book", ar: "كتاب علمي" },
                    description: { en: "", ar: "" },
                    scientificStatusNote: { en: "Published", ar: "منشور" },
                    roleInSystem: { en: "", ar: "" },
                    supportedAreas: [],
                    keyHighlights: [],
                  });
                if (activeTab === "ideas")
                  setEditingIdea({
                    slug: "",
                    badge: { en: "Proposed theoretical framework", ar: "إطار نظري مقترح" },
                    title: { en: "", ar: "" },
                    claim: { en: "", ar: "" },
                    explanation: { en: "", ar: "" },
                    whatIsNew: { en: "", ar: "" },
                    evidence: { en: "", ar: "" },
                    whatItOpens: { en: "", ar: "" },
                    referenceTitle: { en: "", ar: "" },
                  });
                if (activeTab === "news")
                  setEditingNews({
                    date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
                    category: "Announcement",
                    title: { en: "", ar: "" },
                    summary: { en: "", ar: "" },
                    body: { en: "", ar: "" },
                  });
              }}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#b88a3b] px-5 text-xs font-bold text-white shadow-sm transition hover:bg-[#996515]"
            >
              <Plus size={16} />
              <span>
                {activeTab === "papers" && (ar ? "إضافة ورقة بحثية" : "Add Research Paper")}
                {activeTab === "courses" && (ar ? "إضافة دورة تدريبية" : "Add Course")}
                {activeTab === "works" && (ar ? "إضافة كتاب أو عمل" : "Add Book / Work")}
                {activeTab === "ideas" && (ar ? "إضافة فكرة" : "Add Idea")}
                {activeTab === "news" && (ar ? "إضافة خبر" : "Add News Item")}
              </span>
            </button>
          </div>
        )}

        {/* PAPERS TAB */}
        {activeTab === "papers" && (
          <div className="mt-6 space-y-3">
            {filteredPapers.map((p) => (
              <div
                key={p.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#0c1836]/10 bg-white p-5 shadow-xs md:flex-row md:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#f5f0e6] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#b88a3b]">
                      {p.paperType}
                    </span>
                    <span className="font-mono text-[11px] text-[#4e5e7b]">{p.date}</span>
                    <span className="rounded-full border border-[#0c1836]/10 px-2.5 py-0.5 text-[10px] text-[#4e5e7b]">
                      {p.strand}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0c1836]">
                    {ar ? p.title.ar || p.title.en : p.title.en}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#4e5e7b]">
                    {ar ? p.description.ar || p.description.en : p.description.en}
                  </p>
                  {p.doi && (
                    <a
                      href={p.doi}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1.5 inline-block font-mono text-[11px] text-amber-800 hover:underline"
                    >
                      {p.doi}
                    </a>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingPaper(p)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#0c1836]/15 px-3 py-1.5 text-xs font-bold text-[#0c1836] hover:bg-[#f5f0e6]"
                  >
                    <Pencil size={13} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      cms.deletePaper(p.id);
                      notify("Paper removed");
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* COURSES TAB */}
        {activeTab === "courses" && (
          <div className="mt-6 space-y-3">
            {filteredCourses.map((c) => (
              <div
                key={c.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#0c1836]/10 bg-white p-5 shadow-xs md:flex-row md:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#0c1836] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#dfbe7a]">
                      {c.track || "Executive"}
                    </span>
                    <span className="font-mono text-[11px] text-[#4e5e7b]">{c.duration}</span>
                    {c.fee && (
                      <span className="rounded-full bg-[#f5f0e6] px-2.5 py-0.5 text-[10px] font-bold text-[#b88a3b]">
                        {c.fee}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0c1836]">
                    {ar ? c.arabicTitle || c.title : c.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#4e5e7b]">
                    {ar ? c.arabicDescription || c.description : c.description}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingCourse(c)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#0c1836]/15 px-3 py-1.5 text-xs font-bold text-[#0c1836] hover:bg-[#f5f0e6]"
                  >
                    <Pencil size={13} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      cms.deleteProgram(c.id);
                      notify("Course removed");
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* WORKS TAB */}
        {activeTab === "works" && (
          <div className="mt-6 space-y-3">
            {filteredWorks.map((w) => (
              <div
                key={w.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#0c1836]/10 bg-white p-5 shadow-xs md:flex-row md:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#f5f0e6] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#b88a3b]">
                      {w.code}
                    </span>
                    {w.category && (
                      <span className="rounded-full border border-[#0c1836]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#4e5e7b]">
                        {w.category}
                      </span>
                    )}
                    {w.isbn && <span className="font-mono text-[10px] text-[#4e5e7b]">ISBN: {w.isbn}</span>}
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0c1836]">
                    {ar ? w.title.ar || w.title.en : w.title.en}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#4e5e7b]">
                    {ar ? w.description.ar || w.description.en : w.description.en}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingWork(w)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#0c1836]/15 px-3 py-1.5 text-xs font-bold text-[#0c1836] hover:bg-[#f5f0e6]"
                  >
                    <Pencil size={13} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      cms.deleteWork(w.id);
                      notify("Book / Work removed");
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* IDEAS TAB */}
        {activeTab === "ideas" && (
          <div className="mt-6 space-y-3">
            {filteredIdeas.map((idea) => (
              <div
                key={idea.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#0c1836]/10 bg-white p-5 shadow-xs md:flex-row md:items-center"
              >
                <div className="min-w-0 flex-1">
                  <span className="rounded-full bg-[#f5f0e6] px-2.5 py-0.5 text-[10px] font-bold text-[#b88a3b]">
                    {idea.badge.en}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0c1836]">{idea.title.en}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#4e5e7b]">{idea.claim.en}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingIdea(idea)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#0c1836]/15 px-3 py-1.5 text-xs font-bold text-[#0c1836] hover:bg-[#f5f0e6]"
                  >
                    <Pencil size={13} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      cms.deleteIdea(idea.id);
                      notify("Idea removed");
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* NEWS TAB */}
        {activeTab === "news" && (
          <div className="mt-6 space-y-3">
            {filteredNews.map((n) => (
              <div
                key={n.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#0c1836]/10 bg-white p-5 shadow-xs md:flex-row md:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#f5f0e6] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#b88a3b]">
                      {n.category}
                    </span>
                    <span className="font-mono text-[11px] text-[#4e5e7b]">{n.date}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0c1836]">{n.title.en}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#4e5e7b]">{n.summary.en}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingNews(n)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#0c1836]/15 px-3 py-1.5 text-xs font-bold text-[#0c1836] hover:bg-[#f5f0e6]"
                  >
                    <Pencil size={13} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      cms.deleteNews(n.id);
                      notify("News item removed");
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* RESEARCH NETWORK TAB */}
        {activeTab === "network" && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#4e5e7b]">
                Members listed here appear publicly on the <strong>Research network</strong> and <strong>Collaborate</strong> pages.
              </p>
              <button
                type="button"
                onClick={() =>
                  setAddingNetworkMember({
                    fullName: "",
                    organization: "",
                    country: "",
                    subjectOrTrack: "Gene latency and genomic memory",
                    links: "",
                  })
                }
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#b88a3b] px-5 text-xs font-bold text-white shadow-sm hover:bg-[#996515]"
              >
                <Plus size={16} />
                <span>Add Network Member</span>
              </button>
            </div>

            {cms.state.inquiries.filter((i) => i.publicNetworkConsent && i.status === "reviewed").length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#0c1836]/20 bg-white p-10 text-center text-xs text-[#4e5e7b]">
                No network members yet. Click <strong>Add Network Member</strong> above or approve a consented collaboration inquiry in Responses.
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {cms.state.inquiries
                  .filter((i) => i.publicNetworkConsent && i.status === "reviewed")
                  .map((m) => (
                    <div
                      key={m.id}
                      className="flex items-start justify-between gap-4 rounded-2xl border border-[#0c1836]/10 bg-white p-5 shadow-xs"
                    >
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase text-[#b88a3b]">
                          {m.country || "International"}
                        </span>
                        <h4 className="mt-1 font-display text-base font-bold text-[#0c1836]">{m.fullName}</h4>
                        <p className="text-xs font-semibold text-[#4e5e7b]">{m.organization}</p>
                        <p className="mt-1 text-xs text-[#4e5e7b]">{m.subjectOrTrack}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          cms.updateInquiryStatus(m.id, "archived");
                          notify("Removed from public Research Network");
                        }}
                        className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* RESPONSES & REGISTRATIONS TAB */}
        {activeTab === "responses" && (
          <div className="mt-6">
            <div className="flex gap-2 border-b border-[#0c1836]/10 pb-4">
              <button
                type="button"
                onClick={() => setResponseSubTab("registrations")}
                className={`rounded-full px-4 py-2 text-xs font-bold ${
                  responseSubTab === "registrations"
                    ? "bg-[#0c1836] text-[#dfbe7a]"
                    : "bg-white text-[#0c1836] border border-[#0c1836]/10"
                }`}
              >
                Course Registrations ({cms.state.registrations.length})
              </button>
              <button
                type="button"
                onClick={() => setResponseSubTab("inquiries")}
                className={`rounded-full px-4 py-2 text-xs font-bold ${
                  responseSubTab === "inquiries"
                    ? "bg-[#0c1836] text-[#dfbe7a]"
                    : "bg-white text-[#0c1836] border border-[#0c1836]/10"
                }`}
              >
                Contact & Collaboration Inquiries ({cms.state.inquiries.length})
              </button>
            </div>

            {responseSubTab === "registrations" && (
              <div className="mt-4 space-y-3">
                {cms.state.registrations.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#0c1836]/20 bg-white p-10 text-center text-xs text-[#4e5e7b]">
                    No course registrations yet. When visitors register on the Courses page, their submissions appear here.
                  </div>
                ) : (
                  cms.state.registrations.map((r) => (
                    <div
                      key={r.id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-[#0c1836]/10 bg-white p-5 md:flex-row md:items-center"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#b88a3b]">{r.referenceCode}</span>
                          <span className="rounded-full bg-[#f5f0e6] px-2.5 py-0.5 text-[10px] font-bold text-[#0c1836]">
                            {r.registrationType === "institution" ? `Institution (${r.participants})` : "Individual"}
                          </span>
                          <span className="font-mono text-[10px] text-[#4e5e7b]">
                            {new Date(r.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <h4 className="font-display text-sm font-bold text-[#0c1836]">{r.courseTitle}</h4>
                        <p className="text-xs text-[#4e5e7b]">
                          <strong>{r.fullName}</strong> · {r.email} · {r.country} · Lang: {r.preferredLanguage}
                          {r.institutionName ? ` · ${r.institutionName}` : ""}
                        </p>
                        {r.notes && <p className="text-xs italic text-[#4e5e7b]">“{r.notes}”</p>}
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={r.status}
                          onChange={(e) => {
                            cms.updateRegistrationStatus(r.id, e.target.value as typeof r.status);
                            notify("Registration status updated");
                          }}
                          className="h-9 rounded-lg border border-[#0c1836]/15 bg-[#fbf9f5] px-3 text-xs font-bold text-[#0c1836]"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed (Paid)</option>
                          <option value="invoiced">Invoiced</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => cms.deleteRegistration(r.id)}
                          className="rounded-lg border border-rose-200 bg-rose-50 p-2 text-rose-700 hover:bg-rose-100"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {responseSubTab === "inquiries" && (
              <div className="mt-4 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "all", label: `All (${cms.state.inquiries.length})` },
                    { id: "contact", label: `Contact (${cms.state.inquiries.filter((i) => i.source === "contact").length})` },
                    { id: "partnership", label: `Collaborate / Partnerships (${cms.state.inquiries.filter((i) => i.source === "partnership").length})` },
                    { id: "work", label: `Book / Work Requests (${cms.state.inquiries.filter((i) => i.source === "work").length})` },
                    { id: "collaboration", label: `Research Series (${cms.state.inquiries.filter((i) => i.source === "collaboration").length})` },
                    { id: "newsletter", label: `Newsletter (${cms.state.inquiries.filter((i) => i.source === "newsletter").length})` },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setInquiryFilter(f.id)}
                      className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                        inquiryFilter === f.id
                          ? "bg-[#b88a3b] text-white"
                          : "border border-[#0c1836]/10 bg-white text-[#0c1836]"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                {cms.state.inquiries.filter((i) => inquiryFilter === "all" || i.source === inquiryFilter).length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#0c1836]/20 bg-white p-10 text-center text-xs text-[#4e5e7b]">
                    No inquiries found for this filter. All Contact, Collaborate, Book Request, and Newsletter submissions appear here.
                  </div>
                ) : (
                  cms.state.inquiries
                    .filter((i) => inquiryFilter === "all" || i.source === inquiryFilter)
                    .map((inq) => (
                    <div
                      key={inq.id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-[#0c1836]/10 bg-white p-5 md:flex-row md:items-center"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#b88a3b]">{inq.referenceCode}</span>
                          <span className="rounded-full bg-[#f5f0e6] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#0c1836]">
                            {inq.source}
                          </span>
                          <span className="font-mono text-[10px] text-[#4e5e7b]">
                            {new Date(inq.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <h4 className="font-display text-sm font-bold text-[#0c1836]">{inq.subjectOrTrack}</h4>
                        <p className="text-xs text-[#4e5e7b]">
                          <strong>{inq.fullName}</strong> ({inq.organization})
                          {inq.email ? ` · ${inq.email}` : ""}
                          {inq.country ? ` · ${inq.country}` : ""}
                        </p>
                        <p className="text-xs text-[#0c1836]">{inq.message}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={inq.status}
                          onChange={(e) => {
                            cms.updateInquiryStatus(inq.id, e.target.value as typeof inq.status);
                            notify("Inquiry status updated");
                          }}
                          className="h-9 rounded-lg border border-[#0c1836]/15 bg-[#fbf9f5] px-3 text-xs font-bold text-[#0c1836]"
                        >
                          <option value="new">New</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="archived">Archived</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => cms.deleteInquiry(inq.id)}
                          className="rounded-lg border border-rose-200 bg-rose-50 p-2 text-rose-700 hover:bg-rose-100"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}

        {/* SITE TEXT & IMAGES (VISUAL EDITOR) TAB */}
        {activeTab === "visual" && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#b88a3b]/30 bg-white p-6 md:flex-row md:items-center">
              <div>
                <h3 className="font-display text-xl font-bold text-[#0c1836]">
                  Visual Live Page Editor (Any Text &amp; Any Image)
                </h3>
                <p className="mt-1 text-xs text-[#4e5e7b]">
                  Launch the Visual Editor to browse any page on the website and click on <strong>any heading, paragraph, or image</strong> to edit or replace it directly.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  cms.setVisualEditMode(true);
                  navigate({ to: "/" });
                }}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0c1836] px-5 py-3 text-xs font-bold text-[#dfbe7a] hover:bg-[#162752]"
              >
                <MousePointer size={15} />
                <span>Launch Visual Editor</span>
              </button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#0c1836]/10 bg-white p-6">
                <h4 className="font-display text-base font-bold text-[#0c1836]">
                  Saved Text Edits ({Object.keys(cms.state.textOverrides).length})
                </h4>
                <div className="mt-4 space-y-3">
                  {Object.keys(cms.state.textOverrides).length === 0 ? (
                    <p className="text-xs text-[#4e5e7b]">No custom text overrides yet.</p>
                  ) : (
                    Object.entries(cms.state.textOverrides).map(([orig, next]) => (
                      <div key={orig} className="rounded-xl border border-[#0c1836]/10 bg-[#fbf9f5] p-3 text-xs">
                        <p className="line-clamp-1 font-mono text-[10px] text-[#4e5e7b]">Original: {orig}</p>
                        <p className="mt-1 font-semibold text-[#0c1836]">{next}</p>
                        <button
                          type="button"
                          onClick={() => {
                            cms.removeTextOverride(orig);
                            notify("Text restored to original");
                          }}
                          className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 hover:underline"
                        >
                          <RotateCcw size={12} /> Restore Original
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-[#0c1836]/10 bg-white p-6">
                <h4 className="font-display text-base font-bold text-[#0c1836]">
                  Saved Image Replacements ({Object.keys(cms.state.imageOverrides).length})
                </h4>
                <div className="mt-4 space-y-3">
                  {Object.keys(cms.state.imageOverrides).length === 0 ? (
                    <p className="text-xs text-[#4e5e7b]">No custom image replacements yet.</p>
                  ) : (
                    Object.entries(cms.state.imageOverrides).map(([orig, next]) => (
                      <div key={orig} className="flex items-center justify-between gap-3 rounded-xl border border-[#0c1836]/10 bg-[#fbf9f5] p-3">
                        <img src={next} alt="Override" className="h-14 w-14 rounded-lg object-cover border border-[#0c1836]/10" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-mono text-[10px] text-[#4e5e7b]">{orig}</p>
                          <button
                            type="button"
                            onClick={() => {
                              cms.removeImageOverride(orig);
                              notify("Image restored to original");
                            }}
                            className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 hover:underline"
                          >
                            <RotateCcw size={12} /> Restore Original
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SETTINGS & BACKUP TAB */}
        {activeTab === "settings" && (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#0c1836]/10 bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#0c1836]">Change Admin Passcode</h3>
              <p className="mt-1 text-xs text-[#4e5e7b]">Update the passcode used to unlock `/admin`.</p>
              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={newPasscode}
                  onChange={(e) => setNewPasscode(e.target.value)}
                  placeholder="New passcode..."
                  className="h-11 flex-1 rounded-xl border border-[#0c1836]/15 px-4 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newPasscode.trim()) return;
                    cms.setAdminPasscode(newPasscode);
                    setNewPasscode("");
                    notify("Admin passcode updated");
                  }}
                  className="rounded-xl bg-[#0c1836] px-5 text-xs font-bold text-[#dfbe7a]"
                >
                  Save
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#0c1836]/10 bg-white p-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-[#0c1836]">Export / Import / Reset</h3>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const blob = new Blob([cms.exportJson()], { type: "application/json" });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = `alrohaimi-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#b88a3b] px-4 py-2.5 text-xs font-bold text-white"
                >
                  <Download size={14} /> Export JSON Backup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    cms.resetToDefaults();
                    notify("Restored default seed data");
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700"
                >
                  <RotateCcw size={14} /> Reset to Defaults
                </button>
              </div>
              <div>
                <textarea
                  rows={3}
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder="Paste exported JSON here to restore..."
                  className="w-full rounded-xl border border-[#0c1836]/15 p-3 font-mono text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (cms.importJson(importText)) {
                      setImportText("");
                      notify("Backup imported successfully");
                    } else {
                      notify("Invalid JSON format");
                    }
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-xl border border-[#0c1836]/15 px-4 py-2 text-xs font-bold text-[#0c1836]"
                >
                  <Upload size={14} /> Import JSON
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PAPER MODAL */}
        {editingPaper && (
          <ModalShell
            title={editingPaper.id ? "Edit Research Paper" : "Add Research Paper"}
            onClose={() => setEditingPaper(null)}
            onSubmit={(e) => {
              e.preventDefault();
              if (editingPaper.id) {
                cms.updatePaper(editingPaper.id, editingPaper);
                notify("Paper updated");
              } else {
                cms.addPaper(editingPaper as Omit<PaperItem, "id">);
                notify("Paper added");
              }
              setEditingPaper(null);
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Title (English)" required>
                <input
                  required
                  value={editingPaper.title?.en || ""}
                  onChange={(e) =>
                    setEditingPaper({ ...editingPaper, title: { en: e.target.value, ar: editingPaper.title?.ar || "" } })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="Title (Arabic)">
                <input
                  dir="rtl"
                  value={editingPaper.title?.ar || ""}
                  onChange={(e) =>
                    setEditingPaper({ ...editingPaper, title: { en: editingPaper.title?.en || "", ar: e.target.value } })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="Paper Type">
                <SelectWithOther
                  value={editingPaper.paperType || "Research paper"}
                  options={["Concept paper", "Research paper", "Monograph", "Working paper"]}
                  onChange={(val) => setEditingPaper({ ...editingPaper, paperType: val })}
                />
              </Field>
              <Field label="Research Strand">
                <SelectWithOther
                  value={editingPaper.strand || "Perceptual integrity, trust and governance"}
                  options={[
                    "Gene latency and genomic memory",
                    "Experimental evidence from pharmacogenomics",
                    "Perceptual integrity, trust and governance",
                    "Conscious leadership and civilizational transformation",
                    "Center Monographs & Treatises",
                  ]}
                  onChange={(val) => setEditingPaper({ ...editingPaper, strand: val })}
                />
              </Field>
              <Field label="Date">
                <input
                  value={editingPaper.date || ""}
                  onChange={(e) => setEditingPaper({ ...editingPaper, date: e.target.value })}
                  className={inputCls}
                />
              </Field>
              <Field label="Author">
                <input
                  value={editingPaper.author || ""}
                  onChange={(e) => setEditingPaper({ ...editingPaper, author: e.target.value })}
                  className={inputCls}
                />
              </Field>
              <Field label="DOI URL (optional)">
                <input
                  value={editingPaper.doi || ""}
                  onChange={(e) => setEditingPaper({ ...editingPaper, doi: e.target.value })}
                  placeholder="https://doi.org/10.20944/..."
                  className={inputCls}
                />
              </Field>
              <Field label="Peer-Review Status">
                <input
                  value={editingPaper.status || ""}
                  onChange={(e) => setEditingPaper({ ...editingPaper, status: e.target.value })}
                  className={inputCls}
                />
              </Field>
            </div>
            <Field label="Summary / Abstract (English)" required>
              <textarea
                required
                rows={3}
                value={editingPaper.description?.en || ""}
                onChange={(e) =>
                  setEditingPaper({
                    ...editingPaper,
                    description: { en: e.target.value, ar: editingPaper.description?.ar || "" },
                  })
                }
                className={textareaCls}
              />
            </Field>
            <Field label="Summary / Abstract (Arabic)">
              <textarea
                dir="rtl"
                rows={2}
                value={editingPaper.description?.ar || ""}
                onChange={(e) =>
                  setEditingPaper({
                    ...editingPaper,
                    description: { en: editingPaper.description?.en || "", ar: e.target.value },
                  })
                }
                className={textareaCls}
              />
            </Field>
          </ModalShell>
        )}

        {/* COURSE MODAL */}
        {editingCourse && (
          <ModalShell
            title={editingCourse.id ? "Edit Course / Program" : "Add Course / Program"}
            onClose={() => setEditingCourse(null)}
            onSubmit={(e) => {
              e.preventDefault();
              if (editingCourse.id) {
                cms.updateProgram(editingCourse.id, editingCourse);
                notify("Course updated");
              } else {
                cms.addProgram(editingCourse as Omit<DynamicProgram, "id">);
                notify("Course added");
              }
              setEditingCourse(null);
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Course Title (English)" required>
                <input
                  required
                  value={editingCourse.title || ""}
                  onChange={(e) => setEditingCourse({ ...editingCourse, title: e.target.value })}
                  className={inputCls}
                />
              </Field>
              <Field label="Course Title (Arabic)">
                <input
                  dir="rtl"
                  value={editingCourse.arabicTitle || ""}
                  onChange={(e) => setEditingCourse({ ...editingCourse, arabicTitle: e.target.value })}
                  className={inputCls}
                />
              </Field>
              <Field label="Track">
                <SelectWithOther
                  value={editingCourse.track || "Public education"}
                  options={["Public education", "Professional and executive"]}
                  onChange={(val) => setEditingCourse({ ...editingCourse, track: val })}
                />
              </Field>
              <Field label="Level">
                <input
                  value={editingCourse.level || ""}
                  onChange={(e) => setEditingCourse({ ...editingCourse, level: e.target.value })}
                  placeholder="Introductory / Intermediate / Executive"
                  className={inputCls}
                />
              </Field>
              <Field label="Duration">
                <input
                  value={editingCourse.duration || ""}
                  onChange={(e) => setEditingCourse({ ...editingCourse, duration: e.target.value })}
                  className={inputCls}
                />
              </Field>
              <Field label="Fee">
                <input
                  value={editingCourse.fee || ""}
                  onChange={(e) => setEditingCourse({ ...editingCourse, fee: e.target.value })}
                  placeholder="e.g. 20 USD (75 SAR) per participant"
                  className={inputCls}
                />
              </Field>
              <Field label="Subtitle (English)">
                <input
                  value={editingCourse.subtitle || ""}
                  onChange={(e) => setEditingCourse({ ...editingCourse, subtitle: e.target.value })}
                  className={inputCls}
                />
              </Field>
              <Field label="Format">
                <input
                  value={editingCourse.format || ""}
                  onChange={(e) => setEditingCourse({ ...editingCourse, format: e.target.value })}
                  className={inputCls}
                />
              </Field>
            </div>
            <Field label="Description (English)" required>
              <textarea
                required
                rows={3}
                value={editingCourse.description || ""}
                onChange={(e) => setEditingCourse({ ...editingCourse, description: e.target.value })}
                className={textareaCls}
              />
            </Field>
            <Field label="Syllabus Modules (one per line)">
              <textarea
                rows={3}
                value={(editingCourse.modules || []).join("\n")}
                onChange={(e) =>
                  setEditingCourse({
                    ...editingCourse,
                    modules: e.target.value.split("\n").map((x) => x.trim()).filter(Boolean),
                  })
                }
                className={textareaCls}
              />
            </Field>
          </ModalShell>
        )}

        {/* WORK / BOOK MODAL */}
        {editingWork && (
          <ModalShell
            title={editingWork.id ? "Edit Book / Work" : "Add Book / Work"}
            onClose={() => setEditingWork(null)}
            onSubmit={(e) => {
              e.preventDefault();
              if (editingWork.id) {
                cms.updateWork(editingWork.id, editingWork);
                notify("Book / Work updated");
              } else {
                cms.addWork(editingWork as Omit<DynamicWork, "id">);
                notify("Book / Work added");
              }
              setEditingWork(null);
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Code / Reference" required>
                <input
                  required
                  value={editingWork.code || ""}
                  onChange={(e) => setEditingWork({ ...editingWork, code: e.target.value })}
                  className={inputCls}
                />
              </Field>
              <Field label="Category">
                <SelectWithOther
                  value={editingWork.category || "Science"}
                  options={["Science", "Leadership", "Thought and literature"]}
                  onChange={(val) => setEditingWork({ ...editingWork, category: val })}
                />
              </Field>
              <Field label="Title (English)" required>
                <input
                  required
                  value={editingWork.title?.en || ""}
                  onChange={(e) =>
                    setEditingWork({
                      ...editingWork,
                      title: { en: e.target.value, ar: editingWork.title?.ar || "" },
                    })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="Title (Arabic)">
                <input
                  dir="rtl"
                  value={editingWork.title?.ar || ""}
                  onChange={(e) =>
                    setEditingWork({
                      ...editingWork,
                      title: { en: editingWork.title?.en || "", ar: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="ISBN">
                <input
                  value={editingWork.isbn || ""}
                  onChange={(e) => setEditingWork({ ...editingWork, isbn: e.target.value })}
                  className={inputCls}
                />
              </Field>
              <Field label="Legal Deposit">
                <input
                  value={editingWork.legalDeposit || ""}
                  onChange={(e) => setEditingWork({ ...editingWork, legalDeposit: e.target.value })}
                  className={inputCls}
                />
              </Field>
              <Field label="Language">
                <input
                  value={editingWork.language || ""}
                  onChange={(e) => setEditingWork({ ...editingWork, language: e.target.value })}
                  placeholder="English (original); Arabic edition"
                  className={inputCls}
                />
              </Field>
              <Field label="Edition">
                <input
                  value={editingWork.edition || ""}
                  onChange={(e) => setEditingWork({ ...editingWork, edition: e.target.value })}
                  placeholder="First edition, 1448 AH / 2026"
                  className={inputCls}
                />
              </Field>
              <Field label="Classification (English)">
                <input
                  value={editingWork.classification?.en || ""}
                  onChange={(e) =>
                    setEditingWork({
                      ...editingWork,
                      classification: {
                        en: e.target.value,
                        ar: editingWork.classification?.ar || "",
                      },
                    })
                  }
                  placeholder="Scientific Book / Reference"
                  className={inputCls}
                />
              </Field>
              <Field label="Epistemic / Scientific Status">
                <input
                  value={editingWork.scientificStatusNote?.en || ""}
                  onChange={(e) =>
                    setEditingWork({
                      ...editingWork,
                      scientificStatusNote: {
                        en: e.target.value,
                        ar: editingWork.scientificStatusNote?.ar || "",
                      },
                    })
                  }
                  placeholder="Published / Proposed framework"
                  className={inputCls}
                />
              </Field>
            </div>

            <div className="rounded-2xl border border-[#0c1836]/10 bg-[#fbf9f5] p-4 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <Field label="Book Cover Image URL">
                    <input
                      value={editingWork.coverImage || ""}
                      onChange={(e) => setEditingWork({ ...editingWork, coverImage: e.target.value })}
                      placeholder="/images/books/gene-latency.jpg or https://..."
                      className={inputCls}
                    />
                  </Field>
                  <label className="block text-[11px] font-bold text-[#0c1836]">
                    Or Upload Cover Image File:
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          if (typeof reader.result === "string") {
                            setEditingWork((prev) => (prev ? { ...prev, coverImage: reader.result as string } : prev));
                          }
                        };
                        reader.readAsDataURL(file);
                      }}
                      className="mt-1 block w-full text-xs text-[#4e5e7b] file:mr-3 file:rounded-lg file:border-0 file:bg-[#0c1836] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-[#dfbe7a]"
                    />
                  </label>
                </div>
                {editingWork.coverImage && (
                  <img
                    src={editingWork.coverImage}
                    alt="Cover preview"
                    className="h-24 w-16 shrink-0 rounded-lg border border-amber-900/15 object-cover shadow-xs"
                  />
                )}
              </div>
            </div>

            <Field label="Description (English)" required>
              <textarea
                required
                rows={3}
                value={editingWork.description?.en || ""}
                onChange={(e) =>
                  setEditingWork({
                    ...editingWork,
                    description: { en: e.target.value, ar: editingWork.description?.ar || "" },
                  })
                }
                className={textareaCls}
              />
            </Field>
          </ModalShell>
        )}

        {/* IDEA MODAL */}
        {editingIdea && (
          <ModalShell
            title={editingIdea.id ? "Edit Idea" : "Add Idea"}
            onClose={() => setEditingIdea(null)}
            onSubmit={(e) => {
              e.preventDefault();
              if (editingIdea.id) {
                cms.updateIdea(editingIdea.id, editingIdea);
                notify("Idea updated");
              } else {
                cms.addIdea(editingIdea as Omit<IdeaItem, "id">);
                notify("Idea added");
              }
              setEditingIdea(null);
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Title (English)" required>
                <input
                  required
                  value={editingIdea.title?.en || ""}
                  onChange={(e) =>
                    setEditingIdea({ ...editingIdea, title: { en: e.target.value, ar: editingIdea.title?.ar || "" } })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="Status Badge (English)">
                <input
                  value={editingIdea.badge?.en || ""}
                  onChange={(e) =>
                    setEditingIdea({ ...editingIdea, badge: { en: e.target.value, ar: editingIdea.badge?.ar || "" } })
                  }
                  className={inputCls}
                />
              </Field>
            </div>
            <Field label="Core Claim (English)" required>
              <textarea
                required
                rows={2}
                value={editingIdea.claim?.en || ""}
                onChange={(e) =>
                  setEditingIdea({ ...editingIdea, claim: { en: e.target.value, ar: editingIdea.claim?.ar || "" } })
                }
                className={textareaCls}
              />
            </Field>
            <Field label="Explanation (English)">
              <textarea
                rows={2}
                value={editingIdea.explanation?.en || ""}
                onChange={(e) =>
                  setEditingIdea({
                    ...editingIdea,
                    explanation: { en: e.target.value, ar: editingIdea.explanation?.ar || "" },
                  })
                }
                className={textareaCls}
              />
            </Field>
          </ModalShell>
        )}

        {/* NEWS MODAL */}
        {editingNews && (
          <ModalShell
            title={editingNews.id ? "Edit News Item" : "Add News Item"}
            onClose={() => setEditingNews(null)}
            onSubmit={(e) => {
              e.preventDefault();
              if (editingNews.id) {
                cms.updateNews(editingNews.id, editingNews);
                notify("News item updated");
              } else {
                cms.addNews(editingNews as Omit<NewsItem, "id">);
                notify("News item added");
              }
              setEditingNews(null);
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Title (English)" required>
                <input
                  required
                  value={editingNews.title?.en || ""}
                  onChange={(e) =>
                    setEditingNews({ ...editingNews, title: { en: e.target.value, ar: editingNews.title?.ar || "" } })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="Category">
                <SelectWithOther
                  value={editingNews.category || "Announcement"}
                  options={["Announcement", "Book", "Paper"]}
                  onChange={(val) => setEditingNews({ ...editingNews, category: val })}
                />
              </Field>
              <Field label="Date">
                <input
                  value={editingNews.date || ""}
                  onChange={(e) => setEditingNews({ ...editingNews, date: e.target.value })}
                  className={inputCls}
                />
              </Field>
            </div>
            <Field label="Summary (English)" required>
              <textarea
                required
                rows={2}
                value={editingNews.summary?.en || ""}
                onChange={(e) =>
                  setEditingNews({ ...editingNews, summary: { en: e.target.value, ar: editingNews.summary?.ar || "" } })
                }
                className={textareaCls}
              />
            </Field>
          </ModalShell>
        )}

        {/* ADD RESEARCH NETWORK MEMBER MODAL */}
        {addingNetworkMember && (
          <ModalShell
            title="Add Research Network Member"
            onClose={() => setAddingNetworkMember(null)}
            onSubmit={(e) => {
              e.preventDefault();
              const created = cms.addInquiry({
                source: "collaboration",
                fullName: addingNetworkMember.fullName,
                organization: addingNetworkMember.organization,
                country: addingNetworkMember.country,
                subjectOrTrack: addingNetworkMember.subjectOrTrack,
                message: "Added to Research Network via Admin Portal",
                links: addingNetworkMember.links || undefined,
                publicNetworkConsent: true,
              });
              cms.updateInquiryStatus(created.id, "reviewed");
              notify("Research Network member added");
              setAddingNetworkMember(null);
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Full Name" required>
                <input
                  required
                  value={addingNetworkMember.fullName}
                  onChange={(e) => setAddingNetworkMember({ ...addingNetworkMember, fullName: e.target.value })}
                  className={inputCls}
                />
              </Field>
              <Field label="Institution / Organization" required>
                <input
                  required
                  value={addingNetworkMember.organization}
                  onChange={(e) => setAddingNetworkMember({ ...addingNetworkMember, organization: e.target.value })}
                  className={inputCls}
                />
              </Field>
              <Field label="Country" required>
                <input
                  required
                  value={addingNetworkMember.country}
                  onChange={(e) => setAddingNetworkMember({ ...addingNetworkMember, country: e.target.value })}
                  className={inputCls}
                />
              </Field>
              <Field label="Research Area">
                <SelectWithOther
                  value={addingNetworkMember.subjectOrTrack}
                  options={[
                    "Gene latency and genomic memory",
                    "Conscious leadership",
                    "Cognitive sovereignty",
                    "Existential Resistance Literature",
                  ]}
                  onChange={(val) => setAddingNetworkMember({ ...addingNetworkMember, subjectOrTrack: val })}
                />
              </Field>
            </div>
            <Field label="ORCID / Profile Link (optional)">
              <input
                value={addingNetworkMember.links}
                onChange={(e) => setAddingNetworkMember({ ...addingNetworkMember, links: e.target.value })}
                placeholder="https://orcid.org/..."
                className={inputCls}
              />
            </Field>
          </ModalShell>
        )}
      </div>
    </div>
  );
}

function SelectWithOther({
  value,
  options,
  onChange,
}: {
  value: string;
  options: string[];
  onChange: (val: string) => void;
}) {
  const isPreset = options.includes(value);
  const [otherMode, setOtherMode] = useState(!isPreset);

  return (
    <div className="space-y-2">
      <select
        value={otherMode ? "__other__" : value}
        onChange={(e) => {
          if (e.target.value === "__other__") {
            setOtherMode(true);
            onChange("");
          } else {
            setOtherMode(false);
            onChange(e.target.value);
          }
        }}
        className={inputCls}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
        <option value="__other__">Other (Enter custom name)</option>
      </select>
      {otherMode && (
        <input
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type custom name..."
          className={inputCls}
        />
      )}
    </div>
  );
}

const inputCls =
  "h-10 w-full rounded-xl border border-[#0c1836]/15 bg-[#fbf9f5] px-3 text-xs text-[#0c1836] outline-none focus:border-[#b88a3b]";
const textareaCls =
  "w-full rounded-xl border border-[#0c1836]/15 bg-[#fbf9f5] p-3 text-xs text-[#0c1836] outline-none focus:border-[#b88a3b]";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-xs font-bold text-[#0c1836]">
      <span>
        {label}
        {required && <span className="text-rose-600"> *</span>}
      </span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function ModalShell({
  title,
  onClose,
  onSubmit,
  children,
}: {
  title: string;
  onClose: () => void;
  onSubmit: (e: FormEvent) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#070f24]/60 p-4 backdrop-blur-sm">
      <form
        onSubmit={onSubmit}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl md:p-8"
      >
        <div className="flex items-center justify-between border-b border-[#0c1836]/10 pb-4">
          <h2 className="font-display text-xl font-bold text-[#0c1836]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-full bg-[#fbf9f5] text-[#0c1836] hover:bg-[#f5f0e6]"
          >
            <X size={16} />
          </button>
        </div>
        <div className="mt-5 space-y-4">{children}</div>
        <div className="mt-6 flex justify-end gap-3 border-t border-[#0c1836]/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#0c1836]/15 px-5 py-2.5 text-xs font-bold text-[#0c1836]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-[#0c1836] px-6 py-2.5 text-xs font-bold text-[#dfbe7a] hover:bg-[#162752]"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
