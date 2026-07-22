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
    root.style.setProperty('--font-head', "'Changa', sans-serif");
  }, []);

  const openOrder = plan => {
    const q = plan && plan.id ? '?plan=' + encodeURIComponent(plan.id) : '';
    window.location.href = 'checkout.html' + q;
  };

  return h(React.Fragment, null,
    h(AmbientBg, null),
    h(PromoBar, null),
    h(Nav, { onOrder: openOrder }),
    h(Hero, { onOrder: openOrder }),
    h(LeagueLogos, null),
    h(Pricing, { onOrder: openOrder }),
    h(Channels, null),
    h(DuoOffer, { onOrder: openOrder }),
    h(Showcase, null),
    h(Features, null),
    h(HowItWorks, { onOrder: openOrder }),
    h(Devices, null),
    h(Reasons, null),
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
