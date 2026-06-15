/* ═══════════════════════════════════════════════════════════════════════════
   GOGGA CAFE & RESTAURANT — script.js
   ═══════════════════════════════════════════════════════════════════════════ */

/* ─── TRANSLATIONS ────────────────────────────────────────────────────────── */
const T = {
  tr: {
    // Nav
    nav_about: 'Hakkımızda',
    nav_menu: 'Menü',
    nav_gallery: 'Galeri',
    nav_location: 'Konum',
    nav_contact: 'İletişim',
    nav_reserve: 'Rezervasyon',

    // Hero
    hero_eyebrow: '📍 Beylikdüzü Migros AVM',
    hero_subtitle: 'cafe · restaurant',
    hero_tagline: 'Lezzetin Buluşma Noktası',
    hero_btn1: 'Menüyü Keşfet',
    hero_btn2: 'Bize Ulaş',
    hero_open: 'Açık',

    // About
    about_eyebrow: 'Hikayemiz',
    about_h2: 'Beylikdüzü\'nün\nKalbinde, Lezzetin\nTam Merkezinde',
    about_p1: 'Gogga Cafe & Restaurant, Beylikdüzü Migros AVM\'nin kalbinde dünya mutfağından seçkin lezzetler sunan eşsiz bir mekandır. Titizlikle tasarlanmış modern atmosferi ve özenle hazırlanmış menüsüyle her ziyaretinizi unutulmaz kılar.',
    about_p2: 'Zengin serpme kahvaltılardan tutkulu pizza ve burgerlere, özel günlerden dev ekranda maç keyiflerine kadar — Gogga, her zevke hitap eden çok yönlü bir deneyim sunar.',
    about_stat_open: 'Açılış',
    about_stat_close: 'Kapanış',
    about_stat_followers: 'Takipçi',
    about_stat_posts: 'Gönderi',
    about_cta: 'Rezervasyon Yap',

    // Highlights
    hl_eyebrow: 'Neden Gogga?',
    hl_h2: 'Her Anın Ayrı Bir Tadı Var',
    hl_1_title: 'Konsept Kahvaltı',
    hl_1_desc: 'Serpme kahvaltıdan süzme yoğurt ve taze reçellere, gününüzü en güzel başlangıçla açın.',
    hl_2_title: 'Pizza & Makarna',
    hl_2_desc: 'Margherita\'dan özel karışımlara, Gogga usulü İtalyan lezzetleri sizi bekliyor.',
    hl_3_title: 'Izgara & Burger',
    hl_3_desc: 'Özenle seçilmiş etlerden hazırlanan sisin ızgaralar ve ev yapımı soslu gurme burgerler.',
    hl_4_title: 'Maç Keyfi',
    hl_4_desc: 'Dev ekranlar, yüksek ses sistemi ve dolu tribün havasıyla futbolun heyecanını yaşayın.',
    hl_5_title: 'Tatlılar',
    hl_5_desc: 'Günlük taze hazırlanan kekler, dondurma çeşitleri ve özel tatlılarımız ilginizi çekecek.',
    hl_6_title: 'Özel Günler',
    hl_6_desc: 'Doğum günleri, iş yemekleri ve özel kutlamalar için ayrıcalıklı Gogga deneyimi.',

    // Menu
    menu_eyebrow: 'Lezzetlerimiz',
    menu_h2: 'Menü Seçkisi',
    menu_desc: 'Dünya mutfağından ilham alınan seçkin lezzetler',
    menu_tag_main: 'Ana Yemek',
    menu_tag_drink: 'İçecek',
    menu_tag_burger: 'Burger',
    menu_1_name: 'Karışık Izgara Tabağı',
    menu_1_desc: 'Tavuk, et ve köfteden oluşan zengin karışık ızgara, pilav ve közlenmiş biber eşliğinde sizi bekliyor.',
    menu_2_name: 'Taze Çilek Limonatası',
    menu_2_desc: 'Günlük taze çileklerden hazırlanan ev yapımı limonatamız, yemeklerinize eşlik edecek en tatlı tercih.',
    menu_3_name: 'Gogga Gurme Burger',
    menu_3_desc: 'Özel baharatlı dana eti, erimiş cheddar, taze domates ve marul ile hazırlanan ev usulü gurme burger.',
    menu_cta_text: 'Tam menü için bizi arayın veya ziyaret edin.',
    menu_cta_btn: 'Menü İçin Ara',

    // Gallery
    gal_eyebrow: 'Instagram',
    gal_h2: 'Anlarımız',
    gal_insta_btn: 'Instagram\'da Takip Edin',

    // Location
    loc_eyebrow: 'Konum',
    loc_h2: 'Bizi Bulun',
    loc_addr_label: 'Adres',
    loc_addr: 'Barış Mahallesi, Sakarya Caddesi\nE Blok No:1/2/0, Beylikdüzü\nMigros AVM, İstanbul',
    loc_phone_label: 'Telefon',
    loc_email_label: 'E-posta',
    loc_hours_label: 'Çalışma Saatleri',
    loc_hours: 'Her gün 07:00 – 02:00',

    // Footer
    footer_tagline: 'Lezzetin buluşma noktası.\nBeylikdüzü Migros AVM, İstanbul.',
    footer_nav_title: 'Hızlı Bağlantılar',
    footer_contact_title: 'İletişim',
    footer_addr: 'Beylikdüzü Migros AVM\nİstanbul, Türkiye',
    footer_hours: 'Her gün 07:00 – 02:00',
    footer_copy: '© 2025 Gogga Cafe & Restaurant. Tüm hakları saklıdır.',
  },

  ar: {
    // Nav
    nav_about: 'من نحن',
    nav_menu: 'القائمة',
    nav_gallery: 'المعرض',
    nav_location: 'الموقع',
    nav_contact: 'اتصل بنا',
    nav_reserve: 'احجز الآن',

    // Hero
    hero_eyebrow: '📍 بيليكدوزو ميغروس AVM',
    hero_subtitle: 'كافيه · مطعم',
    hero_tagline: 'ملتقى النكهات الأصيلة',
    hero_btn1: 'استكشف القائمة',
    hero_btn2: 'تواصل معنا',
    hero_open: 'مفتوح',

    // About
    about_eyebrow: 'قصتنا',
    about_h2: 'في قلب بيليكدوزو\nحيث تلتقي\nأرقى النكهات',
    about_p1: 'غوغا كافيه ومطعم، وجهة استثنائية في قلب مركز ميغروس في بيليكدوزو، تقدم أرقى الأطباق المستوحاة من مطابخ العالم. بأجوائها العصرية المصممة بعناية وقائمتها المُعدَّة باحترافية، تجعل من كل زيارة تجربة لا تُنسى.',
    about_p2: 'من وجبات الفطور الفاخرة إلى البيتزا والبرغر الشهية، ومن المناسبات الخاصة إلى مشاهدة مباريات كرة القدم على شاشات عملاقة — غوغا تقدم تجربة متعددة الأوجه لكل الأذواق.',
    about_stat_open: 'الفتح',
    about_stat_close: 'الإغلاق',
    about_stat_followers: 'متابع',
    about_stat_posts: 'منشور',
    about_cta: 'احجز مقعدك',

    // Highlights
    hl_eyebrow: 'لماذا غوغا؟',
    hl_h2: 'كل لحظة لها نكهتها الخاصة',
    hl_1_title: 'فطور مفهومي',
    hl_1_desc: 'من المزة التركية إلى الزبادي الطازج والمربيات المنزلية، ابدأ يومك على أجمل وجه.',
    hl_2_title: 'بيتزا وباستا',
    hl_2_desc: 'من المارغريتا إلى المزيج الخاص، ألذ النكهات الإيطالية على طريقة غوغا.',
    hl_3_title: 'مشاوي وبرغر',
    hl_3_desc: 'لحوم مختارة بعناية، مشاوي طازجة وبرغر غورمية بصلصات منزلية لا مثيل لها.',
    hl_4_title: 'متعة المباريات',
    hl_4_desc: 'شاشات عملاقة، صوت عالٍ وأجواء ملاعب حقيقية لمتابعة أهيج المباريات.',
    hl_5_title: 'حلويات',
    hl_5_desc: 'كيك طازج يومياً، آيسكريم متنوع وحلويات خاصة تستحق التجربة.',
    hl_6_title: 'مناسبات خاصة',
    hl_6_desc: 'أعياد ميلاد، وجبات عمل واحتفالات مميزة — غوغا تجعل كل مناسبة خاصة.',

    // Menu
    menu_eyebrow: 'أطباقنا',
    menu_h2: 'قائمة الطعام',
    menu_desc: 'أرقى الأطباق المستوحاة من مطابخ العالم',
    menu_tag_main: 'طبق رئيسي',
    menu_tag_drink: 'مشروب',
    menu_tag_burger: 'برغر',
    menu_1_name: 'صحن مشاوي مختلطة',
    menu_1_desc: 'دجاج وكباب ولحم مختلط، يُقدَّم مع أرز وفلفل مشوي وطماطم.',
    menu_2_name: 'عصير فراولة طازج',
    menu_2_desc: 'مصنوع يومياً من فراولة طازجة، الرفيق الأمثل لوجبتك اللذيذة.',
    menu_3_name: 'غوغا برغر غورميه',
    menu_3_desc: 'لحم بقري متبل، جبنة شيدر ذائبة، طماطم طازجة وخس — برغر منزلي لا يُضاهى.',
    menu_cta_text: 'للاطلاع على القائمة الكاملة، اتصل بنا أو قم بزيارتنا.',
    menu_cta_btn: 'اتصل الآن',

    // Gallery
    gal_eyebrow: 'إنستغرام',
    gal_h2: 'لحظاتنا',
    gal_insta_btn: 'تابعنا على إنستغرام',

    // Location
    loc_eyebrow: 'الموقع',
    loc_h2: 'اعثر علينا',
    loc_addr_label: 'العنوان',
    loc_addr: 'حي باريش، شارع سقاريا\nالمبنى E، رقم 1/2/0، بيليكدوزو\nمركز ميغروس، إسطنبول',
    loc_phone_label: 'الهاتف',
    loc_email_label: 'البريد الإلكتروني',
    loc_hours_label: 'أوقات العمل',
    loc_hours: 'يومياً من 07:00 حتى 02:00',

    // Footer
    footer_tagline: 'ملتقى النكهات الأصيلة.\nبيليكدوزو ميغروس AVM، إسطنبول.',
    footer_nav_title: 'روابط سريعة',
    footer_contact_title: 'اتصل بنا',
    footer_addr: 'بيليكدوزو ميغروس AVM\nإسطنبول، تركيا',
    footer_hours: 'يومياً 07:00 – 02:00',
    footer_copy: '© 2025 Gogga Cafe & Restaurant. جميع الحقوق محفوظة.',
  }
};

