import type { Metadata } from "next";
import SearchPageClient from "./SearchPageClient";

export const metadata: Metadata = {
  title: "البحث في الموقع | ستلايت الرجاء",
  description: "ابحث في المنتجات والعروض والمقالات المنشورة على موقع ستلايت الرجاء.",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return <SearchPageClient />;
}
