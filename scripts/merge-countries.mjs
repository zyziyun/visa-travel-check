// Merges the researched rows in research/countries_*.json into src/data/countries.json.
// Rows are only copied, never edited here; corrections go in the research files.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const ZH = {
  mexico: '墨西哥', canada: '加拿大', 'costa-rica': '哥斯达黎加', panama: '巴拿马', belize: '伯利兹', guatemala: '危地马拉',
  honduras: '洪都拉斯', 'el-salvador': '萨尔瓦多', nicaragua: '尼加拉瓜', colombia: '哥伦比亚', peru: '秘鲁', chile: '智利',
  argentina: '阿根廷', ecuador: '厄瓜多尔', 'dominican-republic': '多米尼加共和国', bahamas: '巴哈马', jamaica: '牙买加',
  aruba: '阿鲁巴', curacao: '库拉索', 'sint-maarten': '荷属圣马丁', 'caribbean-netherlands': '荷兰加勒比区（博奈尔、圣尤斯特歇斯、萨巴）',
  'cayman-islands': '开曼群岛', 'turks-and-caicos': '特克斯和凯科斯群岛', bermuda: '百慕大', 'antigua-and-barbuda': '安提瓜和巴布达',
  barbados: '巴巴多斯', 'saint-lucia': '圣卢西亚', georgia: '格鲁吉亚', albania: '阿尔巴尼亚', montenegro: '黑山', 'north-macedonia': '北马其顿',
  'bosnia-and-herzegovina': '波斯尼亚和黑塞哥维那', serbia: '塞尔维亚', moldova: '摩尔多瓦', armenia: '亚美尼亚', turkey: '土耳其',
  'saudi-arabia': '沙特阿拉伯', 'united-arab-emirates': '阿联酋', oman: '阿曼', qatar: '卡塔尔', philippines: '菲律宾', 'south-korea': '韩国', japan: '日本',
  grenada: '格林纳达', dominica: '多米尼克', 'saint-kitts-and-nevis': '圣基茨和尼维斯', 'saint-vincent-and-the-grenadines': '圣文森特和格林纳丁斯',
  'trinidad-and-tobago': '特立尼达和多巴哥', 'british-virgin-islands': '英属维尔京群岛', anguilla: '安圭拉', 'french-antilles': '法属安的列斯（瓜德罗普、马提尼克、圣巴泰勒米、法属圣马丁）',
};
const STATUSES = new Set(['unlocks', 'visa_free_anyway', 'not_unlocked', 'unverified']);
const dir = new URL('../research/', import.meta.url);
const rows = [];
for (const f of readdirSync(dir).filter((f) => /^countries_.*\.json$/.test(f)).sort()) {
  for (const r of JSON.parse(readFileSync(new URL(f, dir), 'utf8'))) {
    if (!STATUSES.has(r.status)) throw new Error(`${r.slug}: bad status ${r.status}`);
    if (!/^https:\/\//.test(r.source_url)) throw new Error(`${r.slug}: source_url must be https`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.verified_date)) throw new Error(`${r.slug}: bad verified_date`);
    if (!ZH[r.slug]) throw new Error(`${r.slug}: missing Chinese name`);
    if (rows.some((x) => x.slug === r.slug)) throw new Error(`duplicate slug ${r.slug}`);
    rows.push({ ...r, nameZh: ZH[r.slug] });
  }
}
writeFileSync(new URL('../src/data/countries.json', import.meta.url), JSON.stringify(rows, null, 2) + '\n');
console.log(`wrote ${rows.length} rows`);
