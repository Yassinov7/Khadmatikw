import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock3, MessageCircle } from "lucide-react";
import { getAllBlogPostIds, getBlogPostById } from "@/lib/api";
import { decodeRouteSlug, slugify } from "@/utils/slugify";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, articleJsonLd, breadcrumbJsonLd, buildPageMetadata, webPageJsonLd, iptvLandingFor, trimTitle } from "@/lib/seo";

export const revalidate = 600;

function extractId(slugWithId: string) {
  const match = slugWithId.match(/-(\d+)$/);
  return match ? Number(match[1]) : null;
}

function articlePath(title: string, id: number) {
  return `/blog/${slugify(title)}-${id}`;
}

function toPlainText(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("ar-KW", { year: "numeric", month: "long", day: "numeric" });
}

export async function generateStaticParams() {
  const posts = await getAllBlogPostIds();
  return posts
    .filter((post) => post.id !== 40 && post.id !== 44)
    .map((post) => ({ slugWithId: articlePath(post.title, post.id).replace("/blog/", "") }));
}

export async function generateMetadata(props: { params: Promise<{ slugWithId: string }> }): Promise<Metadata> {
  const { slugWithId } = await props.params;
  const id = extractId(slugWithId);
  if (!id) return {};
  if (id === 40 || id === 44) return { robots: { index: false, follow: true } };
  const post = await getBlogPostById(id);
  if (!post) return {};
  const description = toPlainText(post.content).slice(0, 160);
  return buildPageMetadata({ title: trimTitle(post.title), description, path: iptvLandingFor(post.title) ?? articlePath(post.title, post.id), keywords: [post.title, "إرشادات الخدمات الفنية في الكويت"], ogImage: post.cover_url ? absoluteUrl(post.cover_url) : undefined, ogType: "article", publishedTime: post.created_at });
}

export default async function BlogPostPage(props: { params: Promise<{ slugWithId: string }> }) {
  const { slugWithId } = await props.params;
  const id = extractId(slugWithId);
  if (!id) notFound();
  if (id === 40) permanentRedirect("/iptv/spider");
  if (id === 44) permanentRedirect("/iptv/genie");

  const post = await getBlogPostById(id);
  if (!post) notFound();
  const path = articlePath(post.title, post.id);
  if (decodeRouteSlug(slugWithId) !== path.replace("/blog/", "")) permanentRedirect(encodeURI(path));
  const url = absoluteUrl(path);
  const description = toPlainText(post.content).slice(0, 160);
  const titleText = post.title.toLowerCase();
  const relatedService = /انترنت|واي.?فاي|wifi/.test(titleText) ? { label: "خدمات الإنترنت والواي فاي", href: "/internet-services" } : /كاميرا|مراقب/.test(titleText) ? { label: "كاميرات المراقبة", href: "/camera-service" } : /iptv|سبايدر|برلين|رسيفر|الجني/.test(titleText) ? { label: "اشتراكات وأجهزة IPTV", href: "/iptv/spider" } : { label: "خدمات الستلايت والشاشات", href: "/satellite-service" };

  return <main dir="rtl" className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">
    <JsonLd data={[webPageJsonLd({ name: post.title, description, url }), breadcrumbJsonLd([{ name: "الرئيسية", path: "/" }, { name: "المدونة", path: "/blog" }, { name: post.title, path }]), articleJsonLd({ headline: post.title, description, url, image: post.cover_url ?? undefined, datePublished: post.created_at })]}/>
    <nav aria-label="مسار التنقل" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500"><Link href="/" className="hover:text-slate-900">الرئيسية</Link><span>/</span><Link href="/blog" className="hover:text-slate-900">المدونة</Link><span>/</span><span className="max-w-[60vw] truncate text-slate-800">{post.title}</span></nav>
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
      <article className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
        {post.cover_url && <div className="relative aspect-[16/8] bg-slate-100"><Image src={post.cover_url} alt={post.title} fill priority sizes="(max-width: 1024px) 100vw, 70vw" className="object-cover"/></div>}
        <div className="p-6 md:p-10"><div className="flex flex-wrap items-center gap-4 text-sm text-slate-500"><span className="inline-flex items-center gap-2"><CalendarDays size={16}/><time dateTime={post.created_at}>{formatDate(post.created_at)}</time></span><span className="inline-flex items-center gap-2"><Clock3 size={16}/>إرشادات ومعلومات</span></div><h1 className="mt-5 text-3xl font-black leading-tight text-slate-950 md:text-5xl">{post.title}</h1><p className="mt-5 border-r-4 border-indigo-500 pr-4 text-lg leading-8 text-slate-600">{description}</p><div className="prose prose-lg mt-8 max-w-none leading-8 text-slate-700 prose-headings:font-black prose-a:text-indigo-700" dangerouslySetInnerHTML={{ __html: post.content.replace(/<h1(\s|>)/gi, "<h2$1").replace(/<\/h1>/gi, "</h2>") }}/></div>
      </article>
      <aside className="space-y-4 lg:sticky lg:top-28"><div className="rounded-3xl bg-[#171b33] p-6 text-white"><p className="font-bold text-indigo-200">هل تحتاج إلى الخدمة؟</p><h2 className="mt-3 text-xl font-black">احصل على إجابة لطلبك</h2><p className="mt-3 leading-7 text-slate-300">شارك نوع الجهاز أو وصف المشكلة والمنطقة داخل الكويت.</p><Link href={relatedService.href} className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 font-bold text-slate-950">{relatedService.label}<ArrowLeft size={17}/></Link><a href={`https://wa.me/96550266068?text=${encodeURIComponent(`السلام عليكم، لدي استفسار بعد قراءة: ${post.title}`)}`} target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 font-bold text-slate-950"><MessageCircle size={17}/> اسأل عبر واتساب</a></div><Link href="/blog" className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 font-bold text-slate-700">كل المقالات <ArrowLeft size={17}/></Link></aside>
    </div>
  </main>;
}
