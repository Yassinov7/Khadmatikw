"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    eyebrow: "خدمتكم في الكويت",
    title: "حلول الستلايت والتلفزيون",
    accent: "تركيب وضبط باحتراف",
    description: "تركيب وصيانة الستلايت، ضبط الإشارة، وتركيب التلفزيون والستاند في المكان المناسب.",
    image: "/sattech/hero-satellite.png",
    alt: "فني ستلايت وتركيب تلفزيون في الكويت",
    href: "/satellite-service",
    linkLabel: "خدمات الستلايت",
  },
  {
    eyebrow: "تغطية أفضل في كل غرفة",
    title: "إنترنت وواي فاي أقوى",
    accent: "اتصال ثابت في البيت والمكتب",
    description: "نعالج ضعف التغطية ونركب مقويات الواي فاي وحلول الشبكات المناسبة لمساحتك.",
    image: "/sattech/internet/internet-illusion1.jpg",
    alt: "حلول الإنترنت وتقوية الواي فاي في الكويت",
    href: "/internet-services",
    linkLabel: "حلول الإنترنت",
  },
  {
    eyebrow: "حماية ومتابعة أوضح",
    title: "كاميرات مراقبة وإنتركم",
    accent: "أمان يناسب منزلك أو منشأتك",
    description: "تركيب وضبط أنظمة المراقبة والإنتركم مع اختيار المواقع المناسبة وتوصيل منظم.",
    image: "/sattech/hero-camera.png",
    alt: "تركيب كاميرات مراقبة في الكويت",
    href: "/camera-service",
    linkLabel: "خدمات الكاميرات",
  },
] as const;

export function HomeBannerCarousel({ whatsapp }: { whatsapp: string }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = slides[active];
  const show = (index: number) => setActive((index + slides.length) % slides.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="خدماتنا الرئيسية"
      className="relative isolate min-h-[570px] overflow-hidden rounded-[2rem] bg-[#102b3a] text-white shadow-2xl shadow-slate-900/15"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_90%_10%,rgba(49,190,183,0.3),transparent_38%),radial-gradient(ellipse_at_12%_88%,rgba(230,170,72,0.18),transparent_38%),linear-gradient(128deg,#0d2632,#164251_57%,#102b3a)]" />
      <div className="grid min-h-[570px] items-center gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-14">
        <div aria-live="polite" aria-atomic="true" key={slide.href}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-sky-100">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />{slide.eyebrow}
          </span>
          <h1 className="mt-6 text-4xl font-black leading-[1.4] sm:text-5xl">
            {slide.title}<span className="block text-amber-300">{slide.accent}</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">{slide.description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-6 font-bold text-slate-950">
              <MessageCircle size={19} /> تواصل عبر واتساب <ArrowLeft size={17} />
            </a>
            <Link href={slide.href} className="inline-flex min-h-14 items-center justify-center rounded-2xl border border-white/25 px-6 font-semibold text-white">{slide.linkLabel}</Link>
          </div>
          <p className="mt-6 text-sm text-slate-300">خدمة سريعة • تغطية جميع مناطق الكويت • دعم قبل وبعد الخدمة</p>
        </div>

        <div className="relative mx-auto w-full max-w-[540px] lg:py-8">
          <div className="absolute -inset-3 rounded-[2rem] border border-white/15 lg:-inset-1 lg:rotate-3" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] border border-white/15 bg-slate-800 shadow-2xl">
            <Image key={slide.image} src={slide.image} alt={slide.alt} fill priority={active === 0} sizes="(max-width: 1024px) 90vw, 540px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c222d]/70 via-transparent to-transparent" />
          </div>
        </div>
      </div>

      <button type="button" onClick={() => show(active - 1)} aria-label="الشريحة السابقة" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-slate-950/45 text-white backdrop-blur transition hover:bg-slate-950/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-5">
        <ChevronLeft size={22} />
      </button>
      <button type="button" onClick={() => show(active + 1)} aria-label="الشريحة التالية" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-slate-950/45 text-white backdrop-blur transition hover:bg-slate-950/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-5">
        <ChevronRight size={22} />
      </button>

      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2" role="group" aria-label="اختيار الشريحة">
        {slides.map((item, index) => (
          <button key={item.href} type="button" onClick={() => show(index)} aria-label={`عرض الشريحة ${index + 1}`} aria-current={index === active} className={`h-2.5 rounded-full transition-all ${index === active ? "w-8 bg-amber-300" : "w-2.5 bg-white/55 hover:bg-white"}`} />
        ))}
      </div>
    </section>
  );
}
