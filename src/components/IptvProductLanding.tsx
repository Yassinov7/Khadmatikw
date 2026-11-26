import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, MessageCircle, Tv } from "lucide-react";
import { PageSeoSchemas } from "@/components/PageSeoSchemas";

type Product = { name: string; path: string; image: string; accent: string; headline: string; description: string; details: string[]; style: "dark" | "light" | "split" | "editorial"; eyebrow?: string; contentTitle?: string; paragraphs?: string[] };

export function IptvProductLanding({ product }: { product: Product }) {
  const dark = product.style === "dark";
  const message = encodeURIComponent(`السلام عليكم، أريد الاستفسار عن ${product.name} والتوافق مع جهازي.`);
  return (
    <>
    <PageSeoSchemas serviceName={product.name} serviceDescription={product.description} path={product.path} />
    <main dir="rtl" className={`min-h-screen ${dark ? "bg-[#10131b] text-white" : "bg-[#f7f6f2] text-slate-900"}`}>
      <section className={`relative overflow-hidden ${product.style === "editorial" ? "py-14" : "py-16 md:py-24"}`}>
        <div className={`mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-10 ${product.style === "split" ? "md:grid-cols-[1.15fr_.85fr]" : "md:grid-cols-2"}`}>
          <div className={product.style === "split" ? "md:order-2" : ""}>
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-bold" style={{ color: product.accent }}><Tv size={18}/> {product.eyebrow ?? "اشتراكات تلفزيونية عبر الإنترنت"}</p>
            <h1 className="mb-5 text-4xl font-black leading-tight md:text-6xl">{product.headline}</h1>
            <p className={`max-w-2xl text-lg leading-8 ${dark ? "text-slate-300" : "text-slate-600"}`}>{product.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`https://wa.me/96550266068?text=${message}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold text-white" style={{ backgroundColor: product.accent }}><MessageCircle size={18}/> اسأل عن التوفر والتوافق</a>
              <a href="tel:+96550266068" className={`rounded-full border px-6 py-3 font-bold ${dark ? "border-white/25" : "border-slate-300"}`}>اتصل 50266068</a>
            </div>
            <p className={`mt-4 text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>تختلف القنوات والميزات حسب الباقة والجهاز؛ اطلب التفاصيل الحالية قبل الاشتراك.</p>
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
      {product.paragraphs?.length ? <section className={`mx-auto max-w-7xl px-5 pb-12 md:px-10 md:pb-16`}>
        <div className={`rounded-3xl p-7 md:p-10 ${product.style === "dark" ? "border border-white/10 bg-[#181d28]" : product.style === "editorial" ? "bg-[#eeecff]" : product.style === "split" ? "bg-amber-50" : "border border-slate-200 bg-white"}`}>
          <h2 className="text-2xl font-black md:text-3xl">{product.contentTitle}</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">{product.paragraphs.map((paragraph) => <p key={paragraph} className={`leading-8 ${dark ? "text-slate-300" : "text-slate-600"}`}>{paragraph}</p>)}</div>
        </div>
      </section> : null}
      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-10">
        <div className={`flex flex-col justify-between gap-5 rounded-3xl p-7 md:flex-row md:items-center md:p-10 ${dark ? "bg-white/5" : "bg-slate-900 text-white"}`}>
          <div><h2 className="text-2xl font-black">هل تريد معرفة إن كان مناسباً لك؟</h2><p className="mt-2 opacity-80">أرسل نوع الشاشة أو رقم الموديل واسأل عن التوافق والتفاصيل الحالية.</p></div>
          <Link href="/contact" className="inline-flex items-center gap-2 font-bold" style={{ color: product.style === "dark" ? product.accent : "#8dd9cf" }}>تواصل مع خدمة العملاء <ArrowLeft size={18}/></Link>
        </div>
      </section>
    </main>
    </>
  );
}
