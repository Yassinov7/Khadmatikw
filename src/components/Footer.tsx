"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Facebook, Instagram, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

const serviceLinks = [
  { label: "خدمات الستلايت", href: "/satellite-service" },
  { label: "الإنترنت والواي فاي", href: "/internet-services" },
  { label: "كاميرات المراقبة", href: "/camera-service" },
  { label: "خدمة الإنتركم", href: "/intercom-service" },
  { label: "المنتجات", href: "/products" },
  { label: "العروض", href: "/offers" },
];

const iptvLinks = [
  { label: "سبايدر IPTV", href: "/iptv/spider" },
  { label: "رسيفر الجني", href: "/iptv/genie" },
  { label: "برلين IPTV", href: "/iptv/berlin" },
  { label: "فلاش 4K", href: "/iptv/flash-4k" },
  { label: "كرة القدم والدوريات", href: "/football" },
];

const companyLinks = [
  { label: "من نحن", href: "/who-is-alrajaa" },
  { label: "المدونة", href: "/blog" },
  { label: "الأسئلة الشائعة", href: "/faq" },
  { label: "تواصل معنا", href: "/contact" },
  { label: "خدمات برمجية", href: "/web-development-service" },
];

export function Footer() {
  const pathname = usePathname();
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScroll(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="relative overflow-hidden bg-[#0c2430] text-slate-200">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 right-1/4 h-96 w-96 rounded-full bg-amber-400/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-12 sm:px-6 lg:pt-16">
        <section className="grid gap-6 rounded-[1.75rem] border border-white/10 bg-white/[.055] p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8" aria-label="التواصل السريع">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold text-amber-300"><ShieldCheck size={17} /> ابدأ بطلب واضح</p>
            <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl">أرسل نوع الخدمة والمنطقة والتفاصيل الأساسية</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">صورة للمكان أو الجهاز ووصف مختصر للمشكلة يساعدان على توجيه استفسارك إلى الصفحة والخدمة المناسبة.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row" data-contact-placement="footer-cta">
            <a href="https://wa.me/96550266068?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%AE%D8%AF%D9%85%D8%A9%3A%20" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 font-bold text-slate-950 transition hover:bg-emerald-300"><MessageCircle size={18} /> واتساب</a>
            <a href="tel:+96550266068" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 px-5 font-bold text-white transition hover:bg-white/10"><Phone size={17} /> <bdi dir="ltr">50266068</bdi></a>
          </div>
        </section>

        <div className="grid gap-10 py-12 lg:grid-cols-[1.2fr_.8fr_.8fr_.8fr]">
          <div className="max-w-md">
            <Link href="/" className="inline-flex items-center gap-4" aria-label="ستلايت الرجاء - الرئيسية">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white shadow-lg"><Image src="/logo.png" alt="" width={46} height={46} className="rounded-xl" /></span>
              <span><span className="block text-xl font-black text-white">ستلايت الرجاء</span><span className="mt-1 block text-xs text-slate-400">خدمات فنية وتقنية في الكويت</span></span>
            </Link>
            <p className="mt-5 text-sm leading-8 text-slate-300">موقع لخدمات الستلايت والتلفزيون والإنترنت والكاميرات والإنتركم، إضافة إلى صفحات مستقلة للأجهزة والاشتراكات والأدلة التقنية.</p>
            <div className="mt-6 flex items-center gap-2">
              <a href="https://www.instagram.com/q8berlin8k?igsh=cGJwZmxsMGxrM2Zy" target="_blank" rel="noopener noreferrer" className="footer-social" aria-label="إنستغرام"><Instagram size={19} /></a>
              <a href="https://www.facebook.com/alrajaaberlin8k" target="_blank" rel="noopener noreferrer" className="footer-social" aria-label="فيسبوك"><Facebook size={19} /></a>
              <a href="mailto:info@satellitealrajaa.com" className="footer-social" aria-label="البريد الإلكتروني"><Mail size={19} /></a>
            </div>
          </div>

          <FooterColumn title="الخدمات" links={serviceLinks} />
          <FooterColumn title="IPTV والأجهزة" links={iptvLinks} />
          <FooterColumn title="الموقع" links={companyLinks} />
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>جميع الحقوق محفوظة © {new Date().getFullYear()} ستلايت الرجاء.</p>
          <p>المعلومات المتغيرة مثل الأسعار والتوفر والمحتوى تُؤكد عند الطلب.</p>
        </div>
      </div>

      {showScroll && <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-5 z-50 grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-[#102b3a] text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700" aria-label="العودة إلى أعلى الصفحة"><ArrowUp size={18} /></button>}
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return <nav aria-label={title}>
    <h2 className="text-sm font-black text-white">{title}</h2>
    <ul className="mt-5 space-y-3">
      {links.map((link) => <li key={link.href}><Link href={link.href} className="group inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-amber-300"><span className="h-1.5 w-1.5 rounded-full bg-teal-400 transition group-hover:bg-amber-300" aria-hidden="true" />{link.label}</Link></li>)}
    </ul>
  </nav>;
}
