import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, CheckCircle2, CircleHelp, MessageCircle, MonitorSmartphone, Router, ShieldCheck, Trophy } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

export type Competition = {
  name: string;
  path?: string;
  focus: string;
  intro: string;
  paragraphs: string[];
  accent: string;
  deep: string;
  design: "editorial" | "scoreboard" | "field" | "poster" | "photo";
  image?: string;
};

export function FootballCompetitionPage({ competition: c }: { competition: Competition }) {
  const whatsapp = encodeURIComponent(`السلام عليكم، أود الاستفسار عن توفر محتوى ${c.name} ضمن الباقات الحالية.`);
  const path = c.path ?? "/football";
  return <>
    <JsonLd data={[webPageJsonLd({ name: c.name, description: c.intro, url: absoluteUrl(path) }), breadcrumbJsonLd([{ name: "الرئيسية", path: "/" }, { name: "البطولات", path: "/football" }, { name: c.name, path }])]} />
    <main dir="rtl" className="bg-[#f7f8fa] text-slate-900">
    <section className="relative overflow-hidden px-5 py-12 md:px-10 md:py-20" style={{ background: `linear-gradient(125deg, ${c.deep}, #111827 72%)` }}>
      <div className={`relative mx-auto grid max-w-7xl items-center gap-10 ${c.design === "editorial" ? "md:grid-cols-[1.2fr_.8fr]" : "md:grid-cols-2"}`}>
        <div className={c.design === "editorial" ? "md:order-2" : ""}>
          <p className="mb-4 flex items-center gap-2 text-sm font-bold" style={{ color: c.accent }}><Trophy size={18}/> دليل البطولة</p>
          <h1 className="max-w-3xl text-4xl font-black leading-tight text-white md:text-6xl">{c.name}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">{c.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href={`https://wa.me/96550266068?text=${whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-bold text-slate-950" style={{ backgroundColor: c.accent }}><MessageCircle size={18}/> اسأل عن الباقات الحالية</a><a href="tel:+96550266068" className="rounded-xl border border-white/25 px-5 py-3 font-bold text-white">اتصل 50266068</a></div>
          <p className="mt-4 text-sm text-slate-400">المحتوى الرياضي المتاح يتغير حسب الموسم والحقوق والباقة؛ يرجى التأكد من التفاصيل قبل الاشتراك.</p>
        </div>
        <div className={`relative min-h-[280px] overflow-hidden ${c.design === "poster" ? "rounded-none border-r-8" : c.design === "editorial" ? "rounded-[48%_48%_18px_18px]" : c.design === "scoreboard" ? "rounded-2xl border-4" : "rounded-[2rem]"}`} style={{ borderColor: c.accent, background: `radial-gradient(circle at 72% 30%, ${c.accent}66, transparent 32%), linear-gradient(140deg, ${c.deep}, #202938)` }}>
          {c.image ? <Image src={c.image} alt={`أجواء جماهير كرة القدم في ${c.name}`} fill className="object-cover" priority /> : <>
            <div className="absolute -left-12 top-8 h-52 w-52 rounded-full border-[22px] opacity-20" style={{ borderColor: c.accent }} />
            <div className="absolute -bottom-20 -right-8 h-64 w-64 rounded-full border border-white/30" />
            <div className="absolute inset-x-8 top-1/2 h-px bg-white/20" />
            <div className="absolute inset-y-8 right-1/2 w-px bg-white/20" />
            <div className={`absolute inset-0 flex items-center justify-center ${c.design === "field" ? "rotate-[-8deg]" : ""}`}><span className="font-black tracking-tight text-white/90" style={{ fontSize: "clamp(4rem, 13vw, 9rem)" }}>{c.focus}</span></div>
            <div className="absolute bottom-5 right-5 rounded-full px-4 py-2 text-sm font-bold text-slate-950" style={{ backgroundColor: c.accent }}>كرة القدم · الكويت</div>
          </>}
        </div>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
      <div className={`grid gap-10 ${c.design === "scoreboard" ? "lg:grid-cols-[.65fr_1.35fr]" : "lg:grid-cols-[1fr_1fr]"}`}>
        <header><p className="font-bold" style={{ color: c.deep }}>متابعة البطولة</p><h2 className="mt-3 text-3xl font-black leading-tight">معلومات مفيدة قبل اختيار الاشتراك</h2><p className="mt-4 leading-8 text-slate-600">ابحث عن اسم البطولة والدوري لمعرفة خيارات المتابعة، ثم تحقق من قائمة القنوات أو المحتوى الفعلي ضمن الباقة. ننصح بالسؤال عن توافق الخدمة مع جهازك وسرعة الإنترنت لديك قبل التفعيل.</p><Link href="/football" className="mt-5 inline-flex items-center gap-2 font-bold" style={{ color: c.deep }}>دليل البطولات <ArrowLeft size={17}/></Link></header>
        <div className="space-y-4">{c.paragraphs.map((p, i) => <article key={p} className={`rounded-2xl border border-slate-200 p-6 ${i === 0 ? "bg-white shadow-sm" : "bg-transparent"}`}><div className="mb-3 flex items-center gap-2 text-sm font-bold" style={{ color: c.deep }}>{i === 0 ? <CalendarDays size={17}/> : <CircleHelp size={17}/>} {i === 0 ? "قبل يوم المباراة" : "اسأل قبل الاشتراك"}</div><p className="leading-8 text-slate-700">{p}</p></article>)}</div>
      </div>
      <div className="mt-12 flex flex-col justify-between gap-5 rounded-3xl p-7 text-white md:flex-row md:items-center md:p-10" style={{ backgroundColor: c.deep }}><div><h2 className="text-2xl font-black">تبحث عن بطولة أخرى؟</h2><p className="mt-2 text-slate-300">افتح دليل البطولات أو اسأل عن التوفر الحالي عبر واتساب.</p></div><Link href="/football" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-bold text-slate-950" style={{ backgroundColor: c.accent }}>كل الدوريات والبطولات <ArrowLeft size={18}/></Link></div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <MonitorSmartphone className="mb-4" style={{ color: c.deep }} aria-hidden="true" />
          <h2 className="text-xl font-black">حدد جهاز المشاهدة</h2>
          <p className="mt-3 leading-7 text-slate-600">اذكر إن كنت تستخدم تلفزيونًا ذكيًا أو جهاز Android TV أو رسيفرًا، لأن التوافق وطريقة الإعداد لا يتطابقان بين الأجهزة.</p>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <Router className="mb-4" style={{ color: c.deep }} aria-hidden="true" />
          <h2 className="text-xl font-black">افحص الاتصال أولًا</h2>
          <p className="mt-3 leading-7 text-slate-600">استقرار الإنترنت والواي فاي أهم من رقم السرعة وحده. أرسل نوع الاتصال ومكان الجهاز إذا كانت المشاهدة تتقطع.</p>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <ShieldCheck className="mb-4" style={{ color: c.deep }} aria-hidden="true" />
          <h2 className="text-xl font-black">تحقق قبل الاشتراك</h2>
          <p className="mt-3 leading-7 text-slate-600">توافر البطولة والقنوات وحقوق العرض قد يتغير. نؤكد الخيار المتاح والتوافق وقت الطلب ولا نَعِد بجدول أو قناة غير متحقق منها.</p>
        </article>
      </div>
      <section className="mt-12 rounded-[2rem] border border-slate-200 bg-white p-7 md:p-10" aria-labelledby="competition-faq">
        <p className="font-bold" style={{ color: c.deep }}>قبل أن تسأل عن {c.name}</p>
        <h2 id="competition-faq" className="mt-2 text-2xl font-black md:text-3xl">إجابات واضحة قبل اختيار طريقة المشاهدة</h2>
        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          {[
            ["هل توفر هذه الصفحة بثًا مباشرًا؟", "لا. هذه صفحة إرشادية تساعدك على السؤال عن اشتراك متوافق لمشاهدة البطولة، وليست مشغل بث أو جدول مباريات."],
            ["هل يمكن ضمان كل المباريات؟", "لا يُؤكد ذلك من اسم البطولة وحده. يجب التحقق من الباقة والقنوات المتاحة وحقوق العرض وقت الطلب."],
            ["ما المعلومات المطلوبة؟", "نوع الجهاز، نوع اتصال الإنترنت، والبطولات التي تهمك. وإذا لديك اشتراك حالي فأرسل اسمه والمشكلة التي تواجهها."],
          ].map(([question, answer]) => <article key={question} className="rounded-2xl bg-slate-50 p-5"><div className="flex items-start gap-3"><CheckCircle2 className="mt-1 shrink-0" size={18} style={{ color: c.deep }} aria-hidden="true" /><div><h3 className="font-black">{question}</h3><p className="mt-2 leading-7 text-slate-600">{answer}</p></div></div></article>)}
        </div>
      </section>
    </section>
  </main>
  </>;
}
