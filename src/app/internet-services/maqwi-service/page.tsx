import { JsonLd } from "@/components/JsonLd";
import { serviceJsonLd } from "@/lib/seo";

export const metadata = {
  title: "مقوي سيرفس — تركيب وصيانة احترافية",
  description: "خدمة تركيب وصيانة مقويات وشبكات الواي-فاي مع دعم فني سريع وتحسين أداء الشبكة داخل المنزل أو المكتب.",
};

export default function MaqwiServicePage() {
  const service = serviceJsonLd({
    name: "مقوي سيرفس",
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
        "acceptedAnswer": { "@type": "Answer", "text": "يشمل الفحص قياس مستوى الإشارة في مواقع متعددة، تحديد مصادر التداخل، واقتراح أماكن مناسبة لتركيب المقويات أو نقاط الوصول." }
      },
      {
        "@type": "Question",
        "name": "هل تقدمون صيانة دورية؟",
        "acceptedAnswer": { "@type": "Answer", "text": "نعم؛ نقدم باقات صيانة دورية تشمل تحديثات البرامج، إعادة ضبط القنوات، والتحقق من الأداء عند الطلب أو بشكل مجدول." }
      },
      {
        "@type": "Question",
        "name": "هل تدعمون شبكات الشركات الصغيرة؟",
        "acceptedAnswer": { "@type": "Answer", "text": "نعم؛ نغطي المنازل والشركات الصغيرة بحلول قابلة للتوسع مع ضمان توافر عالي ودعم فني سريع." }
      }
    ]
  };

  const offers = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "name": "حزم خدمة المقوي (Service Packages)",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "فحص فقط", "description": "زيارتنا لتقييم المكان وقياس التغطية مع تقرير توصية." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "تركيب ومتابعة", "description": "تركيب المقويات، ضبط الشبكة، ومتابعة بعد التركيب." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "صيانة سنوية", "description": "خطة صيانة سنوية مع زيارات دورية وتحديثات." } }
    ]
  };

  return (
    <main className="min-h-screen p-8">
      <JsonLd data={[service, faq, offers]} />

      <h1 className="text-3xl font-bold mb-4">مقوي سيرفس — تركيب وصيانة شبكات الواي-فاي</h1>

      <p className="mb-4">خدمة متكاملة لتقييم الشبكة، تركيب المقويات أو نقاط الوصول، وضمان استقرار الإشارة مع حلول قابلة للتطوير للمنازل والمكاتب.</p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">خدماتنا</h2>
      <ul className="list-disc ml-6 mb-4">
        <li>تقييم شامل للموقع وتحديد مصادر التداخل.</li>
        <li>تركيب مقويات ونقاط وصول ومزامنة الشبكات.</li>
        <li>تحسين إعدادات الراوتر والجدار الناري إن لزم.</li>
        <li>خدمات ما بعد التركيب وضمان فني.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-2">باقات الصيانة والحماية</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border p-4 rounded">
          <h3 className="font-semibold">فحص فقط</h3>
          <p className="text-sm">زيارتنا لتقييم المكان وتقديم تقرير توصية دون تركيب.</p>
        </div>
        <div className="border p-4 rounded">
          <h3 className="font-semibold">تركيب ومتابعة</h3>
          <p className="text-sm">حل كامل مع تركيب، ضبط، والمتابعة بعد التسليم.</p>
        </div>
        <div className="border p-4 rounded">
          <h3 className="font-semibold">صيانة سنوية</h3>
          <p className="text-sm">خطة صيانة مع زيارات دورية وتحديث إعدادات الشبكة.</p>
        </div>
      </div>
    </main>
  );
}
