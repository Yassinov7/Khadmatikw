"use client";
import Link from "next/link";
import { CalendarClock, Tag } from "lucide-react";
import { OfferCard } from "./OfferCard";
import type { Offer } from "@/types";
import { slugify } from "@/utils/slugify";

export function OfferClient({ offers }: { offers: Offer[] }) {
  const today = new Date();
  const currentOffers = offers.filter((offer) => !offer.end_date || new Date(offer.end_date) >= today).map((offer) => ({ ...offer, slug: `${slugify(offer.title)}-${offer.id}` }));
  return <main dir="rtl" className="mx-auto max-w-7xl px-4 pb-16 md:px-8">
    <header className="mb-10 grid gap-6 rounded-[2rem] bg-[#562b24] p-7 text-white md:grid-cols-[1fr_auto] md:items-end md:p-12"><div><p className="flex items-center gap-2 font-bold text-amber-200"><Tag size={18}/> عروض الخدمات</p><h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl">العروض المتاحة حالياً</h1><p className="mt-4 max-w-2xl text-lg leading-8 text-rose-100/90">راجع تفاصيل كل عرض ومدته والمنتج أو الخدمة المرتبطة به. تتغير الأسعار والتوفر بحسب الشروط الموضحة في بطاقة العرض؛ تواصل معنا للتأكيد قبل الطلب.</p></div><div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-black/10 p-4"><CalendarClock className="text-amber-200"/><span><strong className="block text-2xl">{currentOffers.length}</strong><span className="text-sm text-rose-100">عرض متاح الآن</span></span></div></header>
    {currentOffers.length ? <section aria-label="العروض المتاحة" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{currentOffers.map((offer) => <OfferCard key={offer.id} offer={offer}/>)}</section> : <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center"><h2 className="text-xl font-bold">لا توجد عروض متاحة حالياً</h2><p className="mt-2 text-slate-600">يمكنك استعراض المنتجات أو التواصل للسؤال عن الخدمة التي تحتاجها.</p><div className="mt-5 flex justify-center gap-3"><Link href="/products" className="rounded-full bg-slate-900 px-5 py-3 font-bold text-white">المنتجات</Link><Link href="/contact" className="rounded-full border border-slate-300 px-5 py-3 font-bold">تواصل معنا</Link></div></div>}
  </main>;
}

export default OfferClient;
