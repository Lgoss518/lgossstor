(function () {
const h = React.createElement;
const t = k => window.LANG.t(k);
const useLang = window.useLang;

function PromoBar() {
  useLang();
  const [left, setLeft] = React.useState('');
  React.useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now); end.setHours(24, 0, 0, 0);
      const d = Math.max(0, end - now);
      const H = String(Math.floor(d / 3600000)).padStart(2, '0');
      const M = String(Math.floor(d % 3600000 / 60000)).padStart(2, '0');
      const S = String(Math.floor(d % 60000 / 1000)).padStart(2, '0');
      setLeft(H + ':' + M + ':' + S);
    };
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, []);
  const msg = { fr: '🎁 Offre du jour : jusqu\'à 68% d\'économie sur l\'offre 12 mois — se termine dans',
                ar: '🎁 عرض اليوم: خصم يصل إلى 68% على باقة السنة — ينتهي خلال',
                en: '🎁 Today\'s offer: up to 68% off on the 12-month plan — ends in' };
  return h('div', { className: 'promo' },
    h('span', null, msg[window.LANG.get()] || msg.fr),
    h('span', { className: 'time' }, left));
}

function CountUp({ value }) {
  const [txt, setTxt] = React.useState(value);
  React.useEffect(() => {
    const m = value.match(/^([^0-9]*)([\d,.]+)(.*)$/);
    if (!m) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const pre = m[1], post = m[3];
    const target = parseFloat(m[2].replace(/,/g, ''));
    const decimals = (m[2].split('.')[1] || '').replace(/,/g, '').length;
    const hasSep = m[2].includes(',');
    const t0 = performance.now(), dur = 1400;
    let raf;
    const frame = ts => {
      const p = Math.min(1, (ts - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      let n = (target * eased).toFixed(decimals);
      if (hasSep) n = Number(n).toLocaleString('en-US');
      setTxt(pre + n + post);
      if (p < 1) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return h(React.Fragment, null, txt);
}

function MarqueeStrip() {
  const posters = ['arab-13', 'world-08', 'arab-14', 'world-09', 'arab-15', 'world-10', 'world-11', 'world-12', 'world-13', 'world-14', 'world-15'];
  const doubled = posters.concat(posters);
  return h('div', { className: 'marquee', 'aria-hidden': 'true' },
    h('div', { className: 'marquee-track' },
      doubled.map((p, i) => h('img', { key: i, src: 'tvdyalek/posters/sm/' + p + '.webp', alt: '' }))));
}

function DuoOffer({ onOrder }) {
  useLang();
  const plans = window.TVD.makePlans(window.LANG.get());
  const m1 = plans[0], m12 = plans[3];
  return h('section', { className: 'section', id: 'offer' },
    h('div', { className: 'wrap' },
      h('div', { className: 'section-head reveal' },
        h('div', { className: 'section-kicker' }, t('duo_kicker')),
        h('h2', null, t('duo_title')),
        h('p', null, t('duo_text'))),
      h('div', { className: 'duo' },
        h('article', { className: 'duo-card reveal' },
          h('h3', null, t('duo_a_h')),
          h('div', { className: 'duo-price' }, h('b', { className: 'grad-text' }, m1.price)),
          h('ul', null,
            h('li', null, h(window.Icon, { name: 'check' }), ' ', t('duo_a_l1')),
            h('li', null, h(window.Icon, { name: 'check' }), ' ', t('duo_a_l2')),
            h('li', null, h(window.Icon, { name: 'check' }), ' ', t('duo_a_l3'))),
          h('button', { className: 'btn btn-ghost', onClick: () => onOrder(m1) }, t('duo_a_btn'))),
        h('article', { className: 'duo-card duo-best reveal' },
          h('span', { className: 'duo-flag' }, t('duo_b_flag')),
          h('h3', null, t('duo_b_h')),
          h('div', { className: 'duo-price' }, h('b', { className: 'grad-text' }, m12.price)),
          h('div', { className: 'duo-sub' }, t('duo_b_sub')),
          h('ul', null,
            h('li', null, h(window.Icon, { name: 'check' }), ' ', t('duo_b_l1')),
            h('li', null, h(window.Icon, { name: 'check' }), ' ', t('duo_b_l2')),
            h('li', null, h(window.Icon, { name: 'check' }), ' ', t('duo_b_l3'))),
          h('button', { className: 'btn btn-primary btn-shine', onClick: () => onOrder(m12) }, t('duo_b_btn')))),
      h('div', { className: 'duo-guarantee reveal' },
        h(window.Icon, { name: 'shield' }), t('duo_guarantee'))
    )
  );
}

function AmbientBg() {
  const stars = React.useMemo(() => {
    const make = n => Array.from({ length: n }, () => {
      const x = (Math.random() * 100).toFixed(2);
      const y = (Math.random() * 100).toFixed(2);
      const spread = Math.random() < 0.25 ? '1px' : '0';
      return x + 'vw ' + y + 'vh 0 ' + spread + ' var(--accent-soft)';
    }).join(', ');
    return [make(70), make(45)];
  }, []);
  return h('div', { className: 'ambient', 'aria-hidden': 'true' },
    h('i', { className: 'stars s1', style: { boxShadow: stars[0] } }),
    h('i', { className: 'stars s2', style: { boxShadow: stars[1] } }),
    h('i', { className: 'orb o1' }), h('i', { className: 'orb o2' }), h('i', { className: 'orb o3' })
  );
}

function ChanPill({ name }) {
  return h('span', { className: 'chan' }, h('b', null, name));
}

function Channels() {
  useLang();
  const A = [
    ['beIN SPORTS 1'], ['beIN SPORTS 2'], ['SSC 1'], ['Al Kass'],
    ['Abu Dhabi Sports'], ['Arryadia'], ['Al Jazeera'], ['Al Arabiya'],
    ['Sky News'], ['MBC 1'], ['MBC Egypt'], ['Al Aoula'],
    ['2M'], ['Medi 1'], ['Dubai'], ['Rotana'],
  ];
  const B = [
    ['MBC 2'], ['MBC Action'], ['Rotana Cinema'], ['ART Movies'],
    ['MBC Drama'], ['Nile Drama'], ['ON Drama'], ['CBC'],
    ['Dubai One'], ['MBC 3'], ['Spacetoon'], ['Toyor Al Janah'],
    ['Majid'], ['CN Arabic'], ['Watania 1'], ['Sharjah'],
  ];
  return h('section', { className: 'section section-alt', id: 'channels' },
    h('div', { className: 'wrap' },
      h('div', { className: 'section-head reveal' },
        h('div', { className: 'section-kicker' }, t('channels_kicker')),
        h('h2', null, t('channels_title_a'), ' ', h('span', { className: 'grad-text' }, t('channels_title_b'))),
        h('p', null, t('channels_text')))),
    h('div', { className: 'chan-rail reveal' },
      h('div', { className: 'chan-row' },
        h('div', { className: 'chan-track' },
          A.concat(A).map(([n], i) => h(ChanPill, { key: i, name: n })))),
      h('div', { className: 'chan-row chan-row-rev' },
        h('div', { className: 'chan-track' },
          B.concat(B).map(([n], i) => h(ChanPill, { key: i, name: n }))))),
    h('div', { className: 'chan-note' }, t('channels_note')),
    h(window.ChannelCats, null)
  );
}

function HowItWorks({ onOrder }) {
  useLang();
  const plans = window.TVD.makePlans(window.LANG.get());
  const m1 = plans[0];
  const steps = [
    { icon: 'check', tk: 'how1_t', xk: 'how1_x' },
    { icon: 'mail', tk: 'how2_t', xk: 'how2_x' },
    { icon: 'lock', tk: 'how3_t', xk: 'how3_x' },
    { icon: 'headset', tk: 'how4_t', xk: 'how4_x' },
  ];
  const stepLabel = { fr: 'Étape', ar: 'الخطوة', en: 'Step' }[window.LANG.get()] || 'Étape';
  return h('section', { className: 'section section-alt', id: 'how' },
    h('div', { className: 'wrap' },
      h('div', { className: 'section-head reveal' },
        h('div', { className: 'section-kicker' }, t('how_kicker')),
        h('h2', null, t('how_title_a'), ' ', h('span', { className: 'grad-text' }, t('how_title_b')))),
      h('div', { className: 'how' },
        steps.map((s, i) => h('article', { className: 'how-item reveal', key: s.tk },
          h('div', { className: 'how-top' },
            h('span', { className: 'how-icon' }, h(window.Icon, { name: s.icon })),
            h('div', null,
              h('div', { className: 'how-num' }, stepLabel, ' ', i + 1),
              h('h3', null, t(s.tk)))),
          h('p', null, t(s.xk))))),
      h('div', { className: 'how-cta reveal' },
        h('button', { className: 'btn btn-primary btn-lg btn-shine', onClick: () => onOrder(m1) },
          t('how_cta'), ' ', m1.price))
    )
  );
}

function StickyCta({ onOrder }) {
  useLang();
  const plans = window.TVD.makePlans(window.LANG.get());
  return h('div', { className: 'sticky-cta' },
    h('div', null,
      h('strong', null, t('sticky_a'), ' ', plans[0].price),
      h('small', null, t('sticky_b'))),
    h('button', { className: 'btn btn-primary', onClick: () => onOrder() }, t('subscribe_now'))
  );
}

Object.assign(window, {
  PromoBar, CountUp, MarqueeStrip, DuoOffer, AmbientBg, Channels, HowItWorks, StickyCta,
});
})();
