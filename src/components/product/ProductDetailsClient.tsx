"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, MessageCircle, Package, Phone } from "lucide-react";
import type { Product } from "@/types";
import { ProductCard } from "@/components/ProductCard";

export default function ProductDetailsClient({ product, relatedProducts }: { product: Product; relatedProducts: Product[] }) {
  const phone = product.contact_info?.phone?.replace(/[^0-9+]/g, "") || "+96550266068";
  const whatsapp = product.contact_info?.whatsapp?.replace(/[^0-9]/g, "") || "96550266068";
  const message = encodeURIComponent(`السلام عليكم، أريد الاستفسار عن ${product.name} والتوفر والسعر الحالي.`);
  const price = product.on_sale && product.sale_price ? product.sale_price : product.price;

  return <main dir="rtl" className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">
    <Link href="/products" className="mb-6 inline-flex items-center gap-2 font-bold text-slate-600 hover:text-slate-950"><ArrowLeft size={18}/> العودة إلى المنتجات</Link>
    <section className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm lg:grid-cols-[.95fr_1.05fr]">
      <div className="relative flex min-h-72 items-center justify-center overflow-hidden bg-[#edf2f2] p-8 md:min-h-[520px]">{product.image_url ? <Image src={product.image_url} alt={product.name} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-8"/> : <div className="grid h-32 w-32 place-items-center rounded-full bg-white text-slate-400"><Package size={50}/></div>}<span className="absolute bottom-5 right-5 rounded-full bg-white/90 px-4 py-2 text-sm font-bold text-slate-700">صورة المنتج</span></div>
      <div className="flex flex-col justify-center p-6 md:p-10 lg:p-12">
        {product.category?.name && <Link href="/products" className="mb-4 w-fit rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-800">{product.category.name}</Link>}
        <h1 className="text-3xl font-black leading-tight text-slate-950 md:text-5xl">{product.name}</h1>
        {/* {price !== undefined && <div className="mt-5 flex items-baseline gap-3"><span className="text-2xl font-black text-emerald-800">{price} د.ك</span>{product.on_sale && product.price && <del className="text-slate-400">{product.price} د.ك</del>}</div>} */}
        <div className="mt-6 whitespace-pre-line text-base leading-8 text-slate-600">
          {product.description?.trim() || "تواصل معنا لمعرفة تفاصيل هذا المنتج، مدى توفره، ومدى ملاءمته لجهازك قبل الطلب."}
        </div>
        {!product.description?.trim() && <p className="mt-3 text-sm leading-7 text-slate-500">أرسل اسم المنتج أو صورة الجهاز الذي تستخدمه، وسنساعدك في التأكد من التفاصيل المناسبة.</p>}
        <div className="mt-8 flex flex-wrap gap-3"><a href={`https://wa.me/${whatsapp}?text=${message}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white"><MessageCircle size={18}/> اسأل عن التوفر والسعر</a><a href={`tel:${phone}`} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-bold text-slate-900"><Phone size={18}/> اتصل بنا</a></div>
        <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-slate-500"><Check size={16} className="mt-1 shrink-0 text-emerald-700"/>أكد السعر والتوفر والتوافق مع جهازك قبل تأكيد الطلب.</p>
      </div>
    </section>
    {relatedProducts.length > 0 && <section className="mt-14"><div className="mb-5 flex items-end justify-between gap-4"><div><p className="font-bold text-emerald-700">خيارات أخرى</p><h2 className="mt-1 text-2xl font-black">منتجات قد تهمك</h2></div><Link href="/products" className="font-bold text-slate-600">كل المنتجات</Link></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{relatedProducts.map((item) => <ProductCard key={item.id} product={item}/>)}</div></section>}
  </main>;
}
