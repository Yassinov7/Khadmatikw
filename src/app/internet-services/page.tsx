import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { serviceJsonLd } from "@/lib/seo";

export const metadata = {
  title: "خدمات الإنترنت – مقوي، أفضل اتصال، تركيب",
  description: "خدمات الإنترنت المنزلية: مقويات واي-فاي، أفضل باقات الإنترنت، تركيب وصيانة.",
};

export default function InternetServicesPage() {
  const services = [
    serviceJsonLd({ name: "مقوي واي-فاي", description: "تركيب مقويات الواي-فاي لتحسين التغطية.", path: "/internet-services/wifi-extender" }),
    serviceJsonLd({ name: "مقوي سيرفس", description: "تركيب وصيانة المقويات والشبكات المنزلية.", path: "/internet-services/maqwi-service" }),
    serviceJsonLd({ name: "أفضل إنترنت", description: "استشارات لاختيار أفضل باقة إنترنت.", path: "/internet-services/best-internet" }),
  ];

  return (
    <main className="min-h-screen p-8">
      <JsonLd data={services} />
      <h1 className="text-3xl font-bold mb-4">خدمات الإنترنت</h1>
      <p className="mb-6">نقدم خدمات تركيب ومساندة الإنترنت في الكويت: مقويات واي-فاي، نصائح لاختيار أفضل باقة، وتركيب احترافي.</p>

      <ul className="space-y-3">
        <li>
          <Link href="/internet-services/wifi-extender" className="text-blue-600 underline">WiFi Extender — مقوي واي-فاي</Link>
        </li>
        <li>
          <Link href="/internet-services/maqwi-service" className="text-blue-600 underline">مقوي سيرفس — خدمات تركيب</Link>
        </li>
        <li>
          <Link href="/internet-services/best-internet" className="text-blue-600 underline">Best Internet — أفضل باقات الإنترنت</Link>
        </li>
      </ul>
    </main>
  );
}