/* ─── LANGUAGE SWITCHER ───────────────────────────────────────────────────── */
let currentLang = localStorage.getItem('gogga_lang') || 'tr';

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('gogga_lang', lang);

  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('lang-ar', lang === 'ar');
  document.body.classList.toggle('lang-tr', lang !== 'ar');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const text = T[lang][key];
    if (text !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else {
        el.innerHTML = text.replace(/\n/g, '<br>');
      }
    }
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive.toString());
  });
}

/* ─── NAVBAR SCROLL ──────────────────────────────────────────────────────── */
const navbar = document.getElementById('navbar');

function handleNavScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}

window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

/* ─── HAMBURGER MENU ─────────────────────────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('navLinks');

function closeMenu() {
  hamburger.classList.remove('open');
  navLinks.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburger?.addEventListener('click', () => {
  const isOpen = navLinks.classList.contains('open');
  if (isOpen) {
    closeMenu();
  } else {
    hamburger.classList.add('open');
    navLinks.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
});

navLinks?.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* ─── SMOOTH SCROLL ──────────────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href').slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 16;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ─── INTERSECTION OBSERVER (Reveal animations) ───────────────────────────── */
const revealClasses = ['.reveal-up', '.reveal-left', '.reveal-right', '.reveal-fade'];
const revealEls = document.querySelectorAll(revealClasses.join(','));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));

