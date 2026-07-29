import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { DEFAULT_OG_IMAGE, buildPageMetadata, localBusinessJsonLd, webPageJsonLd } from "@/lib/seo";
import { Monitor, SatelliteDish, Camera, PenTool, Wrench, Shield, Clock, Headphones, Star, CheckCircle, Award, Users } from "lucide-react";
import { ContactCard } from "@/components/ContactCard";
import { ProductCard } from "@/components/ProductCard";
import BlogCard from "@/components/BlogCard";
import { OfferCard } from "@/components/OfferCard";
import { supabase } from "@/lib/supabase";

export const revalidate = 3600; // Revalidate every hour

const features = [
  {
    title: "تركيب وصيانة الشاشات",
    icon: <Monitor size={32} className="text-primary" />,
    desc: "خدمة احترافية لتركيب الشاشات بجميع الأحجام وال_TYPES، مع ضبط وتثبيت آمن.",
  },
  {
    title: "أنظمة الستلايت والريسيفر",
    icon: <SatelliteDish size={32} className="text-secondary" />,
    desc: "بيع، تركيب وبرمجة أنظمة الستلايت وأجهزة الاستقبال بأحدث التقنيات.",
  },
  {
    title: "كاميرات المراقبة",
    icon: <Camera size={32} className="text-primary" />,
    desc: "توريد وتركيب جميع أنواع كاميرات المراقبة السلكية واللاسلكية.",
  },
  {
    title: "دعم فني وصيانة سريعة",
    icon: <PenTool size={32} className="text-secondary" />,
    desc: "خدمات إصلاح فوري وصيانة دورية للأجهزة بأيدي خبراء محترفين.",
  },
];

const CONTACTS = [
  {
    name: "خبير",
    role: "تركيب شاشات",
    phone: "96550266068",
    whatsapp: "96550266068",
    icon: <Monitor size={32} className="text-primary" />,
    location: "الكويت"
  },
  {
    name: "خبير",
    role: "صيانة ستلايت",
    phone: "96550266068",
    whatsapp: "96550266068",
    icon: <SatelliteDish size={32} className="text-secondary" />,
    location: "الكويت"
  },
  {
    name: "متخصص",
    role: "كاميرات مراقبة",
    phone: "96550266068",
    whatsapp: "96550266068",
    icon: <Camera size={32} className="text-primary" />,
    location: "الكويت"
  },
  {
    name: "فني",
    role: "صيانة عامة",
    phone: "96550266068",
    whatsapp: "96550266068",
    icon: <PenTool size={32} className="text-secondary" />,
    location: "الكويت"
  },
];

const TESTIMONIALS = [
  {
    name: "سارة",
    title: "عميلة سعيدة",
    text: "الخدمة كانت ممتازة من أول زيارة، وتم تحسين الإشارة في المنزل بشكل واضح جدًا.",
    rating: 5,
  },
  {
    name: "خالد",
    title: "مستخدم مستمر",
    text: "تعاملهم احترافي، والنتيجة كانت شبكة أكثر ثباتًا وسرعة أفضل من قبل.",
    rating: 5,
  },
  {
    name: "نوره",
    title: "عميلة عربية",
    text: "أحببت طريقة شرحهم للحل، وتوصية الجهاز المناسب كانت دقيقة ومفيدة جدًا.",
    rating: 5,
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "ستلايت الرجاء | خدمات الإنترنت والWi‑Fi في الكويت | 50266068",
  description:
    "خدمات الإنترنت المنزلية والمكاتب في الكويت: مقوي Wi‑Fi، تركيب احترافي، اختيار أفضل باقات الإنترنت، ودعم فني مباشر مع حلول مناسبة للبيت والمكتب.",
  path: "/",
  keywords: [
    "خدمات الإنترنت الكويت",
    "مقوي Wi‑Fi",
    "أفضل باقات الإنترنت",
    "تركيب شبكات",
    "استشارة إنترنت",
    "خدمات الشاشات في الكويت",
    "تركيب ستلايت",
    "كاميرات مراقبة الكويت",
    "ستلايت الرجاء",
  ],
  ogImage: DEFAULT_OG_IMAGE,
});

