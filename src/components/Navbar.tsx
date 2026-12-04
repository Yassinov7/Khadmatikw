"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  BookOpen,
  ChevronDown,
  CircleHelp,
  Home,
  Layers3,
  Menu,
  MessageCircle,
  Phone,
  RadioTower,
  Search,
  ShieldCheck,
  Sparkles,
  Tv,
  X,
} from "lucide-react";
import { SearchComponent } from "./SearchComponent";
import { TV_INSTALLATION_PATH } from "@/lib/tv-installation";

type MenuId = "services" | "iptv" | "guides";
type NavItem = { label: string; href: string; description?: string };
type MenuGroup = { id: MenuId; label: string; icon: typeof Layers3; items: NavItem[] };

const primaryLinks = [
  { label: "الرئيسية", href: "/", icon: Home },
  { label: "المنتجات", href: "/products", icon: Layers3 },
  { label: "العروض", href: "/offers", icon: Sparkles },
  { label: "المدونة", href: "/blog", icon: BookOpen },
];

type DesktopEntry = { type: "link"; href: string } | { type: "menu"; id: MenuId };
const desktopOrder: DesktopEntry[] = [
  { type: "link", href: "/" },
  { type: "menu", id: "services" },
  { type: "menu", id: "iptv" },
  { type: "link", href: "/products" },
  { type: "link", href: "/offers" },
  { type: "link", href: "/blog" },
  { type: "menu", id: "guides" },
];

