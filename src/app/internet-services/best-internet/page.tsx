import { JsonLd } from "@/components/JsonLd";
import { serviceJsonLd } from "@/lib/seo";

export const metadata = {
  title: "أفضل إنترنت منزلي — مقارنة باقات ونصائح",
  description: "دليل لاختيار أفضل باقة إنترنت المنزلي مع نصائح حول السرعات، الأجهزة، والخيارات الموفرة في الكويت.",
};

export default function BestInternetPage() {
  const service = serviceJsonLd({
    name: "أفضل إنترنت — مشورة وباقات",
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
        "acceptedAnswer": { "@type": "Answer", "text": "اعتمادًا على الاستخدام: للتصفح والبريد يكفي 10-20 Mbps، للبث بدقة 4K والألعاب قد تحتاج 100 Mbps أو أكثر. ضع بعين الاعتبار عدد الأجهزة المتصلة." }
      },
      {
        "@type": "Question",
        "name": "ما الفرق بين الألياف و5G للمنزل؟",
        "acceptedAnswer": { "@type": "Answer", "text": "الألياف عادةً توفر استقرار وسرعات أعلى للتحميل والرفع مع زمن استجابة منخفض، بينما 5G جيد للتوصيل السريع بدون كابل، لكنه قد يتأثر بتغطية الشبكة." }
      },
      {
        "@type": "Question",
        "name": "هل تقدمون توصية باقة ملائمة؟",
        "acceptedAnswer": { "@type": "Answer", "text": "نعم؛ بعد فحص احتياجاتك ومساحة المنزل وعدد المستخدمين، نوصي بباقات مناسبة مع إعداد الشبكة لتحقيق أفضل أداء." }
      }
    ]
  };

  const recommendations = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "name": "اقتراحات باقات الإنترنت",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "باقة أساسية", "description": "مناسبة للتصفح والبريد وسوشال ميديا لأسرة صغيرة." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "باقة وسيطة", "description": "مناسبة للبث بدقة عالية والألعاب لأسرة متوسطة الاستخدام." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "باقة احترافية", "description": "مناسبة للبث المتزامن، العمل من المنزل، واستضافة أجهزة متعددة." } }
    ]
  };

  return (
    <main className="min-h-screen p-8">
      <JsonLd data={[service, faq, recommendations]} />

      <h1 className="text-3xl font-bold mb-4">أفضل إنترنت منزلي — كيف تختار الباقة المناسبة</h1>

      <p className="mb-4">نساعدك على اختيار باقة الإنترنت الأنسب بناءً على احتياجاتك: مشاهدة فيديو، ألعاب، عمل عن بُعد، أو استخدام أجهزة ذكية متعددة.</p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">خطوات اختيار الباقة</h2>
      <ol className="list-decimal ml-6 mb-4">
        <li>حدد نوع الاستخدام وعدد الأجهزة المتصلة.</li>
        <li>اختر بين الألياف أو 5G أو DSL حسب التوفر في منطقتك.</li>
        <li>اضف هامشًا للسرعة لتجنب البطء أثناء الاستخدام الكثيف.</li>
        <li>فكر في راوتر جيد أو حزمة مع نقاط وصول لتحسين التغطية.</li>
      </ol>

      <h2 className="text-2xl font-semibold mt-6 mb-2">حزم مقترحة</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border p-4 rounded">
          <h3 className="font-semibold">باقة أساسية</h3>
          <p className="text-sm">مناسبة للتصفح والمستخدمين القلائل.</p>
        </div>
        <div className="border p-4 rounded">
          <h3 className="font-semibold">باقة وسيطة</h3>
          <p className="text-sm">مناسبة لعائلة تشاهد فيديو بدقة عالية وتستخدم عدة أجهزة.</p>
        </div>
        <div className="border p-4 rounded">
          <h3 className="font-semibold">باقة احترافية</h3>
          <p className="text-sm">مناسبة للعمل عن بُعد، بث متعدد، والألعاب الاحترافية.</p>
        </div>
      </div>
    </main>
  );
}
