import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Trophy } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

const leagues = [
  ["دوري أبطال أوروبا", "/football/champions-league", "معلومات عن متابعة مباريات البطولة الأوروبية."],
  ["دوري أبطال آسيا", "/football/afc-champions-league", "صفحة مخصصة لمباريات الأندية الآسيوية."],
  ["الدوري الإنجليزي", "/football/premier-league", "خيارات متابعة مباريات الدوري الإنجليزي."],
  ["الدوري الإسباني", "/football/la-liga", "تعرف على خيارات مشاهدة مباريات الليغا."],
  ["الدوري الإيطالي", "/football/serie-a", "صفحة متابعة الدوري الإيطالي لكرة القدم."],
  ["الدوري الألماني", "/football/bundesliga", "خيارات متابعة مباريات البوندسليغا."],
  ["الدوري الكويتي", "/football/kuwait-league", "معلومات لمتابعة مباريات الدوري المحلي."],
  ["الدوري السعودي", "/football/saudi-league", "خيارات متابعة مباريات الدوري السعودي."],
  ["الدوري الإماراتي", "/football/uae-league", "معلومات عن مباريات الدوري الإماراتي."],
  ["الدوري القطري", "/football/qatar-league", "خيارات متابعة مباريات الدوري القطري."],
  ["كأس العالم", "/football/world-cup", "صفحة البطولة الدولية؛ راجع موعد البطولة والمحتوى الحالي."],
];

export const metadata: Metadata = buildPageMetadata({ title: "دليل صفحات الدوريات والبطولات الكروية", description: "استكشف صفحات البطولات والدوريات الكروية المتاحة على الموقع، واسأل عن خيارات الاشتراك ومحتوى الباقات المتوفر حالياً.", path: "/football", keywords: ["دوريات كرة القدم", "اشتراك رياضي الكويت", "مشاهدة مباريات الكويت"] });

export default function FootballDirectoryPage() {
  return <main dir="rtl" className="mx-auto max-w-7xl px-5 py-12 md:px-10 md:py-20">
    <header className="mb-10 rounded-[2rem] bg-slate-950 p-8 text-white md:p-14"><p className="mb-4 flex items-center gap-2 font-bold text-emerald-300"><Trophy size={20}/> دليل البطولات</p><h1 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">صفحات الدوريات والبطولات الكروية</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">اختر البطولة التي تهمك لقراءة معلوماتها. توافر القنوات والمباريات والحقوق يختلف حسب الباقة والفترة؛ يرجى التأكد من التفاصيل الحالية قبل الاشتراك.</p><Link href="/iptv/berlin" className="mt-7 inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-3 font-bold text-slate-950">استفسر عن خيارات المشاهدة <ArrowLeft size={18}/></Link></header>
    <section><h2 className="mb-5 text-2xl font-black">اختر بطولة</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{leagues.map(([name, href, description], index) => <Link key={href} href={href} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lg"><span className="text-sm font-bold text-emerald-700">{String(index + 1).padStart(2, "0")}</span><h3 className="mt-3 text-xl font-extrabold">{name}</h3><p className="mt-2 leading-7 text-slate-600">{description}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-slate-900">عرض الصفحة <ArrowLeft size={16}/></span></Link>)}</div></section>
  </main>;
}
