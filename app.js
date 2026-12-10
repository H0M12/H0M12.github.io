(() => {
'use strict';

const c = window.SITE_CONTENT;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const strings = {
  ar: {
    skip:'انتقل إلى المحتوى', navLabel:'التنقل الرئيسي', copy:'نسخ', copyLabel:'نسخ البريد', copied:'تم نسخ البريد', railLabel:'فهرس الأقسام', menuLabel:'فتح القائمة',
    navProjects:'الأعمال', navAbout:'عنّي', navContact:'تواصل',
    eyebrow:'حمدي محمد / مطوّر ويب',
    heroTitle:'<span class="line"><span>من فكرة.</span></span><span class="line"><span>إلى <span class="metal-text">تجربة.</span></span></span>',
    heroText:'أنا حمدي. أكتب الكود لأحوّل الأفكار إلى مواقع وتجارب تقدر تستخدمها. هنا جزء من شغلي.',
    explore:'شوف أعمالي', contactMe:'خلّينا نتكلم ↗', heroNote:'مواقع. ألعاب. تفاصيل تفرق.',
    portraitName:'حمدي محمد', portraitRole:'مطوّر ويب', portraitTag:'أفكار على أرض الواقع', photo:'صورة حمدي محمد',
    projectsEyebrow:'٠١ / أعمال مختارة', projectsTitle:'الشغل يتكلم.',
    projectsIntro:'مشروعان، كل واحد بطابعه.<br>جرّب اللعبة، أو اختار خلفيتك الجديدة.',
    gameGalleryLabel:'لقطات فعلية من اللعبة',
    startAlt:'قائمة البداية الفعلية للعبة يا أسطى', settingsAlt:'شاشة إعدادات لعبة يا أسطى',
    gameAlt:'الميكروباص الفعلي داخل لعبة يا أسطى',
    gameType:'لعبة قيادة / أندرويد وويندوز', apk:'تحميل APK', exe:'تحميل EXE',
    expiry:'روابط مؤقتة حتى ١٨ أكتوبر ٢٠٢٧. للاستخدام الشخصي غير التجاري.',
    useTitle:'قبل التحميل · الاستخدام والترخيص',
    useText:'هذه نسخة للاستخدام الشخصي غير التجاري. حقوق إعادة توزيع بعض النماذج والأصوات غير مكتملة التحقق؛ لا تُعد توزيع اللعبة أو أصولها ولا تنشرها تجاريًا أو على المتاجر قبل مراجعة التراخيص أو استبدال الأصول. روابط التحميل مؤقتة وليست استضافة دائمة. لم يُختبر التثبيت على أجهزة أندرويد وويندوز فعلية؛ راجع تحذيرات نظامك قبل التثبيت.',
    wallImageLabel:'صور من مجموعة خلفياتي', wallGalleryLabel:'صور من مجموعة خلفياتي',
    wallAlt:'خلفية أنمي أصلية من مجموعة موقع خلفياتي',
    galleryCaption:'شاشة واحدة. احتمالات كتير.', webType:'موقع خلفيات / طبيعة وأنمي', visit:'اكتشف خلفيتك',
    aboutEyebrow:'٠٢ / عنّي', aboutTitle:'وراء كل تجربة،<br><span class="muted">فضول وفكرة.</span>',
    aboutText:'أنا حمدي محمد، مطوّر ويب. أحب أشوف الفكرة وهي بتاخد شكل، من أول سطر كود لحد ما تبقى تجربة تقدر تفتحها وتجرّبها بنفسك.',
    aboutMore:'الموقع ده مساحة أجمع فيها شغلي: لعبة مستوحاة من الميكروباص المصري، ومجموعة خلفيات تغيّر شكل الشاشة.',
    skillsLabel:'الأدوات', cvNote:'السيرة الذاتية', cv:'قريبًا',
    contactEyebrow:'٠٣ / تواصل', contactTitle:'عندك فكرة؟<br><span class="metal-text">نبدأ بكلام.</span>',
    contactText:'عن مشروع، سؤال، أو حتى رأيك في شغلي.<br>يسعدني أسمع منك.',
    whatsapp:'أو نتكلم على واتساب ↗',
    formHelp:'اكتب رسالتك هنا لفتح مسودة في تطبيق بريدك. الإرسال بيتم من هناك.',
    name:'الاسم', email:'البريد الإلكتروني', subject:'الموضوع', message:'رسالتك', send:'فتح مسودة البريد',
    footer:'حمدي محمد', back:'للأعلى ↑',
    required:'كمّل الحقول واكتب بريدًا إلكترونيًا صحيحًا.',
    draft:'تم طلب فتح مسودة في تطبيق بريدك. راجعها وأرسلها من هناك؛ لم يُرسل الموقع أي رسالة.',
    shotChoice:'اختيار اللقطة', shotHint:'اضغط الصورة للتكبير', closeViewer:'إغلاق',
    themeSilver:'فضي', themeGraphite:'جرافيت', themeAuto:'تلقائي',
    themeTitle:'فضي من ٦ صباحًا إلى ٦ مساءً حسب توقيت جهازك؛ اضغط للتبديل',
    themeAutoTitle:'العودة للمظهر حسب الوقت',
    langAria:'Switch to English',
    gameDesc:'مشوار بطابع مصري: امسك الدركسيون، خد الركاب، وعيش تفاصيل الشارع من جوّه الميكروباص.',
    wallDesc:'من هدوء الطبيعة لعوالم الأنمي. تصفّح المجموعة واختار الصورة اللي تشبه ذوقك.'
  },
  en: {
    skip:'Skip to content', navLabel:'Main navigation', copy:'Copy', copyLabel:'Copy email', copied:'Email copied', railLabel:'Section index', menuLabel:'Open menu',
    navProjects:'Work', navAbout:'About', navContact:'Contact',
    eyebrow:'HAMDI MOHAMED / WEB DEVELOPER',
    heroTitle:'<span class="line"><span>An idea.</span></span><span class="line"><span>A real <span class="metal-text">experience.</span></span></span>',
    heroText:'I’m Hamdi. I turn ideas into websites and digital experiences you can actually use. Here’s a little of what I’ve been building.',
    explore:'Explore my work', contactMe:'Let’s talk ↗', heroNote:'Websites. Games. Details that matter.',
    portraitName:'Hamdi Mohamed', portraitRole:'Web developer', portraitTag:'Ideas, made real', photo:'Portrait of Hamdi Mohamed',
    projectsEyebrow:'01 / SELECTED WORK', projectsTitle:'Let the work speak.',
    projectsIntro:'Two projects. Two different worlds.<br>Take a drive, or find your next wallpaper.',
    gameGalleryLabel:'Actual game screenshots',
    startAlt:'The actual Ya Asta start menu', settingsAlt:'The actual Ya Asta settings screen',
    gameAlt:'The microbus in an actual Ya Asta screenshot',
    gameType:'DRIVING GAME / ANDROID & WINDOWS', apk:'Download APK', exe:'Download EXE',
    expiry:'Temporary links expire 18 October 2027. Personal, non-commercial use.',
    useTitle:'Before downloading · Use & licensing',
    useText:'This build is for personal, non-commercial use. Redistribution rights for some models and sounds have not been fully verified. Do not redistribute the game or its assets, publish it commercially, or upload it to stores before clearing the licenses or replacing those assets. Download links are temporary, not permanent hosting. Installation has not been tested on physical Android or Windows devices; review your system warnings before installing.',
    wallImageLabel:'Images from the Khalfiyati collection', wallGalleryLabel:'Images from the Khalfiyati collection',
    wallAlt:'An anime wallpaper from the Khalfiyati collection',
    galleryCaption:'One screen. A different perspective.', webType:'WALLPAPER WEBSITE / NATURE & ANIME', visit:'Find your wallpaper',
    aboutEyebrow:'02 / ABOUT ME', aboutTitle:'Behind every experience,<br><span class="muted">a little curiosity.</span>',
    aboutText:'I’m Hamdi Mohamed, a web developer. I enjoy watching an idea take shape, from the first line of code to something you can open and try for yourself.',
    aboutMore:'This is where I bring my work together: a game inspired by the Egyptian microbus, and a wallpaper collection for a fresh view of your screen.',
    skillsLabel:'TOOLKIT', cvNote:'Curriculum vitae', cv:'Coming soon',
    contactEyebrow:'03 / CONTACT', contactTitle:'Have an idea?<br><span class="metal-text">Let’s talk.</span>',
    contactText:'A project, a question, or your thoughts on my work.<br>I’d love to hear from you.',
    whatsapp:'Or say hello on WhatsApp ↗',
    formHelp:'This opens a draft in your email app. Review it and send it from there.',
    name:'Name', email:'Email', subject:'Subject', message:'Your message', send:'Open email draft',
    footer:'Hamdi Mohamed', back:'Back to top ↑',
    required:'Please complete all fields and enter a valid email address.',
    draft:'An email draft was requested in your email app. Review and send it there; this website has not sent a message.',
    shotChoice:'Choose a screenshot', shotHint:'Click an image to enlarge', closeViewer:'Close',
    themeSilver:'Silver', themeGraphite:'Graphite', themeAuto:'Auto',
    themeTitle:'Silver from 6am to 6pm in your local time; click to switch',
    themeAutoTitle:'Return to the time-based theme',
    langAria:'التبديل إلى العربية',
    gameDesc:'An Egyptian-style driving experience. Take the wheel, pick up passengers, and see the street from a microbus.',
    wallDesc:'From quiet landscapes to anime worlds. Browse the collection and find an image that feels like you.'
  }
};

const storage = {
  get(k){ try { return localStorage.getItem(k); } catch { return null; } },
  set(k,v){ try { localStorage.setItem(k,v); } catch {} }
};

/* ---------- theme ---------- */
const isDaytime = () => { const h = new Date().getHours(); return h >= 6 && h < 18; };
let silver = isDaytime();
let manualTheme = false;

/* ---------- language ---------- */
let manualLanguage = !!storage.get('eng-lang');
let lang = storage.get('eng-lang')
  || ((navigator.languages || [navigator.language]).some(l => l.toLowerCase().startsWith('ar')) ? 'ar' : 'en');
if (!strings[lang]) lang = 'ar';

function render() {
  const t = strings[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('silver', silver);
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.content = silver ? '#eff1f4' : '#040507';

  document.title = lang === 'ar' ? 'ENG_hamdi — حمدي محمد | مطوّر ويب' : 'ENG_hamdi — Hamdi Mohamed | Web Developer';
  const desc = $('meta[name="description"]');
  if (desc) desc.content = lang === 'ar'
    ? 'حمدي محمد، مطوّر ويب. استكشف لعبة يا أسطى وموقع خلفياتي وتواصل معي مباشرة.'
    : 'Hamdi Mohamed, web developer. Explore Ya Asta! and Khalfiyati, and get in touch.';

  $$('[data-i18n]').forEach(el => { if (t[el.dataset.i18n] !== undefined) el.innerHTML = t[el.dataset.i18n]; });
  $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t[el.dataset.i18nAria]));
  $$('[data-i18n-alt]').forEach(el => { el.alt = t[el.dataset.i18nAlt]; });

  const langBtn = $('#langToggle');
  langBtn.textContent = lang === 'ar' ? 'EN' : 'عربي';
  langBtn.setAttribute('aria-label', t.langAria);

  const themeBtn = $('#themeToggle');
  themeBtn.textContent = silver ? t.themeGraphite : t.themeSilver;
  themeBtn.setAttribute('aria-label', t.themeTitle);
  themeBtn.title = t.themeTitle;
  const autoBtn = $('#themeAuto');
  autoBtn.hidden = !manualTheme;
  autoBtn.textContent = t.themeAuto;
  autoBtn.title = t.themeAutoTitle;

  $('#gameTitle').textContent = lang === 'ar' ? 'يا أسطى! — مشوار ميكروباص' : 'Ya Asta! — Microbus Journey';
  $('#gameDescription').textContent = t.gameDesc;
  $('#wallpaperTitle').textContent = lang === 'ar' ? 'خلفياتي' : 'Khalfiyati';
  $('#wallpaperDescription').textContent = t.wallDesc;
  $('#formStatus').textContent = '';

  $$('.profile').forEach(el => { el.alt = t.photo; });

  // lightbox label
  const lb = $('#lightbox');
  if (lb) lb.setAttribute('aria-label', t.closeViewer);
}

/* ---------- static content wiring ---------- */
$('#gameVersion').textContent = c.projects.game.version;
$('#apkLink').href = c.projects.game.apk;
$('#exeLink').href = c.projects.game.exe;
$('#wallpaperLink').href = c.projects.wallpapers.url;
$$('.profile').forEach(el => { el.src = c.profileImage; });
$('#emailText').textContent = c.email;
$('#emailLink').href = 'mailto:' + c.email;
$('#whatsappLink').href = c.socials.whatsapp;
$('#year').textContent = new Date().getFullYear();

$('#skills').innerHTML = c.skills.map(s => `<li>${s}</li>`).join('');

const icons = {
  facebook:'<path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-1 0-1 1-1z"/>',
  whatsapp:'<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4-1.1l-.4-.2-3 .8.8-2.9-.3-.4A8 8 0 1 1 12 20zm4.5-5.6c-.2-.1-1.4-.7-1.6-.7-.2-.1-.4-.1-.5.2l-.8 1c-.1.1-.3.2-.5.1-1.3-.6-2.5-1.6-3.1-2.8-.2-.3.2-.5.5-.9.1-.2.2-.4.1-.6l-.7-1.7c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.7.6-1 1.3-.8 2.3.3 1.6 1.8 3.6 3.6 4.8 2.2 1.5 3.4 1.6 4.2 1.3.7-.3 1.3-1 1.3-1.7.1-.2.1-.4 0-.5z"/>',
  github:'<path d="M12 1a11 11 0 0 0-3.5 21.4c.6.1.8-.2.8-.5v-2c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.3-5.1-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-3 0 0 .9-.3 3.1 1.1a10.5 10.5 0 0 1 5.6 0c2.1-1.4 3.1-1.1 3.1-1.1.6 1.6.2 2.7.1 3a4.5 4.5 0 0 1 1.1 3c0 4.2-2.6 5.2-5.1 5.5.4.4.8 1.1.8 2.1v3c0 .3.2.6.8.5A11 11 0 0 0 12 1z"/>',
  telegram:'<path d="M21.7 3.3 18.4 20c-.3 1.2-1 1.5-2 1l-5-3.7-2.4 2.3c-.3.3-.6.6-1.2.6l.4-5.1L17.5 7c.4-.4-.1-.6-.6-.3L5.4 14 1 12.6c-1-.3-1-1 .2-1.5L20.7 3c.9-.3 1.6.2 1 1.3z"/>'
};
const names = { facebook:'Facebook', whatsapp:'WhatsApp', github:'GitHub', telegram:'Telegram' };
$('#socials').innerHTML = Object.entries(c.socials).map(([k,v]) =>
  `<a href="${v}" aria-label="${names[k]}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[k] || ''}</svg>${names[k]}</a>`
).join('');

/* ---------- controls ---------- */
$('#themeToggle').onclick = () => { manualTheme = true; silver = !silver; render(); };
$('#themeAuto').onclick = () => { manualTheme = false; silver = isDaytime(); render(); };
$('#langToggle').onclick = () => {
  manualLanguage = true;
  lang = lang === 'ar' ? 'en' : 'ar';
  storage.set('eng-lang', lang);
  render();
};

const menuBtn = $('.menu-toggle');
const menu = $('#menu');
menuBtn.onclick = () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
};
$$('.nav-center a').forEach(a => a.onclick = () => {
  menu.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
});

