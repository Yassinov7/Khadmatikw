import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle, Phone, Tv } from "lucide-react";
import { PageSeoSchemas } from "@/components/PageSeoSchemas";

type ContentItem = { title: string; body: string };
type Product = {
  name: string;
  path: string;
  image: string;
  accent: string;
  headline: string;
  description: string;
  details: string[];
  style: "dark" | "light" | "split" | "editorial";
  eyebrow?: string;
  contentTitle: string;
  paragraphs: string[];
  decisionTitle: string;
  decisionIntro: string;
  decisionCards: ContentItem[];
  preparationTitle: string;
  preparationItems: string[];
  steps: ContentItem[];
  supportTitle: string;
  supportBody: string;
  supportItems: string[];
  faqs: { question: string; answer: string }[];
  currentDetailsNote: string;
  ctaLabel: string;
};

const RELATED_LINKS = [
  { href: "/iptv/spider", label: "اشتراك سبايدر IPTV", note: "التفعيل والتجديد والتوافق" },
  { href: "/iptv/berlin", label: "اشتراك برلين IPTV", note: "الباقات والإعداد والدعم" },
  { href: "/iptv/flash-4k", label: "اشتراك فلاش 4K", note: "الشاشة والدقة والتفعيل" },
  { href: "/iptv/genie", label: "رسيفر الجني", note: "الجهاز والبرمجة" },
  { href: "/satellite-service", label: "فني ستلايت في الكويت", note: "تركيب الأطباق وضبط الإشارة" },
  { href: "/blog", label: "مقالات وأدلة", note: "ستلايت ورسيفر وIPTV" },
  { href: "/offers", label: "العروض", note: "عروض الخدمات الحالية" },
  { href: "/contact", label: "طرق التواصل", note: "اتصال وواتساب" },
];

