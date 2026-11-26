import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, MessageCircle, Phone, SatelliteDish, Tv, Wrench } from "lucide-react";
import { PageSeoSchemas } from "@/components/PageSeoSchemas";

const faqs = [
  {
    question: "كيف أطلب فني ستلايت في الكويت؟",
    answer: "تواصل معنا عبر الهاتف أو واتساب، واكتب المنطقة ووصف المشكلة. نتابع معك لتحديد الخدمة والخطوة التالية.",
  },
  {
    question: "هل تقدمون تركيب ستاند تلفزيون؟",
    answer: "يمكنك الاستفسار عن تركيب التلفزيون والستاند. أرسل مقاس الشاشة وصورة لمكان التركيب والمنطقة حتى نوضح التفاصيل.",
  },
  {
    question: "ماذا أرسل عند طلب تصليح ستلايت؟",
    answer: "اذكر المنطقة، ونوع الجهاز أو الطبق إن كنت تعرفه، وما يظهر من مشكلة في الإشارة أو القنوات.",
  },
  {
    question: "هل يمكنني الاستفسار عن الرسيفر وبرمجته؟",
    answer: "نعم، اذكر نوع الرسيفر والمطلوب، مثل التركيب أو الضبط أو البرمجة، وسنوجهك إلى الخدمة المناسبة.",
  },
];

export const metadata: Metadata = {
  title: "فني ستلايت الكويت | تركيب وصيانة ستلايت وشاشات",
  description:
    "تواصل مع فني ستلايت في الكويت لتركيب الستلايت وضبط الإشارة وصيانة الرسيفر وتركيب التلفزيون والستاند. أرسل المنطقة وتفاصيل الخدمة عبر واتساب.",
  keywords: [
    "فني تركيب تلفزيون",
    "تركيب ستاند تلفزيون هندي",
    "فني تركيب ستاند تلفزيون",
    "فني ستلايت",
    "صيانة ستلايت الكويت",
    "فني ستلايت",
    "فني ستلايت الكويت",
    "تركيب ستلايت الكويت",
    "تصليح ستلايت",
    "تركيب تلفزيون",
    "تركيب ستاند تلفزيون",
    "برمجة تلفزيون",
    "تركيب رسيفر",
  ],
  alternates: { canonical: "https://www.satellitealrajaa.com/satellite-service" },
  openGraph: {
    title: "فني ستلايت الكويت | ستلايت الرجاء",
    description: "خدمات تركيب وصيانة الستلايت والرسيفر والشاشات في الكويت.",
    url: "https://www.satellitealrajaa.com/satellite-service",
    type: "website",
    images: ["/satellite-service-og.jpg"],
  },
};