/* ---------- header + progress ---------- */
const header = $('.site-header');
const progress = $('#progress span');
function onScroll() {
  const y = window.scrollY || document.documentElement.scrollTop;
  header.classList.toggle('scrolled', y > 12);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max).toFixed(4) : 0) + ')';
}


/* ---------- reveal ---------- */
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const revealTargets = $$('[data-reveal]');
if (revealTargets.length && 'IntersectionObserver' in window && !reduced.matches) {
  document.body.classList.add('reveal-ready');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  revealTargets.forEach(el => io.observe(el));
}

/* ---------- lightbox ---------- */
const lightbox = document.createElement('div');
lightbox.id = 'lightbox';
lightbox.className = 'lightbox';
lightbox.setAttribute('role', 'dialog');
lightbox.setAttribute('aria-modal', 'true');
lightbox.hidden = true;
lightbox.innerHTML = '<img alt=""><button type="button" class="lightbox-close" aria-label="Close">×</button>';
document.body.appendChild(lightbox);
const lightboxImg = $('img', lightbox);
function closeLightbox() { lightbox.hidden = true; document.body.style.overflow = ''; }
lightbox.addEventListener('click', closeLightbox);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lightbox.hidden) closeLightbox(); });

/* ---------- galleries ---------- */
function initGallery(deck) {
  if (deck.dataset.galleryReady === '1') return;
  const shots = $$('[data-gallery-item]', deck);
  if (shots.length < 2) return;
  deck.dataset.galleryReady = '1';

  const ui = deck.closest('.project-media')?.querySelector('.dots');
  let index = Math.max(0, shots.findIndex(s => s.classList.contains('is-active')));
  const dots = [];

  if (ui) {
    ui.innerHTML = '';
    shots.forEach((shot, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(i === index));
      b.setAttribute('aria-label', String(i + 1));
      b.onclick = () => show(i);
      ui.appendChild(b);
      dots.push(b);
    });
  }

  function pose() {
    shots.forEach((s, i) => {
      const d = (i - index + shots.length) % shots.length;
      s.dataset.state = d === 0 ? 'active' : d === 1 ? 'next' : d === shots.length - 1 ? 'prev' : 'far';
    });
  }

  function show(next) {
    index = (next + shots.length) % shots.length;
    shots.forEach((s, i) => s.classList.toggle('is-active', i === index));
    dots.forEach((d, i) => d.setAttribute('aria-selected', String(i === index)));
    pose();
  }

  pose();

  let startX = null, startY = null;
  deck.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    startX = e.clientX; startY = e.clientY;
  });
  deck.addEventListener('pointerup', e => {
    if (startX === null) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    startX = startY = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) show(dx < 0 ? index + 1 : index - 1);
  });
  deck.addEventListener('pointercancel', () => { startX = startY = null; });
  deck.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
  });
  deck.addEventListener('click', e => {
    const img = e.target.closest('img');
    if (!img) return;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  });
  deck.style.cursor = 'zoom-in';
}
$$('[data-project-gallery]').forEach(initGallery);

