(function () {
const h = React.createElement;

function App() {
  // Reveal on scroll
  React.useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    const showAll = () => els.forEach(el => el.classList.add('in'));
    if (!('IntersectionObserver' in window)) { showAll(); return; }
    let ioFired = false;
    const io = new IntersectionObserver(entries => {
      ioFired = true;
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(el => io.observe(el));
    const timer = setTimeout(() => { if (!ioFired) showAll(); }, 700);
    return () => { clearTimeout(timer); io.disconnect(); };
  }, []);

  // Set theme (fixed premium gold)
  React.useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = 'gold';
    root.style.setProperty('--radius', '16px');
    root.style.setProperty('--font-head', "'Inter', 'Almarai', sans-serif");
    root.style.setProperty('--font-body', "'Inter', 'Almarai', sans-serif");
  }, []);

  const openOrder = plan => {
    const lang = window.LANG.get();
    const name = plan && plan.name ? plan.name : '';
    const price = plan && plan.key ? window.LANG.price(plan.key) : '';
    const messages = {
      fr: `Bonjour ! Je souhaite choisir l'offre ${name} à ${price}. Pouvez-vous m'aider ?`,
      ar: `مرحباً، أريد الاشتراك في باقة ${name} بسعر ${price}. هل يمكنكم مساعدتي؟`,
      en: `Hello! I'd like to choose the ${name} plan at ${price}. Can you help me?`,
    };
    window.open(`https://wa.me/212638067762?text=${encodeURIComponent(messages[lang] || messages.fr)}`, '_blank', 'noopener');
  };

  return h(React.Fragment, null,
    h(AmbientBg, null),
    h(PromoBar, null),
    h(Nav, { onOrder: openOrder }),
    h(Hero, { onOrder: openOrder }),
    h(LeagueLogos, null),
    h(Pricing, { onOrder: openOrder }),
    h(Showcase, null),
    h(HowItWorks, { onOrder: openOrder }),
    h(Devices, null),
    h(Quotes, null),
    h(Faq, null),
    h(CtaBand, { onOrder: openOrder }),
    h(Footer, null),
    h(WhatsAppFloat, null),
    h(StickyCta, { onOrder: openOrder }),
    h(BackToTop, null)
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(h(App, null));
})();
