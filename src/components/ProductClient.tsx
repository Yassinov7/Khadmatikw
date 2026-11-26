"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, PackageCheck } from "lucide-react";
import { CategoryBar } from "./CategoryBar";
import { ProductCard } from "./ProductCard";
import type { Category, Product } from "@/types";

type Props = { categories: Category[]; products: Product[] };

export function ProductsClient({ categories, products }: Props) {
  const [selectedId, setSelectedId] = useState<number | undefined>();
  const filtered = selectedId ? products.filter((product) => product.category_id === selectedId) : products;
  return <main dir="rtl" className="mx-auto max-w-7xl px-4 pb-16 md:px-8">
    <header className="relative mb-8 overflow-hidden rounded-[2rem] bg-[#e9f0e9] px-6 py-10 md:px-12 md:py-14"><div className="absolute -left-20 -top-28 h-72 w-72 rounded-full border-[36px] border-emerald-900/5"/><div className="relative max-w-3xl"><p className="flex items-center gap-2 font-bold text-emerald-800"><PackageCheck size={19}/> كتالوج المنتجات</p><h1 className="mt-4 text-4xl font-black leading-tight text-slate-950 md:text-5xl">أجهزة وملحقات للخدمات المنزلية</h1><p className="mt-4 max-w-2xl text-lg leading-8 text-slate-700">استعرض المنتجات المتاحة حسب التصنيف، وافتح صفحة المنتج لمعرفة الوصف والتفاصيل. تحقق من التوفر والسعر الحالي عبر التواصل قبل إتمام الطلب.</p><Link href="/offers" className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-bold text-white">شاهد العروض الحالية <ArrowLeft size={17}/></Link></div></header>
    <CategoryBar categories={categories} selectedId={selectedId} onSelect={setSelectedId}/>
    {filtered.length === 0 ? <div className="my-8 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center"><p className="text-xl font-bold text-slate-800">لا توجد منتجات ضمن هذا التصنيف حالياً.</p><button onClick={() => setSelectedId(undefined)} className="mt-4 font-bold text-emerald-800 underline">عرض كل المنتجات</button></div> : <section aria-label="قائمة المنتجات" className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{filtered.map((product) => <ProductCard key={product.id} product={product}/>)}</section>}
    <section className="mt-16 grid gap-4 rounded-3xl bg-slate-950 p-7 text-white md:grid-cols-3 md:p-10">{[{title:"تحقق من التوافق",text:"أرسل موديل الجهاز أو صورة المنتج عند الاستفسار."},{title:"اسأل عن التوفر",text:"المخزون والسعر قد يتغيران؛ نؤكد التفاصيل قبل الطلب."},{title:"اطلب مساعدة",text:"نساعدك على معرفة الاستخدام المناسب للمنتج."}].map((item,i)=><article key={item.title} className="border-b border-white/15 py-4 last:border-0 md:border-b-0 md:border-l md:px-5 md:first:pr-0"><span className="text-sm font-bold text-emerald-300">0{i+1}</span><h2 className="mt-2 text-xl font-black">{item.title}</h2><p className="mt-2 leading-7 text-slate-300">{item.text}</p></article>)}</section>
  </main>;
}