/* ---------- contact form ---------- */
$('#contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.currentTarget;
  const data = new FormData(form);
  const t = strings[lang];
  const valid = ['name','subject','message'].every(k => String(data.get(k) || '').trim())
    && form.elements.email.validity.valid
    && String(data.get('email') || '').trim();
  if (!valid) { $('#formStatus').textContent = t.required; return; }
  const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
  location.href = `mailto:${c.email}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(body)}`;
  $('#formStatus').textContent = t.draft;
});


/* ---------- depth: pointer tilt, specular, scroll parallax ---------- */
const finePointer = matchMedia('(hover:hover) and (pointer:fine)');

function enableTilt(el, opts) {
  if (!el || !finePointer.matches || reduced.matches) return;
  const maxX = (opts && opts.maxX) || 3;
  const maxY = (opts && opts.maxY) || 4;
  let frame = 0, nx = 0, ny = 0, px = 24, py = -12;

  function paint() {
    frame = 0;
    el.style.setProperty('--rx', (-ny * maxX).toFixed(2) + 'deg');
    el.style.setProperty('--ry', (nx * maxY).toFixed(2) + 'deg');
    el.style.setProperty('--px', px.toFixed(1) + '%');
    el.style.setProperty('--py', py.toFixed(1) + '%');
  }

  el.addEventListener('pointermove', e => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    nx = (e.clientX - r.left) / r.width - 0.5;
    ny = (e.clientY - r.top) / r.height - 0.5;
    px = ((e.clientX - r.left) / r.width) * 100;
    py = ((e.clientY - r.top) / r.height) * 100;
    if (!frame) frame = requestAnimationFrame(paint);
  }, { passive: true });

  el.addEventListener('pointerleave', () => {
    if (frame) { cancelAnimationFrame(frame); frame = 0; }
    el.style.removeProperty('--rx');
    el.style.removeProperty('--ry');
    el.style.removeProperty('--px');
    el.style.removeProperty('--py');
  });
}

