import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, MessageCircle, Phone, ShieldCheck, Sparkles, Wifi } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { serviceJsonLd } from "@/lib/seo";

export const metadata = {
  title: "خدمات الإنترنت | مقوي Wi‑Fi | أفضل باقات | تركيب احترافي",
  description: "حلول إنترنت منزلية ومكاتب: مقوي Wi‑Fi، تثبيت احترافي، ونصائح لاختيار أفضل باقة تناسبك في الكويت.",
};

const services = [
  {
    title: "مقوي Wi‑Fi",
    text: "نقلل نقاط ضعف الإشارة داخل البيت أو المكتب ونرتب الحل بحسب المساحة وعدد الأجهزة.",
    href: "/internet-services/wifi-extender",
    icon: Wifi,
  },
  {
    title: "خدمة تركيب ومتابعة",
    text: "نراجع الشبكة بالكامل ونضبط الإعدادات حتى تصبح السرعة والاتصال أكثر استقراراً.",
    href: "/internet-services/maqwi-service",
    icon: ShieldCheck,
  },
  {
    title: "أفضل إنترنت",
    text: "نساعدك على اختيار الباقة الأنسب حسب الاستخدام، عدد المستخدمين، والسرعة المطلوبة.",
    href: "/internet-services/best-internet",
    icon: Sparkles,
  },
];

const steps = [
  "نبدأ بفحص مكان التثبيت وعدد الأجهزة المتصلة",
  "نختار الحل الأنسب بين مقوي، راوتر، أو تحسين الشبكة",
  "نضع الإعدادات المثالية ونراجع السرعة والاستقرار",
  "نوفر لك دعمًا مباشرًا بعد التركيب",
];

const reasons = [
  "حلول مخصصة حسب مساحة المكان ونوع الاستخدام",
  "فريق عمل يركز على السرعة والاستقرار وليس فقط التوصيل",
  "دعم مستمر بعد التركيب في حال ظهرت أي مشكلة",
];

export default function InternetServicesPage() {
  const structuredServices = services.map((service) =>
    serviceJsonLd({
      name: service.title,
      description: service.text,
      path: service.href,
    })
  );

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#f9fffe_0%,_#eefaf7_45%,_#f7fbf9_100%)] text-slate-800">
      <JsonLd data={structuredServices} />
      <section className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="rounded-[32px] border border-emerald-100 bg-white/90 p-6 shadow-[0_20px_70px_-25px_rgba(16,185,129,0.25)] sm:p-8 lg:p-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
            <Sparkles size={16} />
            خدمات إنترنت حديثة ومريحة
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <h1 className="text-3xl font-black leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
                نوفر لك اتصالاً أسرع، أكثر ثباتًا، وأقل تعقيدًا
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-slate-600">
                من تحسين تغطية Wi‑Fi إلى اختيار الباقة المناسبة، نرتب لك تجربة إنترنت مناسبة للبيت أو المكتب دون عناء.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="tel:96550266068"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-800"
                >
                  <Phone size={18} />
                  اتصل بنا
                </a>
                <a
                  href="https://wa.me/96550266068"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 font-semibold text-emerald-700 transition hover:bg-emerald-100"
                >
                  <MessageCircle size={18} />
                  واتساب مباشر
                </a>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[24px] border border-slate-100 bg-slate-50 p-6">
                <h2 className="text-xl font-bold text-slate-900">ماذا تشمل الخدمة؟</h2>
                <ul className="mt-4 space-y-3">
                  {steps.map((step) => (
                    <li key={step} className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-slate-50">
                <Image
                  src="/sattech/internet/internet-illusion1.jpg"
                  alt="خدمات الإنترنت وتحسين التغطية"
                  width={720}
                  height={520}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <section className="grid gap-6 md:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.title}
                href={service.href}
                className="group rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <Icon size={22} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{service.text}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
                  اقرأ المزيد
                  <ArrowLeft size={16} className="transition group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </section>

        <section className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">لماذا تختارنا؟</h2>
              <div className="mt-5 space-y-4">
                {reasons.map((reason) => (
                  <div key={reason} className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm leading-7 text-slate-600">{reason}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[24px] border border-emerald-100 bg-emerald-50 p-6">
              <h3 className="text-xl font-bold text-slate-900">خدمة مريحة من أول اتصال</h3>
              <p className="mt-3 text-sm leading-8 text-slate-700">
                نبدأ بالاستشارة السريعة ثم نرتب الحل المناسب لك وفق احتياج البيت أو المكتب. كل خطوة واضحة ومباشرة حتى لا تضطر للبحث عن المعلومة وحدك.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-emerald-700">
                <CheckCircle2 size={16} />
                خدمة احترافية ومخصصة
              </div>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
