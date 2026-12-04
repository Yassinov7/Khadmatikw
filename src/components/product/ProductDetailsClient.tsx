"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, Check, ChevronLeft, MessageCircle, Package, Phone } from "lucide-react";
import type { Product } from "@/types";
import { ProductCard } from "@/components/ProductCard";
import { getProductGuide, plainPreview } from "@/lib/product-guides";

export default function ProductDetailsClient({ product, relatedProducts }: { product: Product; relatedProducts: Product[] }) {
  const phone = product.contact_info?.phone?.replace(/[^0-9+]/g, "") || "+96550266068";
  const whatsapp = product.contact_info?.whatsapp?.replace(/[^0-9]/g, "") || "96550266068";
  const message = encodeURIComponent(`السلام عليكم، أريد الاستفسار عن ${product.name} والتوفر والتفاصيل الحالية.`);
  const price = product.on_sale && product.sale_price ? product.sale_price : product.price;
  const guide = getProductGuide(product);
  const description = product.description?.trim();
  const lead = plainPreview(description).slice(0, 190);
  const paragraphs = (description ?? "").split(/\n{1,}/).map((part) => part.trim()).filter(Boolean);

  return <main dir="rtl" className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-10">
    <nav aria-label="مسار التنقل" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
      <Link href="/" className="font-semibold text-teal-800 hover:underline">الرئيسية</Link>
      <ChevronLeft size={14} aria-hidden="true" />
      <Link href="/products" className="font-semibold text-teal-800 hover:underline">المنتجات</Link>
      {product.category?.name && <><ChevronLeft size={14} aria-hidden="true" /><span>{product.category.name}</span></>}
      <ChevronLeft size={14} aria-hidden="true" />
      <span aria-current="page" className="max-w-[18rem] truncate text-slate-700">{product.name}</span>
    </nav>

    <section className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm lg:grid-cols-[.95fr_1.05fr]">
      <div className="relative flex min-h-72 items-center justify-center overflow-hidden bg-gradient-to-br from-[#edf4f3] to-white p-6 md:min-h-[480px]">
        {product.image_url
          ? <Image src={product.image_url} alt={product.name} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-8" />
          : <div className="grid h-32 w-32 place-items-center rounded-full bg-white text-slate-400"><Package size={50} /></div>}
      </div>
      <div className="flex flex-col justify-center p-6 md:p-10 lg:p-12">
        {product.category?.name && <span className="mb-4 w-fit rounded-full bg-amber-50 px-4 py-1.5 text-sm font-bold text-amber-900 ring-1 ring-amber-200">{product.category.name}</span>}
        <h1 className="text-3xl font-black leading-tight text-[#102b3a] md:text-4xl lg:text-5xl">{product.name}</h1>
        {price != null && <div className="mt-5 flex items-baseline gap-3"><span className="text-2xl font-black text-emerald-800">{price} د.ك</span>{product.on_sale && product.price && <del className="text-slate-400">{product.price} د.ك</del>}</div>}
        <p className="mt-5 text-base leading-8 text-slate-600">{lead ? `${lead}${plainPreview(description).length > 190 ? "…" : ""}` : "تواصل معنا لمعرفة تفاصيل هذا المنتج، ومدى توفره، ومدى ملاءمته لجهازك قبل الطلب."}</p>
        <div className="mt-7 flex flex-wrap gap-3" data-contact-placement="product-hero">
          <a href={`https://wa.me/${whatsapp}?text=${message}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-emerald-600 px-5 font-bold text-white transition hover:bg-emerald-700"><MessageCircle size={18} /> اسأل عن التوفر</a>
          <a href={`tel:${phone}`} className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 px-5 font-bold text-slate-800 transition hover:bg-slate-50"><Phone size={18} /> اتصل بنا</a>
        </div>
        <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-slate-500"><Check size={16} className="mt-1 shrink-0 text-emerald-700" aria-hidden="true" />أكّد التوفر والتفاصيل والتوافق مع جهازك كتابةً قبل تأكيد الطلب.</p>
      </div>
    </section>

    {guide.landing && <Link href={guide.landing.href} className="mt-6 flex items-center gap-4 rounded-2xl border border-amber-300 bg-amber-50 p-5 transition hover:bg-amber-100">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-amber-300 text-[#102b3a]"><BookOpen size={22} aria-hidden="true" /></span>
      <span className="min-w-0 flex-1"><span className="block text-lg font-black text-[#102b3a]">{guide.landing.label}</span><span className="mt-1 block text-sm text-slate-700">{guide.landing.note} — صفحة مستقلة بالتفاصيل الكاملة والأسئلة الشائعة.</span></span>
      <ArrowLeft size={20} className="shrink-0 text-amber-900" aria-hidden="true" />
    </Link>}

    {paragraphs.length > 0 && <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 md:p-10" aria-labelledby="product-details">
      <h2 id="product-details" className="text-2xl font-black text-[#102b3a]">تفاصيل {product.name}</h2>
      <div className="mt-5 max-w-4xl space-y-4 text-base leading-8 text-slate-600">{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
    </section>}

    <section className="mt-10 grid gap-6 lg:grid-cols-[.9fr_1.1fr]" aria-labelledby="product-needs">
      <div className="rounded-3xl bg-[#102b3a] p-6 text-white md:p-8">
        <h2 id="product-needs" className="text-2xl font-black">{guide.needsTitle}</h2>
        <ul className="mt-5 space-y-3">{guide.needs.map((item) => <li key={item} className="flex gap-3 leading-7"><Check size={18} className="mt-1 shrink-0 text-amber-300" aria-hidden="true" /><span className="text-slate-200">{item}</span></li>)}</ul>
      </div>
      <ol className="grid gap-4 sm:grid-cols-3">
        {guide.steps.map((step, index) => <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-5">
          <span className="text-sm font-black text-amber-700">الخطوة {index + 1}</span>
          <h3 className="mt-3 font-extrabold text-slate-900">{step.title}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{step.body}</p>
        </li>)}
      </ol>
    </section>

    <section className="mt-10 grid gap-6 lg:grid-cols-[.7fr_1.3fr]" aria-labelledby="product-faq">
      <div><p className="text-sm font-bold text-amber-700">أسئلة شائعة</p><h2 id="product-faq" className="mt-2 text-2xl font-black text-[#102b3a]">قبل أن تطلب</h2>
        <ul className="mt-5 space-y-3">{guide.links.map((link) => <li key={link.href}><Link href={link.href} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition hover:border-teal-300 hover:bg-teal-50"><span><span className="block font-bold text-slate-900">{link.label}</span><span className="block text-xs text-slate-500">{link.note}</span></span><ChevronLeft size={16} className="text-teal-700" aria-hidden="true" /></Link></li>)}</ul>
      </div>
      <div className="divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white px-6">
        {guide.faqs.map((faq) => <details key={faq.question} className="group py-5"><summary className="cursor-pointer list-none font-bold text-slate-900">{faq.question}<span className="float-left text-amber-700 group-open:rotate-45">＋</span></summary><p className="mt-3 leading-8 text-slate-600">{faq.answer}</p></details>)}
      </div>
    </section>

    {relatedProducts.length > 0 && <section className="mt-14" aria-labelledby="related-products"><div className="mb-5 flex items-end justify-between gap-4"><div><p className="font-bold text-amber-700">خيارات أخرى</p><h2 id="related-products" className="mt-1 text-2xl font-black text-[#102b3a]">منتجات قد تهمك</h2></div><Link href="/products" className="font-bold text-teal-800 hover:underline">كل المنتجات</Link></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{relatedProducts.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>}
  </main>;
}
