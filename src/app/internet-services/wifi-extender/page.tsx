import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, MessageCircle, Phone, Router, Wifi } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { serviceJsonLd } from "@/lib/seo";

export const metadata = {
  title: "مقوي Wi‑Fi | تركيب احترافي وتحسين التغطية",
  description: "حلول مقوي Wi‑Fi للمنازل والمكاتب في الكويت: تحسين الإشارة، تقليل المناطق الميتة، وضبط الشبكة بطريقة احترافية.",
};

export default function WifiExtenderPage() {
  const service = serviceJsonLd({
    name: "مقوي Wi‑Fi",
    description: "تركيب مقويات الواي-فاي لزيادة التغطية وتحسين إشارة الإنترنت داخل المنزل أو المكتب.",
    path: "/internet-services/wifi-extender",
    serviceType: "WiFi Extender",
  });

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "ما هو مقوي الواي-فاي ومتى أحتاجه؟",
        "acceptedAnswer": { "@type": "Answer", "text": "مقوي الواي-فاي يعيد بث الإشارة لتوسيع التغطية. تحتاجه إذا كانت هناك غرف أو زوايا لا تصلها الإشارة بوضوح." },
      },
      {
        "@type": "Question",
        "name": "هل سيؤثر المقوي على سرعة الإنترنت؟",
        "acceptedAnswer": { "@type": "Answer", "text": "المقوي يحسن التغطية، لكن السرعة القصوى تبقى مرتبطة بالباقة والراوتر. نختار الجهاز بما يناسب المساحة والاستخدام." },
      },
      {
        "@type": "Question",
        "name": "كم يستغرق التركيب؟",
        "acceptedAnswer": { "@type": "Answer", "text": "عادةً يستغرق الفحص والتركيب من 30 إلى 90 دقيقة حسب تعقيد المكان." },
      },
    ],
  };

  const offers = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "name": "حزم تركيب مقوي الواي-فاي",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "حزمة أساسية", "description": "فحص الموقع وتركيب مقوي واحد مع اختبار الأداء." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "حزمة متقدمة", "description": "تركيب نقطتين أو أكثر مع ضبط راوتر احترافي." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "حزمة مكتب", "description": "حل تغطية متكامل للشركات الصغيرة والمكاتب المتعددة." } },
    ],
  };

  const benefits = [
    "يوفر إشارة مستقرة في جميع أركان المنزل أو المكتب",
    "يقلل فواصل الاتصال أثناء العمل أو البث",
    "يرفع جودة الاستخدام للألعاب والعمل عن بُعد",
  ];

  const steps = [
    "نحدد أماكن الضعف في الإشارة ونقيم المساحة",
    "نختار الجهاز المناسب حسب عدد الأجهزة والسرعة",
    "نثبت المقوي ونراجع الإشارة قبل التسليم",
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <JsonLd data={[service, faq, offers]} />

      <section className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="rounded-[32px] border border-emerald-100 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
            <Wifi size={16} />
            مقوي Wi‑Fi احترافي
          </div>
          <h1 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl">
            حل عملي لضعف الإشارة داخل المنزل أو المكتب
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            نحل مشكلة التغطية من خلال فحص الموقع، اختيار الجهاز المناسب، وتركيب احترافي يضمن اتصالاً أكثر ثباتًا في كل مكان.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="tel:96550266068" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white">
              <Phone size={18} />
              احجز خدمة التركيب
            </a>
            <a href="https://wa.me/96550266068" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 font-semibold text-emerald-700">
              <MessageCircle size={18} />
              واتساب مباشر
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-slate-50">
          <Image
            src="/sattech/internet/wifi-extender-ax.jpg"
            alt="خدمة تركيب مقوي Wi-Fi احترافي"
            width={900}
            height={520}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">لماذا تختار هذه الخدمة؟</h2>
            <div className="mt-5 space-y-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-2 rounded-2xl bg-slate-50 p-4">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" />
                  <p className="text-sm leading-7 text-slate-700">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 text-emerald-700">
              <Router size={20} />
              <h2 className="text-2xl font-bold text-slate-900">كيف نعمل؟</h2>
            </div>
            <ol className="mt-5 space-y-3">
              {steps.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm leading-7 text-slate-700">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">باقات التركيب</h2>
              <p className="mt-2 text-sm text-slate-600">اختيار مناسب للمنازل الصغيرة والمكاتب المتوسطة.</p>
            </div>
            <Link href="/internet-services" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
              العودة للخدمات
              <ArrowLeft size={16} />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { title: "حزمة أساسية", text: "تركيب مقوي واحد مع فحص الإشارة وتوصية سريعة." },
              { title: "حزمة متقدمة", text: "حل أكثر اكتمالاً مع نقطتين أو أكثر وضبط الراوتر." },
              { title: "حزمة مكتب", text: "حل احترافي لمكاتب أو مساحات كبيرة تتطلب تقييساً ممتازاً." },
            ].map((pkg) => (
              <div key={pkg.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="font-semibold text-slate-900">{pkg.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{pkg.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