export default async function HomePage() {
  const { data: products } = await supabase.from("products").select("*").order("id", { ascending: false }).limit(6);
  const { data: blogPosts } = await supabase.from("blog_posts").select("*").order("id", { ascending: false }).limit(3);
  const { data: offers } = await supabase.from("offers").select("*, product:products(name, category:categories(name))").order("created_at", { ascending: false }).limit(3);

  const safeBlogs = blogPosts ?? [];
  const safeProducts = products ?? [];
  const safeOffers = offers ?? [];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 pt-10 font-[Noto Kufi Arabic,sans-serif]">
      <JsonLd
        data={[
          localBusinessJsonLd({
            aggregateRating: { ratingValue: 5, reviewCount: TESTIMONIALS.length },
            reviews: TESTIMONIALS.map((testimonial) => ({
              name: `${testimonial.title} - ${testimonial.name}`,
              author: testimonial.name,
              reviewBody: testimonial.text,
              datePublished: new Date().toISOString().split("T")[0],
              ratingValue: testimonial.rating,
            })),
          }),
          webPageJsonLd({
            name: "ستلايت الرجاء | خدمات الإنترنت والWi‑Fi في الكويت",
            description:
              "خدمات الإنترنت المنزلية والمكاتب في الكويت مع مقوي Wi‑Fi وتركيب احترافي ودعم فني مباشر.",
            url: "https://satellitealrajaa.com/",
          }),
        ]}
      />

      {/* Hero Section */}
      <section className="w-full max-w-6xl mx-auto mb-16">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-900 via-emerald-800 to-slate-950 text-white shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.16),_transparent_30%)]" />
          <div className="relative px-6 py-10 md:px-12 md:py-14">
            <div className="flex flex-col items-center gap-6 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold tracking-[0.18em] text-emerald-200">
                خدمات الإنترنت | الكويت
              </span>

              <h1 className="max-w-4xl text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
                ستلايت الرجاء — حلول إنترنت احترافية للبيت والمكتب
              </h1>

              <p className="max-w-3xl text-base sm:text-lg text-slate-200 leading-relaxed">
                نوفر لك تركيب مقوي Wi‑Fi، تحسين التغطية، اختيار أفضل باقات الإنترنت، ودعم فني مباشر حتى يصبح الاتصال أسرع وأوضح في كل مكان.
              </p>

              <div className="grid gap-3 sm:grid-cols-3 text-right w-full max-w-4xl">
                <div className="rounded-3xl bg-white/10 border border-white/10 p-5 shadow-xl">
                  <p className="text-sm uppercase tracking-[0.18em] text-emerald-200">سريع</p>
                  <p className="mt-3 font-semibold text-xl text-white">تثبيت دون تعقيد</p>
                </div>
                <div className="rounded-3xl bg-white/10 border border-white/10 p-5 shadow-xl">
                  <p className="text-sm uppercase tracking-[0.18em] text-emerald-200">مضمون</p>
                  <p className="mt-3 font-semibold text-xl text-white">دعم فني مباشر</p>
                </div>
                <div className="rounded-3xl bg-white/10 border border-white/10 p-5 shadow-xl">
                  <p className="text-sm uppercase tracking-[0.18em] text-emerald-200">مخصص</p>
                  <p className="mt-3 font-semibold text-xl text-white">حلول حسب مساحة المكان</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                <Link
                  href="/internet-services"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-yellow-400 px-8 py-4 text-lg font-bold text-emerald-900 shadow-lg transition hover:bg-yellow-300"
                >
                  استكشف خدمات الإنترنت
                </Link>
                <a
                  href="https://wa.me/96550266068?text=مرحبًا، أود الاستفسار عن خدمات الإنترنت."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-white/10 px-8 py-4 text-lg font-bold text-white border border-white/20 hover:bg-white/20 transition"
                >
                  استفسار واتساب
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full max-w-6xl mb-10 rounded-3xl overflow-hidden border border-emerald-100 bg-white shadow-xl">
        <div className="bg-emerald-800 px-6 py-8 text-center text-white">
          <div className="flex flex-col items-center gap-3">
            <Shield size={56} className="text-yellow-300" />
            <h2 className="text-2xl sm:text-3xl font-extrabold">حلول إنترنت مريحة للبيت والمكتب</h2>
            <p className="max-w-2xl text-sm sm:text-base opacity-90 leading-relaxed">
              من تحسين الإشارة إلى اختيار الباقة المناسبة، نوفر لك خدمة واضحة ومباشرة تعطيك ثباتًا وسهولة في الاستخدام.
            </p>
          </div>
        </div>
        <div className="px-6 py-8 sm:px-10">
          <div className="grid gap-4 sm:grid-cols-3 mb-8">
            <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-5 text-right">
              <p className="text-sm text-emerald-700">تركيب سريع</p>
              <p className="mt-3 font-semibold text-lg text-slate-900">تنفيذ مباشر من أول زيارة</p>
            </div>
            <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-5 text-right">
              <p className="text-sm text-emerald-700">تغطية أفضل</p>
              <p className="mt-3 font-semibold text-lg text-slate-900">حلول تقلل ضعف الإشارة</p>
            </div>
            <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-5 text-right">
              <p className="text-sm text-emerald-700">دعم فني</p>
              <p className="mt-3 font-semibold text-lg text-slate-900">مساندة بعد التركيب عند الحاجة</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/internet-services"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-emerald-900 px-8 py-4 text-base font-bold text-white shadow-lg hover:bg-emerald-800 transition"
            >
              اكتشف خدمات الإنترنت
            </Link>
            <a
              href="https://wa.me/96550266068?text=مرحبًا، أود الاستفسار عن خدمات الإنترنت."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl border border-emerald-900 bg-white px-8 py-4 text-base font-bold text-emerald-900 hover:bg-emerald-50 transition"
            >
              اتصل عبر واتساب
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-white rounded-3xl shadow-xl max-w-6xl w-full mx-auto">
        <div className="grid gap-10 lg:grid-cols-2 items-center">
          <div className="prose text-gray-700 leading-relaxed text-lg">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">خدمات الإنترنت والاتصال المتين — ما يهمك في البيت والمكتب</h2>
            <p>
              في ستلايت الرجاء، نركّز على حلول إنترنت عملية ومريحة تناسب المنزل أو المكتب، سواء كنت تبحث عن مقوي Wi‑Fi، تحسين الإشارة، أو اقتراح باقة مناسبة لعدد المستخدمين والسرعة المطلوبة.
            </p>
            <p>
              نبدأ من الفحص السريع ثم نرتّب الحل الأنسب لك بما يحقق ثبات الاتصال وسهولة الاستخدام من أول يوم. يتعامل فريقنا مع مشاكل الإشارة والبطء بطريقة عملية دون تعقيد أو تهويل.
            </p>
            <p>
              إذا كان المكان كبيرًا أو فيه غرف كثيرة، سنقترح الحل الأفضل لتقليل المناطق الميتة وتحسين الأداء في كل زاوية. كما نوفر لك دعمًا مباشرًا بعد التركيب في حال احتجت إلى أي تعديل أو متابعة.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-lg bg-emerald-50 p-4">
            <Image
              src="/sattech/iptv/worldcup-fans.jpg"
              alt="خدمات الإنترنت والWi‑Fi في الكويت"
              width={760}
              height={580}
              className="w-full h-full object-cover rounded-3xl"
            />
          </div>
        </div>
      </section>

      {/* IPTV و مكتبة المحتوى */}
      <section className="py-16 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">مكتبة IPTV واسعة للقنوات والأفلام والمسلسلات</h2>
            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              استمتع بأكبر مكتبة ترفيه في الكويت مع قنوات أفلام ومسلسلات عربية وعالمية، باقات رياضية، وأفلام حديثة بأعلى جودة. نقدم لك أفضل تجربة IPTV مع محتوى متجدد يومياً وخدمة ممتازة تدعم جميع الأجهزة.
            </p>
            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              سواء كنت تبحث عن تثبيت احترافي أو دعم سريع لحل مشكلة الإشارة، سنقدم لك خدمة واضحة ومباشرة مع ملاحظات عملية حول أفضل طريقة للاستفادة من الإنترنت في المنزل أو المكتب.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg text-primary mb-2">قنوات كاملة</h3>
                <p className="text-gray-600">آلاف القنوات الرياضية والأفلام والمسلسلات بجودة HD و4K.</p>
              </div>
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg text-primary mb-2">محتوى متجدد</h3>
                <p className="text-gray-600">مكتبة متجددة تحتوي على أحدث الأفلام والمسلسلات العربية والعالمية.</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-xl bg-white">
            <Image
              src="/sattech/iptv/library.jpg"
              alt="مكتبة IPTV واسعة قنوات أفلام ومسلسلات"
              width={800}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-emerald-50 rounded-3xl border border-emerald-100 shadow-lg max-w-6xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">جرب IPTV مجاناً مع عرض تجريبي</h2>
          <p className="text-gray-600 text-lg mb-6 max-w-3xl mx-auto leading-relaxed">
            احصل على استشارة مجانية قبل اختيار الحل المناسب، مع توضيح أفضل خيار لسرعة الإنترنت، التغطية، وسهولة الاستخدام داخل المنزل أو المكتب.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-primary mb-3">مكتبة أفلام ومسلسلات</h3>
              <p className="text-gray-600">محتوى متجدد من الأفلام والمسلسلات العربية والعالمية.</p>
            </div>
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-primary mb-3">اختبار مجاني</h3>
              <p className="text-gray-600">عرض تجريبي مجاني لتجربة البث قبل شراء الاشتراك.</p>
            </div>
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-primary mb-3">خدمة ممتازة</h3>
              <p className="text-gray-600">دعم فني سريع ومتابعة شخصية طوال فترة الاشتراك.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full max-w-5xl my-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow border border-gray-100 text-center">
            <div className="flex justify-center mb-3">
              <Users className="text-primary" size={32} />
            </div>
            <div className="text-2xl font-bold text-primary">1000+</div>
            <div className="text-gray-600">عميل راضي</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow border border-gray-100 text-center">
            <div className="flex justify-center mb-3">
              <CheckCircle className="text-secondary" size={32} />
            </div>
            <div className="text-2xl font-bold text-secondary">500+</div>
            <div className="text-gray-600">مشروع مكتمل</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow border border-gray-100 text-center">
            <div className="flex justify-center mb-3">
              <Award className="text-primary" size={32} />
            </div>
            <div className="text-2xl font-bold text-primary">15+</div>
            <div className="text-gray-600">سنة خبرة</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow border border-gray-100 text-center">
            <div className="flex justify-center mb-3">
              <Star className="text-secondary" size={32} />
            </div>
            <div className="text-2xl font-bold text-secondary">4.9/5</div>
            <div className="text-gray-600">تقييم العملاء</div>
          </div>
        </div>
      </section>

      {/* بطاقات التواصل */}
      <div className="w-full max-w-6xl my-12">
        <h2 className="text-3xl font-bold text-primary mb-6 text-center">تواصل مباشر</h2>
        <ContactCard contacts={CONTACTS} />
      </div>

      {/* المزايا */}
      <section className="w-full max-w-5xl mb-16">
        <h2 className="text-3xl font-bold text-secondary mb-6 text-center">الخدمات المقدمة</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((f, i) => (
            <div key={f.title} className="flex items-start gap-4 bg-white rounded-2xl shadow-lg p-6 border border-gray-100 transition-all duration-300 hover:shadow-xl hover:border-primary/30">
              <div className="shrink-0 mt-1 p-3 bg-primary/10 rounded-xl">{f.icon}</div>
              <div>
                <h2 className={`font-bold text-xl mb-2 ${i % 2 === 0 ? "text-primary" : "text-secondary"}`}>{f.title}</h2>
                <p className="text-gray-700">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* العروض الخاصة */}
      {safeOffers?.length > 0 && (
        <section className="w-full max-w-6xl mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-primary">العروض الخاصة</h2>
            <Link href="/offers" className="text-red-500 hover:text-red-600 font-medium flex items-center gap-1 text-lg">
              عرض جميع العروض
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
          </div>
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {safeOffers.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </section>
      )}

      {/* المنتجات */}
      {safeProducts?.length > 0 && (
        <section className="w-full max-w-6xl mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-primary">أحدث الخدمات</h2>
            <Link href="/products" className="text-primary hover:text-secondary font-medium flex items-center gap-1 text-lg">
              عرض جميع الخدمات
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
          </div>
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {safeProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* المدونة */}
      {safeBlogs?.length > 0 && (
        <section className="w-full max-w-6xl mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-primary">أحدث المقالات</h2>
            <Link href="/blog" className="text-primary hover:text-secondary font-medium flex items-center gap-1 text-lg">
              عرض جميع المقالات
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
          </div>
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {safeBlogs.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* لماذا تختار ستلايت الرجاء ؟ */}
      <section className="w-full max-w-5xl my-16 px-4 text-center">
        <h2 className="text-3xl font-bold text-secondary mb-6">لماذا تختار ستلايت الرجاء ؟</h2>
        <p className="text-gray-700 text-lg mb-12 max-w-3xl mx-auto">
          نقدم لك كل ما تحتاجه من خدمات التوصيل والتركيب والدعم الفني للأجهزة الإلكترونية باحترافية، وبخبرة طويلة في السوق الكويتي.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-right">
          <div className="bg-white shadow-lg rounded-2xl p-6 border border-gray-100 transition-all duration-300 hover:shadow-xl hover:border-primary/30">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="text-primary" size={32} />
            </div>
            <h3 className="text-primary font-bold text-xl mb-2">جودة مضمونة</h3>
            <p className="text-gray-600">نستخدم أفضل المعدات ونتعامل مع منتجات موثوقة لضمان جودة التركيب والأداء.</p>
          </div>
          <div className="bg-white shadow-lg rounded-2xl p-6 border border-gray-100 transition-all duration-300 hover:shadow-xl hover:border-secondary/30">
            <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wrench className="text-secondary" size={32} />
            </div>
            <h3 className="text-secondary font-bold text-xl mb-2">خبرة عائلية</h3>
            <p className="text-gray-600">عقود من الخبرة في خدمات الشاشات، الستلايت والكاميرات بلمسة شخصية موثوقة.</p>
          </div>
          <div className="bg-white shadow-lg rounded-2xl p-6 border border-gray-100 transition-all duration-300 hover:shadow-xl hover:border-primary/30">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="text-primary" size={32} />
            </div>
            <h3 className="text-primary font-bold text-xl mb-2">سرعة في الإنجاز</h3>
            <p className="text-gray-600">نصل إليك بسرعة وننجز العمل بنفس اليوم كلما أمكن، مع الالتزام بالمواعيد.</p>
          </div>
          <div className="bg-white shadow-lg rounded-2xl p-6 border border-gray-100 transition-all duration-300 hover:shadow-xl hover:border-secondary/30">
            <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Headphones className="text-secondary" size={32} />
            </div>
            <h3 className="text-secondary font-bold text-xl mb-2">دعم متواصل</h3>
            <p className="text-gray-600">خدمة ما بعد البيع عبر الاتصال أو الواتساب طوال أيام الأسبوع.</p>
          </div>
        </div>
      </section>

      <section className="w-full max-w-6xl my-16 px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary">آراء عملائنا</h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            بعض من تجارب عملائنا مع اشتراكات IPTV، خدمات الشاشات، وصيانة الستلايت في الكويت.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.name} className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 text-right">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-primary">{testimonial.name}</h3>
                  <p className="text-gray-500">{testimonial.title}</p>
                </div>
                <div className="flex items-center gap-1 text-yellow-500">
                  {[...Array(testimonial.rating)].map((_, index) => (
                    <Star key={index} size={18} />
                  ))}
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* روابط سريعة */}
      <div className="text-sm text-center mt-8 text-gray-500 pb-6">
        تصفح صفحات الموقع:
        <Link href="/products" className="text-primary hover:underline font-medium mx-1">الخدمات</Link>|
        <Link href="/offers" className="text-red-500 hover:underline font-medium mx-1">العروض</Link>|
        <Link href="/internet-services" className="text-emerald-700 hover:underline font-bold mx-1">خدمات الإنترنت</Link>|
        <Link href="/blog" className="text-secondary hover:underline font-medium mx-1">المدونة</Link>|
        <Link href="/contact" className="text-primary hover:underline font-medium mx-1">التواصل</Link>|
        <Link href="/satellite-service" className="text-secondary hover:underline font-medium mx-1">فني ستلايت</Link>|
        <Link href="/camera-service" className="text-primary hover:underline font-medium mx-1">فني كاميرات</Link>|
        <Link href="/intercom-service" className="text-secondary hover:underline font-medium mx-1">فني انتركم</Link>
      </div>
    </div>
  );
}