/* ─── ACTIVE NAV LINK ─────────────────────────────────────────────────────── */
const sections = ['about', 'highlights', 'menu', 'gallery', 'location'].map(id => document.getElementById(id)).filter(Boolean);

function updateActiveNav() {
  const scrollY = window.scrollY + navbar.offsetHeight + 60;
  let current = '';
  sections.forEach(sec => {
    if (sec.offsetTop <= scrollY) current = sec.id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href')?.slice(1);
    link.classList.toggle('active', href === current);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ─── GALLERY HOVER PARALLAX (subtle) ────────────────────────────────────── */
document.querySelectorAll('.gal-item').forEach(item => {
  item.addEventListener('mousemove', e => {
    const rect = item.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    const img = item.querySelector('img');
    if (img) {
      img.style.transform = `scale(1.06) translate(${x * 8}px, ${y * 8}px)`;
    }
  });
  item.addEventListener('mouseleave', () => {
    const img = item.querySelector('img');
    if (img) img.style.transform = '';
  });
});

/* ─── IMAGE FALLBACK ─────────────────────────────────────────────────────── */
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', function() {
    this.style.visibility = 'hidden';
    this.closest('.gal-item, .menu-item-img, .img-stack-main, .img-stack-accent')
      ?.style.setProperty('background', 'var(--cream-dark)');
  });
});

/* ─── INIT ───────────────────────────────────────────────────────────────── */
applyLang(currentLang);

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

/* hero subtitle tweak for Arabic */
function fixHeroSubtitle(lang) {
  const sub = document.querySelector('.hero-subtitle');
  if (!sub) return;
  if (lang === 'ar') {
    sub.style.fontFamily = "'Noto Sans Arabic', sans-serif";
    sub.style.fontStyle = 'normal';
  } else {
    sub.style.fontFamily = "'Cormorant Garamond', Georgia, serif";
    sub.style.fontStyle = 'italic';
  }
}

const _origApplyLang = applyLang;
// patch to also fix subtitle after apply
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => fixHeroSubtitle(btn.dataset.lang));
});
fixHeroSubtitle(currentLang);
