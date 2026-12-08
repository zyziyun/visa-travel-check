// Copy for the small pages: change log, situations list, about, privacy.
import type { Lang } from '../ui';

const en = {
  changes: {
    title: 'Rule change log',
    description: 'Official rule changes that affect automatic revalidation and visa-free travel on a U.S. visa, each with its source.',
    h1: 'Rule change log',
    lede: 'Only changes we can see in an official source. Follow by RSS: ',
  },
  scenarios: {
    title: 'Common expired-visa trip situations',
    description: 'F-1, J-1, H-1B, H-4 and OPT trips on an expired visa to Mexico, Canada, the Bahamas and more, each answered from the official rules.',
    h1: 'Common situations',
    lede: 'Each page runs the same rule engine as the checker, on a case from our test suite.',
  },
  about: {
    title: 'About and how we verify',
    description: 'Primary sources only, a verified date on every rule and row, and "unverified" wherever official sources conflict.',
    h1: 'About this site',
    intro: 'I am Wendy, a Chinese engineer working in the U.S. I have been through F-1, OPT, H-1B and a visa interview myself. Friends kept asking whether they could visit Mexico or the Caribbean on an expired visa, school pages all say it a little differently, and forum posts go stale. So I built this checker.',
    verifyTitle: 'How we verify',
    verify: [
      'Primary sources only: the eCFR, the Federal Register, cbp.gov, ice.gov, travel.state.gov, and each destination\'s government, embassy, or China\'s foreign ministry. No blogs, media or agencies.',
      'Every rule and every country row shows the date we actually opened and read the source.',
      'Where official sources conflict, a page could not be read, or the text is silent, we say "unverified, check embassy" instead of guessing.',
      'The rule engine has 40+ test cases, each with its legal basis. The situation pages are generated from those same cases.',
    ],
    notTitle: 'What it is not',
    not: 'It is not legal advice and it cannot promise admission. CBP officers decide at the border. Confirm with your DSO, your employer\'s immigration attorney, or the embassy before you travel.',
    /** Text before and after the GitHub link. */
    mistake: ['Found a mistake? Open an issue on ', ' with the official source.'] as [string, string],
    coffee: 'Found it useful? Buy me a coffee',
  },
  privacy: {
    title: 'Privacy',
    description: 'Your answers are computed in your browser and never uploaded.',
    h1: 'Privacy',
    body: [
      'The checker runs entirely in your browser. Your nationality, status and trip details are never sent to a server. There are no accounts and no database.',
      'The share link keeps your answers after the # in the URL. Browsers do not send that part to servers, but anyone you send the link to can read the answers.',
      'The site is hosted on Vercel, which keeps basic access logs like any host. If analytics is switched on, it is cookie-free Plausible and records a few anonymous events: which kind of verdict was shown, a result link copied or opened, and a follow or sponsored link click. Your answers are not recorded. If ads are added, this page will say so.',
    ],
  },
};

const zh: typeof en = {
  changes: {
    title: '规则变更记录',
    description: '影响自动重新生效和美签免签国家的官方规则变化，每条附来源。',
    h1: '规则变更记录',
    lede: '只记官方来源里能查到的变化。用 RSS 订阅：',
  },
  scenarios: {
    title: '美签过期出行的常见情况',
    description: 'F-1、J-1、H-1B、H-4、OPT 美签过期去墨西哥、加拿大、巴哈马等地的常见情况，逐条附官方来源。',
    h1: '常见情况',
    lede: '每一页都用同一套规则引擎计算，和我们的测试用例一一对应。',
  },
  about: {
    title: '关于本站和核实方法',
    description: '本站只用一手来源，每条规则和每个国家都写明核实日期，来源冲突时标为无法核实。',
    h1: '关于本站',
    intro: '我是 Wendy，一名在美国工作的中国工程师，自己走过 F-1、OPT、H-1B 和面签。身边很多朋友美签过期后想去墨西哥或加勒比，各个学校的说明页写法不一，网上的帖子又常常过时，所以做了这个自查工具。',
    verifyTitle: '怎么核实',
    verify: [
      '只用一手来源：联邦法规（eCFR）、联邦公报、cbp.gov、ice.gov、travel.state.gov，以及目的地政府、使领馆或中国外交部的页面。不用博客、媒体或中介。',
      '每条规则、每个国家都写明核实日期，也就是我们实际打开并读过原文的那天。',
      '官方来源互相矛盾、页面打不开或者没写清楚时，显示“无法核实，请向使馆确认”，不替你猜。',
      '规则引擎有 40 多个测试用例，每个都写了依据；情况页面直接用这些用例生成。',
    ],
    notTitle: '它不是什么',
    not: '它不是法律意见，也不能保证你被放行。能否入境由 CBP 官员决定。出行前请和学校 DSO、雇主的移民律师或使馆确认。',
    mistake: ['发现错误？请在 ', ' 提 issue，附上官方来源链接。'],
    coffee: '觉得有用，请我喝杯咖啡',
  },
  privacy: {
    title: '隐私',
    description: '你的答案只在浏览器里计算，不会上传。',
    h1: '隐私',
    body: [
      '自查工具完全在你的浏览器里运行。你填的国籍、身份和行程不会发送到任何服务器，我们也没有账号系统和数据库。',
      '分享链接会把答案放在网址的 # 后面。浏览器不会把 # 后面的内容发给服务器，但你把链接发给谁，谁就能看到这些答案。',
      '本站托管在 Vercel，Vercel 会像所有网站托管一样记录基础访问日志。如果开启统计，用的是不设 cookie 的 Plausible，只记录几个匿名事件：看到了哪种结果、复制或打开了分享链接、点了关注或赞助链接。不记录你填的答案。接入广告时会在这里写明。',
    ],
  },
};

export const infoCopy = (lang: Lang) => (lang === 'zh' ? zh : en);