enableTilt($('#portraitCard'), { maxX: 7, maxY: 9 });
$$('.project-card').forEach(card => enableTilt(card, { maxX: 2.2, maxY: 3 }));

const heroCopy = $('.hero-copy');
const heroStage = $('.portrait-stage');
const auraField = $('.aura');
let lastScrollY = -1;

function depthScroll() {
  const y = window.scrollY || document.documentElement.scrollTop || 0;
  if (y === lastScrollY) return;
  lastScrollY = y;
  const off = reduced.matches || window.innerWidth < 1024;
  if (off) {
    if (heroCopy) heroCopy.style.transform = '';
    if (heroStage) heroStage.style.transform = '';
    if (auraField) auraField.style.transform = '';
    return;
  }
  const k = Math.min(y, 1100);
  if (heroCopy) heroCopy.style.transform = 'translate3d(0,' + (-k * 0.03).toFixed(1) + 'px,0)';
  if (heroStage) heroStage.style.transform = 'translate3d(0,' + (k * 0.055).toFixed(1) + 'px,0)';
  if (auraField) auraField.style.transform = 'translate3d(0,' + (-k * 0.02).toFixed(1) + 'px,0)';
}

let scrollQueued = false;
function scrollFrame() {
  scrollQueued = false;
  onScroll();
  depthScroll();
}
function queueScroll() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(scrollFrame);
}
window.addEventListener('scroll', queueScroll, { passive: true });
window.addEventListener('resize', () => { lastScrollY = -1; queueScroll(); }, { passive: true });

