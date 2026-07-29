import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, MessageCircle, Phone, Sparkles } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { serviceJsonLd } from "@/lib/seo";

export const metadata = {
  title: "أفضل إنترنت منزلي | اختيار الباقة المناسبة",
  description: "نساعدك على اختيار أفضل باقة إنترنت بحسب الاستخدام وعدد الأجهزة والمساحة، مع ملاحظات عملية حول السرعة والاستقرار.",
};

export default function BestInternetPage() {
  const service = serviceJsonLd({
    name: "استشارة أفضل باقة إنترنت",
    description: "استشارات لاختيار أفضل باقة إنترنت بحسب الاستخدام وعدد الأجهزة والمساحة.",
    path: "/internet-services/best-internet",
    serviceType: "استشارة إنترنت",
  });

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "كيف أختار سرعة الإنترنت المناسبة للمنزل؟",
        "acceptedAnswer": { "@type": "Answer", "text": "للتصفح والبريد يكفي غالبًا 20-50 Mbps، بينما ينصح بزيادة السرعة عند وجود أكثر من مستخدم أو بث متزامن." },
      },
      {
        "@type": "Question",
        "name": "ما الفرق بين الألياف و5G للمنزل؟",
        "acceptedAnswer": { "@type": "Answer", "text": "الألياف توفر استقرارًا أعلى عادةً، بينما 5G مناسب للتوصيل السريع بدون كابل في بعض المناطق." },
      },
      {
        "@type": "Question",
        "name": "هل تقدمون توصية باقة ملائمة؟",
        "acceptedAnswer": { "@type": "Answer", "text": "نعم، نراجع احتياجك ومساحة البيت وعدد الأجهزة ثم نوصي بالباقات الأنسب لك." },
      },
    ],
  };

  const recommendations = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "name": "اقتراحات باقات الإنترنت",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "باقة أساسية", "description": "مناسبة للتصفح وسوشال ميديا لأسرة صغيرة." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "باقة وسيطة", "description": "مناسبة للبث والألعاب والاتصال المتعدد للأسر المتوسطة." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "باقة احترافية", "description": "مناسبة للعمل عن بُعد، البث المتزامن، والاستعمال المكثف." } },
    ],
  };

  const steps = [
    "نحدد نوع الاستخدام: عمل، تعليم، بث، ألعاب، أو تصفح عادي",
    "نراجع عدد الأجهزة المتصلة داخل المنزل أو المكتب",
    "نقترح باقة مناسبة مع مراعاة التغطية والاستقرار",
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <JsonLd data={[service, faq, recommendations]} />

      <section className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="rounded-[32px] border border-emerald-100 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
            <Sparkles size={16} />
            اختيار باقة ذكية
          </div>
          <h1 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl">
            نساعدك على اختيار أفضل إنترنت منزلي يناسبك
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            سواء كنت تحتاج سرعة للمتع أو اتصالاً ثابتًا للعمل، سنقترح لك الحل الأنسب دون مبالغة أو تعقيد.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="tel:96550266068" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white">
              <Phone size={18} />
              استشرنا الآن
            </a>
            <a href="https://wa.me/96550266068" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 font-semibold text-emerald-700">
              <MessageCircle size={18} />
              واتساب مباشر
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-slate-50">
          <Image
            src="/sattech/internet/internet-illusion2.jpg"
            alt="استشارة أفضل باقة إنترنت"
            width={900}
            height={520}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">خطوات اختيار الباقة</h2>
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

          <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">اقتراحاتنا</h2>
            <div className="mt-5 space-y-3">
              {[
                { title: "باقة أساسية", text: "مناسبة للتصفح والاتصال اليومي لأسرة صغيرة." },
                { title: "باقة وسيطة", text: "مناسبة للبث والألعاب والعديد من الأجهزة المتصلة." },
                { title: "باقة احترافية", text: "مناسبة للعمل عن بُعد والتحميل المتكرر والتشغيل المتزامن." },
              ].map((pkg) => (
                <div key={pkg.title} className="flex items-start gap-2 rounded-2xl bg-slate-50 p-4">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" />
                  <div>
                    <h3 className="font-semibold text-slate-900">{pkg.title}</h3>
                    <p className="mt-1 text-sm leading-7 text-slate-600">{pkg.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">نقترح عليك ما يناسبك فعلاً</h2>
              <p className="mt-2 text-sm text-slate-600">بدل أن تختار عشوائياً، ن ركز على الاستخدام الحقيقي والميزانية.</p>
            </div>
            <Link href="/internet-services" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
              العودة للخدمات
              <ArrowLeft size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
