/* =========================================================================
   بيانات الشركة — بدّلها ببياناتك الحقيقية
   COMPANY DATA — replace with your real details
   ========================================================================= */
const COMPANY = {
  // رقم الواتساب بصيغة دولية بدون + وبدون أصفار  ←  بدّل رقمك هنا
  whatsapp: "966551234567",
  phoneDisplay: "+966 55 123 4567",
  phoneHref: "+966551234567",
  email: "info@alwafa-contracting.com",
  cr: "1010XXXXXXX",
  mapUrl: "https://maps.google.com/?q=Riyadh+Saudi+Arabia",
  year: new Date().getFullYear(),
};

/* =========================================================================
   الصور — روابط Unsplash
   IMAGES — Unsplash URLs
   ========================================================================= */
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80&auto=format&fit=crop",
  about: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80&auto=format&fit=crop",
  p1: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80&auto=format&fit=crop",
  p2: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80&auto=format&fit=crop",
  p3: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?w=900&q=80&auto=format&fit=crop",
  p4: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=80&auto=format&fit=crop",
  p5: "https://images.unsplash.com/photo-1503387837-b154d5074bd2?w=900&q=80&auto=format&fit=crop",
  p6: "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=900&q=80&auto=format&fit=crop",
};

/* =========================================================================
   قاموس الترجمة — TRANSLATION DICTIONARY
   ========================================================================= */
