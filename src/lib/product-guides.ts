import { iptvLandingFor } from "@/lib/seo";

export type GuideLink = { label: string; href: string; note: string };
export type ProductGuide = {
  kind: "iptv" | "satellite" | "camera" | "receiver" | "support" | "general";
  needsTitle: string;
  needs: string[];
  steps: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
  links: GuideLink[];
  landing?: GuideLink;
};

const LANDING_LABELS: Record<string, GuideLink> = {
  "/iptv/spider": { label: "دليل اشتراك سبايدر", href: "/iptv/spider", note: "التوافق والتفعيل والتجديد والدعم" },
  "/iptv/berlin": { label: "دليل اشتراك برلين", href: "/iptv/berlin", note: "الباقات والإعداد والدعم" },
  "/iptv/flash-4k": { label: "دليل اشتراك فلاش 4K", href: "/iptv/flash-4k", note: "الشاشة والدقة والتفعيل" },
};

const COMMON_STEPS = [
  { title: "أرسل التفاصيل", body: "اكتب المنتج أو الخدمة المطلوبة والمنطقة، وأرفق صورة للجهاز أو المكان إن وجدت." },
  { title: "أكّد التفاصيل كتابةً", body: "اطلب تأكيد التوفر والمدة أو موعد الزيارة وأي رسوم قبل الموافقة." },
  { title: "التنفيذ والمتابعة", body: "بعد الاتفاق يُنفَّذ الطلب ويمكنك التواصل للدعم عند ظهور أي ملاحظة." },
];

