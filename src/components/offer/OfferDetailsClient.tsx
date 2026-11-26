"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarClock, Check, Clock3, MessageCircle, Phone, Tag } from "lucide-react";
import type { Offer } from "@/types";
import { OfferCard } from "@/components/OfferCard";
import { slugify } from "@/utils/slugify";

export default function OfferDetailsClient({ offer, relatedOffers, isExpired = false }: { offer: Offer; relatedOffers: Offer[]; isExpired?: boolean }) {
  const phone = offer.contact_info?.phone?.replace(/[^0-9+]/g, "") || "+96550266068";
  const whatsapp = offer.contact_info?.whatsapp?.replace(/[^0-9]/g, "") || "96550266068";
  const message = encodeURIComponent(`السلام عليكم، أريد الاستفسار عن العرض: ${offer.title}`);
  const formatDate = (value?: string) => value ? new Date(value).toLocaleDateString("ar-KW", { year: "numeric", month: "long", day: "numeric" }) : null;

  return <main dir="rtl" className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">
    <Link href="/offers" className="mb-6 inline-flex items-center gap-2 font-bold text-slate-600 hover:text-slate-950"><ArrowLeft size={18}/> العودة إلى العروض</Link>
    {isExpired && <div role="status" className="mb-5 flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 font-semibold text-amber-950"><Clock3 size={19}/>انتهت مدة هذا العرض. يمكنك مراجعة المنتج أو الاستفسار عن العروض المتاحة حالياً.</div>}
    <article className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
      <header className="grid lg:grid-cols-[.9fr_1.1fr]">
        <div className="relative flex min-h-64 items-center justify-center bg-[#f8eee8] p-7 md:min-h-[400px]">{offer.image_url ? <Image src={offer.image_url} alt={offer.title} fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-contain p-7"/> : <div className="grid h-24 w-24 place-items-center rounded-full bg-white text-rose-700"><Tag size={38}/></div>}<span className="absolute right-5 top-5 rounded-full bg-rose-700 px-4 py-2 text-sm font-bold text-white">تفاصيل العرض</span></div>
        <div className="flex flex-col justify-center p-6 md:p-10"><p className="font-bold text-rose-800">عروض ستلايت الرجاء</p><h1 className="mt-3 text-3xl font-black leading-tight text-slate-950 md:text-5xl">{offer.title}</h1>{(offer.start_date || offer.end_date) && <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-slate-600"><CalendarClock size={18}/>{offer.start_date && <span>من {formatDate(offer.start_date)}</span>}{offer.start_date && offer.end_date && <span>—</span>}{offer.end_date && <span>حتى {formatDate(offer.end_date)}</span>}</div>}{offer.product && <Link href={`/products/${slugify(offer.product.name)}-${offer.product.id}`} className="mt-5 w-fit rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700">مرتبط بمنتج: {offer.product.name}</Link>}{offer.description && <p className="mt-6 whitespace-pre-line text-lg leading-8 text-slate-600">{offer.description}</p>}{!isExpired && <div className="mt-7 flex flex-wrap gap-3"><a href={`https://wa.me/${whatsapp}?text=${message}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white"><MessageCircle size={18}/> اسأل عن العرض</a><a href={`tel:${phone}`} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-bold"><Phone size={18}/> اتصل بنا</a></div>}</div>
      </header>
      {(offer.benefits?.length || offer.features?.length) ? <section className="grid gap-8 border-t border-slate-200 p-6 md:grid-cols-2 md:p-10">{offer.benefits?.length ? <div><h2 className="text-xl font-black">مزايا العرض</h2><ul className="mt-4 space-y-3">{offer.benefits.map((item) => <li key={item} className="flex gap-3 leading-7 text-slate-700"><Check className="mt-1 shrink-0 text-emerald-700" size={18}/>{item}</li>)}</ul></div> : null}{offer.features?.length ? <div><h2 className="text-xl font-black">تفاصيل إضافية</h2><ul className="mt-4 space-y-3">{offer.features.map((item) => <li key={item} className="flex gap-3 leading-7 text-slate-700"><Check className="mt-1 shrink-0 text-emerald-700" size={18}/>{item}</li>)}</ul></div> : null}</section> : null}
    </article>
    {relatedOffers.length > 0 && <section className="mt-14"><h2 className="mb-5 text-2xl font-black">عروض ذات صلة</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{relatedOffers.map((item) => <OfferCard key={item.id} offer={{ ...item, slug: `${slugify(item.title)}-${item.id}` }}/>)}</div></section>}
  </main>;
}