const I18N = {
  ar: {
    "meta.title": "شركة الوفاء للمقاولات | بناء يليق بالثقة",
    "meta.desc":
      "شركة الوفاء للمقاولات — مقاولات عامة، تشطيبات، تصميم إنشائي وإدارة مشاريع بمعايير جودة عالية في المملكة العربية السعودية.",

    "a11y.skip": "تخطَّ إلى المحتوى",
    "a11y.menu": "فتح القائمة",
    "a11y.lang": "تبديل اللغة إلى الإنجليزية",
    "a11y.top": "العودة إلى الأعلى",

    "nav.home": "الرئيسية",
    "nav.about": "من نحن",
    "nav.services": "خدماتنا",
    "nav.projects": "مشاريعنا",
    "nav.contact": "تواصل معنا",
    "nav.cta": "اطلب عرض سعر",

    "hero.eyebrow": "منذ عام ٢٠٠٥ · المملكة العربية السعودية",
    "hero.title": "نبني ما يبقى",
    "hero.titleAccent": "ونلتزم بما نَعِد",
    "hero.sub":
      "شركة الوفاء للمقاولات تنفّذ المشاريع السكنية والتجارية والحكومية بمعايير هندسية دقيقة، وجدول زمني نلتزم به، وجودة تصمد مع الزمن.",
    "hero.cta1": "اطلب عرض سعر",
    "hero.cta2": "تصفّح مشاريعنا",
    "hero.scroll": "اكتشف المزيد",
    "hero.alt": "موقع بناء لمشروع سكني قيد التنفيذ",

    "about.eyebrow": "من نحن",
    "about.title": "خبرة تُقاس بالمشاريع، لا بالسنوات وحدها",
    "about.p1":
      "تأسست شركة الوفاء للمقاولات لتقديم خدمات مقاولات متكاملة تجمع بين الدقة الهندسية والالتزام بالمواعيد. نعمل مع ملّاك ومطورين وجهات حكومية على مشاريع تتفاوت بين الفلل الخاصة والأبراج التجارية والمرافق العامة.",
    "about.p2":
      "فريقنا يضم مهندسين مدنيين ومعماريين ومشرفي مواقع معتمدين، ونعتمد أنظمة إدارة مشاريع رقمية تتيح للعميل متابعة نسب الإنجاز أولاً بأول. لا نُسلّم مشروعاً لم نكن لنقبله لأنفسنا.",
    "about.f1": "التزام بالجدول الزمني المتفق عليه",
    "about.f2": "شفافية كاملة في التكاليف والمستخلصات",
    "about.f3": "مواد معتمدة وضمان على التنفيذ",
    "about.alt": "مهندسون يراجعون المخططات في موقع المشروع",

    "stats.projects": "مشروع منجز",
    "stats.years": "سنة خبرة",
    "stats.clients": "عميل يثق بنا",
    "stats.area": "ألف م² منفذة",

    "srv.eyebrow": "خدماتنا",
    "srv.title": "حلول مقاولات متكاملة تحت سقف واحد",
    "srv.sub": "من الفكرة الأولى حتى تسليم المفتاح، نغطي كل مرحلة بفريق متخصص.",
    "srv.1.t": "مقاولات عامة",
    "srv.1.d":
      "تنفيذ المشاريع السكنية والتجارية من الحفر والأساسات حتى الهيكل الخرساني الكامل بإشراف هندسي مباشر.",
    "srv.2.t": "تشطيبات وديكور",
    "srv.2.d":
      "تشطيبات داخلية وخارجية بمستوى فاخر: أرضيات، جبس، دهانات، واجهات حجرية، وأعمال نجارة وألمنيوم.",
    "srv.3.t": "تصميم إنشائي",
    "srv.3.d":
      "مخططات معمارية وإنشائية معتمدة، وحسابات أحمال دقيقة، ونماذج ثلاثية الأبعاد قبل بدء التنفيذ.",
    "srv.4.t": "إدارة المشاريع",
    "srv.4.d":
      "جدولة زمنية، ضبط تكاليف، إدارة مقاولي الباطن، وتقارير إنجاز دورية توصلك أسبوعياً.",
    "srv.5.t": "الصيانة والترميم",
    "srv.5.d":
      "صيانة وقائية وعلاجية للمباني، معالجة تسربات وشروخ، وترميم المنشآت القديمة وإعادة تأهيلها.",
    "srv.6.t": "أعمال البنية التحتية",
    "srv.6.d":
      "سفلتة، تصريف مياه، شبكات كهرباء وسباكة خارجية، وأعمال تسوير وتنسيق مواقع.",

    "prj.eyebrow": "مشاريعنا",
    "prj.title": "أعمال نفخر بأن نضع اسمنا عليها",
    "prj.sub": "نماذج مختارة من مشاريع سلّمناها خلال السنوات الأخيرة.",
    "prj.all": "الكل",
    "prj.res": "سكني",
    "prj.com": "تجاري",
    "prj.gov": "حكومي",
    "prj.1.t": "مجمع الوفاء السكني",
    "prj.1.m": "الرياض · حي النرجس · ٢٠٢٤",
    "prj.2.t": "برج المكاتب التجاري",
    "prj.2.m": "جدة · طريق الملك · ٢٠٢٣",
    "prj.3.t": "فلل الياسمين الخاصة",
    "prj.3.m": "الرياض · حي الملقا · ٢٠٢٤",
    "prj.4.t": "مركز الخدمات البلدية",
    "prj.4.m": "الدمام · ٢٠٢٢",
    "prj.5.t": "مركز تسوق الواحة",
    "prj.5.m": "الخبر · ٢٠٢٣",
    "prj.6.t": "مبنى إداري حكومي",
    "prj.6.m": "الرياض · ٢٠٢٥",

    "cnt.eyebrow": "تواصل معنا",
    "cnt.title": "احكِ لنا عن مشروعك",
    "cnt.sub":
      "املأ النموذج وسيصلك ردّنا خلال يوم عمل واحد، أو راسلنا مباشرة على واتساب.",
    "cnt.name": "الاسم الكامل",
    "cnt.namePh": "مثال: عبدالله المطيري",
    "cnt.phone": "رقم الجوال",
    "cnt.phonePh": "05XXXXXXXX",
    "cnt.type": "نوع المشروع",
    "cnt.typePh": "اختر نوع المشروع",
    "cnt.type1": "سكني (فيلا / عمارة)",
    "cnt.type2": "تجاري",
    "cnt.type3": "حكومي",
    "cnt.type4": "تشطيبات وترميم",
    "cnt.msg": "تفاصيل المشروع",
    "cnt.msgPh": "اذكر الموقع والمساحة التقريبية وما تحتاجه بالضبط…",
    "cnt.submit": "إرسال عبر واتساب",
    "cnt.success": "تم تجهيز رسالتك — سيُفتح واتساب الآن لإكمال الإرسال.",
    "cnt.phoneLbl": "الهاتف",
    "cnt.emailLbl": "البريد الإلكتروني",
    "cnt.addrLbl": "العنوان",
    "cnt.addr": "الرياض، طريق الملك فهد، برج الأعمال، الدور ١٢",
    "cnt.hoursLbl": "أوقات العمل",
    "cnt.hours": "الأحد – الخميس · ٨:٠٠ ص – ٥:٠٠ م",

    "err.name": "الرجاء إدخال الاسم الكامل.",
    "err.phone": "الرجاء إدخال رقم جوال صحيح.",
    "err.type": "الرجاء اختيار نوع المشروع.",
    "err.msg": "اكتب تفاصيل أوضح (١٠ أحرف على الأقل).",

    "wa.intro": "طلب عرض سعر من الموقع",
    "wa.name": "الاسم",
    "wa.phone": "الجوال",
    "wa.type": "نوع المشروع",
    "wa.msg": "التفاصيل",

    "ftr.about":
      "شركة مقاولات سعودية متخصصة في التنفيذ والتشطيب وإدارة المشاريع، نلتزم بالجودة والموعد.",
    "ftr.links": "روابط سريعة",
    "ftr.contact": "بيانات التواصل",
    "ftr.crLbl": "السجل التجاري",
    "ftr.rights": "جميع الحقوق محفوظة.",
  },

  en: {
    "meta.title": "Al-Wafa Contracting | Building That Earns Trust",
    "meta.desc":
      "Al-Wafa Contracting — general contracting, finishing, structural design and project management delivered to high quality standards across Saudi Arabia.",

    "a11y.skip": "Skip to content",
    "a11y.menu": "Open menu",
    "a11y.lang": "Switch language to Arabic",
    "a11y.top": "Back to top",

    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.cta": "Request a Quote",

    "hero.eyebrow": "Since 2005 · Kingdom of Saudi Arabia",
    "hero.title": "We Build What Lasts",
    "hero.titleAccent": "And Honour What We Promise",
    "hero.sub":
      "Al-Wafa Contracting delivers residential, commercial and government projects with precise engineering, a schedule we hold ourselves to, and quality that stands the test of time.",
    "hero.cta1": "Request a Quote",
    "hero.cta2": "View Our Projects",
    "hero.scroll": "Discover more",
    "hero.alt": "Construction site of a residential project under way",

    "about.eyebrow": "About Us",
    "about.title": "Experience Measured in Projects, Not Just Years",
    "about.p1":
      "Al-Wafa Contracting was founded to deliver complete contracting services that pair engineering precision with respect for deadlines. We work with owners, developers and government entities on projects ranging from private villas to commercial towers and public facilities.",
    "about.p2":
      "Our team includes certified civil engineers, architects and site supervisors, supported by digital project management systems that let clients track progress in real time. We never hand over a project we wouldn't accept for ourselves.",
    "about.f1": "Committed to the agreed schedule",
    "about.f2": "Full transparency on costs and invoices",
    "about.f3": "Certified materials with a workmanship warranty",
    "about.alt": "Engineers reviewing drawings on site",

    "stats.projects": "Projects Delivered",
    "stats.years": "Years of Experience",
    "stats.clients": "Clients Who Trust Us",
    "stats.area": "Thousand m² Built",

    "srv.eyebrow": "Our Services",
    "srv.title": "Complete Contracting Solutions Under One Roof",
    "srv.sub":
      "From the first sketch to handing over the keys, every stage is covered by a dedicated team.",
    "srv.1.t": "General Contracting",
    "srv.1.d":
      "Residential and commercial builds from excavation and foundations through to the complete concrete structure, under direct engineering supervision.",
    "srv.2.t": "Finishing & Interiors",
    "srv.2.d":
      "Premium interior and exterior finishing: flooring, gypsum, paint, stone façades, joinery and aluminium works.",
    "srv.3.t": "Structural Design",
    "srv.3.d":
      "Approved architectural and structural drawings, precise load calculations, and 3D models before work begins.",
    "srv.4.t": "Project Management",
    "srv.4.d":
      "Scheduling, cost control, subcontractor management, and progress reports delivered to you every week.",
    "srv.5.t": "Maintenance & Restoration",
    "srv.5.d":
      "Preventive and corrective building maintenance, leak and crack treatment, and restoration of older structures.",
    "srv.6.t": "Infrastructure Works",
    "srv.6.d":
      "Asphalt, drainage, external electrical and plumbing networks, fencing and site landscaping.",

    "prj.eyebrow": "Our Projects",
    "prj.title": "Work We're Proud to Put Our Name On",
    "prj.sub": "A selection of projects handed over in recent years.",
    "prj.all": "All",
    "prj.res": "Residential",
    "prj.com": "Commercial",
    "prj.gov": "Government",
    "prj.1.t": "Al-Wafa Residential Complex",
    "prj.1.m": "Riyadh · Al Narjis · 2024",
    "prj.2.t": "Commercial Office Tower",
    "prj.2.m": "Jeddah · King Road · 2023",
    "prj.3.t": "Al-Yasmin Private Villas",
    "prj.3.m": "Riyadh · Al Malqa · 2024",
    "prj.4.t": "Municipal Services Centre",
    "prj.4.m": "Dammam · 2022",
    "prj.5.t": "Al-Waha Shopping Centre",
    "prj.5.m": "Khobar · 2023",
    "prj.6.t": "Government Administrative Building",
    "prj.6.m": "Riyadh · 2025",

    "cnt.eyebrow": "Contact Us",
    "cnt.title": "Tell Us About Your Project",
    "cnt.sub":
      "Fill in the form and we'll reply within one business day, or message us directly on WhatsApp.",
    "cnt.name": "Full Name",
    "cnt.namePh": "e.g. Abdullah Al-Mutairi",
    "cnt.phone": "Mobile Number",
    "cnt.phonePh": "05XXXXXXXX",
    "cnt.type": "Project Type",
    "cnt.typePh": "Select a project type",
    "cnt.type1": "Residential (villa / building)",
    "cnt.type2": "Commercial",
    "cnt.type3": "Government",
    "cnt.type4": "Finishing & restoration",
    "cnt.msg": "Project Details",
    "cnt.msgPh": "Mention the location, approximate area and exactly what you need…",
    "cnt.submit": "Send via WhatsApp",
    "cnt.success": "Your message is ready — WhatsApp will open now to send it.",
    "cnt.phoneLbl": "Phone",
    "cnt.emailLbl": "Email",
    "cnt.addrLbl": "Address",
    "cnt.addr": "Riyadh, King Fahd Road, Business Tower, 12th Floor",
    "cnt.hoursLbl": "Working Hours",
    "cnt.hours": "Sunday – Thursday · 8:00 AM – 5:00 PM",

    "err.name": "Please enter your full name.",
    "err.phone": "Please enter a valid mobile number.",
    "err.type": "Please select a project type.",
    "err.msg": "Please add more detail (at least 10 characters).",

    "wa.intro": "Quote request from the website",
    "wa.name": "Name",
    "wa.phone": "Mobile",
    "wa.type": "Project type",
    "wa.msg": "Details",

    "ftr.about":
      "A Saudi contracting company specialising in construction, finishing and project management — committed to quality and to the deadline.",
    "ftr.links": "Quick Links",
    "ftr.contact": "Contact Details",
    "ftr.crLbl": "CR No.",
    "ftr.rights": "All rights reserved.",
  },
};
