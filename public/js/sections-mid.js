(function () {
const h = React.createElement;
const t = k => window.LANG.t(k);
const useLang = window.useLang;

const CHIPS_META = [
  { lk: 'stat_ch', v: '+60,000' },
  { lk: 'stat_vod', v: '+120,000' },
];

function Showcase() {
  useLang();
  const chips = [
    [t('stat_ch'), '+60,000'],
    [t('stat_vod'), '+120,000'],
    [t('cc1'), '+12,000'],
    [t('cc2'), '+40,000'],
    [t('cc3'), '+3,000'],
    ['4K UHD', '★'],
  ];
  return h('section', { className: 'section section-alt', id: 'content' },
    h('div', { className: 'wrap' },
      h('div', { className: 'section-head reveal' },
        h('div', { className: 'section-kicker' }, t('showcase_kicker')),
        h('h2', null, t('showcase_title')),
        h('p', null, t('showcase_text'))),
      h('div', { className: 'showcase-rows' },
        h('div', { className: 'reveal' },
          h('div', { className: 'show-row-head' },
            h('h3', null, t('show_row_top')),
            h('span', null, t('show_row_top_s'))),
          h('div', { className: 'show-row' },
            ['01', '02', '03', '05', '06', '07'].map((n, i) =>
              h('image-slot', { key: n, id: 'show-world-' + (i + 1), radius: '12', fit: 'contain', src: 'tvdyalek/posters/sm/world-' + n + '.webp' })))),
        h('div', { className: 'reveal' },
          h('div', { className: 'show-row-head' },
            h('h3', null, t('show_row_ar')),
            h('span', null, t('show_row_ar_s'))),
          h('div', { className: 'show-row' },
            ['06', '07', '08', '09', '10', '11'].map((n, i) =>
              h('image-slot', { key: n, id: 'show-arab-' + (i + 1), radius: '12', fit: 'contain', src: 'tvdyalek/posters/sm/arab-' + n + '.webp' }))))),
      h('div', { className: 'chips reveal' },
        chips.map(([lbl, cnt], i) => h('span', { className: 'chip', key: i }, lbl, ' · ', h('b', null, cnt)))),
      h(window.MarqueeStrip, null)
    )
  );
}

function Pricing({ onOrder }) {
  useLang();
  const plans = window.TVD.makePlans(window.LANG.get());
  return h('section', { className: 'section', id: 'pricing' },
    h('div', { className: 'wrap' },
      h('div', { className: 'section-head reveal' },
        h('div', { className: 'section-kicker' }, t('pricing_kicker')),
        h('h2', null, t('pricing_title')),
        h('p', null, t('pricing_text'))),
      h('div', { className: 'plans' },
        plans.map(p => h('article', { className: 'plan reveal' + (p.featured ? ' plan-featured' : ''), key: p.id },
          p.featured && h('span', { className: 'plan-flag' }, t('plan_flag')),
          h('h3', null, p.name),
          h('div', { className: 'plan-price' }, h('b', { className: 'grad-text' }, p.price)),
          p.note && h('div', { className: 'plan-note' }, p.note),
          h('ul', null, p.features.map((f, i) => h('li', { key: i }, h(window.Icon, { name: 'check' }), ' ', f))),
          h('button', { className: 'btn ' + (p.featured ? 'btn-primary' : 'btn-ghost'), onClick: () => onOrder(p) }, t('plan_order'))
        ))),
      h(TrustStrip, null)
    )
  );
}

function TrustStrip() {
  useLang();
  return h('div', { className: 'trust reveal' },
    h('span', null, h(window.Icon, { name: 'bolt' }), ' ', t('trust_1')),
    h('span', null, h(window.Icon, { name: 'shield' }), ' ', t('trust_2')),
    h('span', null, h(window.Icon, { name: 'lock' }), ' ', t('trust_3')),
    h('span', null, h(window.Icon, { name: 'headset' }), ' ', t('trust_4'))
  );
}

function Devices() {
  useLang();
  const steps = [
    { tk: 'step1_t', xk: 'step1_x' },
    { tk: 'step2_t', xk: 'step2_x' },
    { tk: 'step3_t', xk: 'step3_x' },
  ];
  const devs = [
    { icon: 'tv', k: 'dev_tv' }, { icon: 'android', k: 'dev_and' },
    { icon: 'apple', k: 'dev_ios' }, { icon: 'laptop', k: 'dev_pc' },
    { icon: 'box', k: 'dev_box' }, { icon: 'phone', k: 'dev_ph' },
  ];
  return h('section', { className: 'section section-alt', id: 'install' },
    h('div', { className: 'wrap devices-grid' },
      h('div', { className: 'reveal' },
        h('div', { className: 'section-kicker' }, t('devices_kicker')),
        h('h2', { style: { fontSize: 'clamp(24px, 4vw, 34px)', marginTop: '8px' } }, t('devices_title')),
        h('div', { className: 'steps', style: { marginTop: '28px' } },
          steps.map((s, i) => h('div', { className: 'step', key: i },
            h('span', { className: 'step-num' }, i + 1),
            h('div', null, h('h3', null, t(s.tk)), h('p', null, t(s.xk))))))),
      h('div', { className: 'reveal' },
        h('div', { className: 'section-kicker', style: { marginBottom: '16px' } }, t('devices_sub')),
        h('div', { className: 'device-list' },
          devs.map(d => h('div', { className: 'device', key: d.k },
            h(window.Icon, { name: d.icon }), t(d.k)))))
    )
  );
}

function Reasons() {
  useLang();
  const list = [
    { icon: 'bolt', tk: 'r1_t', xk: 'r1_x' },
    { icon: 'shield', tk: 'r2_t', xk: 'r2_x' },
    { icon: 'quality', tk: 'r3_t', xk: 'r3_x' },
    { icon: 'tv', tk: 'r4_t', xk: 'r4_x' },
    { icon: 'devices', tk: 'r5_t', xk: 'r5_x' },
    { icon: 'headset', tk: 'r6_t', xk: 'r6_x' },
    { icon: 'lock', tk: 'r7_t', xk: 'r7_x' },
    { icon: 'refresh', tk: 'r8_t', xk: 'r8_x' },
  ];
  return h('section', { className: 'section', id: 'reasons' },
    h('div', { className: 'wrap' },
      h('div', { className: 'reasons-head reveal' },
        h('div', null,
          h('div', { className: 'section-kicker' }, t('reasons_kicker')),
          h('h2', null, t('reasons_title_a'), ' ', h('span', { className: 'grad-text' }, t('reasons_title_b')))),
        h('p', null, t('reasons_text'))),
      h('div', { className: 'reasons' },
        list.map(r => h('article', { className: 'reason reveal', key: r.tk },
          h('div', { className: 'reason-icon' }, h(window.Icon, { name: r.icon })),
          h('h3', null, t(r.tk)),
          h('p', null, t(r.xk)))))
    )
  );
}

function Quotes() {
  useLang();
  const shots = [
    '/lgoss/reviews/wa-11.jpg', '/lgoss/reviews/wa-12.jpg', '/lgoss/reviews/wa-13.jpg',
    '/lgoss/reviews/wa-14.jpg', '/lgoss/reviews/wa-15.jpg', '/lgoss/reviews/wa-16.jpg',
    '/lgoss/reviews/wa-17.jpg',
  ];
  const [active, setActive] = React.useState(null);
  return h('section', { className: 'section', id: 'quotes' },
    h('div', { className: 'wrap' },
      h('div', { className: 'section-head reveal' },
        h('div', { className: 'section-kicker' }, t('quotes_kicker')),
        h('h2', null, t('quotes_title')),
        h('p', null, t('quotes_text'))),
      h('div', { className: 'rating-summary reveal' },
        h('div', { className: 'rating-big' }, '4.9', h('span', null, '/5')),
        h('div', { className: 'rating-meta' },
          h('div', { className: 'rating-stars' }, [1, 2, 3, 4, 5].map(n => h(window.Icon, { key: n, name: 'star' }))),
          h('span', null, t('rating_meta')))),
      h('div', { className: 'wa-grid' },
        shots.map((src, i) => h('figure', {
          className: 'wa-shot reveal', key: src,
          style: { animationDelay: (i * 80) + 'ms' },
          onClick: () => setActive(src),
        },
          h('img', { src, alt: '', loading: 'lazy' }),
          h('figcaption', { className: 'wa-shot-badge' }, h(window.Icon, { name: 'whatsapp' }))))),
      active && h('div', { className: 'wa-lightbox', onClick: () => setActive(null), role: 'button', 'aria-label': t('close') },
        h('img', { src: active, alt: '' }))
    )
  );
}

function Faq() {
  useLang();
  const faqData = {
    fr: [
      { q: 'Comment se fait l\'activation après paiement ?', a: 'Dès la validation, vous recevez vos accès (code + liens des apps) sur WhatsApp ou email en quelques minutes, avec un guide pas à pas.' },
      { q: 'Le service fonctionne-t-il sur mon appareil ?', a: 'Oui — compatible avec toutes les Smart TV, Android, iPhone, ordinateur et box décodeur. En cas de doute, contactez-nous avant l\'achat.' },
      { q: 'Combien d\'appareils puis-je utiliser ?', a: 'Un appareil simultané pour l\'offre mensuelle, deux pour les offres 3 mois et plus. Vous pouvez installer sur plusieurs appareils et basculer entre eux.' },
      { q: 'Et si j\'ai un problème technique ?', a: 'Support 24/7 sur WhatsApp. La plupart des problèmes sont résolus en moins de 15 minutes.' },
      { q: 'Le service fonctionne-t-il hors du Maroc ?', a: 'Oui — dans tous les pays du monde. Il faut simplement une connexion internet stable.' },
      { q: 'Quels sont les modes de paiement ?', a: 'Virement bancaire. Après confirmation, nous vous envoyons les informations bancaires sur WhatsApp, activation dès réception du virement.' },
      { q: 'Y a-t-il un renouvellement automatique ?', a: 'Non — le prix affiché est payé une seule fois. Pas de renouvellement automatique, pas de prélèvement surprise.' },
    ],
    ar: [
      { q: 'كيف يتم التفعيل بعد الدفع؟', a: 'بمجرد إتمام الطلب، تصلك بيانات التفعيل على واتساب أو بريدك الإلكتروني خلال دقائق، مع شرح مفصل خطوة بخطوة.' },
      { q: 'هل تشتغل الخدمة على جهازي؟', a: 'نعم — الخدمة متوافقة مع Smart TV، هواتف أندرويد وآيفون، الكمبيوتر، وأجهزة الاستقبال. تواصل معنا قبل الشراء إن كان لديك شك.' },
      { q: 'كم جهازاً يمكنني استعمال الاشتراك عليه؟', a: 'جهاز واحد في نفس الوقت في الباقة الشهرية، وجهازين في باقات 3 أشهر فما فوق.' },
      { q: 'ماذا لو واجهت مشكلة تقنية؟', a: 'فريق الدعم متواجد 24/7 عبر واتساب. أغلب المشاكل تُحل في أقل من 15 دقيقة.' },
      { q: 'هل الخدمة تعمل خارج المغرب؟', a: 'نعم — الخدمة تعمل في جميع دول العالم. كل ما تحتاجه اتصال إنترنت مستقر.' },
      { q: 'ما هي طريقة الدفع؟', a: 'الدفع يتم عبر التحويل البنكي. بعد التأكيد نرسل لك معلومات الحساب على واتساب، والتفعيل فوري.' },
      { q: 'هل هناك تجديد تلقائي؟', a: 'لا — السعر يُدفع مرة واحدة. لا يوجد تجديد تلقائي ولا اقتطاعات مفاجئة.' },
    ],
    en: [
      { q: 'How is activation done after payment?', a: 'Once your order is confirmed, you receive your access (code + app links) on WhatsApp or email within minutes, with a step-by-step guide.' },
      { q: 'Does the service work on my device?', a: 'Yes — compatible with all Smart TVs, Android, iPhone, computers and set-top boxes. Contact us before buying if unsure.' },
      { q: 'How many devices can I use?', a: 'One device at a time on monthly plan, two on 3-month plans and up. You can install on multiple devices and switch between them.' },
      { q: 'What if I have a technical issue?', a: '24/7 support on WhatsApp. Most issues are resolved in under 15 minutes.' },
      { q: 'Does the service work outside Morocco?', a: 'Yes — works in every country. All you need is a stable internet connection.' },
      { q: 'What payment methods are accepted?', a: 'Bank transfer. After confirmation, we send you account details on WhatsApp, activation right after the transfer.' },
      { q: 'Is there any auto-renewal?', a: 'No — the price is paid once. No auto-renewal, no surprise charges.' },
    ],
  };
  const list = faqData[window.LANG.get()] || faqData.fr;
  const [open, setOpen] = React.useState(0);
  return h('section', { className: 'section section-alt', id: 'faq' },
    h('div', { className: 'wrap' },
      h('div', { className: 'section-head reveal' },
        h('div', { className: 'section-kicker' }, t('faq_kicker')),
        h('h2', null, t('faq_title'))),
      h('div', { className: 'faq reveal' },
        list.map((item, i) => h('div', { className: 'faq-item' + (open === i ? ' open' : ''), key: item.q },
          h('button', { className: 'faq-q', onClick: () => setOpen(open === i ? -1 : i) },
            item.q, h(window.Icon, { name: 'chevron' })),
          h('div', { className: 'faq-a' }, h('p', null, item.a)))))
    )
  );
}

function CtaBand({ onOrder }) {
  useLang();
  return h('section', { className: 'cta-band' },
    h('div', { className: 'wrap reveal' },
      h('h2', null, t('cta_h_a'), ' ', h('span', { className: 'grad-text' }, t('cta_h_b'))),
      h('p', null, t('cta_p')),
      h('button', { className: 'btn btn-primary btn-lg btn-shine', onClick: () => onOrder() }, t('subscribe_now')))
  );
}

function Footer() {
  useLang();
  const [legal, setLegal] = React.useState(null);
  return h('footer', { className: 'footer' },
    h('div', { className: 'wrap footer-inner' },
      h(window.Logo, null),
      h('nav', { className: 'footer-links' },
        h('a', { href: '#features' }, t('nav_features')),
        h('a', { href: '#pricing' }, t('nav_pricing')),
        h('a', { href: '#faq' }, t('nav_faq'))),
      h('nav', { className: 'footer-links footer-legal' },
        h('button', { onClick: () => setLegal('terms') }, t('footer_terms')),
        h('button', { onClick: () => setLegal('refund') }, t('footer_refund')),
        h('button', { onClick: () => setLegal('privacy') }, t('footer_privacy'))),
      h(window.PayMethods, { label: t('footer_pay') }),
      h('p', null, t('footer_rights'))
    ),
    legal && h(window.LegalModal, { doc: legal, onClose: () => setLegal(null) })
  );
}

function WhatsAppFloat() {
  useLang();
  const num = '212638067762';
  const link = 'https://wa.me/' + num + '?text=' + encodeURIComponent(t('wa_msg'));
  return h('a', { className: 'wa-float', href: link, target: '_blank', rel: 'noopener', title: t('wa_title'), 'aria-label': 'WhatsApp' },
    h(window.Icon, { name: 'whatsapp' }));
}

Object.assign(window, { Showcase, Pricing, Devices, Reasons, Quotes, Faq, CtaBand, Footer, WhatsAppFloat, TrustStrip });
})();
