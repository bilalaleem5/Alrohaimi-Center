import { createFileRoute, Link } from "@tanstack/react-router";
import { Users, Globe2, ArrowUpRight } from "lucide-react";
import { PageHero, SectionLabel, useLanguage } from "../components/site";
import { useCms } from "../lib/cms-store";

export const Route = createFileRoute("/network")({
  head: () => ({
    meta: [
      { title: "Research network — Alrohaimi Center" },
      {
        name: "description",
        content:
          "Researchers and institutions working with the Alrohaimi Center who have agreed to be listed after review.",
      },
    ],
  }),
  component: ResearchNetworkPage,
});

function ResearchNetworkPage() {
  const { lang } = useLanguage();
  const ar = lang === "ar";
  const { state } = useCms();

  const members = state.inquiries.filter(
    (inq) => inq.publicNetworkConsent && inq.status === "reviewed",
  );

  return (
    <>
      <PageHero
        label={ar ? "التعاون الأكاديمي" : "Follow the Work"}
        title={ar ? "الشبكة البحثية" : "Research network"}
        description={
          ar
            ? "الباحثون والمؤسسات التي تعمل مع المركز ووافقت على إدراجها هنا. الإدراج يتم بالموافقة وبعد مراجعة الطلب من قبل المركز."
            : "Researchers and institutions working with the Center who have agreed to be listed here. Listing is by consent, and only after the Center has reviewed the request."
        }
      />

      <section className="border-b border-[#0c1836]/10 bg-[#fbf9f5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#0c1836]/10 pb-6 md:flex-row md:items-end">
            <div>
              <SectionLabel>{ar ? "الأعضاء المعتمدون" : "Listed Members"}</SectionLabel>
              <h2 className="font-display text-3xl font-black text-[#0c1836]">
                {ar ? "أعضاء الشبكة البحثية" : "Researchers & Institutions"}
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/partnerships"
                className="inline-flex items-center gap-2 rounded-full bg-[#0c1836] px-5 py-2.5 text-xs font-bold text-[#dfbe7a] transition hover:bg-[#1a2d5a]"
              >
                <span>{ar ? "انضم إلى الشبكة" : "Join the network"}</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          {members.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#0c1836]/20 bg-white p-12 text-center">
              <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#f5f0e6] text-[#b88a3b]">
                <Users size={24} />
              </div>
              <p className="mt-4 text-sm font-semibold text-[#0c1836]">
                {ar
                  ? "لا يوجد أعضاء مدرجون بعد. تظهر الإدخالات الأولى فور مراجعة الطلبات."
                  : "No members are listed yet. The first entries appear once requests are reviewed."}
              </p>
              <p className="mt-2 text-xs text-[#4e5e7b]">
                {ar
                  ? "يمكن للباحثين تقديم طلب التعاون والموافقة على الإدراج العام عبر صفحة التعاون البحثي."
                  : "Researchers can submit a collaboration proposal and opt into public listing via Collaborate."}
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {members.map((m) => (
                <article
                  key={m.id}
                  className="rounded-3xl border border-[#0c1836]/10 bg-white p-7 shadow-xs"
                >
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#b88a3b]">
                    <Globe2 size={13} />
                    <span>{m.country || "International"}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#0c1836]">
                    {m.fullName}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#4e5e7b]">{m.organization}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#4e5e7b]">{m.subjectOrTrack}</p>
                  {m.links && (
                    <a
                      href={m.links}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-bold text-amber-800 hover:underline"
                    >
                      <span>ORCID / Profile</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
