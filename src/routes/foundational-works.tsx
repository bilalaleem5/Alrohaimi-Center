import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  PageHero,
  SectionLabel,
  useLanguage,
  Arrow,
} from "../components/site";
import { centerInfo } from "../lib/content";
import { useCms } from "../lib/cms-store";
import {
  BookOpen,
  Compass,
  ShieldCheck,
  Award,
  Sparkles,
  Layers,
  ArrowUpRight,
  GraduationCap,
  Globe2,
  BookmarkCheck,
  CheckCircle2,
  Send,
} from "lucide-react";

export const Route = createFileRoute("/foundational-works")({
  head: () => ({
    meta: [
      {
        title: "Foundational Intellectual Works — Dr. Abdulmohsen Alrohaimi Center",
      },
      {
        name: "description",
        content:
          "Foundational works shaping the intellectual and conceptual foundations of the Alrohaimi system: The Saudi School of Conscious Leadership, Literature of Existential Resistance, and the Conceptual Lexicon.",
      },
      {
        property: "og:title",
        content:
          "Foundational Intellectual Works | Dr. Abdulmohsen Alrohaimi Center",
      },
      {
        property: "og:description",
        content:
          "Foundational works, conceptual lexicons, and educational frameworks shaping the Alrohaimi intellectual system.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: FoundationalWorksPage,
});

function FoundationalWorksPage() {
  const { lang } = useLanguage();
  const ar = lang === "ar";
  const cms = useCms();
  const works = cms.state.works;
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const filteredWorks = works.filter(
    (w) => categoryFilter === "all" || w.category === categoryFilter,
  );
  const [activeTab, setActiveTab] = useState<string>(works[0]?.id || "work-gene-latency");
  const [reqSentRef, setReqSentRef] = useState<string | null>(null);

  const currentWork =
    filteredWorks.find((w) => w.id === activeTab) ||
    filteredWorks[0] ||
    works[0];

  return (
    <>
      {/* 1. Hero */}
      <PageHero
        label={ar ? "الأصول الفكرية والمراجع الكبرى" : "Foundational Intellectual Pillars"}
        title={ar ? "الأعمال الفكرية التأسيسية" : "Foundational Intellectual Works"}
        description={
          ar
            ? "الأعمال التأسيسية التي تصوغ المنطلقات الفكرية والمفاهيمية لمنظومة الرحيمي. تشمل المدرسة السعودية للقيادة الواعية، وأدب المقاومة الوجودية، والمعجم المفاهيمي للقيادة الواعية."
            : "Foundational works shaping the intellectual and conceptual foundations of the Alrohaimi system. Includes the Saudi School of Conscious Leadership, Literature of Existential Resistance, and the Conceptual Lexicon of Conscious Leadership."
        }
      />

      {/* 2. Critical Distinction Banner (Point 30) */}
      <section className="border-b border-amber-900/15 bg-white py-8 px-6 lg:px-12">
        <div className="mx-auto max-w-[1440px] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Layers className="text-amber-800 shrink-0" size={24} />
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-900">
                {ar ? "تمايز الأقسام المعرفية (المادة 30)" : "Methodological Architecture Distinction"}
              </span>
              <p className="text-xs sm:text-sm text-[#4e5e7b] mt-0.5">
                {ar
                  ? "يمايز المركز بدقة بين 'سلسلة أبحاث الرحيمي' (المعنية بالنظريات والنماذج والمقاييس التشخيصية) وبين 'الأعمال الفكرية التأسيسية' (المعنية بالكتب والمراجع المفاهيمية والبيانات الفلسفية)."
                  : "The Center strictly distinguishes the Alrohaimi Research Series (theories, models, metrics) from Foundational Intellectual Works (books, conceptual lexicons, and philosophical manifestos)."}
              </p>
            </div>
          </div>

          <Link
            to="/research-series"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-amber-800 hover:text-[#0c1836] shrink-0"
          >
            <span>{ar ? "الانتقال إلى سلسلة الأبحاث ←" : "View Research Series →"}</span>
          </Link>
        </div>
      </section>

      {/* 3. Interactive Works & Books Catalog */}
      <section className="border-b border-amber-900/15 bg-[#fbf9f5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          {/* Category Filter Pills (Left-aligned editorial style) */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {[
              { id: "all", label: ar ? "جميع الأعمال" : "All works" },
              { id: "Science", label: ar ? "العلوم" : "Science" },
              { id: "Leadership", label: ar ? "القيادة" : "Leadership" },
              { id: "Thought and literature", label: ar ? "الفكر والأدب" : "Thought and literature" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                  categoryFilter === cat.id
                    ? "bg-[#0c1836] text-[#dfbe7a] shadow-sm"
                    : "border border-amber-900/15 bg-white text-[#0c1836] hover:bg-[#f5f0e6]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Editorial Book Cover Grid (4-column like alrohaimitheory.org/en/works/) */}
          <div className="grid grid-cols-2 items-start gap-6 sm:grid-cols-3 lg:grid-cols-4 mb-16">
            {filteredWorks.map((work) => {
              const isSelected = currentWork?.id === work.id;
              return (
                <button
                  key={work.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(work.id);
                    document.getElementById("work-dossier")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="group flex w-full flex-col items-stretch justify-start text-left focus:outline-none"
                >
                  <div
                    className={`relative aspect-[3/4] w-full overflow-hidden rounded-2xl border bg-[#0c1836] transition-all duration-300 ${
                      isSelected
                        ? "border-[#b88a3b] ring-2 ring-[#b88a3b] shadow-xl scale-[1.01]"
                        : "border-amber-900/15 shadow-md group-hover:-translate-y-1 group-hover:shadow-xl"
                    }`}
                  >
                    {work.coverImage ? (
                      <img
                        src={work.coverImage}
                        alt={ar ? work.title.ar || work.title.en : work.title.en}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between p-6 text-white">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#dfbe7a]">
                          {work.code}
                        </span>
                        <span className="font-display text-lg font-bold leading-snug">
                          {ar ? work.title.ar || work.title.en : work.title.en}
                        </span>
                      </div>
                    )}
                  </div>

                  <p className="mt-3 text-[11px] font-semibold text-[#8c641e]">
                    {ar ? work.classification.ar : work.classification.en}
                  </p>
                  <h3 className="mt-1 font-display text-sm sm:text-base font-bold leading-snug text-[#0c1836] group-hover:text-[#b88a3b] transition-colors">
                    {ar ? work.title.ar || work.title.en : work.title.en}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Active Work Detailed Showcase */}
          {currentWork ? (
          <div id="work-dossier" className="scroll-mt-24 rounded-3xl border border-amber-900/20 bg-white p-8 lg:p-14 shadow-lg">
            <div className="grid gap-12 lg:grid-cols-12 items-start">
              {/* Left Column: Metadata & Core Conceptual Blueprint */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-sm font-black text-amber-900 bg-[#f5f0e6] px-3.5 py-1 rounded-full border border-amber-900/15">
                    {currentWork.code}
                  </span>
                  <span className="rounded-full bg-[#0c1836]/5 px-3.5 py-1 font-mono text-xs font-bold text-[#0c1836] border border-[#0c1836]/10">
                    {ar ? currentWork.classification.ar : currentWork.classification.en}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl sm:text-4xl font-black text-[#0c1836]">
                  {ar ? currentWork.title.ar : currentWork.title.en}
                </h2>

                <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4e5e7b]">
                  {ar ? currentWork.description.ar : currentWork.description.en}
                </p>

                {/* Scientific Status & Framing Statement (Points 31, 32, 33) */}
                <div className="mt-6 rounded-2xl border border-amber-900/15 bg-[#fbf9f5] p-5">
                  <span className="font-mono text-[10px] uppercase font-bold text-amber-900 tracking-wider block mb-1">
                    {ar ? "الموقع المعرفي والتأطير الأكاديمي:" : "Epistemic Framing & Positioning:"}
                  </span>
                  <p className="text-xs sm:text-sm text-[#0c1836] leading-relaxed">
                    {ar ? currentWork.scientificStatusNote.ar : currentWork.scientificStatusNote.en}
                  </p>
                </div>

                {/* Publication Metadata (ISBN, Edition, Legal Deposit, Language) */}
                {(currentWork.language || currentWork.edition || currentWork.isbn || currentWork.legalDeposit) && (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2 rounded-2xl border border-[#0c1836]/10 bg-white p-4 text-xs">
                    {currentWork.language && (
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase text-[#b88a3b]">
                          {ar ? "اللغة" : "Language"}
                        </span>
                        <p className="mt-0.5 font-semibold text-[#0c1836]">{currentWork.language}</p>
                      </div>
                    )}
                    {currentWork.edition && (
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase text-[#b88a3b]">
                          {ar ? "الطبعة" : "Edition"}
                        </span>
                        <p className="mt-0.5 font-semibold text-[#0c1836]">{currentWork.edition}</p>
                      </div>
                    )}
                    {currentWork.isbn && (
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase text-[#b88a3b]">ISBN</span>
                        <p className="mt-0.5 font-mono font-semibold text-[#0c1836]">{currentWork.isbn}</p>
                      </div>
                    )}
                    {currentWork.legalDeposit && (
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase text-[#b88a3b]">
                          {ar ? "الإيداع النظامي" : "Legal deposit"}
                        </span>
                        <p className="mt-0.5 font-mono font-semibold text-[#0c1836]">{currentWork.legalDeposit}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Key Conceptual Highlights */}
                <div className="mt-8 space-y-3">
                  <span className="font-mono text-xs uppercase font-bold text-amber-900 tracking-wider block">
                    {ar ? "الركائز المفاهيمية الجوهرية" : "Key Intellectual Highlights"}
                  </span>
                  {currentWork.keyHighlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-[#4e5e7b]">
                      <BookmarkCheck className="text-amber-800 shrink-0 mt-0.5" size={16} />
                      <p>{ar ? h.ar : h.en}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Book Cover + Supported Applications */}
              <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
                {currentWork.coverImage && (
                  <div className="overflow-hidden rounded-2xl border border-amber-900/15 bg-[#fbf9f5] p-5 flex justify-center">
                    <img
                      src={currentWork.coverImage}
                      alt={ar ? currentWork.title.ar || currentWork.title.en : currentWork.title.en}
                      className="max-h-80 w-auto rounded-xl border border-amber-900/15 object-cover shadow-lg"
                    />
                  </div>
                )}
                <div className="rounded-2xl border border-amber-900/15 bg-gradient-to-br from-[#fbf9f5] via-white to-[#f5f0e6] p-6 shadow-xs">
                  <div className="flex items-center gap-2 border-b border-amber-900/10 pb-3">
                    <GraduationCap className="text-amber-800" size={18} />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0c1836]">
                      {ar ? "مجالات الدعم والتطبيق المؤسسي" : "Supported Institutional Domains"}
                    </span>
                  </div>

                  <p className="mt-3 text-xs text-[#718096]">
                    {ar ? currentWork.roleInSystem.ar : currentWork.roleInSystem.en}
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentWork.supportedAreas.map((area, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-amber-900/10 bg-white p-3 shadow-2xs flex items-center gap-2"
                      >
                        <Sparkles size={12} className="text-amber-700 shrink-0" />
                        <span className="text-xs font-bold text-[#0c1836]">
                          {ar ? area.ar : area.en}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Link to Applied Programs */}
                <div className="rounded-2xl border border-[#0c1836]/15 bg-[#0c1836] p-6 text-white shadow-xs">
                  <h4 className="font-display text-lg font-bold text-[#dfbe7a]">
                    {ar ? "برامج المدرسة السعودية للقيادة الواعية" : "Explore Leadership Programs"}
                  </h4>
                  <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                    {ar
                      ? "اطّلع على المحفظة التنفيذية لبرامج القيادة الواعية وصناعة القرار والسيادة الإدراكية."
                      : "Review the executive portfolio of conscious leadership programs, masterclasses, and executive certifications."}
                  </p>
                  <Link
                    to="/programs"
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#b88a3b] to-[#996515] px-5 py-2 text-xs font-bold text-white shadow-gold hover:scale-105 transition-all"
                  >
                    <span>{ar ? "استعراض البرامج التنفيذية" : "View Leadership Programs"}</span>
                    <Arrow />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          ) : null}
        </div>
      </section>

      {/* 4. Global Inquiries & Reference Access (Connected to Admin Portal) */}
      <section className="bg-white py-16 px-6 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <SectionLabel>{ar ? "الوصول المعرفي" : "Knowledge Access"}</SectionLabel>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0c1836]">
              {ar
                ? "طلب نسخ مرجعية ومصنفات المركز"
                : "Request Reference Copies & Book Inquiries"}
            </h3>
            <p className="mt-3 text-sm text-[#4e5e7b] leading-relaxed">
              {ar
                ? "يتاح للمؤسسات والجامعات والباحثين طلب نسخ من الكتب والمراجع التأسيسية مباشرة عبر النموذج أدناه."
                : "Institutions, universities, and researchers may request reference copies or licensing details for any book below."}
            </p>
          </div>

          {reqSentRef ? (
            <div className="mt-8 rounded-3xl border border-[#b88a3b]/30 bg-[#fbf9f5] p-8 text-center">
              <CheckCircle2 size={36} className="mx-auto text-emerald-600" />
              <h4 className="mt-3 font-display text-xl font-bold text-[#0c1836]">
                {ar ? "تم تسجيل طلب المرجع" : "Reference Request Registered"}
              </h4>
              <p className="mt-1 font-mono text-xs font-bold text-[#b88a3b]">
                {ar ? "الرقم المرجعي:" : "Reference:"} {reqSentRef}
              </p>
              <button
                type="button"
                onClick={() => setReqSentRef(null)}
                className="mt-4 rounded-full bg-[#0c1836] px-5 py-2 text-xs font-bold text-[#dfbe7a]"
              >
                {ar ? "تقديم طلب آخر" : "Submit another request"}
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e: FormEvent<HTMLFormElement>) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const created = cms.addInquiry({
                  source: "work",
                  fullName: String(fd.get("fullName") || ""),
                  organization: String(fd.get("organization") || ""),
                  email: String(fd.get("email") || ""),
                  subjectOrTrack: `Book/Work Request: ${String(fd.get("bookTitle") || "")}`,
                  message: String(fd.get("message") || "Reference copy request"),
                });
                setReqSentRef(created.referenceCode);
                e.currentTarget.reset();
              }}
              className="mt-8 grid gap-4 rounded-3xl border border-[#0c1836]/10 bg-[#fbf9f5] p-6 md:grid-cols-2 md:p-8"
            >
              <label className="text-xs font-bold text-[#0c1836]">
                {ar ? "الاسم الكامل" : "Full Name"} *
                <input
                  name="fullName"
                  required
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#0c1836]/15 bg-white px-3 text-xs"
                />
              </label>
              <label className="text-xs font-bold text-[#0c1836]">
                {ar ? "البريد الإلكتروني" : "Email"} *
                <input
                  name="email"
                  type="email"
                  required
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#0c1836]/15 bg-white px-3 text-xs"
                />
              </label>
              <label className="text-xs font-bold text-[#0c1836]">
                {ar ? "المؤسسة / الجامعة" : "Institution / Organization"} *
                <input
                  name="organization"
                  required
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#0c1836]/15 bg-white px-3 text-xs"
                />
              </label>
              <label className="text-xs font-bold text-[#0c1836]">
                {ar ? "الكتاب / العمل المطلوب" : "Book / Work"}
                <select
                  name="bookTitle"
                  defaultValue={currentWork?.title.en || ""}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#0c1836]/15 bg-white px-3 text-xs"
                >
                  {works.map((w) => (
                    <option key={w.id} value={w.title.en}>
                      {ar ? w.title.ar || w.title.en : w.title.en}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-bold text-[#0c1836] md:col-span-2">
                {ar ? "تفاصيل الطلب" : "Request Notes"}
                <textarea
                  name="message"
                  rows={2}
                  placeholder={ar ? "نسخة ورقية، ترخيص مؤسسي، أو استفسار أكاديمي..." : "Reference copy, institutional licensing, or academic inquiry..."}
                  className="mt-1.5 w-full rounded-xl border border-[#0c1836]/15 bg-white p-3 text-xs"
                />
              </label>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0c1836] px-6 py-3 text-xs font-bold text-[#dfbe7a] hover:bg-[#182952]"
                >
                  <Send size={14} />
                  <span>{ar ? "إرسال طلب المرجع" : "Submit Reference Request"}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
