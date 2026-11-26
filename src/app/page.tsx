import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Camera, Code2, MessageCircle, SatelliteDish, Tv, Wifi } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import BlogCard from "@/components/BlogCard";
import { supabase } from "@/lib/supabase";
import { buildPageMetadata, localBusinessJsonLd, webPageJsonLd } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "خدمات إنترنت وستلايت وكاميرات في الكويت | ستلايت الرجاء",
  description: "اختر خدمة الإنترنت والواي فاي أو الستلايت والشاشات أو الكاميرات والإنتركم في الكويت. تعرّف على الخدمة وتواصل مع ستلايت الرجاء عبر الهاتف أو واتساب.",
  path: "/",
});

const categories = [
  { label: "الإنترنت والواي فاي", detail: "تقوية التغطية وحلول الاتصال للبيت والمكتب", href: "/internet-services", icon: Wifi, color: "bg-sky-50 text-sky-700" },
  { label: "الستلايت والتلفزيون", detail: "تركيب وصيانة الستلايت والشاشات والرسيفرات", href: "/satellite-service", icon: SatelliteDish, color: "bg-amber-50 text-amber-700" },
  { label: "الكاميرات والإنتركم", detail: "حلول مراقبة واتصال للمنازل والمنشآت", href: "/camera-service", icon: Camera, color: "bg-violet-50 text-violet-700" },
  { label: "اشتراكات IPTV", detail: "تعرّف على الاشتراكات والأجهزة المتاحة", href: "/iptv/berlin", icon: Tv, color: "bg-rose-50 text-rose-700" },
  { label: "الخدمات الرقمية", detail: "تصميم المواقع والتطبيقات والحلول البرمجية", href: "/web-design", icon: Code2, color: "bg-emerald-50 text-emerald-700" },
];

