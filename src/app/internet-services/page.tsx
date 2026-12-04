import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, MessageCircle, Router, Signal, Wifi, WifiOff } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { PageSeoSchemas } from "@/components/PageSeoSchemas";
import { buildPageMetadata, serviceJsonLd } from "@/lib/seo";

const description =
  "تبحث عن فني إنترنت في الكويت أو حل لضعف الواي فاي؟ حدّد مكان المشكلة وتعرّف على فحص الشبكة وتقوية التغطية واختيار الحل المناسب.";

export const metadata: Metadata = buildPageMetadata({
  title: "فني إنترنت وتقوية واي فاي في الكويت | ستلايت الرجاء",
  description,
  path: "/internet-services",
  keywords: [
    "فني انترنت",
    "فني واي فاي الكويت",
    "تقوية شبكة الإنترنت",
    "فني انترنت",
    "فني إنترنت الكويت",
    "تقوية واي فاي",
    "تقوية شبكة الواي فاي",
    "مقوي شبكة",
    "تركيب مقوي واي فاي",
    "ضعف الإنترنت في المنزل",
    "تحسين تغطية الإنترنت",
  ],
  ogImage: "/sattech/internet/internet-illusion1.jpg",
});

const solutions = [
  {
    href: "/internet-services/wifi-extender",
    title: "تركيب مقوي واي فاي",
    query: "تقوية الواي فاي",
    description: "إذا كانت الشبكة جيدة قرب الراوتر لكنها تضعف في الغرف البعيدة، نساعدك على اختيار مكان المقوي المناسب وفهم خيارات توسيع التغطية.",
    icon: Signal,
  },
  {
    href: "/internet-services/maqwi-service",
    title: "حلول ضعف إشارة الإنترنت",
    query: "فني انترنت",
    description: "ابدأ بوصف المشكلة ومكان ظهورها. نراجع معك تغطية الشبكة، موقع الراوتر، وعدد الغرف والأجهزة قبل اقتراح الخطوة التالية.",
    icon: WifiOff,
  },
  {
    href: "/internet-services/best-internet",
    title: "اختيار باقة الإنترنت",
    query: "أفضل باقة للمنزل أو المكتب",
    description: "عدد المستخدمين وطبيعة الاستخدام ومساحة المكان تساعد في معرفة احتياجك. جهّز هذه المعلومات للاستفسار عن الخيار الأنسب.",
    icon: Router,
  },
];

const faqs = [
  {
    question: "متى أحتاج فني إنترنت؟",
    answer: "إذا كان الاتصال ينقطع باستمرار أو تضعف التغطية في أجزاء من المكان، اذكر متى تحدث المشكلة وأي الغرف تتأثر. يساعد ذلك في تحديد نوع الاستفسار.",
  },
  {
    question: "هل مقوي الواي فاي يعالج كل مشاكل الإنترنت؟",
    answer: "المقوي قد يساعد عندما تكون المشكلة في مدى تغطية الشبكة، لكنه لا يعالج كل أسباب البطء أو الانقطاع. لذلك اشرح المشكلة وموقع الراوتر قبل اختيار الجهاز.",
  },
  {
    question: "كيف أختار مكان مقوي الشبكة؟",
    answer: "يعتمد المكان على موقع الراوتر والمنطقة التي تريد تحسين تغطيتها. أرسل مخططاً بسيطاً أو وصفاً للغرف ومكان ضعف الإشارة عند الاستفسار.",
  },
  {
    question: "ما المعلومات المطلوبة عند طلب تقوية الواي فاي؟",
    answer: "اذكر المنطقة ومساحة المنزل أو المكتب ومكان الراوتر والغرف التي تضعف فيها الشبكة، واذكر إن كان الاتصال سلكياً أو لاسلكياً عند الأجهزة المتأثرة.",
  },
];

