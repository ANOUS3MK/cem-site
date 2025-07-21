const translationsLoc = {
  ar: {
    "loc-title": "موقع متوسطة أول نوفمبر 1954",
    "loc-subtitle": "أين تقع المتوسطة؟",
    "loc-desc": `تقع متوسطة أول نوفمبر 1954 في موقع استراتيجي داخل مدينة المسيلة،
    وتتميز بسهولة الوصول إليها من مختلف الأحياء المجاورة. محاطة بمرافق حيوية وتتوفر على بيئة تعليمية هادئة وآمنة.`,
    "back-home": "🏠 العودة إلى الصفحة الرئيسية"
  },
  en: {
    "loc-title": "Location of 1st November 1954 Middle School",
    "loc-subtitle": "Where is the school located?",
    "loc-desc": `The school is strategically located in M'sila, easily accessible from nearby neighborhoods.
    It is surrounded by essential facilities and provides a calm and safe educational environment.`,
    "back-home": "🏠 Back to Home Page"
  },
  fr: {
    "loc-title": "Localisation du CEM 1er Novembre 1954",
    "loc-subtitle": "Où se trouve l'établissement ?",
    "loc-desc": `Le CEM 1er Novembre 1954 est situé au cœur de M’sila, facilement accessible depuis les quartiers environnants.
    Il est entouré de services et offre un environnement éducatif calme et sûr.`,
    "back-home": "🏠 Retour à la page d’accueil"
  }
};

function setLanguage(lang) {
  Object.keys(translationsLoc[lang]).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = translationsLoc[lang][id];
  });
  document.body.setAttribute("dir", lang==='ar' ? 'rtl' : 'ltr');
}
