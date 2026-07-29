import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, MessageCircle, Phone, ShieldCheck, Wrench } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { serviceJsonLd } from "@/lib/seo";

export const metadata = {
  title: "خدمة تركيب وصيانة الشبكات | مقوي سيرفس",
  description: "خدمة تركيب وصيانة الشبكات المنزلية والمكاتب: فحص الموقع، ضبط الإعدادات، ومتابعة مستمرة لتحسين الأداء.",
};

export default function MaqwiServicePage() {
  const service = serviceJsonLd({
    name: "خدمة تركيب وصيانة الشبكات",
    description: "خدمة تركيب وصيانة المقويات لتحسين تغطية الإنترنت في المنازل والمكاتب.",
    path: "/internet-services/maqwi-service",
    serviceType: "مقوي سيرفس",
  });

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "ما الذي يشمله فحص الموقع؟",
        "acceptedAnswer": { "@type": "Answer", "text": "يشمل الفحص قياس مستوى الإشارة في مواقع متعددة، وتحديد التداخلات، واقتراح أفضل مكان للتثبيت." },
      },
      {
        "@type": "Question",
        "name": "هل تقدمون صيانة دورية؟",
        "acceptedAnswer": { "@type": "Answer", "text": "نعم، نقدم باقات صيانة دورية تشمل مراجعة الإعدادات والتأكد من استقرار الاتصال بشكل مستمر." },
      },
      {
        "@type": "Question",
        "name": "هل تدعمون الشركات الصغيرة؟",
        "acceptedAnswer": { "@type": "Answer", "text": "نعم، ونجهز حلولاً قابلة للتوسع للمكاتب والشركات الصغيرة مع دعم فني سريع." },
      },
    ],
  };

  const offers = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "name": "حزم خدمة المقوي",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "فحص فقط", "description": "زيارة لتقييم المكان والاتصال مع تقرير توصية." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "تركيب ومتابعة", "description": "تركيب الحل، ضبط الإعدادات، ومتابعة ما بعد التركيب." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "صيانة سنوية", "description": "خطة صيانة مستمرة مع زيارات دورية وتحديثات." } },
    ],
  };

  const benefits = [
    "نتعامل مع مشاكل الإشارة من مصدرها بدل أن نكتفي بالحل المؤقت",
    "نرتب النظام بما يناسب المنزل أو المكتب الحقيقي وليس فقط المقتنيات",
    "نقدم متابعة بعد التركيب حتى يثبت العمل بشكل ممتاز",
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <JsonLd data={[service, faq, offers]} />

      <section className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="rounded-[32px] border border-emerald-100 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
            <ShieldCheck size={16} />
            خدمة تركيب وصيانة متكاملة
          </div>
          <h1 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl">
            نرتب الشبكة من البداية إلى النهاية
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            من الفحص الأولي إلى ضبط الأجهزة لاحقًا، نوفر لك خدمة تضمن ثبات الاتصال وسهولة الاستخدام في البيت أو المكتب.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="tel:96550266068" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white">
              <Phone size={18} />
              اطلب زيارة فنية
            </a>
            <a href="https://wa.me/96550266068" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 font-semibold text-emerald-700">
              <MessageCircle size={18} />
              تواصل بالواتساب
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-slate-50">
          <Image
            src="/sattech/internet/mobile-service-extend.jpg"
            alt="خدمة تركيب ومتابعة الشبكات المنزلية والمكتبية"
            width={900}
            height={520}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">ما الذي نقدمه؟</h2>
            <div className="mt-5 space-y-4">
              {benefits.map((item) => (
                <div key={item} className="flex items-start gap-2 rounded-2xl bg-slate-50 p-4">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" />
                  <p className="text-sm leading-7 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 text-emerald-700">
              <Wrench size={20} />
              <h2 className="text-2xl font-bold text-slate-900">باقاتنا</h2>
            </div>
            <div className="mt-5 space-y-3">
              {[
                { title: "فحص فقط", text: "تقييم شامل للموقع مع تقرير واضح قبل أي تركيب." },
                { title: "تركيب ومتابعة", text: "تنفيذ الحل مع ضبط نهائي ومتابعة أولية بعد التثبيت." },
                { title: "صيانة سنوية", text: "خدمة مستمرة تشمل مراجعة الإعدادات والتحديثات عند الحاجة." },
              ].map((pkg) => (
                <div key={pkg.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="font-semibold text-slate-900">{pkg.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{pkg.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">متى تحتاج هذه الخدمة؟</h2>
              <p className="mt-2 text-sm text-slate-600">عند وجود بطء في الاتصال، أو ضعف الإشارة، أو الحاجة إلى شبكة أكثر تنظيمًا.</p>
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