const menuGroups: MenuGroup[] = [
  {
    id: "services",
    label: "الخدمات الفنية",
    icon: RadioTower,
    items: [
      { label: "الستلايت والرسيفر", href: "/satellite-service", description: "تركيب وضبط الإشارة والصيانة" },
      { label: "تركيب التلفزيون والستاند", href: TV_INSTALLATION_PATH, description: "تجهيز مكان الشاشة وتثبيتها" },
      { label: "الإنترنت والواي فاي", href: "/internet-services", description: "فحص الشبكة وتحسين التغطية" },
      { label: "كاميرات المراقبة", href: "/camera-service", description: "تخطيط نقاط الرؤية والتركيب" },
      { label: "الإنتركم", href: "/intercom-service", description: "تركيب النظام وتشخيص الأعطال" },
      { label: "خدمات إضافية", href: "/additional-services", description: "طلبات فنية وتقنية أخرى" },
    ],
  },
  {
    id: "iptv",
    label: "IPTV والأجهزة",
    icon: Tv,
    items: [
      { label: "اشتراك سبايدر", href: "/iptv/spider", description: "التفعيل والتجديد والدعم" },
      { label: "رسيفر الجني", href: "/iptv/genie", description: "الموديل والإعداد والتوافق" },
      { label: "اشتراك برلين", href: "/iptv/berlin", description: "الباقات وطريقة التشغيل" },
      { label: "فلاش 4K", href: "/iptv/flash-4k", description: "التوافق والدقة والإعداد" },
      { label: "كرة القدم والدوريات", href: "/football", description: "صفحات المشاهدة والمنافسات" },
    ],
  },
  {
    id: "guides",
    label: "المزيد",
    icon: CircleHelp,
    items: [
      { label: "من نحن", href: "/who-is-alrajaa", description: "تعرف إلى ستلايت الرجاء" },
      { label: "الأسئلة الشائعة", href: "/faq", description: "إجابات قبل طلب الخدمة" },
      { label: "تصميم وتطوير الويب", href: "/web-development-service", description: "خدمات المواقع والحلول الرقمية" },
      { label: "حلول برمجية", href: "/software-solutions", description: "أنظمة وبرمجيات حسب الاحتياج" },
    ],
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [desktopMenu, setDesktopMenu] = useState<MenuId | null>(null);
  const [mobileMenu, setMobileMenu] = useState<MenuId | null>("services");
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));
  const groupActive = (group: MenuGroup) => group.items.some((item) => isActive(item.href));
  const closeDrawer = () => setDrawerOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
    setDesktopMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("drawer-open", drawerOpen);
    if (!drawerOpen) return;

    const drawer = drawerRef.current;
    const focusable = () => drawer?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])');
    window.setTimeout(() => focusable()?.[0]?.focus(), 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDrawer();
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setDesktopMenu(null);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header ref={headerRef} id="site-header" className={`sticky top-0 z-[1000] border-b transition-all duration-300 ${scrolled ? "border-slate-200/90 bg-white/95 shadow-[0_12px_35px_-24px_rgba(15,23,42,.55)] backdrop-blur-xl" : "border-transparent bg-white/90 backdrop-blur-md"}`}>
      <div className="hidden bg-gradient-to-l from-[#0c2430] via-[#102b3a] to-[#14495a] text-white xl:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 text-xs">
          <p className="flex items-center gap-2 text-slate-200"><ShieldCheck size={14} className="text-amber-300" /> خدمات فنية وتقنية داخل الكويت</p>
          <div className="flex items-center gap-5">
            <a href="tel:+96550266068" className="inline-flex items-center gap-2 transition hover:text-amber-300"><Phone size={13} /> <bdi dir="ltr">+965 50266068</bdi></a>
            <a href="https://wa.me/96550266068" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-emerald-300"><MessageCircle size={13} /> واتساب</a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-5 px-4 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="ستلايت الرجاء - الرئيسية">
          <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition group-hover:-translate-y-0.5 group-hover:shadow-md">
            <Image src="/logo.png" alt="" width={38} height={38} priority className="rounded-xl" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block whitespace-nowrap text-[15px] font-black text-[#102b3a] sm:text-base">ستلايت الرجاء</span>
            <span className="mt-1 hidden whitespace-nowrap text-[11px] text-slate-500 sm:block">خدمات فنية وتقنية في الكويت</span>
          </span>
        </Link>

        <div className="hidden h-full min-w-0 flex-1 items-center justify-end gap-2 xl:flex">
          <nav aria-label="التنقل الرئيسي" className="flex h-full items-stretch">
            {desktopOrder.map((entry) => {
              if (entry.type === "link") {
                const link = primaryLinks.find((item) => item.href === entry.href)!;
                if (link.href === "/blog") {
                  return <span key={link.href} className="flex items-center px-1.5"><Link href={link.href} aria-current={isActive(link.href) ? "page" : undefined} className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 text-sm font-extrabold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${isActive(link.href) ? "border-amber-500 bg-amber-500 text-[#102b3a]" : "border-amber-300 bg-amber-50 text-amber-900 hover:border-amber-400 hover:bg-amber-100"}`}><BookOpen size={15} />{link.label}</Link></span>;
                }
                return <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? "page" : undefined} className={`header-link ${isActive(link.href) ? "header-link-active" : ""}`}>{link.label}</Link>;
              }
              const group = menuGroups.find((item) => item.id === entry.id)!;
              return <button key={group.id} type="button" onClick={() => setDesktopMenu((current) => current === group.id ? null : group.id)} className={`header-link ${groupActive(group) || desktopMenu === group.id ? "header-link-active" : ""}`} aria-expanded={desktopMenu === group.id} aria-controls={`desktop-menu-${group.id}`}>{group.label}<ChevronDown size={14} className={`transition ${desktopMenu === group.id ? "rotate-180" : ""}`} /></button>;
            })}
          </nav>
          <button type="button" onClick={() => setSearchOpen((current) => !current)} className="header-icon-button" aria-expanded={searchOpen} aria-label={searchOpen ? "إغلاق البحث" : "فتح البحث"}>{searchOpen ? <X size={19} /> : <Search size={19} />}</button>
          <Link href="/contact" className="ms-1 inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-[#102b3a] px-4 text-sm font-bold text-white shadow-sm ring-1 ring-[#102b3a] transition hover:bg-[#174556] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"><MessageCircle size={16} className="text-amber-300" /> تواصل معنا</Link>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <a href="tel:+96550266068" className="header-icon-button" aria-label="اتصل بنا"><Phone size={19} /></a>
          <button type="button" onClick={() => setSearchOpen((current) => !current)} className="header-icon-button" aria-expanded={searchOpen} aria-label={searchOpen ? "إغلاق البحث" : "فتح البحث"}>{searchOpen ? <X size={19} /> : <Search size={19} />}</button>
          <button ref={menuButtonRef} type="button" onClick={() => setDrawerOpen(true)} className="header-icon-button bg-[#102b3a] text-white hover:bg-[#174556]" aria-expanded={drawerOpen} aria-label="فتح القائمة"><Menu size={21} /></button>
        </div>
      </div>

      {desktopMenu && <div id={`desktop-menu-${desktopMenu}`} className="absolute inset-x-0 top-full hidden border-t-2 border-amber-400 bg-white/98 shadow-[0_24px_45px_-28px_rgba(15,23,42,.45)] backdrop-blur-xl xl:block">
        <div className="mx-auto grid max-w-7xl gap-3 px-6 py-5 sm:grid-cols-2 lg:grid-cols-3">
          {menuGroups.find((group) => group.id === desktopMenu)?.items.map((item) => <Link key={item.href} href={item.href} onClick={() => setDesktopMenu(null)} className={`group rounded-2xl border p-4 transition ${isActive(item.href) ? "border-teal-600 bg-teal-50" : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-sm"}`}><span className="font-bold text-slate-900 group-hover:text-teal-800">{item.label}</span>{item.description && <span className="mt-1 block text-xs leading-6 text-slate-500">{item.description}</span>}</Link>)}
        </div>
      </div>}

      {searchOpen && <div className="border-t border-slate-200 bg-[#f7f9f8]">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-4 sm:px-6"><div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm"><SearchComponent /></div><button type="button" onClick={() => setSearchOpen(false)} className="header-icon-button shrink-0" aria-label="إغلاق البحث"><X size={19} /></button></div>
      </div>}

      {drawerOpen && typeof document !== "undefined" && createPortal(<>
        <button type="button" className="drawer-backdrop" onClick={closeDrawer} aria-label="إغلاق القائمة" />
        <aside ref={drawerRef} className="drawer-panel" role="dialog" aria-modal="true" aria-label="قائمة الموقع">
          <div className="border-b border-slate-200 bg-[#102b3a] px-5 pb-5 pt-[max(1.25rem,env(safe-area-inset-top))] text-white">
            <div className="flex items-center justify-between gap-4">
              <Link href="/" onClick={closeDrawer} className="flex min-w-0 items-center gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white"><Image src="/logo.png" alt="" width={36} height={36} className="rounded-xl" /></span><span><span className="block font-black">ستلايت الرجاء</span><span className="mt-1 block text-[11px] text-slate-300">خدمات فنية وتقنية في الكويت</span></span></Link>
              <button type="button" onClick={closeDrawer} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/10 transition hover:bg-white/20" aria-label="إغلاق القائمة"><X size={22} /></button>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2" data-contact-placement="mobile-menu">
              <a href="https://wa.me/96550266068" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-3 text-sm font-bold text-slate-950"><MessageCircle size={16} /> واتساب</a>
              <a href="tel:+96550266068" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/20 px-3 text-sm font-bold"><Phone size={16} /> اتصال</a>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-5">
            <nav aria-label="التنقل عبر الهاتف">
              <div className="grid grid-cols-2 gap-2">
                {primaryLinks.map((link) => <Link key={link.href} href={link.href} onClick={closeDrawer} className={`flex min-h-12 items-center gap-2 rounded-xl border px-3 text-sm font-bold transition ${isActive(link.href) ? "border-teal-600 bg-teal-50 text-teal-900" : link.href === "/blog" ? "border-amber-300 bg-amber-50 text-amber-900" : "border-slate-200 bg-white text-slate-700"}`}><link.icon size={17} />{link.label}</Link>)}
              </div>

              <div className="mt-5 space-y-2">
                {menuGroups.map((group) => <section key={group.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <button type="button" onClick={() => setMobileMenu((current) => current === group.id ? null : group.id)} className="flex min-h-14 w-full items-center justify-between gap-3 px-4 text-right font-bold text-slate-900" aria-expanded={mobileMenu === group.id}><span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-100 text-teal-800"><group.icon size={18} /></span>{group.label}</span><ChevronDown size={18} className={`transition ${mobileMenu === group.id ? "rotate-180" : ""}`} /></button>
                  {mobileMenu === group.id && <div className="border-t border-slate-100 p-2">{group.items.map((item) => <Link key={item.href} href={item.href} onClick={closeDrawer} className={`block rounded-xl px-3 py-3 transition ${isActive(item.href) ? "bg-teal-50 text-teal-900" : "text-slate-700 hover:bg-slate-50"}`}><span className="block text-sm font-bold">{item.label}</span>{item.description && <span className="mt-1 block text-[11px] leading-5 text-slate-500">{item.description}</span>}</Link>)}</div>}
                </section>)}
              </div>
            </nav>
          </div>

          <div className="safe-bottom border-t border-slate-200 bg-slate-50 p-4">
            <p className="text-center text-xs text-slate-500">تحتاج مساعدة في اختيار الخدمة؟</p>
            <Link href="/contact" onClick={closeDrawer} className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#102b3a] px-4 text-sm font-bold text-white"><MessageCircle size={17} /> افتح صفحة التواصل</Link>
          </div>
        </aside>
      </>, document.body)}
    </header>
  );
}
