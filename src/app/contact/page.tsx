import type { Metadata } from "next";
import Link from "next/link";
import { Camera, MessageCircle, Phone, Router, SatelliteDish, Tv, Video } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbJsonLd, buildPageMetadata, contactPageJsonLd, webPageJsonLd } from "@/lib/seo";

const contactOptions = [
  { title: "إنترنت وواي فاي", text: "ضعف تغطية، مقوي واي فاي أو فحص شبكة منزلية.", icon: Router, path: "/internet-services", message: "استفسار عن خدمة الإنترنت والواي فاي" },
  { title: "ستلايت وتركيب شاشة", text: "تركيب أو صيانة طبق الاستقبال والشاشة والرسيفر.", icon: SatelliteDish, path: "/satellite-service", message: "استفسار عن خدمة الستلايت وتركيب الشاشة" },
  { title: "كاميرات مراقبة", text: "استفسر عن تركيب أو فحص نظام كاميرات للموقع.", icon: Camera, path: "/camera-service", message: "استفسار عن كاميرات المراقبة" },
  { title: "انتركم", text: "تركيب النظام أو تشخيص مشكلة الجرس والصوت.", icon: Video, path: "/intercom-service", message: "استفسار عن خدمة الانتركم" },
  { title: "اشتراكات تلفزيونية", text: "اسأل عن الباقة والتوافق مع جهازك قبل التفعيل.", icon: Tv, path: "/iptv/spider", message: "استفسار عن الاشتراكات التلفزيونية" },
];

export const metadata: Metadata = buildPageMetadata({ title: "اتصل بنا | خدمات فنية وتقنية في الكويت", description: "تواصل مع ستلايت الرجاء لطلب فني إنترنت أو ستلايت أو كاميرات أو انتركم، أو للاستفسار عن الاشتراكات. اتصل 50266068 أو راسلنا واتساب.", path: "/contact", keywords: ["رقم فني الكويت", "واتساب ستلايت الرجاء", "خدمات فنية الكويت", "50266068"] });

export default function ContactPage() {
  return <main dir="rtl" className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-16">
    <JsonLd data={[webPageJsonLd({ name: "تواصل مع ستلايت الرجاء", description: "اختر الخدمة المناسبة واتصل أو راسلنا عبر واتساب.", url: absoluteUrl("/contact") }), breadcrumbJsonLd([{ name: "الرئيسية", path: "/" }, { name: "اتصل بنا", path: "/contact" }]), contactPageJsonLd()]} />
    <section className="grid overflow-hidden rounded-[2rem] bg-slate-950 text-white md:grid-cols-[1fr_.8fr]">
      <div className="p-7 md:p-12"><p className="font-bold text-emerald-300">نبدأ من وصف احتياجك</p><h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl">كيف نقدر نساعدك؟</h1><p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">اختر نوع الخدمة لتصل إلى تفاصيلها، أو تواصل مباشرة. عند إرسال رسالة، اذكر المنطقة داخل الكويت ووصف المشكلة أو أرفق صورة للجهاز لتوضيح طلبك.</p><div className="mt-8 flex flex-wrap gap-3"><a href="tel:+96550266068" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-slate-900"><Phone size={18}/> 50266068</a><a href="https://wa.me/96550266068?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%AE%D8%AF%D9%85%D8%A9." target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 font-bold text-slate-950"><MessageCircle size={18}/> واتساب</a></div></div>
      <div className="relative flex min-h-64 items-end overflow-hidden bg-[radial-gradient(ellipse_at_70%_10%,#2dd4bf55,transparent_45%),linear-gradient(145deg,#0f766e,#0f172a)] p-8"><div className="absolute -left-20 top-10 h-64 w-64 rounded-full border-[32px] border-white/10"/><div className="relative max-w-sm rounded-2xl border border-white/20 bg-black/20 p-5 backdrop-blur"><p className="text-sm font-bold text-emerald-200">لإجابة أدق</p><p className="mt-2 leading-7 text-white">أرسل نوع الجهاز، وصف المشكلة، والمنطقة. سنراجع التفاصيل ونوضح الخطوة التالية.</p></div></div>
    </section>
    <section className="py-12"><div className="mb-6"><h2 className="text-2xl font-black">اختر الخدمة</h2><p className="mt-2 text-slate-600">ستجد شرحاً للتفاصيل الشائعة في صفحة كل خدمة.</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{contactOptions.map(({ title, text, icon: Icon, path, message }) => <article key={path} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800"><Icon size={22}/></span><h3 className="mt-4 text-lg font-black">{title}</h3><p className="mt-2 min-h-14 leading-7 text-slate-600">{text}</p><div className="mt-5 flex gap-4"><Link href={path} className="font-bold text-slate-900">تفاصيل الخدمة</Link><a href={`https://wa.me/96550266068?text=${encodeURIComponent(`السلام عليكم، ${message} في الكويت.`)}`} target="_blank" rel="noreferrer" className="font-bold text-emerald-700">واتساب</a></div></article>)}</div></section>
  </main>;
}
