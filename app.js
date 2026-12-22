'use strict';

const SCOPE_KEYS = ['tpp', 'fpp', 'redDot', 'x2', 'x3', 'x4', 'x6', 'x8'];
const TRANSLATIONS = {
  ar: {
    navGenerator:'المولّد',navGuide:'دليل الاستخدام',eyebrow:'أداة ضبط مخصصة للاعبين',heroLine1:'اصنع إعداداتك.',heroLine2:'سيطر على ساحة المعركة.',heroDescription:'أنشئ نقطة بداية مناسبة لجهازك وأسلوب لعبك، ثم اضبطها داخل التدريب حتى تصل إلى تحكمك المثالي.',startNow:'ابدأ إنشاء الحساسية',noAccount:'بدون تسجيل · مجاني للاستخدام',metricTypes:'أنواع إعدادات',metricScopes:'مستويات منظار',metricLanguages:'لغتان',workbench:'WORKBENCH / 01',generatorTitle:'مولّد الحساسية',generatorSubtitle:'اختر مواصفاتك وسننشئ لك إعدادات بداية متوازنة.',readyStatus:'جاهز للضبط',deviceProfile:'ملف الجهاز واللعب',deviceProfileSub:'خصص النتيجة حسب احتياجك',deviceBrand:'نوع الجهاز',screenSize:'حجم الشاشة',small:'صغيرة',medium:'متوسطة',large:'كبيرة',fpsLabel:'معدل الإطارات المستهدف',playStyle:'أسلوب اللعب',balanced:'متوازن',balancedDesc:'تحكم وثبات',aggressive:'هجومي',aggressiveDesc:'سرعة واستجابة',precision:'دقيق',precisionDesc:'ثبات وتصويب',gyroMode:'وضع الجيروسكوب',gyroAlways:'تشغيل دائم',gyroScope:'عند فتح المنظار فقط',gyroOff:'إيقاف',generate:'إنشاء إعدادات الحساسية',formNote:'تؤثر الشاشة والإطارات وأسلوب اللعب في القيم؛ اسم الشركة يحدد ملف جهازك فقط.',outputLabel:'YOUR CONFIGURATION / OUTPUT',yourSettings:'إعداداتك المقترحة',copyAll:'نسخ الكل',initialState:'إعداد افتراضي',camera:'حساسية الكاميرا',cameraDesc:'حركة الرؤية بدون إطلاق',ads:'حساسية ADS',adsDesc:'التحكم أثناء إطلاق النار',gyro:'حساسية الجيروسكوب',gyroDesc:'تحريك التصويب بإمالة الجهاز',adsGyro:'ADS للجيروسكوب',adsGyroDesc:'الجيروسكوب أثناء الإطلاق',disclaimer:'هذه قيم مقترحة مولّدة وفق تفضيلاتك وليست إعدادات رسمية من PUBG Mobile. ابدأ بها ثم اختبرها وعدّلها في ساحة التدريب.',quickGuide:'QUICK GUIDE / 02',guideTitle:'اضبطها. اختبرها. أتقنها.',guideSubtitle:'أفضل حساسية هي التي تناسب حركة يدك وطريقة لعبك.',guide1Title:'اختر ملفك',guide1Text:'حدد نوع جهازك وحجم الشاشة ومعدل الإطارات وأسلوب اللعب.',guide2Title:'أنشئ وانسخ',guide2Text:'اضغط على إنشاء الحساسية، ثم انسخ كل قسم إلى إعدادات اللعبة.',guide3Title:'اختبر وعدّل',guide3Text:'جرّب في ساحة التدريب وعدّل القيم تدريجياً حتى تشعر بالثبات.',footerText:'أداة مستقلة من صنع المجتمع. غير تابعة لشركة PUBG أو KRAFTON.',scopeNames:['TPP بدون منظار','FPP بدون منظار','ريد دوت / هولو','منظار 2x','منظار 3x','منظار 4x','منظار 6x','منظار 8x'],generated:'تم التحديث الآن',copySuccess:'تم نسخ الإعدادات',copyFailed:'تعذر النسخ تلقائياً. حدّد النص وانسخه يدوياً.',brandNames:{samsung:'Samsung',iphone:'iPhone',xiaomi:'Xiaomi',redmi:'Redmi',oppo:'OPPO',realme:'realme',huawei:'Huawei',other:'أخرى'},styleNames:{balanced:'متوازن',aggressive:'هجومي',precision:'دقيق'},copyLabels:{camera:'حساسية الكاميرا',ads:'حساسية ADS',gyro:'حساسية الجيروسكوب',adsGyro:'ADS للجيروسكوب'}
  },
  en: {
    navGenerator:'Generator',navGuide:'How to use',eyebrow:'A tuning tool made for players',heroLine1:'Build your setup.',heroLine2:'Own the battleground.',heroDescription:'Create a starting point based on your device and playstyle, then fine-tune it in Training Ground until it feels right.',startNow:'Generate sensitivity',noAccount:'No sign-up · Free to use',metricTypes:'Sensitivity types',metricScopes:'Scope levels',metricLanguages:'Languages',workbench:'WORKBENCH / 01',generatorTitle:'Sensitivity Generator',generatorSubtitle:'Choose your preferences and get a balanced starting setup.',readyStatus:'Ready to tune',deviceProfile:'Device & Play Profile',deviceProfileSub:'Personalize your starting values',deviceBrand:'Device brand',screenSize:'Screen size',small:'Small',medium:'Medium',large:'Large',fpsLabel:'Target frame rate',playStyle:'Playstyle',balanced:'Balanced',balancedDesc:'Control & stability',aggressive:'Aggressive',aggressiveDesc:'Speed & response',precision:'Precision',precisionDesc:'Steady aiming',gyroMode:'Gyroscope mode',gyroAlways:'Always on',gyroScope:'Scope on only',gyroOff:'Off',generate:'Generate sensitivity',formNote:'Screen size, frame rate and playstyle affect values; the brand label identifies your device profile only.',outputLabel:'YOUR CONFIGURATION / OUTPUT',yourSettings:'Your suggested settings',copyAll:'Copy all',initialState:'Default values',camera:'Camera Sensitivity',cameraDesc:'View movement without firing',ads:'ADS Sensitivity',adsDesc:'Control while firing',gyro:'Gyroscope Sensitivity',gyroDesc:'Aim movement by tilting your device',adsGyro:'ADS Gyroscope',adsGyroDesc:'Gyroscope while firing',disclaimer:'These are preference-based suggested values, not official PUBG Mobile settings. Start here, then test and adjust them in Training Ground.',quickGuide:'QUICK GUIDE / 02',guideTitle:'Tune it. Test it. Master it.',guideSubtitle:'The best sensitivity is the one that fits your hands and playstyle.',guide1Title:'Choose your profile',guide1Text:'Select your device brand, screen size, frame rate and playstyle.',guide2Title:'Generate and copy',guide2Text:'Generate your sensitivity, then copy each section into the game settings.',guide3Title:'Test and refine',guide3Text:'Try the values in Training Ground and adjust them gradually until stable.',footerText:'An independent community-made tool. Not affiliated with PUBG or KRAFTON.',scopeNames:['TPP No Scope','FPP No Scope','Red Dot / Holo','2x Scope','3x Scope','4x Scope','6x Scope','8x Scope'],generated:'Updated just now',copySuccess:'Settings copied',copyFailed:'Automatic copy failed. Select the text and copy it manually.',brandNames:{samsung:'Samsung',iphone:'iPhone',xiaomi:'Xiaomi',redmi:'Redmi',oppo:'OPPO',realme:'realme',huawei:'Huawei',other:'Other'},styleNames:{balanced:'Balanced',aggressive:'Aggressive',precision:'Precision'},copyLabels:{camera:'Camera Sensitivity',ads:'ADS Sensitivity',gyro:'Gyroscope Sensitivity',adsGyro:'ADS Gyroscope'}
  }
};

