(function () {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const { I, STATS_META } = window.TVD;
const h = React.createElement;
const t = k => window.LANG.t(k);

function useLang() {
  const [l, setL] = React.useState(window.LANG.get());
  React.useEffect(() => {
    const on = () => setL(window.LANG.get());
    window.addEventListener('langchange', on);
    return () => window.removeEventListener('langchange', on);
  }, []);
  return l;
}
window.useLang = useLang;

function Icon({ name, ...rest }) {
  return h('span', _extends({ className: 'ico', dangerouslySetInnerHTML: { __html: I[name] }, style: { display: 'contents' } }, rest));
}

function Logo() {
  return h('a', { className: 'logo logo-img', href: '#top', 'aria-label': 'LGOSS STORE' },
    h('img', { src: '/lgoss/logo.png', alt: 'LGOSS STORE', className: 'logo-image' }));
}

function LangSwitcher() {
  const lang = useLang();
  const [open, setOpen] = React.useState(false);
  const cur = window.LANG.list.find(x => x.code === lang) || window.LANG.list[0];
  return h('div', { className: 'lang-switch' + (open ? ' open' : '') },
    h('button', { className: 'lang-btn', onClick: () => setOpen(o => !o), 'aria-label': t('lang_label') },
      h(Icon, { name: 'globe' }), h('span', null, cur.label)),
    open && h('div', { className: 'lang-menu' },
      window.LANG.list.map(x =>
        h('button', {
          key: x.code,
          className: 'lang-opt' + (x.code === lang ? ' on' : ''),
          onClick: () => { window.LANG.set(x.code); setOpen(false); },
        }, x.name)
      )
    )
  );
}

function Nav({ onOrder }) {
  useLang();
  const [menu, setMenu] = React.useState(false);
  const close = () => setMenu(false);
  const links = [
    ['#features', t('nav_features')],
    ['#content', t('nav_content')],
    ['#pricing', t('nav_pricing')],
    ['#install', t('nav_install')],
    ['#faq', t('nav_faq')],
  ];
  return h('header', { className: 'nav' },
    h('div', { className: 'wrap nav-inner' },
      h(Logo, null),
      h('nav', { className: 'nav-links' + (menu ? ' nav-open' : '') },
        links.map(([hr, lbl]) => h('a', { key: hr, href: hr, onClick: close }, lbl))
      ),
      h('div', { className: 'nav-right' },
        h(LangSwitcher, null),
        h('button', { className: 'btn btn-primary btn-nav', onClick: () => onOrder() }, t('subscribe_now')),
        h('button', { className: 'nav-burger', 'aria-label': t('menu'), onClick: () => setMenu(m => !m) },
          h('span'), h('span'), h('span'))
      )
    )
  );
}

function TvMock() {
  return h('div', { className: 'tv', 'aria-hidden': 'true' },
    h('div', { className: 'tv-frame' },
      h('div', { className: 'tv-screen' },
        h('div', { className: 'ui-top' },
          h('span', { className: 'logo-mark' }, h(Icon, { name: 'play' })),
          h('b', { className: 'grad-text' }, 'LGOSS STORE'),
          h('span', { className: 'ui-top-icons' },
            h(Icon, { name: 'search' }), h(Icon, { name: 'heart' }), h(Icon, { name: 'user' }))),
        h('div', { className: 'ui-banner' },
          h('image-slot', { id: 'tv-hero', shape: 'rect', src: 'tvdyalek/posters/sm/world-04.webp' }),
          h('div', { className: 'ui-banner-meta' },
            h('div', null, h('b', null, t('showcase_title'))),
            h('span', { className: 'ui-badge' }, '4K ULTRA HD'))),
        h('div', { className: 'ui-cats' },
          h('span', { className: 'ui-cat active' }, h(Icon, { name: 'tv' }), ' Live'),
          h('span', { className: 'ui-cat' }, h(Icon, { name: 'film' }), ' Movies'),
          h('span', { className: 'ui-cat' }, h(Icon, { name: 'series' }), ' Series'),
          h('span', { className: 'ui-cat' }, h(Icon, { name: 'kids' }), ' Kids')),
        h('div', { className: 'ui-row' },
          [1, 2, 3, 4, 5].map(n => h('image-slot', { key: n, id: 'tv-poster-' + n, radius: '8', fit: 'contain', src: 'tvdyalek/posters/sm/arab-0' + n + '.webp' })))
      ),
      h('div', { className: 'tv-stand' }), h('div', { className: 'tv-base' })
    )
  );
}

function HeroSlider() {
  const slides = [
    { src: 'tvdyalek/hero/slide-haaland.jpg', pos: 'center 30%' },
    { src: 'tvdyalek/hero/slide-stars.avif', pos: 'center 28%' },
    { src: 'tvdyalek/hero/slide-neymar.jpg', pos: 'center 22%' },
  ];
  const [i, setI] = React.useState(0);
  React.useEffect(() => { const id = setInterval(() => setI(p => (p + 1) % slides.length), 3000); return () => clearInterval(id); }, []);
  return h('div', { className: 'hero-slider', 'aria-hidden': 'true' },
    slides.map((s, n) => h('div', {
      key: s.src, className: 'hero-slide' + (n === i ? ' on' : ''),
      style: { backgroundImage: 'url(' + s.src + ')', backgroundPosition: s.pos },
    }))
  );
}

function Hero({ onOrder }) {
  useLang();
  return h('section', { className: 'hero', id: 'top' },
    h(HeroSlider, null),
    h('div', { className: 'hero-veil', 'aria-hidden': 'true' }),
    h('div', { className: 'wrap hero-inner' },
      h('div', null,
        h('span', { className: 'hero-kicker' }, t('hero_kicker')),
        h('h1', null, t('hero_title_a'), ' ', h('span', { className: 'grad-text' }, t('hero_title_b')), ' ', h('br'), t('hero_title_c')),
        h('p', { className: 'hero-sub' }, t('hero_sub')),
        h('div', { className: 'hero-ctas' },
          h('button', { className: 'btn btn-primary btn-lg btn-shine', onClick: () => onOrder() }, t('subscribe_now')),
          h('a', { className: 'btn btn-ghost btn-lg', href: '#pricing' }, t('view_plans'))),
        h('div', { className: 'hero-rating' },
          h('div', { className: 'avatar-stack' },
            ['m-beard', 'w-young', 'm-young', 'w-hijab', 'm-elder'].map((f, i) =>
              h('img', { key: i, src: 'tvdyalek/faces/' + f + '.webp', alt: '' }))),
          h('div', null,
            h('div', { className: 'hero-rating-stars' }, [1, 2, 3, 4, 5].map(n => h(Icon, { key: n, name: 'star' }))),
            h('div', { className: 'hero-rating-text' }, t('hero_rating'), ' ', h('b', null, '+43,000'), ' ', t('hero_rating_2')))),
        h('div', { className: 'hero-badges' },
          h('span', { className: 'hero-badge' }, h(Icon, { name: 'bolt' }), ' ', t('hero_badge_1')),
          h('span', { className: 'hero-badge' }, h(Icon, { name: 'tv' }), ' ', t('hero_badge_2')),
          h('span', { className: 'hero-badge' }, h(Icon, { name: 'shield' }), ' ', t('hero_badge_3')),
          h('span', { className: 'hero-badge' }, h(Icon, { name: 'lock' }), ' ', t('hero_badge_4'))),
        h('div', { className: 'hero-stats' },
          STATS_META.map(s => h('div', { className: 'hero-stat', key: s.key },
            h('b', { className: 'grad-text' }, h(window.CountUp, { value: s.num })),
            h('span', null, t(s.key)))))
      ),
      h(TvMock, null)
    )
  );
}

function Features() {
  useLang();
  const list = [
    { icon: 'quality', tk: 'f1_t', xk: 'f1_x' },
    { icon: 'speed', tk: 'f2_t', xk: 'f2_x' },
    { icon: 'devices', tk: 'f3_t', xk: 'f3_x' },
    { icon: 'shield', tk: 'f4_t', xk: 'f4_x' },
    { icon: 'headset', tk: 'f5_t', xk: 'f5_x' },
    { icon: 'refresh', tk: 'f6_t', xk: 'f6_x' },
    { icon: 'series', tk: 'f7_t', xk: 'f7_x' },
    { icon: 'bolt', tk: 'f8_t', xk: 'f8_x' },
  ];
  return h('section', { className: 'section', id: 'features' },
    h('div', { className: 'wrap' },
      h('div', { className: 'section-head reveal' },
        h('div', { className: 'section-kicker' }, t('features_kicker')),
        h('h2', null, t('features_title'))),
      h('div', { className: 'features' },
        list.map(f => h('article', { className: 'feature reveal', key: f.tk },
          h('div', { className: 'feature-icon' }, h(Icon, { name: f.icon })),
          h('h3', null, t(f.tk)),
          h('p', null, t(f.xk)))))
    )
  );
}

Object.assign(window, { Icon, Logo, Nav, Hero, HeroSlider, Features, TvMock, LangSwitcher });
})();
