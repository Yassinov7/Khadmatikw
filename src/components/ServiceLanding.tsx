import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, MessageCircle, Phone } from "lucide-react";
import { PageSeoSchemas } from "@/components/PageSeoSchemas";

type ContentItem = { title: string; body: string };
export type ServiceLandingData = {
  title: string;
  path: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  accent: string;
  style: "photo" | "editorial" | "technical";
  points: string[];
  steps: string[];
  related: { label: string; href: string }[];
  faqs?: { question: string; answer: string }[];
  decisionTitle?: string;
  decisionIntro?: string;
  decisionItems?: ContentItem[];
  deliverablesTitle?: string;
  deliverables?: string[];
  preparationTitle?: string;
  preparationItems?: string[];
  limitations?: string;
  ctaTitle?: string;
  ctaText?: string;
};

export function ServiceLanding({ data }: { data: ServiceLandingData }) {
  const message = encodeURIComponent(`السلام عليكم، أريد الاستفسار عن ${data.title} في الكويت.`);
  return <>
  <PageSeoSchemas serviceName={data.title} serviceDescription={data.description} path={data.path} faqs={data.faqs} />
  <main dir="rtl" data-contact-service={data.path.replace(/^\//, "")} className="overflow-hidden bg-[#f8f8f6] text-slate-900">
    <nav aria-label="مسار التنقل" className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-5 py-4 text-sm text-slate-600 md:px-10">
      <Link href="/" className="font-semibold underline-offset-4 hover:underline focus-visible:underline" style={{ color: data.accent }}>الرئيسية</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{data.title}</span>
    </nav>
    <section className={`${data.style === "technical" ? "bg-[#102a2b] text-white" : ""} px-5 py-12 md:px-10 md:py-20`}>
      <div className={`mx-auto grid max-w-7xl items-center gap-10 ${data.style === "editorial" ? "md:grid-cols-[.8fr_1.2fr]" : "md:grid-cols-2"}`}>
        <div className={data.style === "editorial" ? "md:order-2" : ""}>
          <p className="mb-4 text-sm font-bold tracking-wide" style={{ color: data.accent }}>{data.eyebrow}</p>
          <h1 className="max-w-2xl text-4xl font-black leading-tight md:text-6xl">{data.title}</h1>
          <p className={`mt-5 max-w-2xl text-lg leading-8 ${data.style === "technical" ? "text-teal-50/80" : "text-slate-600"}`}>{data.description}</p>
          <div data-contact-placement="service-hero" className="mt-8 flex flex-wrap gap-3">
            <a href={`https://wa.me/96550266068?text=${message}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-bold text-white" style={{ backgroundColor: data.accent }}><MessageCircle size={18}/> استفسر عبر واتساب</a>
            <a href="tel:+96550266068" className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 font-bold ${data.style === "technical" ? "border-white/30" : "border-slate-300"}`}><Phone size={18}/> 50266068</a>
          </div>
        </div>
        <div className={`relative overflow-hidden ${data.style === "editorial" ? "rounded-[45%_45%_24px_24px]" : data.style === "technical" ? "rounded-[2rem] border border-teal-200/20 p-3" : "rounded-[2rem] shadow-2xl"} ${data.style === "editorial" ? "md:order-1" : ""}`}>
          <Image src={data.image} alt={data.imageAlt} width={1000} height={720} priority className={`w-full ${data.style === "technical" ? "rounded-3xl" : ""} object-cover`} />
        </div>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
      <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
        <div><p className="text-sm font-bold" style={{ color: data.accent }}>ما الذي تتوقعه؟</p><h2 className="mt-3 text-3xl font-black">خدمة واضحة تبدأ بفهم احتياجك</h2><p className="mt-4 leading-8 text-slate-600">نراجع تفاصيل الموقع والجهاز أو النظام المطلوب، ثم نوضح الخيارات والخطوة التالية قبل بدء العمل. أرسل وصف المشكلة أو صورة للمكان عبر واتساب لتسهيل التقييم الأولي.</p></div>
        <div className="grid gap-4 sm:grid-cols-2">{data.points.map((item) => <article key={item} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: data.accent }}><Check size={17}/></span><p className="leading-7">{item}</p></article>)}</div>
      </div>
      {data.decisionItems?.length ? <section className="mt-16">
        <div className="max-w-3xl"><p className="text-sm font-bold" style={{ color: data.accent }}>تحديد الاحتياج</p><h2 className="mt-3 text-3xl font-black">{data.decisionTitle}</h2>{data.decisionIntro && <p className="mt-4 leading-8 text-slate-600">{data.decisionIntro}</p>}</div>
        <div className="mt-7 grid gap-4 md:grid-cols-3">{data.decisionItems.map((item, index) => <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><span className="text-sm font-black" style={{ color: data.accent }}>0{index + 1}</span><h3 className="mt-4 text-xl font-extrabold">{item.title}</h3><p className="mt-3 leading-7 text-slate-600">{item.body}</p></article>)}</div>
      </section> : null}
      {(data.deliverables?.length || data.preparationItems?.length) ? <section className="mt-16 grid gap-5 lg:grid-cols-2">
        {data.deliverables?.length ? <div className="rounded-3xl bg-slate-900 p-7 text-white md:p-9"><p className="text-sm font-bold" style={{ color: data.accent }}>نطاق العمل</p><h2 className="mt-3 text-2xl font-black">{data.deliverablesTitle ?? "ما الذي يمكن أن يشمله المشروع؟"}</h2><ul className="mt-6 space-y-3">{data.deliverables.map((item) => <li key={item} className="flex gap-3 leading-7 text-slate-200"><Check className="mt-1 shrink-0" size={18} style={{ color: data.accent }} /><span>{item}</span></li>)}</ul></div> : null}
        {data.preparationItems?.length ? <div className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9"><p className="text-sm font-bold" style={{ color: data.accent }}>قبل البدء</p><h2 className="mt-3 text-2xl font-black">{data.preparationTitle ?? "معلومات نحتاجها منك"}</h2><ul className="mt-6 space-y-3">{data.preparationItems.map((item) => <li key={item} className="flex gap-3 leading-7 text-slate-700"><Check className="mt-1 shrink-0" size={18} style={{ color: data.accent }} /><span>{item}</span></li>)}</ul></div> : null}
      </section> : null}
      {data.limitations ? <aside className="mt-8 rounded-2xl border-r-4 bg-amber-50 p-5 text-sm leading-7 text-amber-950" style={{ borderRightColor: data.accent }}><strong>ملاحظة قبل الاتفاق: </strong>{data.limitations}</aside> : null}
      <div className="mt-14 rounded-3xl bg-white p-6 shadow-sm md:p-9"><h2 className="text-2xl font-black">كيف نبدأ؟</h2><ol className="mt-6 grid gap-5 md:grid-cols-3">{data.steps.map((step, i) => <li key={step} className="border-r-2 pr-4" style={{ borderColor: data.accent }}><span className="text-sm font-black" style={{ color: data.accent }}>0{i + 1}</span><p className="mt-2 leading-7">{step}</p></li>)}</ol></div>
      {data.faqs?.length ? <section className="mt-14 grid gap-8 lg:grid-cols-[.7fr_1.3fr]"><div><p className="text-sm font-bold" style={{ color: data.accent }}>أسئلة شائعة</p><h2 className="mt-3 text-3xl font-black">قبل طلب الخدمة</h2><p className="mt-4 leading-8 text-slate-600">هذه الإجابات تساعدك على تجهيز المعلومات الأساسية قبل التواصل.</p></div><div className="divide-y divide-slate-200 border-y border-slate-200">{data.faqs.map((faq) => <details key={faq.question} className="py-4"><summary className="cursor-pointer list-none font-bold">{faq.question}<span className="float-left" style={{ color: data.accent }}>＋</span></summary><p className="mt-3 leading-7 text-slate-600">{faq.answer}</p></details>)}</div></section> : null}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl px-6 py-7 text-white md:px-9" style={{ backgroundColor: data.accent }}><div><h2 className="text-2xl font-black">{data.ctaTitle ?? "هل تريد معرفة الخطوة المناسبة؟"}</h2><p className="mt-2 opacity-90">{data.ctaText ?? "شاركنا طلبك وسنوضح لك التفاصيل المتاحة."}</p></div><Link href={data.related[0]?.href ?? "/contact"} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-slate-900">استكشف خدماتنا <ArrowLeft size={18}/></Link></div>
      <nav aria-label="خدمات ذات صلة" className="mt-8 flex flex-wrap gap-3">{data.related.map((item) => <Link key={item.href} href={item.href} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-white">{item.label}</Link>)}</nav>
    </section>
  </main>
  </>;
}
