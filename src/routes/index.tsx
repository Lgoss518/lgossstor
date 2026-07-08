import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

// Exact clone of the original tvdyalek.store landing page.
// The original site is a self-contained static React app (precompiled JSX,
// vendored React builds) — we serve its HTML verbatim and its assets live
// under /public (css, js, images).
const HTML = `<!DOCTYPE html><html dir="rtl" lang="ar" data-theme="gold"><head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<!-- Meta Pixel Code -->
<script async src="/js/fbevents.js"></script><script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2071298510938416');
fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=2071298510938416&ev=PageView&noscript=1"
/></noscript>
<!-- End Meta Pixel Code -->
<title>LGOSS STORE — عالم الترفيه بلا حدود</title>
<meta name="description" content="LGOSS STORE — أكثر من 60,000 قناة و+120,000 فيلم ومسلسل بجودة 4K. تفعيل فوري، دعم 24/7، ويعمل في جميع دول العالم.">
<meta property="og:type" content="website">
<meta property="og:title" content="LGOSS STORE — تلفازك .. على طريقتك">
<meta property="og:description" content="+60,000 قناة · +120,000 فيلم ومسلسل 4K · تفعيل فوري · يعمل في كل العالم">
<meta property="og:image" content="/lgoss/logo.png">
<meta name="theme-color" content="#0B0906">
<link rel="icon" type="image/svg+xml" href="/images/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous">
<link href="https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Changa:wght@400;500;600;700&family=El+Messiri:wght@400;500;600;700&family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/styles.css">
<!-- React (production builds, vendored locally — no runtime CDN dependency) -->
<script src="/js/react.production.min.js"></script>
<script src="/js/react-dom.production.min.js"></script>
<script src="/js/image-slot.js"></script>
<script src="/js/data.js"></script>
</head>
<body>
<div id="root"></div>
<!-- App components, precompiled from JSX (Babel @babel/preset-react). Load order matters. -->
<script src="/js/tweaks-panel.js"></script>
<script src="/js/sections-top.js"></script>
<script src="/js/sections-mid.js"></script>
<script src="/js/sections-conv.js"></script>
<script src="/js/extras.js"></script>
<script src="/js/app.js"></script>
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
