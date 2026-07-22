(function () {
const h = React.createElement;
const t = k => window.LANG.t(k);
const useLang = window.useLang;

const WA_NUMBER = '212638067762';
function waLink() {
  return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(t('wa_msg'));
}
window.WA_NUMBER = WA_NUMBER;
window.WA_LINK = waLink();

/* Payment methods (bank transfer) */
const PAY_METHODS = [
  { src: 'tvdyalek/pay/baridbank.jpg', name: 'Barid Bank' },
  { src: 'tvdyalek/pay/cih.jpg', name: 'CIH Bank' },
  { src: 'tvdyalek/pay/cashplus.jpg', name: 'Cash Plus' },
  { src: 'tvdyalek/pay/wafacash.jpg', name: 'Wafacash' },
];
function PayMethods({ label }) {
  return h('div', { className: 'pay-methods-block' },
    label && h('div', { className: 'pay-methods-label' }, label),
    h('div', { className: 'pay-methods' },
      PAY_METHODS.map(p => h('span', { className: 'pay-chip', key: p.name, title: p.name },
        h('img', { src: p.src, alt: p.name, loading: 'lazy' })))));
}

/* Legal modal */
const LEGAL = {
  fr: {
    terms: { title: 'Conditions d\'utilisation', body: [
      'En vous abonnant à LGOSS STORE, vous acceptez ces conditions. L\'abonnement est personnel et ne peut être revendu ou partagé au-delà des appareils autorisés.',
      'LGOSS STORE s\'engage à fournir le service 24h/24, avec possibles interruptions courtes pour maintenance. En cas d\'arrêt technique de notre fait supérieur à 48h, la durée est compensée sur votre abonnement.',
      'Les prix affichés sont définitifs et payés en une fois — pas de renouvellement automatique, pas de frais cachés.',
      'Nous nous réservons le droit de suspendre tout abonnement utilisé de façon abusive, sans compensation.',
    ]},
    refund: { title: 'Politique de remboursement', body: [
      'Garantie de remboursement complet sous 2 jours à compter de l\'activation sur les offres 3 mois et plus, si le service ne vous satisfait pas.',
      'Pour demander un remboursement, contactez-nous sur WhatsApp avec votre numéro de commande. Le montant est renvoyé sous 3 à 5 jours ouvrés.',
      'L\'offre mensuelle n\'est pas remboursable étant donné sa courte durée.',
      'En cas de problème technique, contactez d\'abord le support — la plupart des soucis sont résolus en minutes.',
    ]},
    privacy: { title: 'Politique de confidentialité', body: [
      'Nous collectons le strict minimum d\'informations nécessaires à l\'activation : nom et numéro WhatsApp.',
      'Les infos de paiement passent par des systèmes chiffrés — nous ne stockons aucun numéro de carte.',
      'Vos données ne sont partagées avec aucun tiers et servent uniquement à la gestion de votre abonnement.',
      'Vous pouvez demander la suppression de vos données à tout moment via WhatsApp.',
    ]},
  },
  ar: {
    terms: { title: 'شروط الاستخدام', body: [
      'باشتراكك في خدمة LGOSS STORE فأنت توافق على هذه الشروط. الاشتراك شخصي ولا يجوز إعادة بيعه أو مشاركته خارج الأجهزة المسموح بها.',
      'تلتزم LGOSS STORE بتوفير الخدمة على مدار الساعة، مع إمكانية انقطاعات قصيرة للصيانة. في حال توقف الخدمة لأسباب تقنية من جهتنا لمدة تتجاوز 48 ساعة، يتم تعويض المدة في اشتراكك.',
      'الأسعار المعروضة نهائية وتُدفع مرة واحدة — لا يوجد أي تجديد تلقائي أو رسوم خفية.',
      'يحق لنا إيقاف أي اشتراك يُستخدم بشكل مسيء دون تعويض.',
    ]},
    refund: { title: 'سياسة الاسترداد', body: [
      'نوفر ضمان استرداد كامل خلال يومين من تاريخ التفعيل على باقات 3 أشهر فما فوق، إذا لم تكن راضياً عن الخدمة.',
      'لطلب الاسترداد، تواصل معنا عبر واتساب مع ذكر رقم طلبك. تتم إعادة المبلغ خلال 3 إلى 5 أيام عمل.',
      'الباقة الشهرية غير قابلة للاسترداد نظراً لمدتها القصيرة.',
      'في حال وجود مشكلة تقنية، ننصح بالتواصل مع الدعم أولاً.',
    ]},
    privacy: { title: 'سياسة الخصوصية', body: [
      'نجمع الحد الأدنى من المعلومات اللازمة لتفعيل اشتراكك: الاسم ورقم الواتساب.',
      'معلومات الدفع تتم معالجتها عبر بوابات دفع مشفّرة — نحن لا نخزن أرقام البطاقات.',
      'لا نشارك بياناتك مع أي طرف ثالث.',
      'يمكنك في أي وقت طلب حذف بياناتك نهائياً بمراسلتنا على واتساب.',
    ]},
  },
  en: {
    terms: { title: 'Terms of use', body: [
      'By subscribing to LGOSS STORE you agree to these terms. The subscription is personal and cannot be resold or shared beyond authorized devices.',
      'LGOSS STORE commits to providing the service 24/7, with possible short maintenance interruptions. If technical downtime on our side exceeds 48h, the time is compensated on your subscription.',
      'Prices shown are final and paid once — no auto-renewal, no hidden fees.',
      'We reserve the right to suspend any abused subscription without compensation.',
    ]},
    refund: { title: 'Refund policy', body: [
      'Full refund guarantee within 2 days from activation on 3-month plans and up, if the service does not satisfy.',
      'To request a refund, contact us on WhatsApp with your order number. Refund is processed within 3 to 5 business days.',
      'The monthly plan is non-refundable given its short duration.',
      'In case of technical issue, contact support first — most issues are resolved in minutes.',
    ]},
    privacy: { title: 'Privacy policy', body: [
      'We collect the minimum information needed to activate your subscription: name and WhatsApp number.',
      'Payment info is processed through encrypted gateways — we never store card numbers.',
      'Your data is not shared with any third party.',
      'You can request full deletion of your data anytime via WhatsApp.',
    ]},
  },
};

function LegalModal({ doc, onClose }) {
  useLang();
  const l = window.LANG.get();
  const d = (LEGAL[l] || LEGAL.fr)[doc];
  React.useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  if (!d) return null;
  return h('div', { className: 'modal-veil', onClick: e => { if (e.target === e.currentTarget) onClose(); } },
    h('div', { className: 'modal', role: 'dialog', 'aria-modal': 'true' },
      h('div', { className: 'modal-head' },
        h('h3', null, d.title),
        h('button', { className: 'modal-close', onClick: onClose, 'aria-label': t('close') },
          h(window.Icon, { name: 'close' }))),
      h('div', { className: 'modal-body legal-body' },
        d.body.map((p, i) => h('p', { key: i }, p)))));
}

function ChannelCats() {
  useLang();
  const cats = [
    { icon: 'trophy', num: '+12,000', k: 'cc1' },
    { icon: 'tv', num: '+40,000', k: 'cc2' },
    { icon: 'kids', num: '+3,000', k: 'cc3' },
    { icon: 'shield', num: '+5,000', k: 'cc4' },
    { icon: 'film', num: '+70,000', k: 'cc5' },
    { icon: 'series', num: '+50,000', k: 'cc6' },
  ];
  return h('div', { className: 'wrap' },
    h('div', { className: 'chan-cats reveal' },
      cats.map(c => h('div', { className: 'chan-cat', key: c.k },
        h('span', { className: 'chan-cat-ic' }, h(window.Icon, { name: c.icon })),
        h('b', { className: 'chan-cat-num' }, c.num),
        h('span', { className: 'chan-cat-label' }, t(c.k))))),
    h('div', { className: 'chan-cats-note' }, t('cc_note'))
  );
}

function LeagueLogos() {
  useLang();
  const logos = [
    { src: 'tvdyalek/logos/league-b.webp', name: 'Premier League' },
    { src: 'tvdyalek/logos/laliga.svg', name: 'LaLiga' },
    { src: 'tvdyalek/logos/champions-league.png', name: 'UEFA Champions League' },
    { src: 'tvdyalek/logos/europa-league.png', name: 'UEFA Europa League' },
    { src: 'tvdyalek/logos/conference-league.png', name: 'UEFA Conference League' },
    { src: 'tvdyalek/logos/bundesliga.webp', name: 'Bundesliga' },
    { src: 'tvdyalek/logos/ligue1.png', name: 'Ligue 1' },
    { src: 'tvdyalek/logos/nba.webp', name: 'NBA' },
  ];
  return h('section', { className: 'section leagues', id: 'leagues' },
    h('div', { className: 'wrap' },
      h('div', { className: 'leagues-kicker reveal' }, t('leagues_kicker')),
      h('div', { className: 'leagues-row reveal' },
        logos.map(l => h('span', { className: 'league-logo', key: l.name, title: l.name },
          h('img', { src: l.src, alt: l.name, loading: 'lazy',
            onError: e => { e.currentTarget.closest('.league-logo').style.display = 'none'; } }))))));
}

function BackToTop() {
  useLang();
  const [on, setOn] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setOn(window.scrollY > 900);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return h('button', {
    className: 'to-top' + (on ? ' on' : ''),
    onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
    'aria-label': t('back_top'), title: t('back_top'),
  },
    h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2.4', strokeLinecap: 'round', strokeLinejoin: 'round' },
      h('path', { d: 'm5 14 7-7 7 7' }),
      h('path', { d: 'M12 7v13' })));
}

Object.assign(window, { PayMethods, LegalModal, ChannelCats, BackToTop, LeagueLogos });
})();
