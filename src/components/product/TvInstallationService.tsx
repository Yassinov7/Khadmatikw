import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Phone } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbJsonLd, PHONE_E164, serviceJsonLd } from "@/lib/seo";
import { TV_INSTALLATION_DESCRIPTION, TV_INSTALLATION_IMAGE } from "@/lib/tv-installation";
import type { Product } from "@/types";

export default function TvInstallationService({ product, path }: { product: Product; path: string }) {
  const phone = product.contact_info?.phone?.replace(/[^\d+]/g, "") || PHONE_E164;
  const whatsapp = product.contact_info?.whatsapp?.replace(/\D/g, "") || PHONE_E164.slice(1);
  const message = "السلام عليكم، أحتاج فني تركيب تلفزيون. المنطقة: …، مقاس الشاشة: … بوصة، نوع الحامل إن كان متوفراً: …";
  const price = product.on_sale && product.sale_price != null ? product.sale_price : product.price;

  return (
    <article dir="rtl" data-contact-service="tv-installation" className="mx-auto max-w-6xl py-5 text-stone-900 sm:py-9">
      <JsonLd data={[
        {
          ...serviceJsonLd({ name: product.name, description: TV_INSTALLATION_DESCRIPTION, path }),
          areaServed: { "@type": "Country", name: "الكويت" },
          image: absoluteUrl(TV_INSTALLATION_IMAGE),
        },
        breadcrumbJsonLd([{ name: "الرئيسية", path: "/" }, { name: "الخدمات", path: "/products" }, { name: product.name, path }]),
      ]} />
      <nav aria-label="مسار التنقل" className="mb-5 flex flex-wrap gap-2 text-sm text-stone-600">
        <Link href="/">الرئيسية</Link><span aria-hidden="true">/</span><Link href="/products">الخدمات</Link><span aria-hidden="true">/</span><span aria-current="page">{product.name}</span>
      </nav>
      <header className="grid overflow-hidden rounded-2xl bg-[#efe9dc] lg:grid-cols-2">
        <div className="self-center p-6 sm:p-10">
          <h1 className="text-4xl font-black leading-snug text-[#29382b] sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-lg leading-8">هل تريد تعليق الشاشة على الحائط في الصالة، أم تثبيتها على ستاند أرضي؟ إذا كنت تبحث عن فني تركيب تلفزيون في الكويت، أرسل مقاس الشاشة وصورة المكان لنراجع الحامل المناسب معك قبل تحديد الموعد.</p>
          {price != null && <p className="mt-3 font-bold">السعر في الكتالوج: {price} د.ك</p>}
          <div data-contact-placement="service-hero" className="mt-6 flex flex-wrap items-center gap-3">
            <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`} className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#304933] px-5 font-bold text-white"><MessageCircle size={18} aria-hidden="true" /> اسأل عن التركيب على واتساب</a>
            <a href={`tel:${phone}`} className="inline-flex min-h-12 items-center gap-2 rounded-lg px-2 font-bold underline underline-offset-4"><Phone size={17} aria-hidden="true" /> اتصال <bdi dir="ltr">{phone}</bdi></a>
          </div>
        </div>
        <div className="relative aspect-[3/2] lg:aspect-auto">
          <Image src={TV_INSTALLATION_IMAGE} alt="شاشة تلفزيون معلّقة على الجدار فوق خزانة منخفضة" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </header>
      <section className="border-b border-stone-200 py-9 sm:py-12">
        <h2 className="text-2xl font-black sm:text-3xl">أي حامل يناسب مكان الشاشة؟</h2>
        <div className="mt-6 grid gap-7 md:grid-cols-2">
          <div>
            <h3 className="font-bold text-[#425b43]">التعليق على الحائط</h3>
            <p className="mt-2 leading-8">إذا كانت الشاشة أمام جلسة واحدة، فقد يكفيك حامل ثابت. أما إذا كنت تشاهدها من جهتين، فاسأل عن حامل متحرك وعن المساحة التي يحتاجها خلف الشاشة. صوّر الجدار من الأمام بحيث يظهر موقع المقبس ومخرج سلك الرسيفر.</p>
          </div>
          <div>
            <h3 className="font-bold text-[#425b43]">الستاند الأرضي أو قاعدة الطاولة</h3>
            <p className="mt-2 leading-8">قس عرض الطاولة وعمقها، أو المساحة الأرضية المخصصة للستاند. إذا كان الحامل عندك، أرسل صورة الملصق الذي يوضح الوزن والمقاسات المدعومة مع رقم موديل التلفزيون. قد تختلف نقاط التثبيت بين شاشتين بالمقاس نفسه.</p>
          </div>
        </div>
      </section>
      <section className="grid gap-6 py-9 sm:py-12 md:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-2xl font-black">ما تكلفة تركيب التلفزيون؟</h2>
          <p className="mt-3 leading-8">للاستفسار عن السعر، وضّح هل لديك حامل أم تحتاج إلى واحد، وهل المطلوب تعليق شاشة جديدة أو نقل شاشة من مكانها. اسأل عن تكلفة الحامل وأعمال التمديد إن احتجتها، وما يشمله السعر قبل تأكيد الزيارة.</p>
        </div>
        <div className="rounded-xl bg-stone-100 p-6">
          <h2 className="text-xl font-bold">ماذا أرسل للفني قبل الموعد؟</h2>
          <ul className="mt-3 list-disc space-y-2 ps-5 leading-7">
            <li>المنطقة في الكويت ومكان الشاشة داخل البيت.</li>
            <li>مقاس الشاشة بالبوصة ورقم الموديل من الملصق الخلفي أو إعدادات التلفزيون.</li>
            <li>صورة لمكان التركيب وأخرى للحامل إن كان متوفراً. اذكر نوع الجدار إذا كنت تعرفه.</li>
          </ul>
        </div>
      </section>
      {(product.image_url || product.description) && <section aria-label="تفاصيل الكتالوج" className="mb-8 flex flex-wrap items-center gap-4 border-t border-stone-200 pt-5">
        {product.image_url && <Image src={product.image_url} alt={product.name} width={176} height={112} className="h-24 w-auto max-w-full object-contain" />}
        {product.description && <p className="whitespace-pre-line leading-7 text-stone-700">{product.description}</p>}
      </section>}
      <Link href="/satellite-service" className="inline-flex items-center gap-2 font-bold text-[#304933] underline underline-offset-4">تحتاج ضبط إشارة الرسيفر أو صيانة الستلايت؟ <ArrowLeft size={17} /></Link>
    </article>
  );
}
