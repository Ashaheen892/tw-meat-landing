import { L, px, text, area, plain, color, image, url, collection, buyHint, statsFields, brandsFields, partnersFields, contactFields, reelsFields, offerFields, writeBundle } from "./kit.mjs";

const IMG = {
  hero: px(4661503, 1500),
  shop: px(18882519, 700), chop: px(31647676, 700), raw: px(39916946, 700), cutting: px(40974598, 700), apron: px(41288528, 700),
  hang: px(41288580, 700), grill: px(39452688, 700), ribeye: px(20187071, 700), plate: px(34003516, 700), board: px(618775, 700),
  red: px(20187068, 700), blue: px(26803512, 700), market: px(33035426, 700), counter: px(12258240, 700), lamb: px(6281507, 700),
  bbq: px(37080275, 700), chop2: px(18330965, 700), skewer: px(21558631, 700), cutlets: px(17493405, 700), cutlets2: px(17493404, 700),
  mince: px(128401, 700), mince2: px(7284305, 700), sauce: px(27104034, 700), kofta: px(18273982, 700), chicken: px(28635476, 700),
  mixed: px(33691815, 700), smoker: px(63746, 700), mixed2: px(33691806, 700), steaks: px(7780853, 700), steaks2: px(18824037, 700), garden: px(34624105, 700),
  thumb: px(20187071, 200),
};