export default async function HomePage() {
  const [{ data: products }, { data: articles }] = await Promise.all([
    supabase.from("products").select("*").order("id", { ascending: false }).limit(3),
    supabase.from("blog_posts").select("*").order("id", { ascending: false }).limit(3),
  ]);
  const visibleArticles = (articles ?? []).filter((article) => article.id !== 40 && article.id !== 44);
  const message = encodeURIComponent("السلام عليكم، أود الاستفسار عن خدمات ستلايت الرجاء في الكويت.");
  const whatsapp = "https://wa.me/96550266068?text=" + message;

  return (
    <div className="mx-auto min-h-screen max-w-7xl pb-16 text-slate-900">
      <JsonLd data={[localBusinessJsonLd(), webPageJsonLd({
        name: "ستلايت الرجاء | خدمات تقنية في الكويت",
        description: "خدمات الإنترنت والستلايت والكاميرات والإنتركم في الكويت.",
        url: "https://www.satellitealrajaa.com/",
      })]} />
      <section className="relative isolate grid min-h-[570px] items-center gap-10 overflow-hidden rounded-[2rem] bg-[#102b3a] px-6 py-10 text-white shadow-2xl shadow-slate-900/15 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-14">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_90%_10%,rgba(49,190,183,0.3),transparent_38%),radial-gradient(ellipse_at_12%_88%,rgba(230,170,72,0.18),transparent_38%),linear-gradient(128deg,#0d2632,#164251_57%,#102b3a)]" />
        <div className="absolute -left-28 top-12 -z-10 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -left-12 top-28 -z-10 h-40 w-40 rounded-full border border-white/10" />
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-sky-100"><span className="h-2 w-2 rounded-full bg-emerald-300" />ستلايت الرجاء · خدمات فنية في الكويت</span>
          <h1 className="mt-6 text-4xl font-black leading-[1.4] sm:text-5xl">فني ستلايت وفني إنترنت<span className="block text-amber-300">لخدمة بيتك في الكويت</span></h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">تحتاج تركيب ستلايت، تصليح إشارة، تركيب تلفزيون أو فني إنترنت؟ اختر الخدمة المناسبة وأرسل لنا المنطقة ووصف احتياجك.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-6 font-bold text-slate-950"><MessageCircle size={19} /> اسألنا عبر واتساب <ArrowLeft size={17} /></a>
            <a href="tel:96550266068" className="inline-flex min-h-14 items-center justify-center rounded-2xl border border-white/25 px-6 font-semibold text-white">اتصل 50266068</a>
          </div>
          <p className="mt-6 text-sm text-slate-300">تواصل مباشر · تغطية داخل الكويت · شرح واضح قبل البدء</p>
        </div>
        <div className="relative mx-auto w-full max-w-[540px] lg:py-8">
          <div className="absolute -inset-3 rounded-[2rem] border border-white/15 lg:-inset-1 lg:rotate-3" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] border border-white/15 bg-slate-800 shadow-2xl">
            <Image src="/sattech/internet/internet-illusion1.jpg" alt="فني ستلايت وتجهيزات التلفزيون في الكويت" fill priority sizes="(max-width: 1024px) 90vw, 540px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c222d]/90 via-transparent to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-slate-950/65 p-4 backdrop-blur">
              <div><p className="font-bold">تركيب وصيانة باهتمام بالتفاصيل</p><p className="mt-1 text-sm text-slate-200">ستلايت · شاشات · واي فاي</p></div>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-300 text-slate-950"><SatelliteDish size={22} /></span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mb-7">
          <p className="text-sm font-bold text-teal-700">خدماتنا</p>
          <h2 className="mt-2 text-2xl font-black sm:text-3xl">ما الخدمة التي تبحث عنها؟</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map(({ label, detail, href, icon: Icon, color }) => (
            <Link key={href} href={href} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg">
              <span className={"grid h-12 w-12 place-items-center rounded-2xl " + color}><Icon size={23} /></span>
              <h3 className="mt-5 font-extrabold">{label}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{detail}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-teal-700">اعرف المزيد <ArrowLeft size={16} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-5 py-3 lg:grid-cols-2">
        <article className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-50 text-amber-700"><SatelliteDish size={24} /></span>
          <h2 className="mt-5 text-2xl font-black">فني ستلايت وتركيب تلفزيون في الكويت</h2>
          <p className="mt-3 leading-8 text-slate-600">لتركيب الستلايت أو ضبط الإشارة أو تصليح الاستقبال، وضّح لنا العطل وموقعك. ونساعدك أيضاً في تركيب التلفزيون والستاند واختيار مكان التثبيت المناسب.</p>
          <div className="mt-5 flex flex-wrap gap-2 text-sm font-semibold text-slate-700">
            <span className="rounded-full bg-slate-100 px-3 py-2">فني ستلايت</span>
            <span className="rounded-full bg-slate-100 px-3 py-2">تركيب ستلايت الكويت</span>
            <span className="rounded-full bg-slate-100 px-3 py-2">تركيب ستاند تلفزيون</span>
            <span className="rounded-full bg-slate-100 px-3 py-2">تصليح تلفزيون</span>
          </div>
          <Link href="/satellite-service" className="mt-6 inline-flex items-center gap-2 font-bold text-teal-800">تفاصيل خدمة الستلايت والتلفزيون <ArrowLeft size={17} /></Link>
        </article>
        <article className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-50 text-sky-700"><Wifi size={24} /></span>
          <h2 className="mt-5 text-2xl font-black">فني إنترنت وتقوية واي فاي</h2>
          <p className="mt-3 leading-8 text-slate-600">ضعف الشبكة أو التغطية في بعض الغرف؟ أخبرنا بمساحة المكان ومشكلة الاتصال. نساعدك في تقوية تغطية الواي فاي واختيار مقوي الشبكة أو الحل الأنسب لاحتياجك.</p>
          <div className="mt-5 flex flex-wrap gap-2 text-sm font-semibold text-slate-700">
            <span className="rounded-full bg-slate-100 px-3 py-2">فني انترنت</span>
            <span className="rounded-full bg-slate-100 px-3 py-2">تقوية واي فاي</span>
            <span className="rounded-full bg-slate-100 px-3 py-2">مقوي شبكة</span>
            <span className="rounded-full bg-slate-100 px-3 py-2">تحسين تغطية الإنترنت</span>
          </div>
          <Link href="/internet-services" className="mt-6 inline-flex items-center gap-2 font-bold text-teal-800">تفاصيل خدمات الإنترنت <ArrowLeft size={17} /></Link>
        </article>
      </section>

      <section className="py-14 sm:py-20">
        <div className="grid gap-8 rounded-[2rem] bg-[#102b3a] p-6 text-white sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:p-12">
          <div>
            <p className="text-sm font-bold text-amber-300">كاميرات وإنتركم</p>
            <h2 className="mt-3 text-3xl font-black leading-relaxed">تركيب كاميرات مراقبة وإنتركم</h2>
            <p className="mt-4 leading-8 text-slate-200">تعرّف على خيارات كاميرات المراقبة وخدمات الإنتركم المناسبة لمنزلك أو منشأتك. أرسل نوع الموقع والمنطقة لنوجهك إلى الخدمة المناسبة.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/camera-service" className="rounded-xl bg-white px-5 py-3 font-bold text-slate-900">خدمة كاميرات المراقبة</Link>
              <Link href="/intercom-service" className="rounded-xl border border-white/25 px-5 py-3 font-bold text-white">خدمة الإنتركم</Link>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5"><Camera className="text-amber-300" /><h3 className="mt-4 font-bold">تركيب كاميرات</h3><p className="mt-2 text-sm leading-6 text-slate-300">حلول مراقبة للمداخل والمساحات الداخلية والخارجية.</p></div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5"><Wifi className="text-amber-300" /><h3 className="mt-4 font-bold">إنتركم للمنزل والمنشأة</h3><p className="mt-2 text-sm leading-6 text-slate-300">تعرّف على الخيارات المناسبة لطبيعة المكان.</p></div>
          </div>
        </div>
      </section>

      <section className="grid gap-8 rounded-[2rem] bg-[#edf5f4] p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:p-14">
        <div>
          <p className="text-sm font-bold text-teal-800">كيف نبدأ؟</p>
          <h2 className="mt-3 text-3xl font-black leading-relaxed">من أول سؤال إلى الحل المناسب</h2>
          <p className="mt-4 leading-8 text-slate-600">أرسل نوع الخدمة والمنطقة. نوضح لك الخيارات والخطوة التالية قبل تحديد موعد أو تفعيل خدمة.</p>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#102b3a] px-5 font-bold text-white"><MessageCircle size={18} /> ابدأ استفسارك</a>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[["01", "اختر الخدمة", "حدد ما تحتاجه من الأقسام."], ["02", "أرسل التفاصيل", "شاركنا المنطقة ووصف المشكلة."], ["03", "اعرف الخطوة التالية", "نوضح لك الحل المناسب."]].map(([number, title, text]) => (
            <div key={number} className="rounded-2xl border border-white bg-white p-5">
              <span className="font-mono text-sm font-bold text-teal-700">{number}</span>
              <h3 className="mt-5 font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-bold text-teal-700">اشتراكات وأجهزة</p>
            <h2 className="mt-2 text-3xl font-black leading-relaxed">اشتراك IPTV وأجهزة رسيفر في الكويت</h2>
            <p className="mt-4 leading-8 text-slate-600">تعرّف على تفاصيل اشتراك برلين وسبايدر ونيكسا وفلاش 4K، أو استفسر عن رسيفر الجني. راجع تفاصيل كل منتج لمعرفة المواصفات والسعر والتوافق قبل الاختيار.</p>
            <div className="mt-5 flex flex-wrap gap-2 text-sm font-semibold text-slate-700">
              {["اشتراك برلين", "اشتراك سبايدر", "اشتراك نيكسا", "فلاش 4K", "رسيفر الجني"].map((term) => <span key={term} className="rounded-full border border-slate-200 bg-white px-3 py-2">{term}</span>)}
            </div>
            <Link href="/products" className="mt-6 inline-flex items-center gap-2 font-bold text-teal-800">تصفح المنتجات والاشتراكات <ArrowLeft size={17} /></Link>
          </div>
          <div className="grid gap-4 rounded-[1.75rem] bg-amber-50 p-6 sm:grid-cols-2 sm:p-8">
            <Link href="/iptv/berlin" className="rounded-2xl border border-amber-100 bg-white p-5 transition hover:shadow-md"><Tv className="text-amber-700" /><h3 className="mt-4 font-extrabold">اشتراك برلين</h3><p className="mt-2 text-sm leading-6 text-slate-600">التفاصيل وخيارات الاشتراك.</p></Link>
            <Link href="/iptv/spider" className="rounded-2xl border border-amber-100 bg-white p-5 transition hover:shadow-md"><Tv className="text-amber-700" /><h3 className="mt-4 font-extrabold">اشتراك سبايدر</h3><p className="mt-2 text-sm leading-6 text-slate-600">معلومات الاشتراك والتجديد.</p></Link>
            <Link href="/iptv/genie" className="rounded-2xl border border-amber-100 bg-white p-5 transition hover:shadow-md"><Tv className="text-amber-700" /><h3 className="mt-4 font-extrabold">رسيفر الجني</h3><p className="mt-2 text-sm leading-6 text-slate-600">تفاصيل الجهاز والخدمة.</p></Link>
            <Link href="/iptv/flash-4k" className="rounded-2xl border border-amber-100 bg-white p-5 transition hover:shadow-md"><Tv className="text-amber-700" /><h3 className="mt-4 font-extrabold">اشتراك فلاش 4K</h3><p className="mt-2 text-sm leading-6 text-slate-600">المواصفات وخيارات الاشتراك.</p></Link>
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-slate-200 bg-white p-6 sm:p-10">
        <p className="text-sm font-bold text-teal-700">أسئلة شائعة</p>
        <h2 className="mt-2 text-2xl font-black sm:text-3xl">قبل ما تطلب الخدمة</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <details className="group rounded-2xl bg-slate-50 p-5"><summary className="cursor-pointer list-none font-bold">كيف أطلب فني ستلايت أو فني إنترنت؟<span className="float-left text-teal-700">＋</span></summary><p className="mt-3 leading-7 text-slate-600">تواصل عبر واتساب أو الهاتف، واكتب نوع الخدمة والمنطقة ووصف المشكلة لنوجهك إلى الخطوة التالية.</p></details>
          <details className="group rounded-2xl bg-slate-50 p-5"><summary className="cursor-pointer list-none font-bold">هل يمكنني الاستفسار عن تركيب التلفزيون والستاند؟<span className="float-left text-teal-700">＋</span></summary><p className="mt-3 leading-7 text-slate-600">نعم، أرسل نوع الشاشة ومكان التركيب والمنطقة، وسنوضح لك تفاصيل الخدمة.</p></details>
          <details className="group rounded-2xl bg-slate-50 p-5"><summary className="cursor-pointer list-none font-bold">ما المعلومات التي أرسلها عند طلب تقوية الواي فاي؟<span className="float-left text-teal-700">＋</span></summary><p className="mt-3 leading-7 text-slate-600">أرسل المنطقة ومساحة المكان والغرف التي تضعف فيها التغطية، حتى نساعدك في تحديد الحل المناسب.</p></details>
          <details className="group rounded-2xl bg-slate-50 p-5"><summary className="cursor-pointer list-none font-bold">كيف أختار اشتراك IPTV أو جهاز رسيفر؟<span className="float-left text-teal-700">＋</span></summary><p className="mt-3 leading-7 text-slate-600">راجع صفحة المنتج لمواصفاته وسعره وتوافقه، ثم تواصل معنا إذا احتجت توضيحاً قبل الاختيار.</p></details>
        </div>
      </section>

      {products?.length ? <section className="py-14 sm:py-20">
        <div className="mb-7 flex items-end justify-between gap-4"><div><p className="text-sm font-bold text-teal-700">اختيارات من الكتالوج</p><h2 className="mt-2 text-2xl font-black sm:text-3xl">خدمات ومنتجات متاحة</h2></div><Link href="/products" className="text-sm font-bold text-slate-600">كل الخدمات ←</Link></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section> : null}

      {visibleArticles.length ? <section className="pb-14">
        <div className="mb-7 flex items-end justify-between gap-4"><div><p className="text-sm font-bold text-teal-700">معلومات تساعدك</p><h2 className="mt-2 text-2xl font-black sm:text-3xl">من مقالاتنا</h2></div><Link href="/blog" className="text-sm font-bold text-slate-600">كل المقالات ←</Link></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visibleArticles.map((article) => <BlogCard key={article.id} post={article} />)}</div>
      </section> : null}

      <section className="rounded-[2rem] bg-[#102b3a] px-6 py-10 text-center text-white sm:py-14">
        <h2 className="text-2xl font-black sm:text-3xl">غير متأكد من الخدمة المناسبة؟</h2>
        <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-300">اكتب لنا ما تحتاجه وسنرشدك إلى القسم المناسب.</p>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 font-bold text-slate-950"><MessageCircle size={18} /> تواصل عبر واتساب</a>
      </section>
    </div>
  );
}
