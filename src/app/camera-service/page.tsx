import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Camera, MessageCircle, Phone, ScanEye, ShieldCheck, Wrench } from "lucide-react";
import { PageSeoSchemas } from "@/components/PageSeoSchemas";
import { buildPageMetadata } from "@/lib/seo";

const faqs = [
  {
    question: "كيف أطلب تركيب كاميرات مراقبة في الكويت؟",
    answer: "أرسل المنطقة ونوع الموقع، مثل منزل أو مكتب أو محل، مع وصف المداخل والمساحات التي تريد مراقبتها. نتابع معك لتوضيح متطلبات الخدمة.",
  },
  {
    question: "ما المعلومات التي أجهزها قبل تركيب كاميرا؟",
    answer: "حدد المكان الداخلي أو الخارجي، وعدد المواقع التي ترغب في تغطيتها، وأي نقاط تحتاج رؤية أو متابعة. هذه المعلومات تساعد على مناقشة نطاق العمل.",
  },
  {
    question: "هل يمكن الاستفسار عن كاميرات IP؟",
    answer: "يمكنك ذكر رغبتك في كاميرات IP عند التواصل، مع وصف الموقع وطريقة المتابعة التي تناسبك، لنوضح الخيارات المتاحة.",
  },
  {
    question: "هل تقدمون صيانة للكاميرات؟",
    answer: "صف العطل، مثل انقطاع الصورة أو مشكلة في الاتصال أو التسجيل، وأرسل نوع النظام إن كنت تعرفه. سنوضح لك كيفية متابعة طلب الصيانة.",
  },
];

const description =
  "استفسر عن تركيب كاميرات مراقبة في الكويت للمنازل والمكاتب. أرسل نوع الموقع والمداخل والمساحات المطلوبة، أو صف عطل النظام لطلب الصيانة.";

export const metadata: Metadata = buildPageMetadata({
  title: "تركيب كاميرات مراقبة في الكويت | فني كاميرات",
  description,
  path: "/camera-service",
  keywords: [
    "تركيب كاميرات مراقبة",
    "تركيب كاميرات مراقبة الكويت",
    "فني كاميرات",
    "فني كاميرات مراقبة",
    "كاميرات مراقبة للمنازل",
    "كاميرات IP",
    "صيانة كاميرات مراقبة",
  ],
  ogImage: "/camera-service-og.jpg",
});