export function IptvProductLanding({ product }: { product: Product }) {
  const dark = product.style === "dark";
  const message = encodeURIComponent(`السلام عليكم، أريد الاستفسار عن ${product.name} والتوافق مع جهازي.`);
  return (
    <>
    <PageSeoSchemas serviceName={product.name} serviceDescription={product.description} path={product.path} faqs={product.faqs} />
    <main dir="rtl" data-contact-service={product.path.replace(/^\//, "")} className={`min-h-screen ${dark ? "bg-[#10131b] text-white" : "bg-[#f7f6f2] text-slate-900"}`}>
      <nav aria-label="مسار التنقل" className={`mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-5 py-4 text-sm md:px-10 ${dark ? "text-slate-400" : "text-slate-600"}`}>
        <Link href="/" className="font-semibold underline-offset-4 hover:underline focus-visible:underline" style={{ color: product.accent }}>الرئيسية</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>
      <section className={`relative overflow-hidden ${product.style === "editorial" ? "py-14" : "py-16 md:py-24"}`}>
        <div className={`mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-10 ${product.style === "split" ? "md:grid-cols-[1.15fr_.85fr]" : "md:grid-cols-2"}`}>
          <div className={product.style === "split" ? "md:order-2" : ""}>
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-bold" style={{ color: product.accent }}><Tv size={18}/> {product.eyebrow ?? "اشتراكات تلفزيونية عبر الإنترنت"}</p>
            <h1 className="mb-5 text-4xl font-black leading-tight md:text-6xl">{product.headline}</h1>
            <p className={`max-w-2xl text-lg leading-8 ${dark ? "text-slate-300" : "text-slate-600"}`}>{product.description}</p>
            <div data-contact-placement="iptv-hero" className="mt-8 flex flex-wrap gap-3">
              <a href={`https://wa.me/96550266068?text=${message}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold text-white" style={{ backgroundColor: product.accent }}><MessageCircle size={18}/> اسأل عن التوفر والتوافق</a>
              <a href="tel:+96550266068" className={`rounded-full border px-6 py-3 font-bold ${dark ? "border-white/25" : "border-slate-300"}`}>اتصل 50266068</a>
            </div>
            <p className={`mt-4 text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>{product.currentDetailsNote}</p>
          </div>
          <div className={`relative mx-auto w-full max-w-xl overflow-hidden ${product.style === "editorial" ? "rounded-[48%_48%_20px_20px]" : product.style === "light" ? "rounded-3xl border border-slate-200 bg-white p-6 shadow-xl" : "rounded-3xl"} ${product.style === "split" ? "md:order-1" : ""}`}>
            <Image src={product.image} alt={`${product.name} - صورة توضيحية`} width={800} height={620} className={`w-full ${product.style === "light" ? "object-contain" : "object-cover"}`} priority />
            {dark && <span className="absolute bottom-4 right-4 rounded-full bg-black/70 px-4 py-2 text-sm">{product.name}</span>}
          </div>
        </div>
      </section>
      <section className={`mx-auto max-w-7xl px-5 py-12 md:px-10 ${product.style === "editorial" ? "border-t border-slate-200" : ""}`}>
        <div className="grid gap-4 md:grid-cols-3">
          {product.details.map((detail, i) => <article key={detail} className={`rounded-2xl p-6 ${dark ? "bg-white/5" : i === 1 ? "bg-white shadow-sm" : "bg-white/70"}`}><span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full text-white" style={{ backgroundColor: product.accent }}><Check size={18}/></span><p className="leading-7">{detail}</p></article>)}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-12 md:px-10 md:pb-16">
        <div className={`rounded-3xl p-7 md:p-10 ${product.style === "dark" ? "border border-white/10 bg-[#181d28]" : product.style === "editorial" ? "bg-[#eeecff]" : product.style === "split" ? "bg-amber-50" : "border border-slate-200 bg-white"}`}>
          <h2 className="text-2xl font-black md:text-3xl">{product.contentTitle}</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">{product.paragraphs.map((paragraph) => <p key={paragraph} className={`leading-8 ${dark ? "text-slate-300" : "text-slate-600"}`}>{paragraph}</p>)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-14 md:px-10 md:pb-20">
        <div className="max-w-3xl">
          <p className="text-sm font-bold" style={{ color: product.accent }}>اتخاذ القرار</p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">{product.decisionTitle}</h2>
          <p className={`mt-4 leading-8 ${dark ? "text-slate-300" : "text-slate-600"}`}>{product.decisionIntro}</p>
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {product.decisionCards.map((item, index) => <article key={item.title} className={`rounded-2xl border p-6 ${dark ? "border-white/10 bg-white/5" : index === 1 ? "border-transparent bg-white shadow-sm" : "border-slate-200 bg-white/70"}`}>
            <span className="text-sm font-black" style={{ color: product.accent }}>0{index + 1}</span>
            <h3 className="mt-4 text-xl font-extrabold">{item.title}</h3>
            <p className={`mt-3 leading-7 ${dark ? "text-slate-300" : "text-slate-600"}`}>{item.body}</p>
          </article>)}
        </div>
      </section>

      <section className={`py-14 md:py-20 ${dark ? "bg-[#181d28]" : "bg-white"}`}>
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-10 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="text-sm font-bold" style={{ color: product.accent }}>قبل التواصل</p>
            <h2 className="mt-3 text-3xl font-black">{product.preparationTitle}</h2>
            <ul className={`mt-6 space-y-3 ${dark ? "text-slate-300" : "text-slate-700"}`}>{product.preparationItems.map((item) => <li key={item} className="flex gap-3 leading-7"><Check className="mt-1 shrink-0" size={18} style={{ color: product.accent }} aria-hidden="true"/><span>{item}</span></li>)}</ul>
          </div>
          <ol className="grid gap-4 md:grid-cols-3">
            {product.steps.map((step, index) => <li key={step.title} className={`rounded-2xl p-6 ${dark ? "bg-white/5" : "bg-[#f7f6f2]"}`}><span className="text-sm font-black" style={{ color: product.accent }}>الخطوة {index + 1}</span><h3 className="mt-4 font-extrabold">{step.title}</h3><p className={`mt-3 text-sm leading-7 ${dark ? "text-slate-300" : "text-slate-600"}`}>{step.body}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-2">
        <div className={`rounded-3xl p-7 md:p-9 ${dark ? "border border-white/10 bg-white/5" : "border border-slate-200 bg-white"}`}>
          <p className="text-sm font-bold" style={{ color: product.accent }}>بعد الطلب</p>
          <h2 className="mt-3 text-3xl font-black">{product.supportTitle}</h2>
          <p className={`mt-4 leading-8 ${dark ? "text-slate-300" : "text-slate-600"}`}>{product.supportBody}</p>
        </div>
        <div className={`rounded-3xl p-7 md:p-9 ${dark ? "bg-white/5" : "bg-slate-900 text-white"}`}>
          <h2 className="text-2xl font-black">معلومات تساعد في طلب الدعم</h2>
          <ul className="mt-5 space-y-3">{product.supportItems.map((item) => <li key={item} className="flex gap-3 leading-7"><Check className="mt-1 shrink-0" size={18} style={{ color: product.accent }} aria-hidden="true"/><span className={dark ? "text-slate-300" : "text-slate-200"}>{item}</span></li>)}</ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-14 md:px-10 md:pb-20 lg:grid-cols-[.7fr_1.3fr]">
        <div><p className="text-sm font-bold" style={{ color: product.accent }}>أسئلة شائعة</p><h2 className="mt-3 text-3xl font-black">إجابات قبل الطلب</h2><p className={`mt-4 leading-8 ${dark ? "text-slate-300" : "text-slate-600"}`}>إذا بقيت نقطة مرتبطة بجهازك أو الباقة الحالية، أرسلها بوضوح عند الاستفسار حتى تحصل على إجابة تخص حالتك.</p></div>
        <div className={`divide-y ${dark ? "divide-white/10 border-y border-white/10" : "divide-slate-200 border-y border-slate-200"}`}>{product.faqs.map((faq) => <details key={faq.question} className="py-5"><summary className="cursor-pointer list-none font-bold">{faq.question}<span className="float-left" style={{ color: product.accent }}>＋</span></summary><p className={`mt-3 leading-8 ${dark ? "text-slate-300" : "text-slate-600"}`}>{faq.answer}</p></details>)}</div>
      </section>

      <nav aria-label="صفحات ذات صلة" className="mx-auto max-w-7xl px-5 pb-14 md:px-10">
        <h2 className="text-2xl font-black">صفحات ذات صلة</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_LINKS.filter((link) => link.href !== product.path).map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={`block rounded-2xl border p-4 transition hover:-translate-y-0.5 ${dark ? "border-white/10 bg-white/5" : "border-slate-200 bg-white"}`}>
                <span className="block font-extrabold" style={{ color: product.accent }}>{link.label}</span>
                <span className={`mt-1 block text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>{link.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-10">
        <div data-contact-placement="iptv-final-cta" className={`flex flex-col justify-between gap-5 rounded-3xl p-7 md:flex-row md:items-center md:p-10 ${dark ? "bg-white/5" : "bg-slate-900 text-white"}`}>
          <div><h2 className="text-2xl font-black">هل تريد تفاصيل {product.name} الحالية؟</h2><p className="mt-2 opacity-80">أرسل بيانات جهازك وما تحتاجه، ثم اطلب تأكيد التوفر والتفاصيل قبل الدفع.</p></div>
          <div className="flex flex-wrap gap-3"><a href={`https://wa.me/96550266068?text=${message}`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full px-5 py-3 font-bold text-white" style={{ backgroundColor: product.accent }}><MessageCircle size={18}/>{product.ctaLabel}</a><a href="tel:+96550266068" className={`inline-flex min-h-12 items-center gap-2 rounded-full border px-5 py-3 font-bold ${dark ? "border-white/25" : "border-white/25"}`}><Phone size={17}/>اتصل 50266068</a></div>
        </div>
      </section>
    </main>
    </>
  );
}