/* ---------- current section in the nav ---------- */
(() => {
  const links = $$('.nav-center a, .rail a').map(a => ({ a, id: (a.getAttribute('href') || '').replace('#', '') }));
  const targets = links.map(l => document.getElementById(l.id)).filter(Boolean);
  if (!targets.length || !('IntersectionObserver' in window)) return;
  const setActive = id => links.forEach(l => {
    if (l.id === id) l.a.setAttribute('aria-current', 'true');
    else l.a.removeAttribute('aria-current');
  });
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  targets.forEach(t => spy.observe(t));
})();

/* ---------- copy email + toast + back to top ---------- */
(() => {
  const btn = $('#copyEmail'), toast = $('#toast'), top = $('#toTop');
  let timer = 0;
  const say = msg => {
    toast.textContent = msg; toast.classList.add('show');
    clearTimeout(timer); timer = setTimeout(() => toast.classList.remove('show'), 2200);
  };
  if (btn) btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(c.email); }
    catch { const r = document.createRange(); r.selectNodeContents($('#emailText')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); try { document.execCommand('copy'); } catch {} s.removeAllRanges(); }
    say(strings[lang].copied);
  });
  if (top && 'IntersectionObserver' in window) {
    const sentinel = document.createElement('div');
    sentinel.style.cssText = 'position:absolute;top:900px;height:1px;width:1px;pointer-events:none';
    document.body.prepend(sentinel);
    new IntersectionObserver(([e]) => top.classList.toggle('show', !e.isIntersecting)).observe(sentinel);
  }
})();