export default function CameraServicePage() {
  const message = encodeURIComponent("السلام عليكم، أود الاستفسار عن تركيب كاميرات مراقبة. نوع الموقع والمنطقة: ");
  const whatsapp = "https://wa.me/96550266068?text=" + message;
  return (
    <>
      <PageSeoSchemas
        serviceName="تركيب كاميرات مراقبة في الكويت"
        serviceDescription={description}
        path="/camera-service"
        faqs={faqs}
      />
      <main data-contact-service="camera-service" className="mx-auto max-w-7xl pb-16 text-slate-900">
        <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 px-5 py-4 text-sm text-slate-600 sm:px-9 lg:px-14">
          <Link href="/" className="font-semibold text-amber-900 underline-offset-4 hover:underline focus-visible:underline">الرئيسية</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">كاميرات المراقبة</span>
        </nav>
        <section className="grid overflow-hidden bg-[#202a2d] text-white lg:min-h-[550px] lg:grid-cols-[0.92fr_1.08fr]">
          <div className="relative order-2 min-h-[280px] sm:min-h-[420px] lg:order-1">
            <Image src="/sattech/hero-camera.png" alt="تركيب كاميرا مراقبة للموقع" fill priority sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#202a2d]/70 via-transparent to-transparent" />
            <p className="absolute bottom-5 right-5 rounded-lg bg-black/65 px-4 py-2 text-sm text-white">كاميرات للمداخل والمساحات المهمة</p>
          </div>
          <div className="order-1 flex flex-col justify-center px-6 py-10 sm:px-10 lg:order-2 lg:px-14">
            <div className="flex items-center gap-3 text-amber-300"><Camera size={22} /><span className="text-sm font-bold tracking-wide">أنظمة كاميرات مراقبة في الكويت</span></div>
            <h1 className="mt-5 text-4xl font-black leading-[1.4] sm:text-5xl">تركيب كاميرات مراقبة<span className="block text-amber-300">حسب احتياج موقعك</span></h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-200">
              لمنزلك أو مكتبك أو محلك، يبدأ اختيار كاميرات المراقبة من معرفة المداخل والمساحات التي تريد متابعتها. شاركنا نوع الموقع وما تحتاج رؤيته، لنناقش عدد النقاط ونوع النظام وخيارات التركيب المتاحة.
            </p>
            <div data-contact-placement="service-hero" className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 bg-amber-300 px-6 font-bold text-slate-950 transition hover:bg-amber-200"><MessageCircle size={19} /> استفسر عن تركيب الكاميرات</a>
              <a href="tel:96550266068" className="inline-flex min-h-14 items-center justify-center gap-2 border border-white/25 px-6 font-bold text-white"><Phone size={18} /> 50266068</a>
            </div>
          </div>
        </section>

        <section className="grid gap-10 py-14 sm:py-18 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold text-amber-800">اختيار مدروس</p>
            <h2 className="mt-2 text-3xl font-black leading-relaxed">تغطية مناسبة تبدأ من معرفة نقاط الرؤية</h2>
            <p className="mt-4 leading-8 text-slate-600">
              لا يعتمد طلب تركيب كاميرات مراقبة على عدد الكاميرات فقط. تختلف احتياجات مدخل المنزل عن ممر المكتب أو واجهة المحل. وضوح نقطة التثبيت، ظروف الإضاءة، مسار التوصيل، وطريقة مشاهدة التسجيل كلها تفاصيل مفيدة قبل تحديد النظام.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              عندما تتواصل مع فني كاميرات، جهّز وصفاً مختصراً للموقع، الأماكن التي تريد مراقبتها، وهل تفضل متابعة النظام من شاشة أو هاتف. تساعد هذه المعلومات على توجيه استفسارك حول كاميرات المراقبة أو كاميرات IP أو صيانة نظام موجود.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { icon: ScanEye, title: "تحديد مجال الرؤية", text: "حدد المداخل والممرات والزوايا التي تحتاج متابعة، لتوضيح متطلبات كل نقطة." },
              { icon: ShieldCheck, title: "اختيار النظام", text: "ناقش نوع الكاميرات والتسجيل وطريقة الوصول إلى المشاهدة بما يلائم موقعك." },
              { icon: Wrench, title: "تخطيط التركيب", text: "اذكر مواقع الكهرباء ومسار الكابلات إن كانت معروفة لتجهيز استفسار أوضح." },
              { icon: Camera, title: "الصيانة والدعم", text: "صف المشكلة الحالية، مثل انقطاع الصورة أو تعذر الاتصال أو التسجيل." },
            ].map(({ icon: Icon, title, text }) => <article key={title} className="border border-slate-200 bg-white p-5 shadow-sm">
              <Icon className="text-amber-700" size={24} />
              <h3 className="mt-4 font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
            </article>)}
          </div>
        </section>

        <section className="grid gap-8 bg-[#f2f0e9] p-6 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-bold text-amber-800">كيف نبدأ الاستفسار؟</p>
            <h2 className="mt-2 text-3xl font-black">جهّز وصفاً بسيطاً للموقع</h2>
            <p className="mt-4 leading-8 text-slate-600">تفاصيل الموقع تساعدنا على فهم طلب تركيب كاميرات المراقبة قبل مناقشة النظام المناسب.</p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-3">
            {[
              ["١", "نوع الموقع", "منزل، مكتب أو محل."],
              ["٢", "المناطق المطلوبة", "المداخل والمساحات التي تهمك."],
              ["٣", "طريقة المتابعة", "شاشة أو هاتف أو نظام موجود."],
            ].map(([number, title, text]) => <li key={number} className="bg-white p-5">
              <span className="text-sm font-bold text-amber-800">{number}</span>
              <h3 className="mt-4 font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </li>)}
          </ol>
        </section>

        <section className="grid gap-8 py-14 sm:py-18 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-sm font-bold text-amber-800">إجابات سريعة</p>
            <h2 className="mt-2 text-3xl font-black">أسئلة عن كاميرات المراقبة</h2>
            <p className="mt-4 leading-8 text-slate-600">
              سواء كنت تبحث عن تركيب كاميرات مراقبة للمنزل أو تريد فني كاميرات لمكتب أو محل، ابدأ بوصف المكان والهدف من النظام. إذا كان لديك نظام قائم، أرسل نوع العطل لتحديد طلب الصيانة.
            </p>
            <Link href="/contact" className="mt-5 inline-flex items-center gap-2 font-bold text-amber-900">طرق التواصل <ArrowLeft size={17} /></Link>
          </div>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map(({ question, answer }) => <details key={question} className="py-4">
              <summary className="cursor-pointer list-none font-bold">{question}<span className="float-left text-amber-800">＋</span></summary>
              <p className="mt-3 leading-7 text-slate-600">{answer}</p>
            </details>)}
          </div>
        </section>

        <section data-contact-placement="service-final-cta" className="flex flex-col justify-between gap-5 bg-[#202a2d] p-6 text-white sm:flex-row sm:items-center sm:p-9">
          <div><h2 className="text-2xl font-black">تحتاج فني كاميرات في الكويت؟</h2><p className="mt-2 text-slate-300">أرسل نوع الموقع والمساحات المطلوبة ونساعدك في متابعة الاستفسار.</p></div>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 bg-amber-300 px-5 font-bold text-slate-950"><MessageCircle size={18} /> راسلنا على واتساب</a>
        </section>
      </main>
    </>
  );
}
