import { JsonLd } from "@/components/JsonLd";
import { serviceJsonLd } from "@/lib/seo";

export const metadata = {
  title: "مقوي واي-فاي — تركيب، تحسين وتغطية أفضل",
  description: "تركيب وصيانة مقويات الواي-فاي: حلول لتقليل المناطق الميتة، تحسين السرعة، وضبط الشبكة من قبل فنيين معتمدين.",
};

export default function WifiExtenderPage() {
  const service = serviceJsonLd({
    name: "مقوي واي-فاي (WiFi Extender)",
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
        "acceptedAnswer": { "@type": "Answer", "text": "مقوي الواي-فاي جهاز يعيد بث إشارة الراوتر لتوسيع التغطية. تحتاجه إذا كانت هناك أماكن في المنزل أو المكتب لا تصلها إشارة مستقرة." }
      },
      {
        "@type": "Question",
        "name": "هل سيؤثر المقوي على سرعة الإنترنت؟",
        "acceptedAnswer": { "@type": "Answer", "text": "المقوي يحسّن التغطية؛ ولكن السرعة القصوى تعتمد على باقة الإنترنت والراوتر. نوصي بنظام OneMesh أو نقاط وصول متماثلة للمساحات الكبيرة." }
      },
      {
        "@type": "Question",
        "name": "كم يستغرق التركيب؟",
        "acceptedAnswer": { "@type": "Answer", "text": "عادةً التركيب والفحص لا يتجاوزان ساعة واحدة للمنازل العادية. في الحالات المعقدة قد يحتاج الفني لزيارة إضافية." }
      }
    ]
  };

  const offers = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "name": "حزم تركيب مقوي الواي-فاي",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "حزمة Basic", "description": "فحص الموقع وتركيب مقوي لجهاز واحد مع اختبار الأداء." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "حزمة Pro", "description": "اختيار جهاز أعلى أداء، تركيب حتى نقطتين، وإعداد متقدم للراوتر." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "حزمة Business", "description": "حلول تغطية مدمجة، نقاط وصول متعددة، وضمان ودعم فني مستمر." } }
    ]
  };

  return (
    <main className="min-h-screen p-8">
      <JsonLd data={[service, faq, offers]} />

      <h1 className="text-3xl font-bold mb-4">مقوي واي-فاي — حل عملي لضعف الإشارة</h1>

      <p className="mb-4">نعالج مشاكل التغطية داخل المنزل والمكاتب عبر فحص احترافي، اختيار الأجهزة المناسبة، وتركيب مُحترف يضمن توزيع إشارة أفضل وتقليل نقاط الانقطاع.</p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">لماذا تختار خدماتنا؟</h2>
      <ul className="list-disc ml-6 mb-4">
        <li>فنيون معتمدون ويستخدمون أجهزة موثوقة ومجربة.</li>
        <li>فحص مجاني قبل التركيب لتحديد الحل الأمثل.</li>
        <li>ضبط متقدم للراوتر وتقليل التداخل (قنوات، قدرات تشفير).</li>
        <li>تجربة مستخدم محسّنة للألعاب والبث المباشر والعمل عن بُعد.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-2">كيف نعمل؟</h2>
      <ol className="list-decimal ml-6 mb-4">
        <li>استفسار سريع عبر واتساب أو هاتف لتحديد الموعد.</li>
        <li>زيارة الموقع وفحص التغطية والمساحة.</li>
        <li>اقتراح الأجهزة والحزمة المناسبة مع تقدير زمني.</li>
        <li>تركيب، ضبط، واختبار السرعات قبل التسليم.</li>
      </ol>

      <h2 className="text-2xl font-semibold mt-6 mb-2">حزمنا السريعة</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border p-4 rounded">
          <h3 className="font-semibold">حزمة Basic</h3>
          <p className="text-sm">فحص وتركيب مقوي لجهاز واحد + اختبار أداء.</p>
        </div>
        <div className="border p-4 rounded">
          <h3 className="font-semibold">حزمة Pro</h3>
          <p className="text-sm">تركيب حتى نقطتين، ضبط متقدم للراوتر، وتوصية بجهاز أفضل.</p>
        </div>
        <div className="border p-4 rounded">
          <h3 className="font-semibold">حزمة Business</h3>
          <p className="text-sm">حلول تغطية متقدمة مع نقاط وصول متعددة ودعم فني مستمر.</p>
        </div>
      </div>
    </main>
  );
}
