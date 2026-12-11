import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Mail, ArrowUpRight, Sparkles } from "lucide-react";
import { SectionLabel, useLanguage } from "../components/site";
import { useCms } from "../lib/cms-store";
import founderPhoto from "../assets/founder-photo.jpeg";

export const Route = createFileRoute("/founder")({
  head: () => ({
    meta: [
      { title: "The Founder — Abdulmohsen H. Alrohaimi | Alrohaimi Center" },
      {
        name: "description",
        content:
          "Abdulmohsen H. Alrohaimi — founder of the Alrohaimi Center, pharmacology academic at Shaqra University (PhD Tufts University), and author.",
      },
    ],
  }),
  component: FounderPage,
});

function FounderPage() {
  const { lang } = useLanguage();
  const ar = lang === "ar";
  const { state } = useCms();

  return (
    <>
      <section className="glow-ambient-light relative overflow-hidden border-b border-amber-900/10 bg-[#fbf9f5]">
        <div className="mx-auto grid min-h-[60vh] max-w-[1440px] items-center gap-10 px-5 py-16 lg:grid-cols-12 lg:px-10 lg:py-24">
          <div className="lg:col-span-7 relative z-10">
            <SectionLabel>{ar ? "المؤسس" : "The founder"}</SectionLabel>
            <h1 className="max-w-[18ch] text-balance font-display text-4xl font-black leading-[1.12] text-[#0c1836] md:text-5xl lg:text-6xl">
              {ar ? "د. عبدالمحسن حميد الرحيمي" : "Abdulmohsen H. Alrohaimi"}
            </h1>
            <div className="editorial-rule-gold mt-6 h-0.5 w-32" />
            <p className="mt-6 max-w-[58ch] text-pretty text-lg leading-relaxed text-[#4e5e7b] md:text-xl">
              {ar
                ? "مؤسس ومالك المركز؛ أكاديمي في علم الأدوية بكلية الصيدلة بجامعة شقراء، حاصل على الدكتوراه في علم الأدوية من جامعة تافتس، ومؤلف وكاتب في الصحافة السعودية والعربية."
                : "Founder and owner of the Center; a pharmacology academic at the College of Pharmacy, Shaqra University, with a PhD in pharmacology from Tufts University; an author and a writer in the Saudi and Arab press."}
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-amber-900/20 bg-white p-2.5 shadow-xl">
              <img
                src={founderPhoto}
                alt={ar ? "د. عبدالمحسن حميد الرحيمي" : "Abdulmohsen H. Alrohaimi"}
                className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#0c1836]/10 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <SectionLabel>{ar ? "المشروع الفكري" : "The intellectual project"}</SectionLabel>
                <h2 className="font-display text-3xl font-black text-[#0c1836]">
                  {ar
                    ? "مساران يجمعهما مبدأ واحد: الإمكان الكامن"
                    : "Two Strands Connected by a Single Principle"}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#4e5e7b]">
                  {ar
                    ? "يمتد عمله في مسارين: مسار في البيولوجيا الجزيئية وعلم الصيدلة الجيني لتطوير إطار الكمون الجيني؛ ومسار في القيادة والإدراك لتطوير السيادة الإدراكية والمدرسة السعودية للقيادة الواعية. وتجمعهما فكرة واحدة: الإمكان المحفوظ الذي لم يُنفّذ بعد."
                    : "His work runs in two strands: one in molecular biology and pharmacogenomics, developing the gene latency framework; one in leadership and cognition, developing cognitive sovereignty and the Saudi School of Conscious Leadership. A single idea connects them: preserved potential that has not yet been executed."}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#4e5e7b]">
                  {ar
                    ? "كما يكتب سلسلة مقالات «الوعي السعودي» في الصحافة السعودية والعربية، وأعمالاً أدبية تمتد بأدب المقاومة الوجودية إلى الرواية."
                    : "He also writes the «الوعي السعودي» essay series in the Saudi and Arab press, and literary works that extend Existential Resistance Literature into fiction."}
                </p>
              </div>

              <div className="rounded-2xl border border-[#0c1836]/10 bg-[#fbf9f5] p-6">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#b88a3b]">
                  {ar ? "القيادة الأكاديمية والحوكمة" : "Academic & Institutional Leadership"}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#4e5e7b]">
                  {ar
                    ? "قيادي أكاديمي تولى عدداً من المناصب القيادية في التعليم العالي والقطاع الصحي، مع خبرة في الحوكمة المؤسسية وبناء البرامج البحثية."
                    : "An academic leader who has held a number of leadership positions in higher education and in the health sector, with work in institutional governance and in building research programmes."}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#0c1836]/10 bg-[#fbf9f5] p-7 space-y-4">
                <h3 className="font-display text-xl font-bold text-[#0c1836]">
                  {ar ? "المعرفات العلمية والتواصل" : "Scholarly Profiles & Contact"}
                </h3>
                <div className="space-y-3 text-xs font-mono">
                  <a
                    href="https://orcid.org/0000-0001-9107-773X"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#0c1836]/10 bg-white px-4 py-3 text-[#0c1836] hover:border-[#b88a3b]"
                  >
                    <span>ORCID: 0000-0001-9107-773X</span>
                    <ArrowUpRight size={14} className="text-[#b88a3b]" />
                  </a>
                  <a
                    href="https://www.scopus.com/authid/detail.uri?authorId=56422212800"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#0c1836]/10 bg-white px-4 py-3 text-[#0c1836] hover:border-[#b88a3b]"
                  >
                    <span>Scopus Author ID: 56422212800</span>
                    <ArrowUpRight size={14} className="text-[#b88a3b]" />
                  </a>
                  <a
                    href="https://scholar.google.com/citations?user=ssGwGFAAAAAJ"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#0c1836]/10 bg-white px-4 py-3 text-[#0c1836] hover:border-[#b88a3b]"
                  >
                    <span>Google Scholar</span>
                    <ArrowUpRight size={14} className="text-[#b88a3b]" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/dr-abdulmuhsen-alrohaimi"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#0c1836]/10 bg-white px-4 py-3 text-[#0c1836] hover:border-[#b88a3b]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={14} className="text-[#b88a3b]" />
                  </a>
                  <a
                    href="mailto:alrohaimi@su.edu.sa"
                    className="flex items-center justify-between rounded-xl border border-[#0c1836]/10 bg-white px-4 py-3 text-[#0c1836] hover:border-[#b88a3b]"
                  >
                    <span className="flex items-center gap-2">
                      <Mail size={14} className="text-[#b88a3b]" />
                      alrohaimi@su.edu.sa
                    </span>
                    <ArrowUpRight size={14} className="text-[#b88a3b]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#0c1836]/10 bg-[#fbf9f5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <SectionLabel>{ar ? "المؤلفات والأعمال" : "Selected Works"}</SectionLabel>
              <h2 className="font-display text-3xl font-black text-[#0c1836]">
                {ar ? "أعمال المؤسس" : "Works"}
              </h2>
            </div>
            <Link
              to="/foundational-works"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#b88a3b] hover:text-[#0c1836]"
            >
              <span>{ar ? "عرض كافة الأعمال" : "View all works"}</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {state.works.map((w) => (
              <Link
                key={w.id}
                to="/foundational-works"
                className="group flex gap-4 rounded-2xl border border-[#0c1836]/10 bg-white p-5 transition hover:border-[#b88a3b]"
              >
                {w.coverImage && (
                  <img
                    src={w.coverImage}
                    alt={ar ? w.title.ar || w.title.en : w.title.en}
                    className="h-24 w-16 shrink-0 rounded-lg border border-amber-900/15 object-cover shadow-xs"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-[#b88a3b]">
                      {w.category || w.code}
                    </span>
                    <BookOpen size={15} className="text-[#b88a3b]/60 group-hover:text-[#b88a3b]" />
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-[#0c1836] group-hover:text-[#b88a3b]">
                    {ar ? w.title.ar || w.title.en : w.title.en}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#4e5e7b]">
                    {ar ? w.description.ar || w.description.en : w.description.en}
                  </p>
                  <div className="mt-3 flex items-center gap-1 text-[11px] font-bold text-[#0c1836]">
                    <Sparkles size={12} className="text-[#b88a3b]" />
                    <span>{ar ? w.classification.ar : w.classification.en}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