export default function SatelliteServicePage() {
  const message = encodeURIComponent("السلام عليكم، أحتاج فني ستلايت في الكويت. المنطقة: ");
  const whatsapp = "https://wa.me/96550266068?text=" + message;
  const services = [
    {
      icon: SatelliteDish,
      title: "تركيب وصيانة الستلايت",
      body: "تركيب الطبق وضبط اتجاهه، معالجة ضعف استقبال الإشارة، وفحص التوصيلات عند وجود تقطيع أو انقطاع.",
      terms: "فني ستلايت · تركيب ستلايت · تصليح ستلايت",
    },
    {
      icon: Tv,
      title: "تركيب تلفزيون وستاند",
      body: "استفسر عن تثبيت الشاشة والستاند في المكان الذي تختاره. أرسل مقاس الشاشة وصورة للموقع لتوضيح المطلوب.",
      terms: "تركيب تلفزيون · تركيب ستاند تلفزيون · فني تركيب تلفزيون",
    },
    {
      icon: Wrench,
      title: "تركيب وبرمجة الرسيفر",
      body: "مساعدة في توصيل الرسيفر وضبط الإعدادات والقنوات. اذكر نوع الجهاز وما تحتاجه عند التواصل.",
      terms: "تركيب رسيفر · برمجة تلفزيون · ضبط القنوات",
    },
  ];

  return (
    <>
      <PageSeoSchemas
        serviceName="فني ستلايت في الكويت"
        serviceDescription="تركيب وصيانة الستلايت والرسيفر، وضبط الإشارة، وتركيب التلفزيون والستاند في الكويت."
        path="/satellite-service"
        faqs={faqs}
      />
      <main className="mx-auto max-w-7xl pb-16 text-slate-900">
        <section className="relative grid min-h-[520px] items-center gap-8 overflow-hidden border-y border-[#e7ddcc] bg-[#f5f0e6] px-5 py-9 text-[#1d3338] sm:px-9 lg:grid-cols-[1fr_0.9fr] lg:px-14">
          <div className="pointer-events-none absolute -left-20 -top-16 h-72 w-72 rounded-full border border-amber-900/10" />
          <div>
            <p className="inline-flex border-b border-amber-700/30 pb-2 text-sm font-bold tracking-wide text-amber-800">ستلايت الرجاء / خدمات الستلايت</p>
            <h1 className="mt-5 max-w-xl text-4xl font-black leading-[1.4] sm:text-5xl">فني ستلايت في الكويت<span className="block text-teal-800">تركيب وصيانة وتلفزيون</span></h1>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-700 sm:text-lg">
              تحتاج تركيب ستلايت، تصليح الإشارة، تركيب تلفزيون أو برمجة رسيفر؟ أرسل لنا المنطقة ووصف الخدمة لنوضح لك الخطوة التالية.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-6 font-bold text-slate-950"><MessageCircle size={19} /> اطلب فني ستلايت عبر واتساب</a>
              <a href="tel:96550266068" className="inline-flex min-h-14 items-center justify-center gap-2 border-b-2 border-[#1d3338] px-5 font-bold text-[#1d3338]"><Phone size={18} /> اتصل 50266068</a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[500px] lg:py-5">
            <div className="absolute -inset-3 translate-x-3 translate-y-3 border border-amber-800/25" />
            <div className="relative aspect-[4/3] overflow-hidden bg-[#ded4c0]">
              <Image src="/sattech/hero-satellite.png" alt="طبق استقبال فضائي للستلايت" fill priority sizes="(max-width: 1024px) 90vw, 500px" className="object-cover" />
              <div className="absolute bottom-0 inset-x-0 bg-[#1d3338]/90 px-5 py-4 text-white">
                <p className="font-bold">تركيب · ضبط إشارة · صيانة</p>
                <p className="mt-1 text-sm text-slate-200">صف لنا المشكلة والمنطقة</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-18">
          <p className="text-sm font-bold text-teal-700">خدمات الستلايت والتلفزيون</p>
          <h2 className="mt-2 text-2xl font-black sm:text-3xl">اختر الخدمة التي تحتاجها</h2>
          <div className="mt-7 grid gap-4 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, body, terms }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-50 text-amber-700"><Icon size={24} /></span>
                <h3 className="mt-5 text-xl font-extrabold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{body}</p>
                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-6 text-slate-500">{terms}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-7 border-y border-slate-200 py-12 lg:grid-cols-[0.72fr_1.28fr] lg:py-16">
          <div>
            <p className="text-sm font-bold text-amber-800">اختَر الخدمة من وصف المشكلة</p>
            <h2 className="mt-2 text-3xl font-black leading-relaxed">تركيب ستلايت أو صيانة؟</h2>
            <p className="mt-4 leading-8 text-slate-600">
              عبارة فني ستلايت قد تعني تركيب طبق جديد، أو ضبط طبق موجود، أو فحص إشارة تختفي من بعض القنوات. اذكر ما تغيّر قبل ظهور المشكلة، مثل نقل الرسيفر أو تحريك الطبق أو تبديل الكيبل. هذه التفاصيل تختصر الاستفسار وتساعد في توجيهك للخدمة المناسبة.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="bg-[#edf5f4] p-6">
              <SatelliteDish className="text-teal-800" size={25} />
              <h3 className="mt-4 text-xl font-extrabold">ضعف إشارة أو انقطاع القنوات</h3>
              <p className="mt-3 leading-7 text-slate-600">
                إذا ظهرت رسالة لا توجد إشارة أو أصبحت الصورة تتقطع، أخبرنا هل المشكلة في كل القنوات أو بعضها، وهل تظهر على رسيفر واحد أم أكثر. يساعد وصف العطل فني الصيانة على فهم الحالة قبل الزيارة.
              </p>
            </article>
            <article className="bg-[#f5f0e6] p-6">
              <Tv className="text-amber-800" size={25} />
              <h3 className="mt-4 text-xl font-extrabold">فني تركيب تلفزيون وستاند</h3>
              <p className="mt-3 leading-7 text-slate-600">
                عند طلب تركيب تلفزيون أو ستاند تلفزيون، أرسل مقاس الشاشة وصورة للجدار أو مكان التثبيت، مع توضيح إن كان الستاند متوفراً. اسألنا عن نوع التركيب والخطوة المطلوبة قبل حجز الخدمة.
              </p>
            </article>
          </div>
        </section>

        <section className="grid gap-8 rounded-[2rem] bg-[#edf5f4] p-6 sm:p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold text-teal-800">طلب الخدمة</p>
            <h2 className="mt-2 text-3xl font-black leading-relaxed">معلومات بسيطة تساعدنا نبدأ</h2>
            <p className="mt-3 leading-8 text-slate-600">عند تواصلك، اذكر المنطقة ونوع الخدمة. إذا كان هناك عطل، صف ما يحدث ومتى بدأ. ولتركيب التلفزيون، أرسل مقاس الشاشة وصورة لمكان التثبيت.</p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-3">
            {[
              ["١", "حدد الخدمة", "ستلايت، شاشة أو رسيفر."],
              ["٢", "اذكر المنطقة", "وأرسل وصفاً مختصراً للمطلوب."],
              ["٣", "تواصل مباشرة", "نوضح لك المتابعة المناسبة."],
            ].map(([number, title, detail]) => (
              <li key={number} className="rounded-2xl bg-white p-5">
                <span className="text-sm font-bold text-teal-700">{number}</span>
                <h3 className="mt-4 font-extrabold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="py-14 sm:py-18">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-bold text-teal-700">أسئلة شائعة</p>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">قبل طلب فني ستلايت</h2>
              <p className="mt-4 leading-8 text-slate-600">تواصل معنا إذا كنت تبحث عن تركيب ستلايت أو صيانة أو تركيب تلفزيون في الكويت. نحتاج وصف الخدمة والمنطقة لمتابعة استفسارك.</p>
              <Link href="/contact" className="mt-5 inline-flex items-center gap-2 font-bold text-teal-800">طرق التواصل <ArrowLeft size={17} /></Link>
            </div>
            <div className="space-y-3">
              {faqs.map(({ question, answer }) => (
                <details key={question} className="group rounded-2xl border border-slate-200 bg-white p-5">
                  <summary className="cursor-pointer list-none font-bold">{question}<span className="float-left text-teal-700">＋</span></summary>
                  <p className="mt-3 leading-7 text-slate-600">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] bg-[#102b3a] px-6 py-10 text-center text-white sm:py-12">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-amber-300"><Check size={24} /></div>
          <h2 className="mt-4 text-2xl font-black sm:text-3xl">جاهز تطلب فني ستلايت؟</h2>
          <p className="mt-3 text-slate-200">أرسل المنطقة ونوع الخدمة، أو اتصل بنا مباشرة.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 font-bold text-slate-950"><MessageCircle size={18} /> واتساب</a>
            <a href="tel:96550266068" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-5 font-bold text-white"><Phone size={18} /> 50266068</a>
          </div>
        </section>
      </main>
    </>
  );
}