const components = [
  {
    title: "واجهة الجزّار",
    icon: "sicon-image",
    name: "butcher-hero",
    props: { "min-height": "660px" },
    fields: [
      text("kicker", "السطر العلوي", L("من المزرعة إلى السكين", "From farm to knife")),
      text("title", "العنوان", L("لحم طازج", "Fresh meat")),
      text("title_accent", "الكلمة الملونة", L("مقطّع على كيفك", "cut your way")),
      area("text", "النص", L("نعيمي وحري وعجل محلي، نذبح يومياً ونقطّع ونغلّف حسب طلبك ونوصله مبرّداً.", "Local Naeemi, Harri and veal, slaughtered daily, cut and packed to order and delivered chilled.")),
      collection("stamps", "ختم", [text("label", "النص", L("", ""), { max: 20 })], [{ label: L("حلال", "Halal") }, { label: L("محلي", "Local") }, { label: L("ذبح اليوم", "Today's cut") }], 0, 4),
      image("image", "الصورة", "المقاس المقترح 1600×900 بكسل. تغطي القسم كاملاً.", IMG.hero),
      plain("price", "السعر للكيلو (رقم)", "65"),
      text("button", "نص الزر", L("اطلب الآن", "Order now")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "خريطة القطعيات",
    icon: "sicon-list",
    name: "cut-chart",
    props: { "min-height": "500px" },
    fields: [
      text("kicker", "السطر العلوي", L("القطعيات", "Cuts")),
      text("title", "العنوان", L("كل قطعة ولها طبخة", "Every cut has its dish")),
      area("text", "النص", L("", "")),
      collection("items", "قطعة", [text("name", "الاسم", L("", ""), { max: 16 }), text("best", "مناسبة لـ", L("", ""), { max: 60 }), text("cook", "طريقة الطهي", L("", ""), { max: 60 }), plain("kg", "السعر للكيلو", "0")], [
        { name: L("رقبة", "Neck"), best: L("المرق والكبسة", "Stews and kabsa"), cook: L("طبخ بطيء", "Slow cook"), kg: "58" },
        { name: L("كتف", "Shoulder"), best: L("المندي والفرن", "Mandi and roast"), cook: L("فرن ٣ ساعات", "3-hour roast"), kg: "62" },
        { name: L("ريش", "Chops"), best: L("الشواء", "Grilling"), cook: L("فحم ١٠ دقائق", "10 min on coals"), kg: "89" },
        { name: L("فخذ", "Leg"), best: L("القوزي", "Ouzi"), cook: L("فرن أو تنور", "Oven or tannour"), kg: "68" },
        { name: L("صدر", "Brisket"), best: L("التدخين", "Smoking"), cook: L("مدخنة ٦ ساعات", "6-hour smoke"), kg: "55" },
        { name: L("ستيك", "Steak"), best: L("المقلاة", "Pan sear"), cook: L("دقيقتان لكل جهة", "2 min a side"), kg: "120" },
        { name: L("مفروم", "Mince"), best: L("الكفتة والبرغر", "Kofta and burgers"), cook: L("شواء أو قلي", "Grill or fry"), kg: "52" },
        { name: L("كبدة", "Liver"), best: L("الفطور", "Breakfast"), cook: L("قلي سريع", "Quick fry"), kg: "45" },
      ], 1, 16),
      text("button", "نص الزر", L("اطلب القطعة", "Order this cut")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "اطلب بالوزن",
    icon: "sicon-calculator",
    name: "weigh-order",
    props: { "min-height": "460px" },
    fields: [
      text("kicker", "السطر العلوي", L("على الميزان", "On the scale")),
      text("title", "العنوان", L("اختر القطعة والوزن والتقطيع", "Pick the cut, weight and prep")),
      area("text", "النص", L("", "")),
      collection("cuts", "قطعة", [text("name", "الاسم", L("", ""), { max: 16 }), plain("kg", "السعر للكيلو", "60")], [
        { name: L("نعيمي", "Naeemi"), kg: "68" }, { name: L("حري", "Harri"), kg: "62" }, { name: L("عجل", "Veal"), kg: "55" }, { name: L("حاشي", "Camel"), kg: "58" },
      ], 1, 8),
      collection("preps", "تقطيع", [text("name", "الاسم", L("", ""), { max: 16 }), plain("fee", "رسوم", "0")], [
        { name: L("قطع كبيرة", "Large pieces"), fee: "0" }, { name: L("مكعبات", "Cubes"), fee: "5" }, { name: L("مفروم", "Minced"), fee: "8" }, { name: L("شرائح", "Slices"), fee: "8" },
      ], 0, 6),
      text("button", "نص الزر", L("أضف للسلة", "Add to cart")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "درجة الاستواء",
    icon: "sicon-star",
    name: "doneness-guide",
    props: { "min-height": "420px" },
    fields: [
      text("kicker", "السطر العلوي", L("الاستواء", "Doneness")),
      text("title", "العنوان", L("كيف تحب الستيك؟", "How do you like your steak?")),
      area("text", "النص", L("", "")),
      collection("items", "درجة", [text("name", "الاسم", L("", ""), { max: 16 }), plain("temp", "الحرارة الداخلية °م", "55"), color("color", "اللون", "#c0392b"), area("text", "الوصف", L("", ""))], [
        { name: L("نيء", "Rare"), temp: "50", color: "#b0243a", text: L("أحمر من الداخل وطري جداً.", "Red inside and very tender.") },
        { name: L("متوسط نيء", "Medium rare"), temp: "55", color: "#c4453f", text: L("وردي دافئ، المفضل للستيك.", "Warm pink, the steak favourite.") },
        { name: L("متوسط", "Medium"), temp: "60", color: "#cf6a55", text: L("وردي خفيف في الوسط.", "Light pink in the middle.") },
        { name: L("متوسط مستوٍ", "Medium well"), temp: "65", color: "#b07a60", text: L("أثر وردي بسيط.", "A trace of pink.") },
        { name: L("مستوٍ", "Well done"), temp: "71", color: "#7a5240", text: L("بني بالكامل.", "Brown throughout.") },
      ], 2, 6),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "حاسبة حفلة الشواء",
    icon: "sicon-users",
    name: "grill-party",
    props: { "min-height": "460px" },
    fields: [
      text("kicker", "السطر العلوي", L("العزيمة", "The gathering")),
      text("title", "العنوان", L("كم كيلو تحتاج لضيوفك؟", "How many kilos for your guests?")),
      area("text", "النص", L("", "")),
      collection("items", "صنف", [text("name", "الاسم", L("", ""), { max: 20 }), plain("grams", "غرام للشخص", "100"), plain("kg", "السعر للكيلو", "60")], [
        { name: L("ريش غنم", "Lamb chops"), grams: "150", kg: "89" },
        { name: L("كباب مفروم", "Kebab mince"), grams: "120", kg: "52" },
        { name: L("أوصال", "Skewer cubes"), grams: "120", kg: "70" },
        { name: L("دجاج متبّل", "Marinated chicken"), grams: "100", kg: "32" },
      ], 1, 8),
      text("note", "ملاحظة", L("الكميات تقريبية لوجبة رئيسية، زِد ١٠٪ للضيوف الكبار.", "Rough amounts for a main meal; add 10% for big eaters.")),
      text("button", "نص الزر", L("اطلب الطقم", "Order the set")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "ثلاجة العرض",
    icon: "sicon-box",
    name: "meat-counter",
    props: { "min-height": "560px" },
    fields: [
      text("kicker", "السطر العلوي", L("الثلاجة", "The counter")),
      text("title", "العنوان", L("طازج على الثلاجة اليوم", "Fresh on the counter today")),
      area("text", "النص", L("", "")),
      collection("items", "منتج", [text("name", "الاسم", L("", ""), { max: 30 }), text("origin", "المصدر", L("", ""), { max: 30 }), plain("kg", "السعر للكيلو", "0"), image("image", "الصورة", "المقاس المقترح 700×520 بكسل.")], [
        { name: L("ريب آي", "Ribeye"), origin: L("عجل محلي", "Local veal"), kg: "135", image: IMG.ribeye },
        { name: L("ريش نعيمي", "Naeemi chops"), origin: L("القصيم", "Qassim"), kg: "89", image: IMG.lamb },
        { name: L("مفروم طازج", "Fresh mince"), origin: L("حري", "Harri"), kg: "52", image: IMG.mince },
        { name: L("ستيك فيليه", "Fillet steak"), origin: L("عجل", "Veal"), kg: "160", image: IMG.board },
        { name: L("كفتة متبّلة", "Seasoned kofta"), origin: L("جاهزة للشواء", "Grill-ready"), kg: "58", image: IMG.kofta },
        { name: L("ستيك مشكّل", "Mixed steaks"), origin: L("طقم الشواء", "Grill set"), kg: "110", image: IMG.steaks },
      ], 1, 20),
      text("button", "نص الزر", L("كل اللحوم", "All meat")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "كلام السفرة",
    icon: "sicon-chat",
    name: "table-talk",
    props: { "min-height": "420px" },
    fields: [
      text("kicker", "السطر العلوي", L("آراء", "Reviews")),
      text("title", "العنوان", L("ماذا قيل على السفرة", "What was said at the table")),
      area("text", "النص", L("", "")),
      collection("items", "رأي", [area("text", "الرأي", L("", "")), text("name", "الاسم", L("", ""), { max: 30 }), text("dish", "الطبخة", L("", ""), { max: 30 })], [
        { text: L("الريش طرية وما فيها زفرة، الضيوف سألوا من وين.", "Tender chops with no gamey smell; guests asked where they came from."), name: L("أم ناصر", "Umm Nasser"), dish: L("ريش مشوية", "Grilled chops") },
        { text: L("حاسبة الشواء ضبطت الكمية لـ ٢٥ شخص بالضبط.", "The BBQ calculator got the amount for 25 people spot on."), name: L("سعود", "Saud"), dish: L("عزيمة", "Gathering") },
        { text: L("التقطيع مثل ما طلبت والتغليف نظيف ومبرّد.", "Cut exactly as I asked, packed clean and chilled."), name: L("هند", "Hind"), dish: L("كبسة", "Kabsa") },
      ], 1, 9),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "من الملحمة (ريلز)",
    icon: "sicon-image",
    name: "meat-reels",
    props: { "min-height": "560px" },
    fields: reelsFields({ kicker: ["بالفيديو", "On video"], title: ["شاهد التقطيع قبل الطلب", "Watch the cutting before you order"], text: ["", ""],
      items: [
        ["https://videos.pexels.com/video-files/5213795/5213795-sd_540_960_30fps.mp4", "https://images.pexels.com/videos/5213795/pexels-photo-5213795.jpeg?auto=compress&cs=tinysrgb&w=600", ["التقطيع", "Cutting"], ["على اللوح", "On the block"], ["القطعيات", "Cuts"], "#cuts"],
        ["https://videos.pexels.com/video-files/5793719/5793719-sd_540_960_25fps.mp4", "https://images.pexels.com/videos/5793719/pexels-photo-5793719.jpeg?auto=compress&cs=tinysrgb&w=600", ["الوزن", "Weighing"], ["على الميزان", "On the scale"], ["اطلب بالوزن", "By weight"], "#order"],
        ["https://videos.pexels.com/video-files/8477206/8477206-sd_540_960_24fps.mp4", "https://images.pexels.com/photos/4661503/pexels-photo-4661503.jpeg?auto=compress&cs=tinysrgb&w=1500", ["الفرم", "Mincing"], ["طازج", "Fresh"], ["", ""], ""],
        ["https://videos.pexels.com/video-files/8477214/8477214-sd_540_960_24fps.mp4", "https://images.pexels.com/photos/20187071/pexels-photo-20187071.jpeg?auto=compress&cs=tinysrgb&w=700", ["الشواء", "Grilling"], ["على الفحم", "On the coals"], ["حفلة الشواء", "BBQ party"], "#party"],
      ] }),
  },
  {
    title: "أسئلة الجزّار",
    icon: "sicon-help",
    name: "meat-faq",
    props: { "min-height": "420px" },
    fields: [
      text("kicker", "السطر العلوي", L("أسئلة", "Questions")),
      text("title", "العنوان", L("قبل أن تطلب", "Before you order")),
      area("text", "النص", L("", "")),
      collection("items", "سؤال", [text("q", "السؤال", L("", ""), { max: 160 }), area("a", "الجواب", L("", ""))], [
        { q: L("متى يتم الذبح؟", "When is the slaughter?"), a: L("يومياً صباحاً في مسلخ معتمد، ونكتب التاريخ على كل كيس.", "Every morning at a licensed abattoir, dated on every pack.") },
        { q: L("كيف يصل الطلب مبرّداً؟", "How does it stay chilled?"), a: L("في صناديق معزولة مع ثلج جاف وسيارات مبرّدة.", "In insulated boxes with dry ice and chilled vans.") },
        { q: L("هل يمكن طلب ذبيحة كاملة؟", "Can I order a whole animal?"), a: L("نعم، اختر الحجم والتقطيع ونجهزها لموعدك.", "Yes, choose the size and cut and we prepare it for your time.") },
      ], 1, 12),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "شاشة الميزان (إحصائيات)",
    icon: "sicon-chart",
    name: "meat-scale",
    props: { "min-height": "300px" },
    fields: statsFields({
      kicker: ["بالأرقام", "In numbers"], title: ["على الميزان", "On the scale"],
      items: [[["١٢٠٠", "1,200"], ["كيلو يومياً", "kilos a day"]], [["٣٠", "30"], ["قطعية", "cuts"]], [["٣", "3"], ["ساعات للتوصيل", "hours to deliver"]], [["٢", "2"], ["درجة حرارة الحفظ", "°C storage"]]],
    }),
  },
  {
    title: "أختام المزارع (ماركات)",
    icon: "sicon-award",
    name: "meat-farms",
    props: { "min-height": "320px" },
    fields: brandsFields({
      kicker: ["المصادر", "Sources"], title: ["من مزارع نعرفها", "From farms we know"],
      items: [
        [["نعيمي", "Naeemi"], ["القصيم", "QASSIM"], IMG.lamb],
        [["حري", "Harri"], ["الرياض", "RIYADH"], IMG.chop2],
        [["عجل", "Veal"], ["الخرج", "AL KHARJ"], IMG.red],
        [["حاشي", "Camel"], ["الأحساء", "AL AHSA"], IMG.raw],
        [["دواجن", "Poultry"], ["الشرقية", "EASTERN"], IMG.chicken],
      ],
    }),
  },
  {
    title: "خطافات الشركاء (شركاء النجاح)",
    icon: "sicon-users",
    name: "meat-hooks",
    props: { "min-height": "320px" },
    fields: partnersFields({
      kicker: ["شركاء النجاح", "Our partners"], title: ["معلّقون على خطافنا", "On our hooks"],
      text: ["مزارع ومسالخ ومطاعم نتعامل معها يومياً.", "Farms, abattoirs and restaurants we deal with daily."],
      items: [[["مسلخ المدينة", "City abattoir"], ["ذبح", "Slaughter"]], [["مزرعة الوادي", "Valley farm"], ["توريد", "Supply"]], [["مطعم الفحم", "Charcoal grill"], ["مطاعم", "Restaurants"]], [["النقل المبرّد", "Chilled transport"], ["توصيل", "Delivery"]]],
    }),
  },
  {
    title: "دفتر الطلبات (تواصل سريع)",
    icon: "sicon-phone",
    name: "meat-call",
    props: { "min-height": "300px" },
    fields: contactFields({
      kicker: ["تواصل سريع", "Quick contact"], title: ["اطلب من الجزّار مباشرة", "Order from the butcher directly"],
      text: ["ذبيحة كاملة أو تقطيع خاص؟ أرسل طلبك ونجهزه لموعدك.", "A whole animal or a special cut? Send your order and we prepare it for your time."],
      phoneText: ["اتصل بالجزّار", "Call the butcher"], waText: ["أرسل طلبك", "Send your order"],
      waMessage: ["مرحباً، أريد طلب ذبيحة", "Hello, I would like to order a whole animal"],
      hours: ["يومياً من ٦ صباحاً حتى ١٠ مساءً", "Daily 6 am to 10 pm"],
    }),
  },
  {
    title: "بطاقة السعر (نافذة الخصم)",
    icon: "sicon-star",
    name: "meat-offer",
    props: { "min-height": "320px" },
    fields: offerFields({ kicker: ["عرض الملحمة", "Butcher's special"], title: ["خصم على أول طلب", "Off your first order"], text: ["استخدم الكود ونقطّع لك مجاناً بالطريقة التي تحبها.", "Use the code and we cut it free, the way you like."], percent: ["١٠٪", "10%"], code: "JAZZAR10", note: ["على الطلبات فوق ٢٠٠ ر.س.", "On orders over SAR 200."], button: ["اطلب الآن", "Order now"], image: IMG.steaks2 }),
  },
];

const tail = ["meat-scale", "meat-farms", "meat-hooks", "meat-call", "meat-offer"];
const templates = [
  { name: "jazzar", is_default: true, primary_color: "#a3231a", order: ["butcher-hero", "cut-chart", "weigh-order", "doneness-guide", "grill-party", "meat-counter", "table-talk", "meat-reels", "meat-faq", ...tail] },
  { name: "mashawi", is_default: false, primary_color: "#2e5d3b", order: ["butcher-hero", "meat-counter", "grill-party", "table-talk", "meat-reels", "meat-faq", ...tail] },
];

writeBundle({
  slug: "tw-meat-landing",
  name: { ar: "مجموعة الملاحم واللحوم", en: "Saji Butcher and meat" },
  description: {
    ar: "صفحتا هبوط للملاحم ومتاجر اللحوم. الجزّار تعرض خريطة القطعيات والطلب بالوزن ودرجة الاستواء وحاسبة الشواء والثلاجة، ومشاوي تختصر الطريق إلى الثلاجة والشواء والآراء.",
    en: "Two landing pages for butchers. Al Jazzar shows a cut chart, ordering by weight, a doneness guide, a BBQ calculator and the counter. Mashawi goes straight to the counter, the BBQ calculator and reviews.",
  },
}, components, templates);