/* ---------- marquee ---------- */
function buildMarquee() {
  const track = $('#marqueeTrack');
  if (!track) return;
  const t = strings[lang];
  const names = [c.projects.game && (lang === 'ar' ? 'يا أسطى!' : 'Ya Asta!'), lang === 'ar' ? 'خلفياتي' : 'Khalfiyati'].filter(Boolean);
  const words = [t.heroNote, ...c.skills, ...names, 'ENG_hamdi'];
  const unit = words.map(w => '<span>' + w + '</span><i></i>').join('');
  track.innerHTML = '<div class="marquee-set">' + unit + '</div><div class="marquee-set">' + unit + '</div>';
}
buildMarquee();
const langBtn = $('#langToggle');
if (langBtn) langBtn.addEventListener('click', () => requestAnimationFrame(buildMarquee));

/* ---------- auto-rotate the stacks while visible ---------- */
(() => {
  if (reduced.matches || !('IntersectionObserver' in window)) return;
  $$('[data-project-gallery]').forEach((deck, n) => {
    const dots = deck.closest('.project-media')?.querySelectorAll('.dots button');
    if (!dots || dots.length < 2) return;
    let timer = 0, visible = false, paused = false, at = 0;
    const tick = () => {
      if (!visible || paused || document.hidden) return;
      const cur = [...dots].findIndex(d => d.getAttribute('aria-selected') === 'true');
      dots[(cur + 1) % dots.length].click();
    };
    const start = () => { clearInterval(timer); timer = setInterval(tick, 4200 + n * 700); };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: .35 }).observe(deck);
    ['pointerenter', 'focusin', 'pointerdown'].forEach(ev => deck.addEventListener(ev, () => { paused = true; }));
    ['pointerleave', 'focusout'].forEach(ev => deck.addEventListener(ev, () => { paused = false; }));
    start();
  });
})();

