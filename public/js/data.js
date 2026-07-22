// LGOSS STORE — data + i18n
(function () {
  const I = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5"/></svg>',
    tv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="m8 3 4 3 4-3M9 21h6"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>',
    series: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M6 8V5h12v3M9 12h6"/></svg>',
    kids: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M8.5 14.5c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8"/></svg>',
    quality: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="13" rx="2"/><path d="M9 21h6M8 9v5M8 11.5h2.5M10.5 9v5M13.5 9v5l3-2.5-3-2.5z" stroke-linejoin="round"/></svg>',
    speed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4.5 17.5a9 9 0 1 1 15 0"/><path d="m12 13 4-4"/><circle cx="12" cy="14" r="1.6" fill="currentColor"/></svg>',
    devices: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="14" height="10" rx="2"/><path d="M6 19h6"/><rect x="16" y="9" width="6" height="10" rx="1.6"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 5 6v5c0 4.5 3 8.2 7 10 4-1.8 7-5.5 7-10V6z"/><path d="m9 12 2.2 2.2L15.5 9.8"/></svg>',
    headset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="6" rx="1.6"/><rect x="17" y="13" width="4" height="6" rx="1.6"/><path d="M19 19v1a2 2 0 0 1-2 2h-3"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 11a8 8 0 0 0-14.5-3.5M4 13a8 8 0 0 0 14.5 3.5"/><path d="M20 4v4h-4M4 20v-4h4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m6 9 6 6 6-6"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="8" width="17" height="5" rx="1"/><path d="M5 13v7.5h14V13M12 8v12.5"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 3h10v5a5 5 0 0 1-10 0zM7 4H4v2a3.5 3.5 0 0 0 3 3.5M17 4h3v2a3.5 3.5 0 0 1-3 3.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.2 14.8l-.5-.3-3 .8.8-2.9-.3-.5A8 8 0 0 1 12 4zm-3.1 4.3c-.2 0-.5.1-.7.4-.2.3-.9.9-.9 2.1s.9 2.5 1 2.6c.1.2 1.8 2.9 4.5 3.9 2.2.9 2.7.7 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3l-1.7-.8c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.5-1.4-1.8-.1-.3 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.4-.4-.4-.6-.4z"/></svg>',
    bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 9 5H3zM5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 19.5h18"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
    laptop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5" width="16" height="11" rx="1.8"/><path d="M2 19h20"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 13h.01M11 13h6"/></svg>',
    apple: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15.5 7.5c-1.3 0-2.3.7-3.5.7s-2.3-.7-3.5-.7C6 7.5 4 9.5 4 13c0 3.6 2.5 8 4.5 8 1 0 1.7-.7 3.5-.7s2.4.7 3.5.7c2 0 4.5-4.4 4.5-8 0-3.5-2-5.5-4.5-5.5z"/></svg>',
    android: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 16a7 7 0 0 1 14 0z"/><path d="m7.5 6.5 1.5 2M16.5 6.5l-1.5 2"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
  };

  // Pricing per language / currency
  const PRICING = {
    ar: { symbol: 'DH', pos: 'suffix', prices: { m1: 90, m3: 200, m6: 300, m12: 350 } },
    fr: { symbol: '€',  pos: 'suffix', prices: { m1: 9,  m3: 20,  m6: 30,  m12: 35 } },
    en: { symbol: '$',  pos: 'prefix', prices: { m1: 9.60, m3: 21.33, m6: 31.99, m12: 37.32 } },
  };

  function fmtPrice(lang, key) {
    const p = PRICING[lang] || PRICING.fr;
    const v = p.prices[key];
    const str = Number.isInteger(v) ? String(v) : v.toFixed(2);
    return p.pos === 'prefix' ? p.symbol + str : str + ' ' + p.symbol;
  }

  // Neutral, ad-safe plans metadata (no channel-count claims, no "IPTV")
  function makePlans(lang) {
    const feat = {
      ar: {
        base: ['محتوى ترفيهي شامل', 'جودة صورة عالية 4K', 'دعم على جميع الأجهزة', 'تفعيل سريع', 'دعم فني على مدار الساعة'],
        p3: ['كل مميزات باقة الشهر', 'أولوية في الدعم الفني', 'تفعيل فوري', 'استخدام على جهازين'],
        p6: ['كل مميزات باقة 3 أشهر', 'سيرفر احتياطي مجاني', 'محتوى رياضي كامل', 'استخدام على جهازين'],
        p12: ['كل المميزات بدون استثناء', 'ضمان استقرار طوال السنة', 'سيرفر احتياطي مجاني', 'أولوية قصوى في الدعم'],
      },
      fr: {
        base: ['Catalogue divertissement complet', 'Qualité 4K Ultra HD', 'Compatible tous appareils', 'Activation rapide', 'Support 24/7'],
        p3: ['Tout ce qui est dans l\'offre mensuelle', 'Support prioritaire', 'Activation instantanée', '2 appareils simultanés'],
        p6: ['Tout ce qui est dans l\'offre 3 mois', 'Serveur de secours gratuit', 'Contenu sportif complet', '2 appareils simultanés'],
        p12: ['Toutes les fonctionnalités incluses', 'Garantie de stabilité toute l\'année', 'Serveur de secours gratuit', 'Priorité maximale au support'],
      },
      en: {
        base: ['Full entertainment library', '4K Ultra HD quality', 'Works on all devices', 'Fast activation', '24/7 support'],
        p3: ['Everything in monthly', 'Priority support', 'Instant activation', '2 simultaneous devices'],
        p6: ['Everything in 3-month', 'Free backup server', 'Full sports content', '2 simultaneous devices'],
        p12: ['All features included', 'Full-year stability guarantee', 'Free backup server', 'Top priority support'],
      },
    };
    const n = feat[lang] || feat.fr;
    const t = window.LANG.t;
    return [
      { id: 'm1',  key: 'm1',  name: t('plan_1m'),  price: fmtPrice(lang, 'm1'),  note: '', features: n.base },
      { id: 'm3',  key: 'm3',  name: t('plan_3m'),  price: fmtPrice(lang, 'm3'),  note: t('save_28'), features: n.p3 },
      { id: 'm6',  key: 'm6',  name: t('plan_6m'),  price: fmtPrice(lang, 'm6'),  note: t('save_44'), features: n.p6 },
      { id: 'm12', key: 'm12', name: t('plan_12m'), price: fmtPrice(lang, 'm12'), note: t('save_67'), featured: true, features: n.p12 },
    ];
  }

  // Translation dictionary
  const I18N = {
    fr: {
      _dir: 'ltr', _name: 'Français',
      nav_features: 'Avantages', nav_content: 'Contenu', nav_pricing: 'Offres', nav_install: 'Installation', nav_faq: 'FAQ',
      subscribe: 'S\'abonner', subscribe_now: 'S\'abonner maintenant', view_plans: 'Voir les offres',
      hero_kicker: '✦ Divertissement Premium · Films · Séries · Sport en 4K',
      hero_title_a: 'Un univers complet de', hero_title_b: 'divertissement', hero_title_c: 'à votre façon',
      hero_sub: 'Les derniers films, séries et milliers de chaînes de divertissement en qualité 4K véritable — sans interruption, sans limite.',
      hero_badge_1: 'Activation instantanée', hero_badge_2: 'Fonctionne partout dans le monde', hero_badge_3: 'Garantie de remboursement', hero_badge_4: 'Paiement sécurisé',
      hero_rating: '4.9 / 5 par plus de',  hero_rating_2: 'abonnés dans le monde',
      stat_ch: 'chaînes en direct', stat_vod: 'films & séries', stat_uptime: 'stabilité', stat_support: 'support',
      features_kicker: 'Pourquoi nous ?', features_title: 'Une expérience de divertissement complète, tout en un.',
      f1_t: 'Qualité 4K véritable', f1_x: 'Image ultra-nette jusqu\'en 4K Ultra HD avec son surround, pour une expérience cinéma chez vous.',
      f2_t: 'Serveurs puissants', f2_x: 'Infrastructure professionnelle qui garantit une diffusion fluide sans coupure, même aux heures de pointe.',
      f3_t: 'Compatible tous appareils', f3_x: 'Smart TV, Android, iPhone, ordinateur et box — un seul abonnement partout.',
      f4_t: 'Stabilité 99.9%', f4_x: 'Service stable toute l\'année avec protection et sauvegarde continue.',
      f5_t: 'Support 24/7', f5_x: 'Équipe disponible jour et nuit sur WhatsApp pour vous aider en quelques minutes.',
      f6_t: 'Mises à jour continues', f6_x: 'Les derniers films et séries ajoutés dès leur sortie, avec mise à jour permanente.',
      f7_t: 'Sous-titres multi-langues', f7_x: 'La plupart des contenus disponibles en français, anglais, arabe et plus encore.',
      f8_t: 'Sans publicité', f8_x: 'Profitez de vos films et matchs sans aucune interruption publicitaire.',
      showcase_kicker: 'Contenu', showcase_title: 'Les derniers films et séries, dès leur sortie',
      showcase_text: 'Une bibliothèque géante mise à jour chaque jour : les dernières productions mondiales et arabes en 4K, ajoutées instantanément — sans attente et sans publicité.',
      show_row_top: 'Les plus vus cette semaine', show_row_top_s: 'Films et séries internationaux',
      show_row_ar: 'Productions arabes', show_row_ar_s: 'Dernières productions arabes et marocaines',
      pricing_kicker: 'Offres & tarifs', pricing_title: 'Choisissez l\'offre qui vous convient',
      pricing_text: 'Paiement en une fois — sans reconduction automatique, sans frais cachés.',
      plan_1m: '1 mois', plan_3m: '3 mois', plan_6m: '6 mois', plan_12m: '12 mois',
      save_28: 'Économisez 26%', save_44: 'Économisez 44%', save_67: 'Économisez 68% — Meilleure valeur',
      plan_flag: 'Le plus demandé', plan_order: 'Choisir cette offre',
      devices_kicker: 'Installation', devices_title: 'Trois étapes et vous êtes prêt',
      step1_t: 'Choisissez votre offre', step1_x: 'Sélectionnez la durée qui vous convient et validez votre commande en moins de 2 minutes.',
      step2_t: 'Recevez vos accès', step2_x: 'Nous vous envoyons votre code d\'activation et les liens des applications sur WhatsApp ou email.',
      step3_t: 'Installez et profitez', step3_x: 'Installez l\'application, entrez le code et profitez de tout le contenu.',
      devices_sub: 'Fonctionne sur tous vos appareils',
      dev_tv: 'Smart TV', dev_and: 'Android', dev_ios: 'iPhone / iPad', dev_pc: 'Ordinateur', dev_box: 'Box décodeur', dev_ph: 'Smartphones',
      reasons_kicker: 'Pourquoi LGOSS STORE ?', reasons_title_a: 'Autres raisons', reasons_title_b: 'de nous rejoindre',
      reasons_text: 'Un service conçu pour les passionnés — chaque détail construit autour de la stabilité, la qualité et une expérience qui fonctionne du premier coup, partout dans le monde.',
      r1_t: 'Activation en 60 secondes', r1_x: 'Vos accès dès le paiement — sans matériel supplémentaire, sans frais d\'installation.',
      r2_t: 'Diffusion sans coupure', r2_x: 'Serveurs dédiés et lignes de secours pour une diffusion fluide même sur les grands matchs.',
      r3_t: 'Qualité 4K UHD', r3_x: 'Full HD minimum, et 4K sur le contenu premium — plus net que le satellite.',
      r4_t: 'Contenus du monde entier', r4_x: 'Sport mondial, chaînes arabes, européennes, américaines et asiatiques — accessible partout.',
      r5_t: 'Tous les appareils', r5_x: 'Smart TV, Fire Stick, MAG, Android, iPhone, PC — avec guides d\'installation prêts.',
      r6_t: 'Support humain 24/7', r6_x: 'Une vraie équipe qui répond sur WhatsApp toute l\'année.',
      r7_t: 'Paiement simple et sûr', r7_x: 'Virement bancaire direct — nous vous envoyons les informations sur WhatsApp.',
      r8_t: 'Garantie de remboursement', r8_x: 'Garantie de 2 jours sur les offres 3 mois et plus — remboursement complet sans questions.',
      quotes_kicker: 'Avis des abonnés', quotes_title: 'Vraies conversations avec nos abonnés',
      quotes_text: 'Captures directes de WhatsApp — confiance continue avec plus de 43 000 abonnés',
      rating_meta: 'Note moyenne de plus de 43 000 abonnés',
      faq_kicker: 'FAQ', faq_title: 'Une question ? Nous avons la réponse',
      cta_h_a: 'Abonnez-vous maintenant..', cta_h_b: 'et découvrez le divertissement sans limite',
      cta_p: 'Activation instantanée en quelques minutes, support 24/7 et qualité à la hauteur de vos moments.',
      footer_terms: 'Conditions d\'utilisation', footer_refund: 'Politique de remboursement', footer_privacy: 'Politique de confidentialité',
      footer_pay: 'Moyens de paiement acceptés', footer_rights: '© 2026 LGOSS STORE — Tous droits réservés',
      duo_kicker: 'Votre choix est plus simple que vous ne le pensez', duo_title: 'Commencez par un mois.. ou gagnez toute une année',
      duo_text: 'La plupart de nos abonnés commencent par un mois, puis reviennent pour l\'année. Économisez dès le départ.',
      duo_a_h: 'Commencer petit', duo_a_l1: 'Tout le contenu sans exception', duo_a_l2: 'Qualité 4K véritable', duo_a_l3: 'Activation en quelques minutes', duo_a_btn: 'Commencer par 1 mois',
      duo_b_flag: 'Choix intelligent — Économisez 68%', duo_b_h: 'Une année complète de divertissement', duo_b_sub: 'Prix bloqué — sans aucune augmentation au renouvellement',
      duo_b_l1: 'Un an à moins d\'un tiers du prix mensuel', duo_b_l2: 'Serveur de secours gratuit et priorité au support', duo_b_l3: 'Prix bloqué au renouvellement', duo_b_btn: 'S\'abonner pour un an',
      duo_guarantee: 'Garantie de remboursement complet sous 2 jours — si le service ne vous plaît pas, nous vous remboursons.',
      how_kicker: 'Comment ça marche ?', how_title_a: 'De la commande au visionnage en', how_title_b: '4 étapes',
      how1_t: 'Choisissez votre offre', how1_x: 'Sélectionnez la durée qui vous convient.',
      how2_t: 'Confirmation par message', how2_x: 'Nous vous envoyons la confirmation avec les détails de paiement.',
      how3_t: 'Paiement sécurisé', how3_x: 'Suivez les instructions pour un virement bancaire simple et sûr.',
      how4_t: 'Aide à l\'installation', how4_x: 'Notre équipe vous accompagne étape par étape pour démarrer.',
      how_cta: 'Commencer par 1 mois à',
      trust_1: 'Activation instantanée', trust_2: 'Garantie 2 jours', trust_3: 'Paiement 100% sécurisé', trust_4: 'Support humain 24/7',
      channels_kicker: 'Contenu', channels_title_a: 'Un catalogue', channels_title_b: 'du monde entier',
      channels_text: 'Sport, actualités, films, séries et contenu enfants — arabe et international en qualité 4K.',
      channels_note: 'Ce n\'est qu\'un aperçu — le catalogue complet couvre tout le monde',
      leagues_kicker: 'Les plus grandes compétitions sportives en un seul endroit',
      sticky_a: 'Offres à partir de', sticky_b: 'Activation instantanée + garantie 2 jours',
      wa_msg: 'Bonjour 👋 je souhaite m\'abonner à LGOSS STORE, pouvez-vous m\'aider ?',
      wa_title: 'Contactez-nous sur WhatsApp',
      back_top: 'Retour en haut', close: 'Fermer',
      lang_label: 'Langue', menu: 'Menu',
      cc1: 'Chaînes sport direct', cc2: 'Chaînes internationales', cc3: 'Chaînes enfants & famille', cc4: 'Info & documentaires', cc5: 'Films & contenu ciné', cc6: 'Épisodes séries & shows',
      cc_note: 'Toutes les catégories dans toutes les offres — sans surcoût',
      pay_label: 'Paiement par virement bancaire',
    },
    ar: {
      _dir: 'rtl', _name: 'العربية',
      nav_features: 'المميزات', nav_content: 'المحتوى', nav_pricing: 'الباقات', nav_install: 'طريقة التشغيل', nav_faq: 'الأسئلة الشائعة',
      subscribe: 'اشترك', subscribe_now: 'اشترك الآن', view_plans: 'شاهد الباقات',
      hero_kicker: '✦ ترفيه بريميوم · أفلام · مسلسلات · رياضة بجودة 4K',
      hero_title_a: 'عالم كامل من', hero_title_b: 'الترفيه', hero_title_c: 'تعيشه بطريقتك',
      hero_sub: 'أحدث الأفلام والمسلسلات وآلاف قنوات الترفيه بجودة 4K حقيقية.. بدون تقطيع، وبلا حدود.',
      hero_badge_1: 'تفعيل فوري', hero_badge_2: 'يعمل في جميع دول العالم', hero_badge_3: 'ضمان استرداد', hero_badge_4: 'دفع آمن',
      hero_rating: '4.9 / 5 من', hero_rating_2: 'مشترك حول العالم',
      stat_ch: 'قناة مباشرة', stat_vod: 'فيلم ومسلسل', stat_uptime: 'ثبات', stat_support: 'دعم فني',
      features_kicker: 'لماذا نحن؟', features_title: 'تجربة ترفيهية متكاملة.. كل ما تحتاجه في مكان واحد',
      f1_t: 'جودة 4K حقيقية', f1_x: 'صورة فائقة الوضوح حتى 4K Ultra HD مع صوت محيطي، لتجربة سينمائية كاملة في بيتك.',
      f2_t: 'سيرفرات قوية وسرعة عالية', f2_x: 'بنية سيرفرات احترافية تضمن بثاً سلساً بدون تقطيع حتى في أوقات الذروة.',
      f3_t: 'متوافق مع جميع الأجهزة', f3_x: 'Smart TV، أندرويد، آيفون، كمبيوتر — اشتراك واحد يشتغل في كل مكان.',
      f4_t: 'ثبات واستقرار 99.9%', f4_x: 'خدمة مستقرة على مدار السنة مع أنظمة حماية ونسخ احتياطي.',
      f5_t: 'دعم فني 24/7', f5_x: 'فريق دعم متواجد ليلاً ونهاراً عبر واتساب لمساعدتك بسرعة.',
      f6_t: 'تحديثات مستمرة للمحتوى', f6_x: 'أحدث الأفلام والمسلسلات تُضاف فور صدورها، مع تحديث دائم.',
      f7_t: 'ترجمة بعدة لغات', f7_x: 'أغلب الأفلام والمسلسلات متوفرة بترجمة احترافية بعدة لغات.',
      f8_t: 'مشاهدة بدون إعلانات', f8_x: 'استمتع بأفلامك ومبارياتك دون أي إعلانات مزعجة.',
      showcase_kicker: 'المحتوى', showcase_title: 'أحدث الأفلام والمسلسلات.. فور صدورها',
      showcase_text: 'مكتبة ضخمة تتجدّد يومياً: أحدث الأفلام والمسلسلات العالمية والعربية بجودة 4K.',
      show_row_top: 'الأكثر مشاهدة هذا الأسبوع', show_row_top_s: 'أفلام ومسلسلات عالمية',
      show_row_ar: 'دراما عربية', show_row_ar_s: 'أحدث الإنتاجات العربية والمغربية',
      pricing_kicker: 'الباقات والأسعار', pricing_title: 'اختر الباقة المناسبة لك',
      pricing_text: 'جميع الأسعار بالدرهم المغربي، تُدفع مرة واحدة — بدون تجديد تلقائي.',
      plan_1m: 'شهر واحد', plan_3m: '3 أشهر', plan_6m: '6 أشهر', plan_12m: '12 شهراً',
      save_28: 'وفّر 26%', save_44: 'وفّر 44%', save_67: 'وفّر 68% — الأفضل قيمة',
      plan_flag: 'الأكثر طلباً', plan_order: 'اطلب هذه الباقة',
      devices_kicker: 'طريقة التشغيل', devices_title: 'ثلاث خطوات.. وتبدأ المشاهدة',
      step1_t: 'اختر باقتك وأتمم الطلب', step1_x: 'حدّد المدة المناسبة وأكمل عملية الشراء في أقل من دقيقتين.',
      step2_t: 'تصلك بيانات التفعيل فوراً', step2_x: 'نرسل لك كود التفعيل وروابط التطبيقات على واتساب أو البريد.',
      step3_t: 'ثبّت التطبيق وابدأ المشاهدة', step3_x: 'حمّل التطبيق، أدخل الكود، واستمتع بكل المحتوى.',
      devices_sub: 'يشتغل على جميع أجهزتك',
      dev_tv: 'Smart TV', dev_and: 'أندرويد', dev_ios: 'آيفون / آيباد', dev_pc: 'كمبيوتر', dev_box: 'أجهزة الاستقبال', dev_ph: 'هواتف ذكية',
      reasons_kicker: 'لماذا LGOSS STORE؟', reasons_title_a: 'أسباب إضافية', reasons_title_b: 'للانضمام',
      reasons_text: 'خدمة مصممة لعشاق المشاهدة الجادّين — كل تفصيل مبني حول الاستقرار والجودة، أينما كنت.',
      r1_t: 'تفعيل خلال 60 ثانية', r1_x: 'تصلك بيانات الاشتراك فور الدفع — بدون أجهزة إضافية.',
      r2_t: 'بث لا يتجمد وقت الذروة', r2_x: 'سيرفرات مخصصة وخطوط احتياطية تضمن بثاً سلساً.',
      r3_t: 'جودة 4K UHD', r3_x: 'Full HD كحد أدنى، و 4K على المحتوى المميز — أوضح من القمر الصناعي.',
      r4_t: 'محتوى من كل العالم', r4_x: 'رياضة عالمية، قنوات عربية وأوروبية وأمريكية وآسيوية.',
      r5_t: 'يعمل على كل الأجهزة', r5_x: 'Smart TV، Fire Stick، أندرويد، آيفون، حاسوب — مع أدلة تثبيت جاهزة.',
      r6_t: 'دعم بشري 24/7', r6_x: 'فريق حقيقي يرد على واتساب كل أيام السنة.',
      r7_t: 'دفع بسيط وآمن', r7_x: 'تحويل بنكي مباشر — نرسل لك معلومات الحساب على واتساب.',
      r8_t: 'ضمان استرداد المبلغ', r8_x: 'ضمان يومين على باقات 3 أشهر فما فوق.',
      quotes_kicker: 'آراء المشتركين', quotes_title: 'محادثات حقيقية مع مشتركينا',
      quotes_text: 'لقطات مباشرة من واتساب — ثقة متواصلة مع أكثر من 43,000 مشترك',
      rating_meta: 'متوسط تقييم أكثر من 43,000 مشترك',
      faq_kicker: 'الأسئلة الشائعة', faq_title: 'عندك سؤال؟ عندنا الجواب',
      cta_h_a: 'اشترك الآن..', cta_h_b: 'واكتشف عالم الترفيه بلا حدود',
      cta_p: 'تفعيل فوري خلال دقائق، دعم فني على مدار الساعة، وجودة تستحقها لحظاتك.',
      footer_terms: 'شروط الاستخدام', footer_refund: 'سياسة الاسترداد', footer_privacy: 'سياسة الخصوصية',
      footer_pay: 'طرق الدفع المتاحة', footer_rights: '© 2026 LGOSS STORE — جميع الحقوق محفوظة',
      duo_kicker: 'قرارك أسهل مما تظن', duo_title: 'جرّب شهراً.. أو اربح سنة كاملة',
      duo_text: 'أغلب مشتركينا يبدأون بشهر، ثم يعودون لباقة السنة. وفّر على نفسك الطريق.',
      duo_a_h: 'ابدأ بسيطاً', duo_a_l1: 'كل المحتوى بدون استثناء', duo_a_l2: 'جودة 4K حقيقية', duo_a_l3: 'تفعيل فوري خلال دقائق', duo_a_btn: 'ابدأ بشهر واحد',
      duo_b_flag: 'الخيار الذكي — وفّر 68%', duo_b_h: 'سنة كاملة من الترفيه', duo_b_sub: 'سعر مجمّد — بدون أي زيادة عند التجديد',
      duo_b_l1: 'سنة كاملة بأقل من ثلث سعر الاشتراك الشهري', duo_b_l2: 'سيرفر احتياطي مجاني وأولوية قصوى في الدعم', duo_b_l3: 'سعر مجمّد عند التجديد', duo_b_btn: 'اشترك سنة كاملة الآن',
      duo_guarantee: 'ضمان استرداد كامل خلال يومين — إن لم تعجبك الخدمة، نعيد لك المبلغ',
      how_kicker: 'كيف تتم العملية؟', how_title_a: 'من الطلب إلى المشاهدة في', how_title_b: '4 خطوات',
      how1_t: 'اختر باقتك', how1_x: 'اختر المدة التي تناسبك.',
      how2_t: 'توصلك رسالة تأكيد', how2_x: 'نرسل لك تأكيد الطلب مع كل تفاصيل إتمام الدفع.',
      how3_t: 'أتمم الدفع بأمان', how3_x: 'اتبع التعليمات لإتمام الدفع عبر تحويل بنكي بسيط وآمن.',
      how4_t: 'نساعدك في التشغيل', how4_x: 'يتواصل معك فريقنا بعد الدفع مباشرة ليرشدك خطوة بخطوة.',
      how_cta: 'ابدأ بشهر واحد بـ',
      trust_1: 'تفعيل فوري', trust_2: 'ضمان يومين', trust_3: 'دفع آمن 100%', trust_4: 'دعم بشري 24/7',
      channels_kicker: 'المحتوى', channels_title_a: 'محتوى', channels_title_b: 'من كل العالم',
      channels_text: 'رياضة، أخبار، أفلام، مسلسلات وقنوات أطفال — عربية وعالمية بجودة تصل إلى 4K.',
      channels_note: 'وهذه مجرد عيّنة — القائمة الكاملة تشمل كل الدول',
      leagues_kicker: 'أقوى البطولات الرياضية في مكان واحد',
      sticky_a: 'باقات تبدأ من', sticky_b: 'تفعيل فوري + ضمان يومين',
      wa_msg: 'مرحباً 👋 أريد الاشتراك في LGOSS STORE، هل يمكنكم مساعدتي؟',
      wa_title: 'تواصل معنا عبر واتساب',
      back_top: 'العودة إلى الأعلى', close: 'إغلاق',
      lang_label: 'اللغة', menu: 'القائمة',
      cc1: 'قناة رياضية مباشرة', cc2: 'قناة عربية وعالمية', cc3: 'قناة أطفال وعائلة', cc4: 'قناة أخبار ووثائقيات', cc5: 'فيلم ومحتوى سينمائي', cc6: 'حلقة مسلسلات وعروض',
      cc_note: 'كل التصنيفات متوفرة في جميع الباقات — بدون أي زيادة',
      pay_label: 'الدفع عبر تحويل بنكي',
    },
    en: {
      _dir: 'ltr', _name: 'English',
      nav_features: 'Features', nav_content: 'Content', nav_pricing: 'Plans', nav_install: 'How it works', nav_faq: 'FAQ',
      subscribe: 'Subscribe', subscribe_now: 'Subscribe now', view_plans: 'View plans',
      hero_kicker: '✦ Premium Entertainment · Movies · Series · Sports in 4K',
      hero_title_a: 'A whole world of', hero_title_b: 'entertainment', hero_title_c: 'your way',
      hero_sub: 'Latest movies, series and thousands of entertainment channels in true 4K quality — no interruptions, no limits.',
      hero_badge_1: 'Instant activation', hero_badge_2: 'Works worldwide', hero_badge_3: 'Refund guarantee', hero_badge_4: 'Secure payment',
      hero_rating: '4.9 / 5 from', hero_rating_2: 'subscribers worldwide',
      stat_ch: 'live channels', stat_vod: 'movies & series', stat_uptime: 'uptime', stat_support: 'support',
      features_kicker: 'Why us?', features_title: 'A complete entertainment experience, all in one place.',
      f1_t: 'True 4K quality', f1_x: 'Ultra-sharp picture up to 4K Ultra HD with surround sound.',
      f2_t: 'Powerful servers', f2_x: 'Professional infrastructure ensures smooth streaming with no buffering.',
      f3_t: 'All devices supported', f3_x: 'Smart TV, Android, iPhone, PC — one subscription, everywhere.',
      f4_t: '99.9% stability', f4_x: 'Stable service year-round with protection and backup systems.',
      f5_t: '24/7 support', f5_x: 'Team available day and night on WhatsApp to help you.',
      f6_t: 'Constant content updates', f6_x: 'Latest movies and series added the moment they release.',
      f7_t: 'Multi-language subtitles', f7_x: 'Most content available in English, French, Arabic and more.',
      f8_t: 'Ad-free viewing', f8_x: 'Enjoy your movies and matches without any ad interruptions.',
      showcase_kicker: 'Content', showcase_title: 'Latest movies and series, as soon as they release',
      showcase_text: 'A massive library updated daily: the latest world and Arabic productions in 4K, added instantly — no waiting, no ads.',
      show_row_top: 'Most watched this week', show_row_top_s: 'International movies and series',
      show_row_ar: 'Arabic drama', show_row_ar_s: 'Latest Arabic and Moroccan productions',
      pricing_kicker: 'Plans & pricing', pricing_title: 'Choose the plan that fits you',
      pricing_text: 'One-time payment — no auto-renewal, no hidden fees.',
      plan_1m: '1 month', plan_3m: '3 months', plan_6m: '6 months', plan_12m: '12 months',
      save_28: 'Save 26%', save_44: 'Save 44%', save_67: 'Save 68% — Best value',
      plan_flag: 'Most popular', plan_order: 'Choose this plan',
      devices_kicker: 'How it works', devices_title: 'Three steps and you\'re ready',
      step1_t: 'Choose your plan', step1_x: 'Pick the duration that suits you and check out in less than 2 minutes.',
      step2_t: 'Receive your access', step2_x: 'We send activation code and app links on WhatsApp or email.',
      step3_t: 'Install and enjoy', step3_x: 'Install the app, enter the code and enjoy all content.',
      devices_sub: 'Works on all your devices',
      dev_tv: 'Smart TV', dev_and: 'Android', dev_ios: 'iPhone / iPad', dev_pc: 'Computer', dev_box: 'Set-top box', dev_ph: 'Smartphones',
      reasons_kicker: 'Why LGOSS STORE?', reasons_title_a: 'More reasons', reasons_title_b: 'to join',
      reasons_text: 'A service built for serious viewers — every detail focused on stability, quality, and an experience that works right away, anywhere in the world.',
      r1_t: 'Activation in 60 seconds', r1_x: 'Access delivered right after payment — no extra hardware, no setup fees.',
      r2_t: 'No freezing at peak time', r2_x: 'Dedicated servers and backup lines guarantee smooth streaming.',
      r3_t: '4K UHD quality', r3_x: 'Full HD minimum, 4K on premium content — sharper than satellite.',
      r4_t: 'Content from around the world', r4_x: 'World sports, Arabic, European, American and Asian channels.',
      r5_t: 'Works on all devices', r5_x: 'Smart TV, Fire Stick, MAG, Android, iPhone, PC — with install guides ready.',
      r6_t: 'Human 24/7 support', r6_x: 'A real team answering on WhatsApp every day of the year.',
      r7_t: 'Simple and safe payment', r7_x: 'Direct bank transfer — we send account info on WhatsApp.',
      r8_t: 'Refund guarantee', r8_x: '2-day guarantee on 3-month plans and up — full refund, no questions asked.',
      quotes_kicker: 'Subscriber reviews', quotes_title: 'Real conversations with our subscribers',
      quotes_text: 'Direct WhatsApp screenshots — continued trust from 43,000+ subscribers',
      rating_meta: 'Average rating from 43,000+ subscribers',
      faq_kicker: 'FAQ', faq_title: 'Got a question? We have the answer',
      cta_h_a: 'Subscribe now..', cta_h_b: 'and discover entertainment without limits',
      cta_p: 'Instant activation in minutes, 24/7 support and quality worthy of your moments.',
      footer_terms: 'Terms of use', footer_refund: 'Refund policy', footer_privacy: 'Privacy policy',
      footer_pay: 'Accepted payment methods', footer_rights: '© 2026 LGOSS STORE — All rights reserved',
      duo_kicker: 'Your choice is easier than you think', duo_title: 'Try a month.. or win a whole year',
      duo_text: 'Most of our subscribers start with a month, then come back for the year plan. Save yourself the trip.',
      duo_a_h: 'Start small', duo_a_l1: 'All content, no exceptions', duo_a_l2: 'True 4K quality', duo_a_l3: 'Instant activation', duo_a_btn: 'Start with 1 month',
      duo_b_flag: 'Smart choice — Save 68%', duo_b_h: 'A whole year of entertainment', duo_b_sub: 'Locked price — no increase at renewal',
      duo_b_l1: 'A year for less than a third of the monthly price', duo_b_l2: 'Free backup server and top-priority support', duo_b_l3: 'Locked price at renewal', duo_b_btn: 'Subscribe for a year',
      duo_guarantee: 'Full refund guarantee within 2 days — if the service doesn\'t satisfy, we refund you',
      how_kicker: 'How does it work?', how_title_a: 'From order to viewing in', how_title_b: '4 steps',
      how1_t: 'Choose your plan', how1_x: 'Pick the duration that fits you.',
      how2_t: 'Confirmation message', how2_x: 'We send order confirmation with all payment details.',
      how3_t: 'Secure payment', how3_x: 'Follow instructions for a simple, safe bank transfer.',
      how4_t: 'Install help', how4_x: 'Our team guides you step by step after payment.',
      how_cta: 'Start with 1 month at',
      trust_1: 'Instant activation', trust_2: '2-day guarantee', trust_3: '100% secure payment', trust_4: 'Human 24/7 support',
      channels_kicker: 'Content', channels_title_a: 'A catalog', channels_title_b: 'from around the world',
      channels_text: 'Sports, news, movies, series and kids channels — Arabic and international up to 4K.',
      channels_note: 'This is just a sample — the full catalog covers the whole world',
      leagues_kicker: 'The biggest sports competitions in one place',
      sticky_a: 'Plans from', sticky_b: 'Instant activation + 2-day guarantee',
      wa_msg: 'Hello 👋 I\'d like to subscribe to LGOSS STORE, can you help me?',
      wa_title: 'Contact us on WhatsApp',
      back_top: 'Back to top', close: 'Close',
      lang_label: 'Language', menu: 'Menu',
      cc1: 'Live sports channels', cc2: 'International channels', cc3: 'Kids & family channels', cc4: 'News & documentaries', cc5: 'Movies & cinema content', cc6: 'Series episodes & shows',
      cc_note: 'All categories available in all plans — no extra cost',
      pay_label: 'Payment by bank transfer',
    },
  };

  // Global LANG helper
  const DEFAULT_LANG = 'fr';
  window.LANG = {
    get() { try { return localStorage.getItem('lgoss_lang') || DEFAULT_LANG; } catch (e) { return DEFAULT_LANG; } },
    set(l) {
      try { localStorage.setItem('lgoss_lang', l); } catch (e) {}
      document.documentElement.lang = l;
      document.documentElement.dir = I18N[l]._dir;
      window.dispatchEvent(new Event('langchange'));
    },
    t(key) {
      const l = window.LANG.get();
      const d = I18N[l] || I18N[DEFAULT_LANG];
      return (d && d[key]) || (I18N[DEFAULT_LANG] && I18N[DEFAULT_LANG][key]) || key;
    },
    price(key) {
      const l = window.LANG.get();
      return fmtPrice(l, key);
    },
    priceNum(key) {
      const l = window.LANG.get();
      return (PRICING[l] || PRICING.fr).prices[key];
    },
    symbol() {
      const l = window.LANG.get();
      return (PRICING[l] || PRICING.fr).symbol;
    },
    dir() { return I18N[window.LANG.get()]._dir; },
    list: [
      { code: 'fr', label: 'FR', name: 'Français' },
      { code: 'ar', label: 'AR', name: 'العربية' },
      { code: 'en', label: 'EN', name: 'English' },
    ],
  };

  // Apply on load
  try {
    const l0 = window.LANG.get();
    document.documentElement.lang = l0;
    document.documentElement.dir = I18N[l0]._dir;
  } catch (e) {}

  const AVATARS = [
    'tvdyalek/faces/m-beard.webp',
    'tvdyalek/faces/w-young.webp',
    'tvdyalek/faces/m-young.webp',
    'tvdyalek/faces/w-hijab.webp',
    'tvdyalek/faces/m-elder.webp',
  ];

  const STATS_META = [
    { num: '+60,000', key: 'stat_ch' },
    { num: '+120,000', key: 'stat_vod' },
    { num: '99.9%', key: 'stat_uptime' },
    { num: '24/7', key: 'stat_support' },
  ];

  window.TVD = {
    I, I18N, AVATARS, STATS_META, makePlans, fmtPrice, PRICING,
  };
})();
