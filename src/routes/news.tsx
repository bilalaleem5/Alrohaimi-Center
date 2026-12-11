import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Newspaper, X, ArrowUpRight } from "lucide-react";
import { PageHero, SectionLabel, useLanguage } from "../components/site";
import { useCms, type NewsItem } from "../lib/cms-store";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Announcements — Dr. Abdulmohsen Alrohaimi Center" },
      {
        name: "description",
        content: "New papers, books, and research collaboration announcements from the Alrohaimi Center.",
      },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  const { lang } = useLanguage();
  const ar = lang === "ar";
  const { state } = useCms();
  const [filter, setFilter] = useState<"all" | NewsItem["category"]>("all");
  const [selected, setSelected] = useState<NewsItem | null>(null);

  const items = state.news.filter((n) => filter === "all" || n.category === filter);

  return (
    <>
      <PageHero
        label={ar ? "الإصدارات والإعلانات" : "Dispatches & Releases"}
        title={ar ? "الأخبار والمستجدات" : "News"}
        description={
          ar
            ? "تُعلن الأوراق البحثية الجديدة والكتب ودعوات التعاون البحثي هنا أولاً."
            : "New papers, books and research calls are announced here first."
        }
      />

      <section className="border-b border-[#0c1836]/10 bg-[#fbf9f5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="flex flex-col gap-4 border-b border-[#0c1836]/10 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel>{ar ? "الأرشيف الإخباري" : "Latest Updates"}</SectionLabel>
              <h2 className="font-display text-3xl font-black text-[#0c1836]">
                {ar ? "إصدارات المركز" : "Center Announcements"}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["all", "Announcement", "Book", "Paper"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    filter === cat
                      ? "bg-[#0c1836] text-[#dfbe7a]"
                      : "border border-[#0c1836]/10 bg-white text-[#0c1836] hover:bg-[#f5f0e6]"
                  }`}
                >
                  {cat === "all" ? (ar ? "الكل" : "All") : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 divide-y divide-[#0c1836]/10">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="group flex w-full flex-col justify-between gap-4 rounded-2xl px-4 py-6 text-left transition hover:bg-white md:flex-row md:items-center"
              >
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#b88a3b]">{item.date}</span>
                    <span className="rounded-full bg-[#f5f0e6] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0c1836]">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0c1836] group-hover:text-[#b88a3b] transition-colors">
                    {ar ? item.title.ar || item.title.en : item.title.en}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4e5e7b]">
                    {ar ? item.summary.ar || item.summary.en : item.summary.en}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#0c1836] group-hover:text-[#b88a3b]">
                  <Newspaper size={14} />
                  <span>{ar ? "التفاصيل" : "Read more"}</span>
                  <ArrowUpRight size={14} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#070f24]/60 p-4 backdrop-blur-sm">
          <div className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl md:p-8">
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-5 top-5 grid size-9 place-items-center rounded-full bg-[#fbf9f5] text-[#0c1836]"
            >
              <X size={16} />
            </button>

            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#b88a3b]">{selected.date}</span>
              <span className="rounded-full bg-[#f5f0e6] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0c1836]">
                {selected.category}
              </span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-black text-[#0c1836]">
              {ar ? selected.title.ar || selected.title.en : selected.title.en}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4e5e7b]">
              {ar
                ? selected.body.ar || selected.body.en || selected.summary.ar || selected.summary.en
                : selected.body.en || selected.summary.en}
            </p>
            {selected.link && (
              <div className="mt-6 border-t border-[#0c1836]/10 pt-4">
                <Link
                  to={selected.link as "/partnerships" | "/foundational-works" | "/research"}
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0c1836] px-5 py-2.5 text-xs font-bold text-[#dfbe7a]"
                >
                  <span>{ar ? "الانتقال إلى القسم" : "Open related section"}</span>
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