// Baselines are practical starting points, not official or universally optimal values.
const BASELINES = {
  camera: [120, 110, 55, 35, 28, 22, 14, 10],
  ads: [105, 100, 48, 32, 24, 18, 12, 8],
  gyro: [300, 300, 300, 270, 230, 200, 100, 75],
  adsGyro: [300, 300, 280, 250, 220, 190, 95, 70]
};
const state = { language: 'ar', settings: null, results: null };
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
let toastTimer;

function getSettings() {
  const form = $('#settingsForm');
  const data = new FormData(form);
  return {
    brand: String(data.get('brand') || 'samsung'),
    screen: String(data.get('screen') || 'medium'),
    fps: Number(data.get('fps') || 90),
    style: String(data.get('style') || 'balanced'),
    gyro: String(data.get('gyro') || 'always')
  };
}

function generateValues(settings) {
  const styleFactor = { balanced: 1, aggressive: 1.08, precision: 0.92 }[settings.style] || 1;
  const screenFactor = { small: 0.96, medium: 1, large: 1.035 }[settings.screen] || 1;
  const fpsFactor = settings.fps >= 120 ? 1.025 : settings.fps >= 90 ? 1.01 : 1;
  // Brand is recorded in the profile, but a brand name alone cannot justify device-specific tuning.
  const factors = styleFactor * screenFactor * fpsFactor;
  const round = value => Math.max(0, Math.min(400, Math.round(value)));
  const results = {};
  for (const category of Object.keys(BASELINES)) {
    results[category] = BASELINES[category].map((base, index) => {
      let factor = factors;
      if (category === 'ads') factor = factors * (settings.style === 'aggressive' ? 1.035 : settings.style === 'precision' ? 0.96 : 1);
      if (category === 'gyro' || category === 'adsGyro') factor = factors * (settings.style === 'precision' ? 0.97 : 1);
      let value = round(base * factor);
      if ((category === 'gyro' || category === 'adsGyro') && settings.gyro === 'off') value = 0;
      if ((category === 'gyro' || category === 'adsGyro') && settings.gyro === 'scope' && index < 2) value = 0;
      return value;
    });
  }
  return results;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function renderResults(results, settings) {
  const t = TRANSLATIONS[state.language];
  for (const [category, values] of Object.entries(results)) {
    const target = $(`[data-list="${category}"]`);
    target.innerHTML = values.map((value, index) => {
      const width = value === 0 ? 0 : Math.max(3, Math.min(100, value / 4));
      return `<div class="sensitivity-row"><span title="${escapeHtml(t.scopeNames[index])}">${escapeHtml(t.scopeNames[index])}</span><div class="value-wrap"><div class="value-bar"><i style="width:${width}%"></i></div><b>${value}</b></div></div>`;
    }).join('');
  }
  $('#deviceSummary').textContent = `${t.brandNames[settings.brand] || t.brandNames.other} · ${settings.fps} FPS`;
  $('#styleSummary').textContent = t.styleNames[settings.style] || t.styleNames.balanced;
  $('#updatedLabel').textContent = t.generated;
}

function updateLanguage(language) {
  state.language = language;
  const t = TRANSLATIONS[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.title = 'PUBG Mobile Sensitivity Generator Pro';
  $$('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    if (Object.prototype.hasOwnProperty.call(t, key)) element.textContent = t[key];
  });
  $('#languageToggle').innerHTML = language === 'ar' ? 'EN <span>↗</span>' : 'عربي <span>↗</span>';
  $('#languageToggle').setAttribute('aria-label', language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  if (state.results && state.settings) renderResults(state.results, state.settings);
  saveState();
}

function getCopyText(category) {
  const t = TRANSLATIONS[state.language];
  const categories = category ? [category] : Object.keys(state.results || {});
  return categories.map(key => {
    const heading = t.copyLabels[key];
    const values = state.results[key].map((value, index) => `${t.scopeNames[index]}: ${value}`).join('\n');
    return `${heading}\n${values}`;
  }).join('\n\n');
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed'; area.style.opacity = '0';
      document.body.appendChild(area); area.select();
      const copied = document.execCommand('copy');
      area.remove();
      if (!copied) throw new Error('Copy command unavailable');
    }
    showToast(TRANSLATIONS[state.language].copySuccess);
  } catch (error) {
    console.warn('Clipboard operation failed:', error);
    showToast(TRANSLATIONS[state.language].copyFailed);
  }
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function saveState() {
  try {
    localStorage.setItem('sensitivity-pro-preferences', JSON.stringify({
      language: state.language,
      settings: state.settings || getSettings()
    }));
  } catch (error) {
    console.warn('Local storage is unavailable; the tool will still work for this session.', error);
  }
}

function restoreState() {
  try {
    const raw = localStorage.getItem('sensitivity-pro-preferences');
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved && saved.settings) {
      const { brand, screen, fps, style, gyro } = saved.settings;
      if ($('#brand option[value="' + CSS.escape(brand) + '"]')) $('#brand').value = brand;
      const screenInput = $(`input[name="screen"][value="${CSS.escape(screen)}"]`);
      if (screenInput) screenInput.checked = true;
      if ([60, 90, 120].includes(Number(fps))) $('#fps').value = String(fps);
      const styleInput = $(`input[name="style"][value="${CSS.escape(style)}"]`);
      if (styleInput) styleInput.checked = true;
      if (['always', 'scope', 'off'].includes(gyro)) $('#gyro').value = gyro;
    }
    if (saved && ['ar', 'en'].includes(saved.language)) state.language = saved.language;
  } catch (error) {
    console.warn('Saved preferences could not be restored. Resetting preferences.', error);
    try { localStorage.removeItem('sensitivity-pro-preferences'); } catch (_) { /* Storage may be disabled. */ }
  }
}

function generateAndRender(event) {
  if (event) event.preventDefault();
  state.settings = getSettings();
  state.results = generateValues(state.settings);
  renderResults(state.results, state.settings);
  saveState();
}

$('#settingsForm').addEventListener('submit', generateAndRender);
$('#languageToggle').addEventListener('click', () => updateLanguage(state.language === 'ar' ? 'en' : 'ar'));
$('#copyAll').addEventListener('click', () => copyText(getCopyText()));
$$('[data-copy]').forEach(button => button.addEventListener('click', () => {
  if (!state.results) generateAndRender();
  copyText(getCopyText(button.dataset.copy));
}));
$('#settingsForm').addEventListener('change', saveState);
$('#year').textContent = String(new Date().getFullYear());

restoreState();
updateLanguage(state.language);
generateAndRender();

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(error => {
      console.warn('Service worker registration failed; online features remain available.', error);
    });
  });
}
