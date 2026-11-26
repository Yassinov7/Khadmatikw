"use client";
import Link from "next/link";
import { BookOpen, ArrowLeft, Lightbulb } from "lucide-react";
import BlogCard from "./BlogCard";
import type { Blog } from "@/types";

export function BlogClient({ blogs }: { blogs: Blog[] }) {
  return <main dir="rtl" className="mx-auto max-w-7xl px-4 pb-16 md:px-8">
    <header className="mb-10 grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white md:grid-cols-[1.1fr_.9fr]"><div className="p-7 md:p-12"><p className="flex items-center gap-2 font-bold text-indigo-700"><BookOpen size={19}/> مقالات وإرشادات</p><h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl">معلومات تساعدك على اختيار الخدمة</h1><p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">اقرأ إرشادات عن الإنترنت والواي فاي وأجهزة الاستقبال والخدمات المنزلية. نركز على شرح الخيارات والأسئلة التي تساعدك قبل التواصل أو شراء جهاز.</p><Link href="/contact" className="mt-6 inline-flex items-center gap-2 font-bold text-indigo-800">اسأل عن خدمة <ArrowLeft size={18}/></Link></div><aside className="relative flex min-h-56 items-end overflow-hidden bg-[radial-gradient(circle_at_60%_30%,#a78bfa88,transparent_32%),linear-gradient(145deg,#1e1b4b,#4338ca)] p-7 text-white"><div className="absolute -left-16 -top-16 h-64 w-64 rounded-full border-[28px] border-white/10"/><div className="relative flex items-start gap-3 rounded-2xl border border-white/20 bg-black/20 p-5 backdrop-blur"><Lightbulb className="mt-1 text-amber-300"/><p className="leading-7">كل مقال يشرح فكرة أو خطوة عملية. ولتفاصيل طلب محدد، راجع صفحة الخدمة ذات الصلة.</p></div></aside></header>
    {blogs.length === 0 ? <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center"><h2 className="text-xl font-bold">لا توجد مقالات منشورة حالياً</h2><Link href="/" className="mt-4 inline-block font-bold text-indigo-800">العودة إلى الصفحة الرئيسية</Link></div> : <section aria-label="المقالات" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{blogs.map((post) => <BlogCard key={post.id} post={post}/>)}</section>}
  </main>;
}

export default BlogClient;
