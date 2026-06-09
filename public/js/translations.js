/* ============================================================
   ACADÉMIE AYLAN — Translation strings
   Supported locales: ar (default / RTL), fr, en
   ============================================================ */

const TRANSLATIONS = {

  /* ── ARABIC (RTL) ── */
  ar: {
    // Navbar
    nav_home:     "الرئيسية",
    nav_programs: "البرامج",
    nav_features: "مميزاتنا",
    nav_contact:  "تواصل معنا",
    nav_register: "التسجيل الآن",

    // Hero
    hero_badge:    "أكاديمية الحلاقة الاحترافية",
    hero_title:    "مدرسة أيلان للحلاقة الاحترافية",
    hero_title_hl: "أيلان",
    hero_tagline:  "ابدأ مسيرتك المهنية في عالم الحلاقة — تدريب احترافي، شهادة معتمدة، ومستقبل واعد",
    hero_cta:      "اكتشف البرامج",
    hero_cta2:     "تواصل معنا",
    hero_scroll:   "اكتشف",

    // Stats
    stat_graduates: "خريج محترف",
    stat_years:     "سنوات خبرة",
    stat_employ:    "نسبة التوظيف",
    stat_programs:  "برنامج تدريبي",

    // Programs section
    programs_label:    "برامجنا التدريبية",
    programs_title:    "اختر البرنامج المناسب لك",
    programs_subtitle: "برامج متكاملة مصممة لتحويلك إلى محترف في عالم الحلاقة",
    program_badge:     "برنامج تدريبي",
    program_start:     "تاريخ البداية",
    program_end:       "تاريخ النهاية",
    program_duration:  "المدة",
    program_location:  "المكان",
    program_location_val: "أكاديمية أيلان",
    program_price_label: "السعر",
    program_register:  "التسجيل الآن ←",
    program_empty:     "لا توجد برامج متاحة حالياً. تابعنا قريباً!",
    currency:          "دج",

    // Features
    features_label: "لماذا أكاديمية أيلان",
    features_title: "مميزات التدريب لدينا",
    feat1_title: "شهادة معتمدة",
    feat1_desc:  "شهادة احترافية معترف بها تفتح لك أبواب العمل في الجزائر والخارج",
    feat2_title: "تدريب عملي",
    feat2_desc:  "تدريب مكثف على عملاء حقيقيين في صالون مجهز بأحدث المعدات",
    feat3_title: "مدربون خبراء",
    feat3_desc:  "أساتذة ذوو خبرة دولية في أحدث أساليب الحلاقة والتصفيف",
    feat4_title: "مواعيد مرنة",
    feat4_desc:  "برامج صباحية ومسائية لتناسب جداولكم الدراسية والمهنية",
    feat5_title: "دعم التوظيف",
    feat5_desc:  "شبكة علاقات واسعة تساعدك في إيجاد فرصة عمل بعد التخرج مباشرة",
    feat6_title: "أدوات احترافية",
    feat6_desc:  "تدريب على أفضل الأدوات والمنتجات المستخدمة في أرقى الصالونات",

    // Contact section
    contact_label:    "تواصل معنا",
    contact_title:    "نحن هنا لمساعدتك",
    contact_subtitle: "تواصل معنا عبر واتساب أو زرنا مباشرة",
    contact_phone:    "الهاتف / واتساب",
    contact_email:    "البريد الإلكتروني",
    contact_address:  "العنوان",

    // Footer
    footer_tagline:  "مدرسة أيلان للحلاقة الاحترافية",
    footer_rights:   "جميع الحقوق محفوظة",

    // Registration form (inscription.html)
    back_home:         "العودة إلى الصفحة الرئيسية",
    program_loading:   "جارٍ تحميل بيانات البرنامج...",
    form_title:        "نموذج التسجيل",
    form_subtitle:     "أكمل بياناتك أدناه — ستُفتح محادثة واتساب جاهزة لإرسالها مباشرة",
    form_firstname:    "الاسم",
    form_lastname:     "اللقب",
    form_phone:        "رقم الهاتف",
    form_city:         "المدينة / المنطقة",
    form_program_sel:  "البرنامج المختار",
    form_ph_firstname: "أدخل اسمك",
    form_ph_lastname:  "أدخل لقبك",
    form_ph_phone:     "0XXX XXX XXX",
    form_ph_city:      "مثال: الجزائر، وهران، قسنطينة...",
    form_required_star:"*",
    form_submit:       "تأكيد التسجيل وإرسال عبر واتساب",
    form_note:         "لتأكيد تسجيلك، يجب دفع {percent}% من مبلغ البرنامج كعربون (أي ما يعادل {amount}) عبر واتساب على الرقم: {wa} أو عبر الحساب البريدي (CCP): {ccp}",
    form_note_prefix:  "⚠️ ملاحظة:",
    form_err_required: "⚠️ يرجى ملء جميع الحقول المطلوبة",
    form_err_program:  "⚠️ لم يتم تحديد برنامج. يرجى العودة واختيار برنامج.",
    form_err_server:   "⚠️ حدث خطأ أثناء الحفظ",

    // Confirmation page
    confirm_title:    "تم إرسال طلب تسجيلك!",
    confirm_thankyou: "شكراً لك",
    confirm_saved:    "تم حفظ بياناتك بنجاح وفُتحت محادثة واتساب جاهزة.",
    confirm_reg:      "المتسجل",
    confirm_prog:     "البرنامج",
    confirm_deposit:  "مبلغ العربون المطلوب",
    confirm_step1:    "أرسل رسالة واتساب التي فُتحت تلقائياً إلى المسؤول",
    confirm_step2:    "ادفع مبلغ العربون عبر CCP وأرسل صورة الإيصال",
    confirm_step3:    "انتظر تأكيد التسجيل من فريق أكاديمية أيلان",
    confirm_back:     "العودة للصفحة الرئيسية",
    confirm_more:     "استعراض البرامج",

    // WhatsApp message
    wa_greeting: "السلام عليكم أستاذ،",
    wa_register:  "أرغب في التسجيل في برنامج",
    wa_fullname:  "الاسم الكامل",
    wa_phone:     "رقم الهاتف",
    wa_city:      "المدينة",
    wa_dates:     "تاريخ البرنامج",
    wa_price:     "سعر البرنامج",
    wa_deposit:   "العربون المطلوب",
    wa_ccp:       "رقم CCP للدفع",
  },

  /* ── FRENCH (LTR) ── */
  fr: {
    // Navbar
    nav_home:     "Accueil",
    nav_programs: "Programmes",
    nav_features: "Nos atouts",
    nav_contact:  "Contact",
    nav_register: "S'inscrire",

    // Hero
    hero_badge:    "École de coiffure professionnelle",
    hero_title:    "École Aylan — Coiffure Professionnelle",
    hero_title_hl: "Aylan",
    hero_tagline:  "Lancez votre carrière dans la coiffure — formation professionnelle, diplôme reconnu, avenir prometteur",
    hero_cta:      "Voir les programmes",
    hero_cta2:     "Nous contacter",
    hero_scroll:   "Découvrir",

    // Stats
    stat_graduates: "diplômés",
    stat_years:     "ans d'expérience",
    stat_employ:    "taux d'emploi",
    stat_programs:  "formations",

    // Programs section
    programs_label:    "Nos formations",
    programs_title:    "Choisissez votre programme",
    programs_subtitle: "Des formations complètes conçues pour faire de vous un professionnel de la coiffure",
    program_badge:     "Programme de formation",
    program_start:     "Date de début",
    program_end:       "Date de fin",
    program_duration:  "Durée",
    program_location:  "Lieu",
    program_location_val: "Académie Aylan",
    program_price_label: "Prix",
    program_register:  "S'inscrire maintenant →",
    program_empty:     "Aucun programme disponible pour le moment. Revenez bientôt !",
    currency:          "DA",

    // Features
    features_label: "Pourquoi Académie Aylan",
    features_title: "Les atouts de notre formation",
    feat1_title: "Diplôme reconnu",
    feat1_desc:  "Un diplôme professionnel reconnu qui ouvre les portes de l'emploi en Algérie et à l'étranger",
    feat2_title: "Formation pratique",
    feat2_desc:  "Entraînement intensif sur de vrais clients dans un salon équipé des derniers matériels",
    feat3_title: "Formateurs experts",
    feat3_desc:  "Enseignants avec une expérience internationale dans les dernières techniques de coiffure",
    feat4_title: "Horaires flexibles",
    feat4_desc:  "Sessions du matin et du soir pour s'adapter à vos contraintes scolaires et professionnelles",
    feat5_title: "Aide à l'emploi",
    feat5_desc:  "Un large réseau de contacts pour vous aider à trouver un emploi dès la fin de la formation",
    feat6_title: "Matériel professionnel",
    feat6_desc:  "Formation sur les meilleurs outils et produits utilisés dans les salons les plus prestigieux",

    // Contact section
    contact_label:    "Contactez-nous",
    contact_title:    "Nous sommes là pour vous aider",
    contact_subtitle: "Contactez-nous via WhatsApp ou venez nous rendre visite",
    contact_phone:    "Téléphone / WhatsApp",
    contact_email:    "E-mail",
    contact_address:  "Adresse",

    // Footer
    footer_tagline: "École Aylan — Coiffure Professionnelle",
    footer_rights:  "Tous droits réservés",

    // Registration form
    back_home:         "Retour à l'accueil",
    program_loading:   "Chargement du programme...",
    form_title:        "Formulaire d'inscription",
    form_subtitle:     "Remplissez vos coordonnées — une conversation WhatsApp s'ouvrira automatiquement",
    form_firstname:    "Prénom",
    form_lastname:     "Nom",
    form_phone:        "Numéro de téléphone",
    form_city:         "Ville / Région",
    form_program_sel:  "Programme sélectionné",
    form_ph_firstname: "Votre prénom",
    form_ph_lastname:  "Votre nom",
    form_ph_phone:     "0XXX XXX XXX",
    form_ph_city:      "Ex : Alger, Oran, Constantine...",
    form_required_star:"*",
    form_submit:       "Confirmer l'inscription via WhatsApp",
    form_note:         "Pour confirmer votre inscription, vous devez verser {percent}% du montant ({amount}) via WhatsApp au numéro : {wa} ou par CCP : {ccp}",
    form_note_prefix:  "⚠️ Note :",
    form_err_required: "⚠️ Veuillez remplir tous les champs obligatoires",
    form_err_program:  "⚠️ Aucun programme sélectionné. Veuillez en choisir un.",
    form_err_server:   "⚠️ Une erreur est survenue",

    // Confirmation page
    confirm_title:    "Inscription envoyée !",
    confirm_thankyou: "Merci",
    confirm_saved:    "Vos données ont été enregistrées et une conversation WhatsApp a été ouverte.",
    confirm_reg:      "Inscrit(e)",
    confirm_prog:     "Programme",
    confirm_deposit:  "Acompte requis",
    confirm_step1:    "Envoyez le message WhatsApp qui s'est ouvert automatiquement",
    confirm_step2:    "Versez l'acompte via CCP et envoyez une photo du reçu",
    confirm_step3:    "Attendez la confirmation de l'équipe Académie Aylan",
    confirm_back:     "Retour à l'accueil",
    confirm_more:     "Voir les programmes",

    // WhatsApp message
    wa_greeting: "Bonjour Professeur,",
    wa_register:  "Je souhaite m'inscrire au programme",
    wa_fullname:  "Nom complet",
    wa_phone:     "Téléphone",
    wa_city:      "Ville",
    wa_dates:     "Dates du programme",
    wa_price:     "Prix du programme",
    wa_deposit:   "Acompte requis",
    wa_ccp:       "Numéro CCP pour le paiement",
  },

  /* ── ENGLISH (LTR) ── */
  en: {
    // Navbar
    nav_home:     "Home",
    nav_programs: "Programs",
    nav_features: "Why Us",
    nav_contact:  "Contact",
    nav_register: "Enroll Now",

    // Hero
    hero_badge:    "Professional Barbering Academy",
    hero_title:    "Aylan Academy — Professional Barbering School",
    hero_title_hl: "Aylan",
    hero_tagline:  "Launch your career in barbering — professional training, recognized certificate, and a bright future",
    hero_cta:      "Explore Programs",
    hero_cta2:     "Contact Us",
    hero_scroll:   "Discover",

    // Stats
    stat_graduates: "graduates",
    stat_years:     "years of experience",
    stat_employ:    "employment rate",
    stat_programs:  "training programs",

    // Programs section
    programs_label:    "Training Programs",
    programs_title:    "Choose the Right Program",
    programs_subtitle: "Complete programs designed to turn you into a professional barber",
    program_badge:     "Training program",
    program_start:     "Start date",
    program_end:       "End date",
    program_duration:  "Duration",
    program_location:  "Location",
    program_location_val: "Aylan Academy",
    program_price_label: "Price",
    program_register:  "Register now →",
    program_empty:     "No programs available right now. Check back soon!",
    currency:          "DA",

    // Features
    features_label: "Why Aylan Academy",
    features_title: "What makes us stand out",
    feat1_title: "Recognized Certificate",
    feat1_desc:  "A professional certificate that opens doors to employment in Algeria and abroad",
    feat2_title: "Hands-on Training",
    feat2_desc:  "Intensive practice on real clients in a salon equipped with the latest tools",
    feat3_title: "Expert Trainers",
    feat3_desc:  "Instructors with international experience in the latest barbering and styling techniques",
    feat4_title: "Flexible Schedule",
    feat4_desc:  "Morning and evening sessions to fit around your study or work commitments",
    feat5_title: "Job Support",
    feat5_desc:  "A wide network to help you land a job immediately after graduation",
    feat6_title: "Pro Tools",
    feat6_desc:  "Training on the best tools and products used in the most prestigious barbershops",

    // Contact section
    contact_label:    "Get in Touch",
    contact_title:    "We're Here to Help",
    contact_subtitle: "Reach us via WhatsApp or come visit us directly",
    contact_phone:    "Phone / WhatsApp",
    contact_email:    "Email",
    contact_address:  "Address",

    // Footer
    footer_tagline: "Aylan Academy — Professional Barbering School",
    footer_rights:  "All rights reserved",

    // Registration form
    back_home:         "Back to Home",
    program_loading:   "Loading program details...",
    form_title:        "Registration Form",
    form_subtitle:     "Fill in your details — a WhatsApp conversation will open automatically",
    form_firstname:    "First Name",
    form_lastname:     "Last Name",
    form_phone:        "Phone Number",
    form_city:         "City / Region",
    form_program_sel:  "Selected Program",
    form_ph_firstname: "Your first name",
    form_ph_lastname:  "Your last name",
    form_ph_phone:     "0XXX XXX XXX",
    form_ph_city:      "E.g. Algiers, Oran, Constantine...",
    form_required_star:"*",
    form_submit:       "Confirm Registration via WhatsApp",
    form_note:         "To confirm your registration, pay {percent}% of the program fee ({amount}) via WhatsApp at: {wa} or by CCP: {ccp}",
    form_note_prefix:  "⚠️ Important:",
    form_err_required: "⚠️ Please fill in all required fields",
    form_err_program:  "⚠️ No program selected. Please go back and choose one.",
    form_err_server:   "⚠️ An error occurred",

    // Confirmation page
    confirm_title:    "Registration Submitted!",
    confirm_thankyou: "Thank you",
    confirm_saved:    "Your details have been saved and a WhatsApp conversation has been opened.",
    confirm_reg:      "Registrant",
    confirm_prog:     "Program",
    confirm_deposit:  "Deposit required",
    confirm_step1:    "Send the WhatsApp message that opened automatically",
    confirm_step2:    "Pay the deposit via CCP and send a photo of the receipt",
    confirm_step3:    "Wait for confirmation from the Aylan Academy team",
    confirm_back:     "Back to Home",
    confirm_more:     "Browse Programs",

    // WhatsApp message
    wa_greeting: "Hello Professor,",
    wa_register:  "I would like to register for the program",
    wa_fullname:  "Full name",
    wa_phone:     "Phone",
    wa_city:      "City",
    wa_dates:     "Program dates",
    wa_price:     "Program price",
    wa_deposit:   "Required deposit",
    wa_ccp:       "CCP number for payment",
  }
};
