import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

// LGOSS STORE — premium streaming landing page (FR/AR/EN, ad-safe copy).
const HTML = `<!DOCTYPE html><html dir="ltr" lang="fr" data-theme="gold"><head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>LGOSS STORE — Divertissement Premium en 4K</title>
<meta name="description" content="LGOSS STORE — Divertissement Premium : films, séries et sport en qualité 4K. Activation instantanée, support 24/7, disponible dans le monde entier.">
<meta property="og:type" content="website">
<meta property="og:title" content="LGOSS STORE — Divertissement Premium en 4K">
<meta property="og:description" content="Films, séries et sport en 4K. Activation instantanée, support 24/7, mondial.">
<meta property="og:image" content="/lgoss/logo.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="LGOSS STORE — Divertissement Premium en 4K">
<meta name="twitter:description" content="Films, séries et sport en 4K. Activation instantanée, support 24/7.">
<meta name="twitter:image" content="/lgoss/logo.png">
<meta name="theme-color" content="#0B0906">
<link rel="alternate" hreflang="fr" href="https://lgossstor.lovable.app/">
<link rel="alternate" hreflang="ar" href="https://lgossstor.lovable.app/">
<link rel="alternate" hreflang="en" href="https://lgossstor.lovable.app/">
<link rel="alternate" hreflang="x-default" href="https://lgossstor.lovable.app/">
<link rel="icon" type="image/png" href="/lgoss/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous">
<link href="https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Changa:wght@400;500;600;700&family=El+Messiri:wght@400;500;600;700&family=Cairo:wght@400;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/styles.css">
<script src="/js/react.production.min.js"></script>
<script src="/js/react-dom.production.min.js"></script>
<script src="/js/image-slot.js"></script>
<script src="/js/data.js"></script>
</head>
<body>
<div id="root"></div>
<script src="/js/tweaks-panel.js"></script>
<script src="/js/sections-top.js"></script>
<script src="/js/sections-conv.js"></script>
<script src="/js/extras.js"></script>
<script src="/js/sections-mid.js"></script>
<script src="/js/app.js"></script>
<script>
(() => {
  const clean = () => document.querySelectorAll('a,button,div').forEach((el) => {
    const text = (el.textContent || '').trim().toLowerCase();
    if (text === 'edit with lovable' || (el.tagName === 'A' && el.href && el.href.includes('lovable.dev'))) el.remove();
  });
  clean();
  new MutationObserver(clean).observe(document.body, { childList: true, subtree: true });
})();
</script>
</body></html>`;

export const Route = createFileRoute("/")({
  server: {
    handlers: {
      GET: async () =>
        new Response(HTML, {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=0, must-revalidate",
          },
        }),
    },
  },
});