/* ---------- intro curtain ---------- */
(() => {
  const root = document.documentElement, el = $('#intro');
  if (!el) return;
  if (!root.classList.contains('has-intro')) { el.remove(); return; }
  try { sessionStorage.setItem('eng-intro', '1'); } catch {}
  const done = () => { root.classList.remove('has-intro'); root.classList.add('intro-done'); setTimeout(() => el.remove(), 900); };
  el.addEventListener('click', done);
  setTimeout(() => { el.classList.add('open'); }, 1050);
  setTimeout(done, 1900);
})();

/* ---------- first paint ---------- */
render();
onScroll();
depthScroll();
/* arm the theme cross-fade only after the first paint, so load never flashes */
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('theme-ready')));

/* ---------- country-based default language (country-level only) ---------- */
(async () => {
  if (manualLanguage) return;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const res = await fetch('https://api.country.is/', { signal: controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
    if (!res.ok) throw new Error('unavailable');
    const data = await res.json();
    if (!/^[A-Z]{2}$/.test(data.country) || manualLanguage) return;
    const arab = new Set(['EG','SA','AE','KW','QA','BH','OM','YE','JO','PS','LB','SY','IQ','MA','DZ','TN','LY','SD','MR','SO','DJ','KM']);
    lang = arab.has(data.country) ? 'ar' : 'en';
    render();
  } catch {} finally { clearTimeout(timer); }
})();
})();
