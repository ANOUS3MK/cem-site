const translations = {
  ar: {
    "school-name": "متوسطة أول نوفمبر 1954",
    "about-title": "من نحن؟",
    "about-text": `متوسطة أول نوفمبر 1954 مؤسسة تعليمية عمومية تقع في قلب مدينة المسيلة.
    تأسست بهدف توفير تعليم متوسط عالي الجودة، يركز على القيم الوطنية والتفوق الدراسي والانضباط.
    تسعى المؤسسة إلى خلق بيئة تربوية آمنة ومحفّزة، حيث يعمل الطاقم التربوي والإداري بتفانٍ
    لخدمة التلاميذ وتنمية قدراتهم الفكرية والاجتماعية. كما تدمج المؤسسة التكنولوجيا في العملية التعليمية،
    وتحرص على بناء شخصية المتعلم على أسس المواطنة، الاحترام، والتفكير النقدي والإبداعي.`,
    "unesco-title": `عضو في الجمعيات والنوادي التابعة لليونسكو`,
    "unesco-text": `تفخر متوسطة أول نوفمبر 1954 بانضمامها إلى شبكة المؤسسات التعليمية التابعة لليونسكو.
    تُمثل هذه العضوية التزاماً بمبادئ السلام، التنمية المستدامة، والتنوع الثقافي.
    من خلال الأنشطة التربوية والمشاريع المشتركة، تفتح المؤسسة آفاقاً دولية أمام تلاميذها
    وتمنحهم الفرصة للتفاعل مع القضايا العالمية مثل البيئة، حقوق الإنسان، والحوار بين الثقافات.
    وتُعتبر هذه الشراكة إضافة نوعية للبعد التربوي للمؤسسة وتعزز مكانتها وطنياً ودولياً.`,
    "contact-title": "تواصل معنا",
    "email-label": "البريد الإلكتروني:",
    "phone-label": "الهاتف:",
    "insta-label": "إنستغرام:"
  },
  en: {
    "school-name": "1st November 1954 Middle School",
    "about-title": "Who Are We?",
    "about-text": `The 1st November 1954 Middle School is a public educational institution located in the heart of M'sila.
    It was established to provide high-quality middle education focused on national values, academic excellence, and discipline.
    The school aims to create a safe and stimulating educational environment, integrating technology into learning and encouraging critical and creative thinking.`,
    "unesco-title": "Member of UNESCO Clubs and Associations",
    "unesco-text": `Our school is proud to be part of the UNESCO Associated Schools Network.
    This membership reflects a commitment to peace, sustainability, and cultural diversity.
    Through educational activities and collaborative projects, students engage in global issues and learn to be responsible global citizens.`,
    "contact-title": "Contact Us",
    "email-label": "Email:",
    "phone-label": "Phone:",
    "insta-label": "Instagram:"
  },
  fr: {
    "school-name": "CEM 1er Novembre 1954",
    "about-title": "Qui sommes-nous ?",
    "about-text": `Le CEM 1er Novembre 1954 est un établissement public situé au cœur de M’sila.
    Il vise à offrir un enseignement moyen de qualité, basé sur les valeurs nationales, l'excellence académique et la discipline.
    L’école intègre les technologies et favorise l’épanouissement des élèves dans un environnement sécurisé et motivant.`,
    "unesco-title": "Membre des clubs et associations de l’UNESCO",
    "unesco-text": `Le CEM est fier de faire partie du réseau des écoles associées de l’UNESCO.
    Cet engagement reflète les valeurs de paix, de développement durable et de diversité culturelle.
    Les élèves participent à des projets éducatifs favorisant l’ouverture au monde.`,
    "contact-title": "Contactez-nous",
    "email-label": "E-mail :",
    "phone-label": "Téléphone :",
    "insta-label": "Instagram :"
  }
};

function setLanguage(lang) {
  Object.keys(translations[lang]).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = translations[lang][id];
  });
  document.body.setAttribute("dir", lang==='ar' ? 'rtl' : 'ltr');
}
