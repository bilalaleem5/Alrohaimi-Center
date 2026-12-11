import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Lightbulb, X, ArrowUpRight } from "lucide-react";
import { PageHero, SectionLabel, useLanguage } from "../components/site";
import { useCms, type IdeaItem } from "../lib/cms-store";

export const Route = createFileRoute("/ideas")({
  head: () => ({
    meta: [
      { title: "Ideas — Dr. Abdulmohsen Alrohaimi Center" },
      {
        name: "description",
        content:
          "Six intellectual fields, each with one core claim stated so that it can be argued with, and a published reference behind it.",
      },
    ],
  }),
  component: IdeasPage,
});

function IdeasPage() {
  const { lang } = useLanguage();
  const ar = lang === "ar";
  const { state } = useCms();
  const [selected, setSelected] = useState<IdeaItem | null>(null);

  return (
    <>
      <PageHero
        label={ar ? "المجالات الفكرية الستة" : "Six Core Fields"}
        title={ar ? "الأفكار والأطروحات" : "Ideas"}
        description={
          ar
            ? "ستة مجالات فكرية، لكل منها أطروحة مركزية مصاغة بوضوح لتكون قابلة للنقاش والاختبار، ومستندة إلى مرجع منشور."
            : "Six fields, each with one claim stated so that it can be argued with, and a published reference behind it."
        }
      />

      <section className="border-b border-[#0c1836]/10 bg-[#fbf9f5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="mb-12">
            <SectionLabel>{ar ? "الأطروحات الفكرية" : "Core Propositions"}</SectionLabel>
            <h2 className="font-display text-3xl font-black text-[#0c1836]">
              {ar ? "اضغط على أي فكرة لاستعراض تفاصيلها" : "Explore Each Field & Evidence"}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {state.ideas.map((idea) => (
              <button
                key={idea.id}
                type="button"
                onClick={() => setSelected(idea)}
                className="group flex flex-col justify-between rounded-3xl border border-[#0c1836]/10 bg-white p-8 text-left transition-all hover:border-[#b88a3b]/60 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#f5f0e6] px-3 py-1 font-mono text-[10px] font-bold text-[#b88a3b]">
                      {ar ? idea.badge.ar || idea.badge.en : idea.badge.en}
                    </span>
                    <Lightbulb size={16} className="text-[#b88a3b]/60 group-hover:text-[#b88a3b]" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#0c1836] group-hover:text-[#b88a3b] transition-colors">
                    {ar ? idea.title.ar || idea.title.en : idea.title.en}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4e5e7b]">
                    {ar ? idea.claim.ar || idea.claim.en : idea.claim.en}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 border-t border-[#0c1836]/10 pt-4 text-xs font-bold text-[#0c1836] group-hover:text-[#b88a3b]">
                  <span>{ar ? "عرض التفاصيل والشواهد" : "Read full thesis & evidence"}</span>
                  <ArrowUpRight size={14} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#070f24]/60 p-4 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl md:p-8">
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-5 top-5 grid size-9 place-items-center rounded-full bg-[#fbf9f5] text-[#0c1836]"
            >
              <X size={16} />
            </button>

            <span className="rounded-full bg-[#f5f0e6] px-3 py-1 font-mono text-[10px] font-bold text-[#b88a3b]">
              {ar ? selected.badge.ar || selected.badge.en : selected.badge.en}
            </span>
            <h2 className="mt-3 font-display text-2xl font-black text-[#0c1836]">
              {ar ? selected.title.ar || selected.title.en : selected.title.en}
            </h2>
            <blockquote className="mt-4 rounded-2xl border-l-4 border-[#b88a3b] bg-[#fbf9f5] p-4 text-sm font-semibold italic text-[#0c1836]">
              {ar ? selected.claim.ar || selected.claim.en : selected.claim.en}
            </blockquote>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4e5e7b]">
              {(selected.explanation.en || selected.explanation.ar) && (
                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0c1836]">
                    {ar ? "الإطار المفاهيمي" : "Framework"}
                  </h4>
                  <p className="mt-1">{ar ? selected.explanation.ar || selected.explanation.en : selected.explanation.en}</p>
                </div>
              )}
              {(selected.whatIsNew.en || selected.whatIsNew.ar) && (
                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0c1836]">
                    {ar ? "ما الجديد هنا؟" : "What is new here"}
                  </h4>
                  <p className="mt-1">{ar ? selected.whatIsNew.ar || selected.whatIsNew.en : selected.whatIsNew.en}</p>
                </div>
              )}
              {(selected.evidence.en || selected.evidence.ar) && (
                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0c1836]">
                    {ar ? "الشواهد المتاحة" : "Evidence available"}
                  </h4>
                  <p className="mt-1">{ar ? selected.evidence.ar || selected.evidence.en : selected.evidence.en}</p>
                </div>
              )}
              {(selected.whatItOpens.en || selected.whatItOpens.ar) && (
                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0c1836]">
                    {ar ? "ما الذي يفتحه هذا المسار؟" : "What it opens"}
                  </h4>
                  <p className="mt-1">{ar ? selected.whatItOpens.ar || selected.whatItOpens.en : selected.whatItOpens.en}</p>
                </div>
              )}
            </div>

            {selected.referenceUrl && (
              <div className="mt-6 border-t border-[#0c1836]/10 pt-4">
                <Link
                  to={selected.referenceUrl as "/theory" | "/research" | "/programs" | "/foundational-works"}
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0c1836] px-5 py-2.5 text-xs font-bold text-[#dfbe7a]"
                >
                  <span>{ar ? selected.referenceTitle.ar || selected.referenceTitle.en : selected.referenceTitle.en}</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