export default function InternetServicesPage() {
  const message = encodeURIComponent("السلام عليكم، أحتاج استفساراً عن فني إنترنت أو تقوية الواي فاي. المنطقة: ");
  const whatsapp = "https://wa.me/96550266068?text=" + message;
  const structuredServices = solutions.map((solution) =>
    serviceJsonLd({
      name: solution.title,
      description: solution.description,
      path: solution.href,
    })
  );

  return (
    <main data-contact-service="internet-services" className="mx-auto max-w-7xl pb-16 text-slate-900">
      <PageSeoSchemas
        serviceName="خدمات الإنترنت والواي فاي في الكويت"
        serviceDescription={description}
        path="/internet-services"
        faqs={faqs}
      />
      <JsonLd data={structuredServices} />
      <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 px-5 py-4 text-sm text-slate-600 sm:px-9 lg:px-14">
        <Link href="/" className="font-semibold text-teal-800 underline-offset-4 hover:underline focus-visible:underline">الرئيسية</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">خدمات الإنترنت والواي فاي</span>
      </nav>
      <section className="grid overflow-hidden rounded-[2rem] bg-[#e6f3f1] lg:min-h-[520px] lg:grid-cols-[1.1fr_0.9fr]">
        <div className="px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-teal-900">
            <span className="h-2 w-2 rounded-full bg-teal-500" />
            حلول اتصال للبيت والمكتب في الكويت
          </p>
          <h1 className="mt-6 max-w-2xl text-4xl font-black leading-[1.4] text-[#123c4a] sm:text-5xl">
            فني إنترنت يساعدك تفهم سبب ضعف الشبكة
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-700 sm:text-lg">
            الواي فاي ضعيف في غرفة معينة؟ لا تعرف أين تضع الراوتر أو هل تحتاج مقوي شبكة؟ صف لنا مساحة المكان ومشكلة الإنترنت، ونبدأ معك بالأسئلة التي تساعد على اختيار حل يناسب استخدامك.
          </p>
          <div data-contact-placement="service-hero" className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-teal-800 px-6 font-bold text-white transition hover:bg-teal-900">
              <MessageCircle size={19} /> استفسر عن فني إنترنت
            </a>
            <a href="tel:96550266068" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border border-teal-900/20 bg-white px-6 font-bold text-teal-900">
              اتصل 50266068
            </a>
          </div>
          <p className="mt-5 text-sm text-slate-600">أرسل المنطقة · مساحة المكان · موقع ضعف التغطية</p>
        </div>
        <div className="relative min-h-[280px] bg-[#102b3a] sm:min-h-[360px] lg:min-h-full">
          <Image src="/sattech/internet/wifi-extender-ax.jpg" alt="جهاز مقوي واي فاي لتحسين تغطية الشبكة" fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-contain p-8 sm:p-12" />
          <div className="absolute bottom-5 right-5 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-lg">
            <Wifi className="text-teal-800" size={22} />
            <div><p className="font-bold text-slate-900">تغطية أفضل</p><p className="text-xs text-slate-600">ابدأ بتحديد مكان المشكلة</p></div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="max-w-3xl">
          <p className="text-sm font-bold text-teal-800">حلول الإنترنت</p>
          <h2 className="mt-2 text-3xl font-black">أي مشكلة تواجه اتصالك؟</h2>
          <p className="mt-4 leading-8 text-slate-600">
            البحث عن فني إنترنت غالباً يبدأ من عرض واضح: اتصال بطيء، شبكة لا تصل إلى كل الغرف، أو حاجة إلى مقوي واي فاي. اختر الوصف الأقرب إلى مشكلتك. ستجد في كل صفحة تفاصيل تساعدك على تجهيز استفسارك ومعرفة ما ينبغي ذكره قبل اختيار جهاز أو باقة.
          </p>
        </div>
        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          {solutions.map(({ href, title, query, description, icon: Icon }) => (
            <Link key={href} href={href} className="group flex min-h-64 flex-col border-t-4 border-teal-700 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#e6f3f1] text-teal-800"><Icon size={23} /></span>
                <span className="text-xs font-semibold text-slate-500">{query}</span>
              </div>
              <h3 className="mt-5 text-xl font-extrabold">{title}</h3>
              <p className="mt-3 flex-1 leading-7 text-slate-600">{description}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-bold text-teal-800">اكتشف الحل <ArrowLeft size={17} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-8 bg-[#123c4a] p-6 text-white sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="text-sm font-bold text-teal-200">قبل تركيب مقوي الشبكة</p>
          <h2 className="mt-3 text-3xl font-black leading-relaxed">ابدأ بتحديد مكان ضعف الواي فاي</h2>
          <p className="mt-4 leading-8 text-slate-200">
            أحياناً تكون المشكلة في غرفة بعيدة عن الراوتر، وأحياناً يواجه الاتصال بطئاً في كل المكان. اذكر هل تتحسن الشبكة عند الاقتراب من الراوتر، وهل تتأثر أجهزة كثيرة أم جهاز واحد. هذه التفاصيل تساعد على التمييز بين حاجة لتوسيع التغطية وبين استفسار عن إعدادات الاتصال.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["المكان", "ما الغرف أو الأدوار التي تضعف فيها الشبكة؟"],
            ["الراوتر", "أين يوجد؟ وهل تتحسن الإشارة عند الاقتراب؟"],
            ["الاستخدام", "كم جهازاً يتصل عادةً وبماذا تستخدم الشبكة؟"],
          ].map(([title, detail]) => (
            <div key={title} className="border border-white/15 bg-white/5 p-5">
              <Check className="text-amber-300" size={20} />
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-200">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 py-14 sm:py-18 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-bold text-teal-800">أسئلة قبل الطلب</p>
          <h2 className="mt-2 text-3xl font-black leading-relaxed">تقوية الواي فاي واختيار الحل</h2>
          <p className="mt-4 leading-8 text-slate-600">
            اختيار مقوي شبكة أو تغيير مكان الراوتر يعتمد على تخطيط المكان ومصدر المشكلة. تواصل معنا بتفاصيل واضحة حتى يكون النقاش عن احتياجك الفعلي، سواء كنت تبحث عن فني إنترنت، تمديد تغطية الواي فاي أو نصيحة حول الباقة.
          </p>
        </div>
        <div className="space-y-3">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="border-b border-slate-200 py-4">
              <summary className="cursor-pointer list-none font-bold text-slate-900">{question}<span className="float-left text-teal-800">＋</span></summary>
              <p className="mt-3 leading-7 text-slate-600">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section data-contact-placement="service-final-cta" className="flex flex-col justify-between gap-5 bg-[#e6f3f1] p-6 sm:flex-row sm:items-center sm:p-9">
        <div><h2 className="text-2xl font-black">تحتاج فني إنترنت أو مقوي واي فاي؟</h2><p className="mt-2 text-slate-700">أرسل المنطقة ومكان ضعف الشبكة وسنبدأ معك من هناك.</p></div>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 font-bold text-white"><MessageCircle size={18} /> تواصل عبر واتساب</a>
      </section>
    </main>
  );
}
