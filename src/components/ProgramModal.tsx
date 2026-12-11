import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { X, CheckCircle2, Award, Clock, Users, BookOpen, Globe2, ArrowLeft } from "lucide-react";
import { useCms, type DynamicProgram } from "../lib/cms-store";
import { useLanguage, Button } from "./site";

interface ProgramModalProps {
  program: DynamicProgram | null;
  onClose: () => void;
}

export function ProgramModal({ program, onClose }: ProgramModalProps) {
  const { lang } = useLanguage();
  const ar = lang === "ar";
  const cms = useCms();

  const [step, setStep] = useState<"details" | "enrol" | "pay" | "done">("details");
  const [selectedCourseId, setSelectedCourseId] = useState<string>("");
  const [registrationId, setRegistrationId] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<"wait" | "transfer" | "card">("wait");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState("English");
  const [regType, setRegType] = useState<"individual" | "institution">("individual");
  const [institutionName, setInstitutionName] = useState("");
  const [participants, setParticipants] = useState(1);
  const [notes, setNotes] = useState("");
  const [freeRuleWarning, setFreeRuleWarning] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string>("");

  useEffect(() => {
    if (!program) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [program]);

  if (!program || typeof document === "undefined") return null;

  const activeCourse =
    cms.state.programs.find((p) => p.id === (selectedCourseId || program.id)) || program;

  const handleClose = () => {
    setStep("details");
    setFreeRuleWarning(null);
    setSelectedCourseId("");
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFreeRuleWarning(null);

    if (activeCourse.isFreeAfterTwoPaid) {
      const confirmedCount = cms.getConfirmedPaidCount(email);
      if (confirmedCount < 2) {
        setFreeRuleWarning(
          ar
            ? `الدورات المجانية متاحة فقط بعد التسجيل وتأكيد الدفع لدورتين مدفوعتين بنفس البريد الإلكتروني. المؤكد حالياً: ${confirmedCount} من 2.`
            : `Free courses are available only after enrolling in two paid courses with confirmed payment, using the same email address. Confirmed paid courses so far: ${confirmedCount} of 2.`,
        );
        return;
      }
    }

    const created = cms.addRegistration({
      courseId: activeCourse.id,
      courseTitle: activeCourse.title,
      fullName,
      email,
      country,
      preferredLanguage,
      registrationType: regType,
      institutionName: regType === "institution" ? institutionName : undefined,
      participants: regType === "institution" ? participants : 1,
      notes: notes || undefined,
    });

    setReferenceCode(created.referenceCode);
    setRegistrationId(created.id);
    if (!activeCourse.isFreeAfterTwoPaid && regType === "individual") {
      setStep("pay");
    } else {
      setStep("done");
    }
  };

  return createPortal(
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-[#070f24]/70 p-4 sm:p-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#b88a3b]/25 bg-white p-6 shadow-2xl md:p-10 text-[#0c1836]">
        <button
          onClick={handleClose}
          className="absolute right-5 top-5 grid size-9 place-items-center rounded-full border border-amber-900/15 bg-[#fbf9f5] text-[#0c1836] transition hover:border-amber-600 hover:text-amber-800"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        {step === "pay" ? (
          <div className="py-6">
            <span className="rounded-full bg-[#f5f0e6] px-3 py-1 font-mono text-[10px] font-bold text-[#b88a3b]">
              {ar ? "الخطوة التالية · الدفع" : "Next Step · Payment"}
            </span>
            <h3 className="mt-3 font-display text-2xl font-black text-[#0c1836]">
              {ar ? "اختيار وسيلة الدفع" : "Choose How to Pay"}
            </h3>
            <p className="mt-1 font-mono text-xs font-bold text-[#b88a3b]">
              {ar ? "الرقم المرجعي:" : "Reference:"} {referenceCode} · {activeCourse.fee || "Cohort Fee"}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#4e5e7b]">
              {ar
                ? "لن يتم خصم أي مبلغ قبل تأكيد موعد انعقاد الدفعة إذا فضلت الانتظار."
                : "You will not be charged before the cohort date is confirmed if you prefer to wait."}
            </p>

            <div className="mt-5 space-y-3">
              {[
                {
                  id: "wait" as const,
                  title: ar ? "انتظار تأكيد موعد الدفعة قبل الدفع" : "Hold seat — pay once cohort date is confirmed",
                  desc: ar ? "نرسل لك إشعاراً بموعد الدفعة ورابط الدفع عند التأكيد." : "We will send the confirmed start date and payment link before any fee is due.",
                },
                {
                  id: "transfer" as const,
                  title: ar ? "تحويل بنكي (IBAN / فاتورة)" : "Bank Transfer / Institutional Invoice",
                  desc: ar ? "استلام بيانات الحساب البنكي الرسمي عبر البريد الإلكتروني." : "Receive official Center bank transfer details via email.",
                },
                {
                  id: "card" as const,
                  title: ar ? "تأكيد الدفع الإلكتروني (مدى / بطاقة)" : "Confirm Online Card Payment (Mada / Visa / Mastercard)",
                  desc: ar ? "تأكيد التسجيل كمدفوع لاحتسابه في مسار الدورات المجانية." : "Confirm payment status immediately for cohort and free-course eligibility.",
                },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                    paymentMethod === opt.id ? "border-[#b88a3b] bg-[#fbf9f5]" : "border-[#0c1836]/10 bg-white"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === opt.id}
                    onChange={() => setPaymentMethod(opt.id)}
                    className="mt-1 accent-[#b88a3b]"
                  />
                  <div>
                    <p className="text-xs font-bold text-[#0c1836]">{opt.title}</p>
                    <p className="mt-0.5 text-[11px] text-[#4e5e7b]">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>

            <div className="mt-6 flex gap-3">
              <Button
                type="button"
                onClick={() => {
                  if (paymentMethod === "card" && registrationId) {
                    cms.updateRegistrationStatus(registrationId, "confirmed");
                  } else if (paymentMethod === "transfer" && registrationId) {
                    cms.updateRegistrationStatus(registrationId, "invoiced");
                  }
                  setStep("done");
                }}
                className="w-full bg-gradient-to-r from-[#b88a3b] to-[#996515] text-white shadow-gold"
              >
                {ar ? "تأكيد الاختيار وإتمام التسجيل" : "Confirm Payment Preference"}
              </Button>
            </div>
          </div>
        ) : step === "done" ? (
          <div className="py-10 text-center">
            <div className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-600">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold text-[#0c1836]">
              {ar ? "تم تسجيل طلبكم بنجاح" : "Registration Recorded"}
            </h3>
            <p className="mt-2 font-mono text-sm font-bold text-[#b88a3b]">
              {ar ? "الرقم المرجعي:" : "Reference:"} {referenceCode}
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#4e5e7b]">
              {regType === "institution"
                ? ar
                  ? "تم تسجيل طلب الجهة المؤسسية. سيتم إرسال الفاتورة وتفاصيل الدفعة إلى البريد الإلكتروني المسجل."
                  : "Your institutional request is recorded. We will send an invoice and cohort schedule to the email you provided."
                : ar
                  ? "تم تسجيلكم في المساق. سيتم التواصل معكم بتفاصيل بدء الدفعة وخطوة الدفع قبل أي التزام مالي."
                  : "You are registered for the cohort. Start dates and payment instructions are sent before any payment becomes due."}
            </p>
            <Button
              onClick={handleClose}
              className="mt-6 bg-gradient-to-r from-[#b88a3b] to-[#996515] text-white shadow-gold"
            >
              {ar ? "إغلاق" : "Done"}
            </Button>
          </div>
        ) : step === "enrol" ? (
          <div>
            <button
              type="button"
              onClick={() => setStep("details")}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#b88a3b] hover:text-[#0c1836]"
            >
              <ArrowLeft size={14} />
              <span>{ar ? "العودة لتفاصيل المساق" : "Back to course details"}</span>
            </button>

            <h3 className="mt-3 font-display text-2xl font-black text-[#0c1836]">
              {ar ? "التسجيل في المساق" : "Course Registration"}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4e5e7b]">
              {ar
                ? "للمساقات المدفوعة ستختار وسيلة الدفع في الخطوة التالية، ولن يُخصم أي مبلغ قبل تأكيد موعد الدفعة."
                : "For paid courses you will choose how to pay on the next step, and you will not be charged before the cohort date is confirmed."}
            </p>

            {freeRuleWarning && (
              <div className="mt-4 rounded-xl border border-amber-500/40 bg-amber-50 p-3.5 text-xs font-medium text-amber-900">
                {freeRuleWarning}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="text-xs font-bold text-[#0c1836]">
                  {ar ? "المساق" : "Course"}
                </label>
                <select
                  value={activeCourse.id}
                  onChange={(e) => {
                    setSelectedCourseId(e.target.value);
                    setFreeRuleWarning(null);
                  }}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#0c1836]/15 bg-[#fbf9f5] px-3 text-xs font-semibold text-[#0c1836]"
                >
                  {cms.state.programs.map((c) => (
                    <option key={c.id} value={c.id}>
                      {ar ? c.arabicTitle || c.title : c.title}
                      {c.fee ? ` — ${c.fee}` : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <div>
                  <label className="text-xs font-bold text-[#0c1836]">
                    {ar ? "الاسم الكامل" : "Full name"} *
                  </label>
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={ar ? "الاسم الكامل" : "Your full name"}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#0c1836]/15 bg-[#fbf9f5] px-3 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#0c1836]">
                    {ar ? "البريد الإلكتروني" : "Email"} *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@institution.org"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#0c1836]/15 bg-[#fbf9f5] px-3 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#0c1836]">
                    {ar ? "الدولة" : "Country"} *
                  </label>
                  <input
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder={ar ? "المملكة العربية السعودية" : "Saudi Arabia"}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#0c1836]/15 bg-[#fbf9f5] px-3 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#0c1836]">
                    {ar ? "لغة التقديم المفضلة" : "Preferred language of delivery"}
                  </label>
                  <select
                    value={preferredLanguage}
                    onChange={(e) => setPreferredLanguage(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#0c1836]/15 bg-[#fbf9f5] px-3 text-xs"
                  >
                    <option value="العربية">العربية</option>
                    <option value="English">English</option>
                    <option value="Français">Français</option>
                    <option value="Español">Español</option>
                    <option value="简体中文">简体中文</option>
                    <option value="Deutsch">Deutsch</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <div>
                  <label className="text-xs font-bold text-[#0c1836]">
                    {ar ? "التسجيل بصفة" : "Registering as"}
                  </label>
                  <select
                    value={regType}
                    onChange={(e) => setRegType(e.target.value as "individual" | "institution")}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#0c1836]/15 bg-[#fbf9f5] px-3 text-xs"
                  >
                    <option value="individual">{ar ? "فرد" : "An individual"}</option>
                    <option value="institution">{ar ? "جهة / مؤسسة (فاتورة)" : "An institution (invoice)"}</option>
                  </select>
                </div>

                {regType === "institution" && (
                  <div>
                    <label className="text-xs font-bold text-[#0c1836]">
                      {ar ? "عدد المشاركين" : "Number of participants"}
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={participants}
                      onChange={(e) => setParticipants(Number(e.target.value) || 1)}
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#0c1836]/15 bg-[#fbf9f5] px-3 text-xs"
                    />
                  </div>
                )}
              </div>

              {regType === "institution" && (
                <div>
                  <label className="text-xs font-bold text-[#0c1836]">
                    {ar ? "اسم المؤسسة / الجهة" : "Institution name"} *
                  </label>
                  <input
                    required
                    value={institutionName}
                    onChange={(e) => setInstitutionName(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#0c1836]/15 bg-[#fbf9f5] px-3 text-xs"
                  />
                </div>
              )}

              <div>
                <label className="text-xs font-bold text-[#0c1836]">
                  {ar ? "ملاحظات إضافية (اختياري)" : "Anything we should know (optional)"}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0c1836]/15 bg-[#fbf9f5] p-3 text-xs"
                />
              </div>

              <div className="space-y-2 text-xs text-[#4e5e7b]">
                <label className="flex items-start gap-2">
                  <input type="checkbox" required className="mt-0.5 accent-[#b88a3b]" />
                  <span>
                    {ar
                      ? "قرأت شروط التسجيل والاسترداد وأوافق عليها."
                      : "I have read and accept the terms of enrolment and refund."}
                  </span>
                </label>
                <label className="flex items-start gap-2">
                  <input type="checkbox" required className="mt-0.5 accent-[#b88a3b]" />
                  <span>
                    {ar
                      ? "أوافق على أن يحتفظ المركز بهذه البيانات ويستخدمها للتواصل معي."
                      : "I agree that the Center may store and use these details to reply to me."}
                  </span>
                </label>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-[#b88a3b] to-[#996515] text-white shadow-gold hover:from-[#c59642] hover:to-[#a77019]"
              >
                {ar ? "تأكيد التسجيل" : "Register"}
              </Button>
            </form>
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-center gap-2 pr-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-600/20 bg-amber-600/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800">
                <Award size={12} />
                <span>{program.track || (ar ? "برنامج قيادي" : "Executive Program")}</span>
              </div>
              {program.level && (
                <span className="rounded-full bg-[#f5f0e6] px-3 py-1 font-mono text-[10px] font-bold text-[#0c1836]">
                  {program.level}
                </span>
              )}
            </div>

            <h2 className="mt-3 font-display text-2xl font-black text-[#0c1836] md:text-3xl">
              {ar ? program.arabicTitle || program.title : program.title}
            </h2>
            {program.subtitle && (
              <p className="mt-1 text-sm font-semibold text-[#b88a3b]">
                {ar ? program.arabicSubtitle || program.subtitle : program.subtitle}
              </p>
            )}
            <p className="mt-2.5 text-sm leading-relaxed text-[#4e5e7b]">
              {ar ? program.arabicDescription || program.description : program.description}
            </p>

            {/* Key Info Grid */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-amber-900/10 bg-[#fbf9f5] p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800">
                  <Clock size={13} />
                  <span>{ar ? "المدة" : "Duration"}</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-[#0c1836]">
                  {ar ? program.arabicDuration || program.duration : program.duration}
                </p>
              </div>
              <div className="rounded-xl border border-amber-900/10 bg-[#fbf9f5] p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800">
                  <Users size={13} />
                  <span>{ar ? "الفئة المستهدفة" : "Who it is for"}</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-[#0c1836]">
                  {ar
                    ? program.arabicAudience || program.audience
                    : program.audience}
                </p>
              </div>
              {program.format && (
                <div className="rounded-xl border border-amber-900/10 bg-[#fbf9f5] p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800">
                    <Globe2 size={13} />
                    <span>{ar ? "صيغة التقديم" : "Format"}</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#0c1836]">{program.format}</p>
                </div>
              )}
              {program.fee && (
                <div className="rounded-xl border border-amber-900/10 bg-[#fbf9f5] p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800">
                    <Award size={13} />
                    <span>{ar ? "الرسوم" : "Fee"}</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#0c1836]">{program.fee}</p>
                </div>
              )}
            </div>

            {/* Outcomes */}
            {(program.outcomes?.length ?? 0) > 0 && (
              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  {ar ? "مخرجات التعلم" : "What you will be able to do"}
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs text-[#4e5e7b]">
                  {(ar && program.arabicOutcomes?.length ? program.arabicOutcomes : program.outcomes || []).map(
                    (out) => (
                      <li key={out} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#b88a3b]" />
                        <span>{out}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            )}

            {/* Syllabus Modules */}
            {(program.modules?.length ?? 0) > 0 && (
              <div className="mt-5">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
                  <BookOpen size={14} />
                  <span>{ar ? "محاور المنهج" : "Syllabus"}</span>
                </h4>
                <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {(ar && program.arabicModules?.length ? program.arabicModules : program.modules || []).map(
                    (mod, idx) => (
                      <li
                        key={mod}
                        className="flex items-center gap-2 rounded-lg border border-amber-900/10 bg-[#fbf9f5] px-3 py-2 text-xs font-medium text-[#0c1836]"
                      >
                        <span className="font-mono text-[10px] font-bold text-amber-700">0{idx + 1}</span>
                        <span>{mod}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            )}

            {program.instructor && (
              <p className="mt-5 text-xs text-[#4e5e7b]">
                <strong className="text-[#0c1836]">{ar ? "المحاضر:" : "Instructor:"}</strong>{" "}
                {program.instructor}
              </p>
            )}

            <div className="mt-6 border-t border-amber-900/10 pt-5">
              <Button
                type="button"
                onClick={() => {
                  setSelectedCourseId(program.id);
                  setStep("enrol");
                }}
                className="w-full bg-gradient-to-r from-[#b88a3b] to-[#996515] text-white shadow-gold hover:from-[#c59642] hover:to-[#a77019]"
              >
                {ar ? "التسجيل في هذا المساق" : "Register for this course"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