const BY_KIND: Record<ProductGuide["kind"], Omit<ProductGuide, "kind" | "landing" | "links"> & { links: GuideLink[] }> = {
  iptv: {
    needsTitle: "ما تحتاجه قبل طلب اشتراك IPTV",
    needs: ["نوع الجهاز ونظامه: شاشة ذكية أو Android TV أو رسيفر أو هاتف.", "هل الطلب اشتراك جديد أم تجديد اشتراك قائم.", "اتصال إنترنت مستقر على الجهاز نفسه، ويفضَّل كيبل شبكة أو واي فاي قريب من الراوتر.", "مدة الباقة والمحتوى الذي يهمك لتأكيدهما كتابةً قبل الدفع."],
    steps: COMMON_STEPS,
    faqs: [
      { question: "كيف أعرف أن الاشتراك يعمل على جهازي؟", answer: "أرسل نوع الجهاز والموديل ونظام التشغيل. يجب تأكيد التوافق وطريقة التشغيل قبل الشراء لأن اسم الشاشة وحده لا يكفي." },
      { question: "هل يوجد ضمان بعدم التقطيع؟", answer: "لا يمكن ضمان ذلك بعبارة عامة؛ جودة المشاهدة تتأثر بالخدمة والجهاز والتطبيق وسرعة الإنترنت. صف المشكلة إن ظهرت لنوجّهك لخطوات الفحص." },
      { question: "هل تتغير المدة والمحتوى؟", answer: "قد تتغير التفاصيل، لذلك اطلب تأكيد المدة والمحتوى والسعر الحالي كتابةً وقت الطلب." },
    ],
    links: [
      { label: "مقالات وأدلة IPTV", href: "/blog", note: "الفروق والتطبيقات والإعداد" },
      { label: "الأسئلة الشائعة", href: "/faq", note: "إجابات قبل الطلب" },
    ],
  },
  satellite: {
    needsTitle: "ما تحتاجه قبل طلب خدمة الستلايت",
    needs: ["المنطقة، ونوع المبنى (بيت أو عمارة).", "عدد الغرف أو نقاط التلفزيون المطلوب توصيلها.", "نوع الرسيفر والطبق إن كانا موجودين، وصورة لمكان الطبق.", "وصف ما يظهر على الشاشة إن كان هناك عطل، ومتى بدأ."],
    steps: COMMON_STEPS,
    faqs: [
      { question: "ماذا أرسل عند طلب فني ستلايت؟", answer: "اذكر المنطقة ونوع الرسيفر ووصف المشكلة (لا توجد إشارة، تقطع، اختفاء قنوات) وما تغيّر قبل ظهورها." },
      { question: "هل القنوات المشفرة تعمل بالطبق وحده؟", answer: "لا. القنوات المشفرة تحتاج اشتراكاً من مزودها إضافة إلى ضبط الطبق والرسيفر." },
      { question: "هل يمكن الاستفسار عن الستلايت المركزي للعمارات؟", answer: "نعم، أرسل عدد الوحدات وموقع الطبق لنحدد المعدات المناسبة." },
    ],
    links: [
      { label: "فني ستلايت في الكويت", href: "/satellite-service", note: "تركيب وضبط الإشارة وصيانة" },
      { label: "مقالات الستلايت", href: "/blog", note: "حلول المشاكل وتحسين الإشارة" },
    ],
  },
  camera: {
    needsTitle: "ما تحتاجه قبل طلب كاميرات المراقبة",
    needs: ["المنطقة ونوع المكان: بيت أو محل أو مكتب.", "عدد الكاميرات ومواقعها (داخلية أو خارجية).", "هل تريد المشاهدة من الهاتف وكم مدة حفظ التسجيلات.", "صور للأماكن المطلوب تغطيتها إن أمكن."],
    steps: COMMON_STEPS,
    faqs: [
      { question: "كيف أحدد عدد الكاميرات؟", answer: "حدد المداخل والمواقف والمساحات المهمة، وأرسل صوراً للمكان لنقترح مواقع التغطية." },
      { question: "هل يمكن مشاهدة الكاميرات من الهاتف؟", answer: "تعتمد على النظام المختار واتصال الإنترنت؛ اذكر ذلك عند الاستفسار ليُؤكد لك." },
    ],
    links: [
      { label: "كاميرات المراقبة", href: "/camera-service", note: "تخطيط وتركيب وصيانة" },
      { label: "مقال أخطاء تركيب الكاميرات", href: "/blog", note: "ما يجب تجنبه" },
    ],
  },
  receiver: {
    needsTitle: "ما تحتاجه قبل طلب رسيفر أو جهاز بث",
    needs: ["موديل الشاشة ومنافذ HDMI المتاحة فيها.", "طريقة اتصال الإنترنت: واي فاي أو كيبل شبكة.", "التطبيقات التي تريد تشغيلها.", "هل المطلوب جهاز جديد أم إعداد جهاز موجود."],
    steps: COMMON_STEPS,
    faqs: [
      { question: "هل يعمل الجهاز مع أي شاشة؟", answer: "يتطلب غالباً منفذ HDMI. أرسل موديل الشاشة لنؤكد التوافق وطريقة التوصيل." },
      { question: "هل الإعداد مشمول؟", answer: "اطلب تأكيد ما يشمله الطلب (الإعداد وتثبيت التطبيقات والدعم) قبل الموافقة." },
    ],
    links: [
      { label: "رسيفر الجني", href: "/iptv/genie", note: "الجهاز والبرمجة" },
      { label: "اختيار الرسيفر", href: "/blog", note: "مقالات وأدلة" },
    ],
  },
  support: {
    needsTitle: "ما تحتاجه قبل طلب زيارة دعم فني",
    needs: ["المنطقة وعنوان الزيارة التقريبي.", "نوع الجهاز أو النظام المتأثر.", "وصف العطل ومتى بدأ وهل حدث تغيير قبله.", "صورة لرسالة الخطأ أو لما يظهر على الشاشة."],
    steps: COMMON_STEPS,
    faqs: [
      { question: "كيف أطلب زيارة دعم فني؟", answer: "تواصل عبر واتساب أو الهاتف مع المنطقة ووصف العطل، ويُؤكَّد لك الموعد المتاح." },
      { question: "هل يمكن تشخيص المشكلة قبل الزيارة؟", answer: "غالباً نساعد بإرشادات أولية إذا وصفت ما يظهر، وقد تحل بعض الحالات دون زيارة." },
    ],
    links: [
      { label: "فني ستلايت في الكويت", href: "/satellite-service", note: "تركيب وصيانة" },
      { label: "الإنترنت والواي فاي", href: "/internet-services", note: "فحص الشبكة" },
    ],
  },
  general: {
    needsTitle: "ما تحتاجه قبل الطلب",
    needs: ["اسم المنتج أو الخدمة المطلوبة.", "المنطقة.", "صورة للجهاز أو المكان إن وجدت.", "أي تفاصيل تساعدنا على تأكيد التوفر والتوافق."],
    steps: COMMON_STEPS,
    faqs: [
      { question: "كيف أعرف توفر المنتج؟", answer: "تواصل معنا عبر واتساب أو الهاتف، ونؤكد لك التوفر والتفاصيل الحالية قبل الطلب." },
    ],
    links: [{ label: "كل المنتجات", href: "/products", note: "استعرض الكتالوج" }],
  },
};

function kindOf(category?: string | null, name = ""): ProductGuide["kind"] {
  const text = `${category ?? ""} ${name}`.toLowerCase();
  if (/(iptv|اشتراك|سبايدر|برلين|فلاش)/.test(text)) return "iptv";
  if (/(كاميرا|مراقب)/.test(text)) return "camera";
  if (/(دعم|صيانة|زيارة)/.test(text)) return "support";
  if (/(ريسيفر|رسيفر|ريسيفرات|جهاز|box|stick)/.test(text)) return "receiver";
  if (/(ستلايت|طبق|نايل)/.test(text)) return "satellite";
  return "general";
}

export function getProductGuide(product: { name: string; category?: { name?: string | null } | null }): ProductGuide {
  const kind = kindOf(product.category?.name, product.name);
  const base = BY_KIND[kind];
  const landingPath = iptvLandingFor(product.name);
  return { kind, ...base, landing: landingPath ? LANDING_LABELS[landingPath] : undefined };
}

/** Strip emoji, decorative symbols and repeated whitespace from card/preview text. */
export function plainPreview(text: string | null | undefined): string {
  return (text ?? "")
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200B}-\u{200F}\u{2B00}-\u{2BFF}]/gu, " ")
    .replace(/["“”]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
