// Cloudflare Web Analytics for the vercel.app host only. The pages.dev mirror gets the beacon injected by Cloudflare Pages.
if (location.hostname.endsWith('vercel.app')) {
  var s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', '{"token": "9118f2d1e097474f99161ae89991b70b"}');
  document.head.appendChild(s);
}
