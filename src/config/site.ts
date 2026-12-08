// All monetization and analytics settings live here. Placeholders only.
// The owner replaces the placeholder values; nothing renders until `enabled` is true
// and the value no longer contains "XXXX".

export const SITE = {
  name: 'Visa Travel Check',
  nameZh: '美签出行自查',
  url: 'https://visa-travel-check.vercel.app',
  author: 'Wendy',
  // Date shown in the footer as the last full review of all rules and rows.
  lastReviewed: '2026-12-08',
  repo: 'https://github.com/zyziyun/visa-travel-check',
};

export const ADS = {
  enabled: false,
  // Google AdSense publisher id, e.g. "ca-pub-1234567890123456".
  client: 'ca-pub-XXXXXXXXXXXXXXXX',
  slots: {
    inArticle: 'XXXXXXXXXX',
    sidebar: 'XXXXXXXXXX',
  },
};

export const AFFILIATE = {
  travelInsurance: {
    enabled: false,
    // Affiliate link from the travel-insurance program you join.
    url: 'https://example.com/?ref=XXXX',
    partnerName: 'Travel insurance partner',
  },
};

export const ANALYTICS = {
  // Plausible-style script. Leave domain empty to load nothing.
  plausibleDomain: '',
  // The tagged-events build lets the checker send three custom events:
  // "Verdict" (prop: verdict), "Copy Link", "Shared Open", "Affiliate Click"
  // and "Follow Click" (prop: target = changes, rss, xhs or x).
  scriptSrc: 'https://plausible.io/js/script.tagged-events.js',
};

// Optional tip link. Renders on the About page only when enabled with a real PayPal.me handle.
export const PAYPAL = {
  enabled: false,
  url: 'https://www.paypal.com/paypalme/XXXX',
};

// The owner's own channels. Each link renders only when it is filled in.
export const SOCIAL = {
  xiaohongshu: '',
  x: '',
  // Path under /public to a WeChat group QR image, e.g. '/wechat-group.png'.
  wechatQr: '',
};

export const isPlaceholder = (v: string) => !v || v.includes('XXXX');
