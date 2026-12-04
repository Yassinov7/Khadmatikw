"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, MessageCircle, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    label: "الستلايت",
    title: "تركيب وضبط أنظمة الستلايت",
    description: "تركيب طبق جديد، معالجة ضعف الإشارة، وتنظيم التمديدات بعد معرفة الجهاز والموقع والمشكلة الفعلية.",
    image: "/sattech/hero-satellite.png",
    alt: "فني يضبط طبق ستلايت في الكويت",
    href: "/satellite-service",
    linkLabel: "تفاصيل خدمة الستلايت",
    accent: "text-amber-300",
  },
  {
    label: "الإنترنت والواي فاي",
    title: "حل يبدأ من سبب ضعف الاتصال",
    description: "نميز بين بطء المصدر وضعف تغطية الواي فاي قبل اقتراح راوتر أو مقوي أو تمديد جديد.",
    image: "/sattech/internet/internet-illusion1.jpg",
    alt: "فحص شبكة الإنترنت والواي فاي داخل المنزل",
    href: "/internet-services",
    linkLabel: "استكشف حلول الإنترنت",
    accent: "text-cyan-300",
  },
  {
    label: "الكاميرات والحماية",
    title: "نظام مراقبة يناسب المكان والاستخدام",
    description: "اختيار مواضع الكاميرات والتسجيل والوصول من الهاتف بناءً على المساحة والهدف، لا على عدد الكاميرات وحده.",
    image: "/sattech/hero-camera.png",
    alt: "تركيب وضبط كاميرات مراقبة في الكويت",
    href: "/camera-service",
    linkLabel: "تفاصيل أنظمة المراقبة",
    accent: "text-violet-300",
  },
] as const;

export function HomeBannerCarousel({ whatsapp }: { whatsapp: string }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = slides[active];
  const show = (index: number) => setActive((index + slides.length) % slides.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="الخدمات الرئيسية"
      className="relative isolate overflow-hidden rounded-[2rem] bg-[#102b3a] text-white shadow-2xl shadow-slate-900/15"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_90%_10%,rgba(49,190,183,0.3),transparent_38%),radial-gradient(ellipse_at_12%_88%,rgba(230,170,72,0.18),transparent_38%),linear-gradient(128deg,#0d2632,#164251_57%,#102b3a)]" />
      <div className="grid min-h-[620px] items-center gap-9 px-6 pb-24 pt-10 sm:px-10 lg:grid-cols-[1.04fr_.96fr] lg:px-14 lg:pb-20">
        <div>
          <p className="text-sm font-bold text-emerald-300">الرجاء لخدمات المنزل والتقنية في الكويت</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black leading-[1.35] sm:text-5xl lg:text-6xl">
            افهم المشكلة أولًا، ثم اختر الخدمة المناسبة
          </h1>
          <div key={slide.href} aria-live={paused ? "polite" : "off"} aria-atomic="true" className="mt-7 border-r-2 border-white/20 pr-5">
            <p className={`text-sm font-black ${slide.accent}`}>{slide.label}</p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">{slide.title}</h2>
            <p className="mt-3 max-w-xl leading-8 text-slate-200">{slide.description}</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={slide.href} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-white px-6 font-bold text-[#102b3a]">
              {slide.linkLabel} <ArrowLeft size={17} />
            </Link>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-white/25 px-6 font-bold text-white">
              <MessageCircle size={19} /> أرسل تفاصيل طلبك
            </a>
          </div>
          <p className="mt-5 text-sm leading-6 text-slate-300">اتصال وواتساب · خدمة داخل الكويت · تأكيد النطاق والتكلفة قبل التنفيذ</p>
        </div>

        <div className="relative mx-auto w-full max-w-[540px] lg:py-8">
          <div className="absolute -inset-3 rounded-[2rem] border border-white/15 lg:-inset-1 lg:rotate-3" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] border border-white/15 bg-slate-800 shadow-2xl">
            <Image key={slide.image} src={slide.image} alt={slide.alt} fill priority={active === 0} sizes="(max-width: 1024px) 90vw, 540px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c222d]/65 via-transparent to-transparent" />
            <span className="absolute bottom-4 right-4 rounded-full bg-slate-950/70 px-4 py-2 text-xs font-bold backdrop-blur">{active + 1} / {slides.length}</span>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-4 bottom-5 flex items-center justify-between gap-3 sm:inset-x-8">
        <div className="flex items-center gap-2" role="tablist" aria-label="اختيار الخدمة المعروضة">
          {slides.map((item, index) => (
            <button key={item.href} type="button" role="tab" onClick={() => show(index)} aria-label={`عرض ${item.label}`} aria-selected={index === active} className={`h-2.5 rounded-full transition-all ${index === active ? "w-9 bg-amber-300" : "w-2.5 bg-white/50 hover:bg-white"}`} />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => show(active - 1)} aria-label="الخدمة السابقة" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-slate-950/40 text-white backdrop-blur hover:bg-slate-950/65"><ChevronRight size={21} /></button>
          <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "تشغيل التبديل التلقائي" : "إيقاف التبديل التلقائي"} aria-pressed={paused} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-slate-950/40 text-white backdrop-blur hover:bg-slate-950/65">{paused ? <Play size={18} /> : <Pause size={18} />}</button>
          <button type="button" onClick={() => show(active + 1)} aria-label="الخدمة التالية" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-slate-950/40 text-white backdrop-blur hover:bg-slate-950/65"><ChevronLeft size={21} /></button>
        </div>
      </div>
    </section>
  );
}
