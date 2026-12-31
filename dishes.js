// Меню образца: названия, описания, цены и рисунки. У настоящего кафе здесь будут его блюда и фото.
const CATS = [
  { id: 'seher', bg: '#ffd978', n: ['Səhər yeməyi', 'Завтраки', 'Breakfast'] },
  { id: 'isti', bg: '#f3a08c', n: ['İsti yeməklər', 'Горячее', 'Mains'] },
  { id: 'salat', bg: '#bfe0a4', n: ['Salatlar', 'Салаты', 'Salads'] },
  { id: 'sirin', bg: '#f6c3d0', n: ['Şirniyyat', 'Сладкое', 'Sweets'] },
  { id: 'icki', bg: '#a9d8e6', n: ['İçkilər', 'Напитки', 'Drinks'] },
];
const DISHES = [
  { id: 'pomidor', c: 'seher', p: 6, n: ['Pomidor-yumurta', 'Яичница с помидорами', 'Eggs with tomato'], d: ['Kənd yumurtası, pomidor, kərə yağı', 'Домашние яйца, помидоры, сливочное масло', 'Farm eggs, tomatoes, butter'] },
  { id: 'qutab', c: 'seher', p: 5, n: ['Göy qutabı, 2 ədəd', 'Кутабы с зеленью, 2 шт.', 'Herb qutab, 2 pcs'], d: ['Nazik xəmir, təzə göyərti, qatıqla', 'Тонкое тесто, свежая зелень, с катыком', 'Thin flatbread, fresh herbs, with yoghurt'] },
  { id: 'sufre', c: 'seher', p: 18, n: ['Səhər süfrəsi, 2 nəfərlik', 'Завтрак на двоих', 'Breakfast for two'], d: ['Pendir, bal, qaymaq, zeytun, yumurta, təndir çörəyi', 'Сыр, мёд, каймак, оливки, яйца, хлеб из тандыра', 'Cheese, honey, clotted cream, olives, eggs, tandir bread'] },
  { id: 'dusbere', c: 'isti', p: 8, n: ['Düşbərə', 'Дюшбара', 'Dushbara'], d: ['Xırda ət düşbərəsi, bulyon, quru nanə, sirkə-sarımsaq', 'Мелкие пельмени с мясом, бульон, сухая мята, уксус с чесноком', 'Tiny meat dumplings, broth, dried mint, garlic vinegar'] },
  { id: 'dolma', c: 'isti', p: 11, n: ['Yarpaq dolması', 'Долма в виноградных листьях', 'Vine leaf dolma'], d: ['Quzu əti, düyü, göyərti, sarımsaqlı qatıq', 'Баранина, рис, зелень, катык с чесноком', 'Lamb, rice, herbs, garlic yoghurt'] },
  { id: 'plov', c: 'isti', p: 28, n: ['Şah plov, 2 nəfərlik', 'Шах-плов на двоих', 'Shah plov for two'], d: ['Lavaş qazmağında düyü, quzu əti, ərik, şabalıd', 'Рис в корочке из лаваша, баранина, курага, каштаны', 'Rice in a lavash crust, lamb, apricots, chestnuts'] },
  { id: 'lule', c: 'isti', p: 12, n: ['Lülə kabab', 'Люля-кебаб', 'Lula kebab'], d: ['Quzu əti, lavaş, soğan, sumaq, közdə pomidor', 'Баранина, лаваш, лук, сумах, помидор на углях', 'Lamb, lavash, onion, sumac, grilled tomato'] },
  { id: 'levengi', c: 'isti', p: 19, n: ['Balıq ləvəngi', 'Рыба лявянги', 'Fish lavangi'], d: ['Qoz, soğan və turşu içliyi ilə sobada bişmiş balıq', 'Рыба из печи с начинкой из ореха, лука и кислой пасты', 'Baked fish stuffed with walnut, onion and sour plum'] },
  { id: 'coban', c: 'salat', p: 6, n: ['Çoban salatı', 'Салат «Чобан»', 'Shepherd salad'], d: ['Pomidor, xiyar, soğan, reyhan', 'Помидоры, огурцы, лук, базилик', 'Tomato, cucumber, onion, basil'] },
  { id: 'manqal', c: 'salat', p: 7, n: ['Manqal salatı', 'Мангал-салат', 'Grilled vegetable salad'], d: ['Közdə badımcan, bibər, pomidor, sarımsaq', 'Баклажан, перец и помидор с углей, чеснок', 'Charred aubergine, pepper, tomato, garlic'] },
  { id: 'sekerbura', c: 'sirin', p: 3, n: ['Şəkərbura', 'Шекербура', 'Shekerbura'], d: ['Badam və hil içliyi', 'С миндалём и кардамоном', 'Almond and cardamom filling'] },
  { id: 'paxlava', c: 'sirin', p: 3.5, n: ['Bakı paxlavası', 'Бакинская пахлава', 'Baku pakhlava'], d: ['Qoz, bal, zəfəran', 'Грецкий орех, мёд, шафран', 'Walnut, honey, saffron'] },
  { id: 'cay', c: 'icki', p: 4, n: ['Armudu çay', 'Чай в армуду', 'Tea in armudu glasses'], d: ['Bir çaynik qara çay, limon, mürəbbə', 'Чайник чёрного чая, лимон, варенье', 'A pot of black tea, lemon, jam'] },
  { id: 'nar', c: 'icki', p: 6, n: ['Nar şirəsi', 'Гранатовый сок', 'Pomegranate juice'], d: ['Təzə sıxılmış, 250 ml', 'Свежевыжатый, 250 мл', 'Freshly squeezed, 250 ml'] },
  { id: 'ayran', c: 'icki', p: 2.5, n: ['Ayran', 'Айран', 'Ayran'], d: ['Soyuq, nanə ilə, 300 ml', 'Холодный, с мятой, 300 мл', 'Chilled, with mint, 300 ml'] },
  { id: 'qehve', c: 'icki', p: 4, n: ['Türk qəhvəsi', 'Кофе по-турецки', 'Turkish coffee'], d: ['Qumda bişmiş, lokumla', 'На песке, с лукумом', 'Brewed on sand, with lokum'] },
];
const C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const E = (x, y, a, b, f, t = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" transform="rotate(${t} ${x} ${y})"/>`;
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
// Точки по спирали: ровная, но живая россыпь
const spread = (n, r, fn, cx = 50, cy = 50) => Array.from({ length: n }, (_, i) => { const a = i * 2.4, q = r * Math.sqrt((i + .5) / n); return fn(+(cx + q * Math.cos(a)).toFixed(1), +(cy + q * Math.sin(a)).toFixed(1), i); }).join('');
const plate = (r = 39) => C(53, 54, r, '#0002') + C(50, 50, r, '#fff') + C(50, 50, r - 7, '#f3ebe6');
const bowl = f => C(53, 54, 37, '#0002') + C(50, 50, 37, '#fff') + C(50, 50, 31, f);
const leaf = (x, y, t) => E(x, y, 4.5, 2, '#3d8b3a', t);
const glass = (f, top) => E(52, 87, 24, 4, '#0002') + P('M29 18H71L66 86H34Z', '#ffffffb0') + P(`M${30.2 + (top - 26) * .07} ${top}H${69.8 - (top - 26) * .07}L64.5 82H35.5Z`, f) + P('M35 24L38 78H41L39 24Z', '#ffffff90');
const moon = (x, y, s, f, t) => `<g transform="translate(${x} ${y}) rotate(${t}) scale(${s})">` + P('M-20 0A20 19 0 0 1 20 0Q0 6 -20 0Z', f);
const ART = {
  pomidor: () => P('M78 45H100V55H78Z', '#3a2b2b') + C(48, 50, 38, '#3a2b2b') + C(48, 50, 33, '#d9402a') + spread(14, 29, (x, y) => C(x, y, 4, '#ee6a48'), 48) + [[36, 40], [60, 43], [46, 64]].map(([x, y]) => E(x, y, 13, 11, '#fff8ec', x) + C(x, y, 5.5, '#ffb21e') + C(x - 1.5, y - 2, 1.6, '#ffe08a')).join('') + leaf(62, 62, 30) + leaf(30, 58, 80),
  qutab: () => plate() + moon(47, 48, 1.5, '#e9bd74', -14) + spread(9, 11, (x, y) => C(x, y, 1.7, '#a8692c'), 0, -8) + '</g>' + moon(54, 68, 1.45, '#f0c981', -14) + spread(9, 11, (x, y) => C(x, y, 1.7, '#a8692c'), 0, -8) + '</g>' + leaf(28, 64, 40) + leaf(33, 70, 10),
  sufre: () => plate(43) + C(35, 34, 11, '#fff') + C(35, 34, 8.5, '#f2a21b') + C(64, 32, 11, '#fff') + C(64, 32, 8.5, '#fff3cf') + C(72, 57, 10, '#fff') + spread(6, 6, (x, y) => C(x, y, 2.7, '#4b5a2a'), 72, 57) + E(30, 60, 11, 9, '#fff8ec') + C(30, 60, 4.5, '#ffb21e') + P('M44 55H62V68H44Z', '#fffdf4') + P('M44 68H62V71H44Z', '#e6dcc2') + E(50, 81, 17, 6, '#d99a4e') + E(50, 80, 13, 3.5, '#edbc78') + C(50, 45, 5, '#e2402c'),
  dusbere: () => bowl('#f0c65a') + spread(17, 27, (x, y, i) => E(x, y, 5, 4, '#fdf0d2', i * 40) + C(x, y, 1.7, '#dfc08a')) + spread(10, 26, (x, y, i) => leaf(x + 3, y + 3, i * 60)),
  dolma: () => plate(41) + [[34, 38, -30], [48, 32, -30], [31, 55, -30], [45, 49, -30], [40, 67, -30], [55, 62, -30]].map(([x, y, t]) => E(x + 1, y + 2, 11, 6, '#0003', t) + E(x, y, 11, 6, '#5c7530', t) + E(x - 1, y - 2, 7, 1.4, '#8ba452', t)).join('') + C(68, 42, 12, '#fff') + C(68, 42, 9.5, '#fbfbf5') + C(66, 41, 1.5, '#c23') + leaf(71, 44, 30),
  plov: () => plate(43) + C(50, 50, 33, '#c97a25') + C(50, 50, 30, '#e8a23c') + spread(16, 27, (x, y) => C(x, y, 1.8, '#b8661c')) + P('M50 50L79 36A32 32 0 0 1 70 75Z', '#fff4cf') + [[62, 48], [70, 45], [72, 55], [66, 60], [61, 55], [70, 65]].map(([x, y], i) => E(x, y, 4, 3, ['#f08a1d', '#7a3b1e', '#8e5a2b'][i % 3], i * 50)).join('') + '<path d="M50 50L79 36M50 50L70 75" stroke="#a8591a" stroke-width="2"/>',
  lule: () => plate(43) + `<g transform="rotate(-28 50 50)">${P('M14 36Q50 28 86 36V64Q50 72 14 64Z', '#f3dcab')}${[42, 57].map(y => `<rect x="18" y="${y - 5}" width="58" height="11" rx="5.5" fill="#7c3b1c"/>` + [24, 34, 44, 54, 64].map(x => P(`M${x} ${y - 4}l4 9h3l-4 -9Z`, '#4d1f0d')).join('')).join('')}</g>` + C(70, 72, 9, '#d63a26') + C(70, 72, 5, '#ef7456') + '<g fill="none" stroke="#b45a86" stroke-width="1.8"><circle cx="29" cy="28" r="7"/><circle cx="37" cy="24" r="5"/></g>' + leaf(24, 38, 60),
  levengi: () => E(53, 55, 45, 28, '#0002') + E(50, 50, 45, 28, '#fff') + E(50, 50, 38, 22, '#f3ebe6') + P('M14 50Q36 26 66 44L84 33Q80 50 84 67L66 56Q36 74 14 50Z', '#b8733a') + P('M22 50Q40 36 62 47Q42 45 22 50Z', '#dba163') + C(24, 48, 2, '#2b1a12') + '<path d="M36 41Q41 50 36 59M46 40Q51 50 46 60M56 43Q60 50 56 57" fill="none" stroke="#7d4a20" stroke-width="2"/>' + C(66, 68, 7, '#ffd84a') + C(66, 68, 5, '#fff0a0') + leaf(40, 70, 0) + leaf(47, 72, 30),
  coban: () => bowl('#e9f3d8') + spread(30, 27, (x, y, i) => `<rect x="${x - 4}" y="${y - 4}" width="8.5" height="8.5" rx="2" fill="${['#e0392a', '#7dbb4b', '#e0392a', '#f6f0ff', '#a8d672'][i % 5]}" transform="rotate(${i * 37} ${x} ${y})"/>`) + leaf(44, 42, 30) + leaf(58, 55, 100) + leaf(48, 63, 160),
  manqal: () => bowl('#8f2b1d') + spread(26, 27, (x, y, i) => E(x, y, 6.5, 3.8, ['#c93a22', '#56344a', '#e2672d', '#7d9a3a'][i % 4], i * 47)) + spread(8, 22, (x, y) => C(x, y, 1.5, '#fff3dc')) + leaf(50, 44, 40),
  sekerbura: () => plate() + [[42, 40, -10], [58, 58, -10], [38, 70, -10]].map(([x, y, t]) => moon(x, y, 1.15, '#f5dba4', t) + '<path d="M-14 -5l5 -5M-7 -4l6 -8M1 -3l6 -9M9 -4l5 -5" stroke="#cf9d52" stroke-width="1.8"/><path d="M-20 0Q0 6 20 0" fill="none" stroke="#dcae63" stroke-width="3"/></g>').join(''),
  paxlava: () => plate(41) + [[50, 32], [35, 50], [65, 50], [50, 68]].map(([x, y]) => P(`M${x} ${y - 15}L${x + 13} ${y}L${x} ${y + 17}L${x - 13} ${y}Z`, '#a85f1c') + P(`M${x} ${y - 16}L${x + 13} ${y - 1}L${x} ${y + 13}L${x - 13} ${y - 1}Z`, '#e8a637') + P(`M${x} ${y - 16}L${x + 13} ${y - 1}L${x} ${y - 1}Z`, '#f6c869') + E(x, y - 1, 4.5, 3, '#6d3b17', 30)).join(''),
  cay: () => E(50, 86, 33, 6, '#0002') + E(50, 82, 32, 6, '#fff') + E(50, 81, 22, 3.6, '#e9dcd6') + P('M35 16H65Q66 32 58 43Q55 48 60 56Q66 68 57 80H43Q34 68 40 56Q45 48 42 43Q34 32 35 16Z', '#ffffffb8') + P('M36.5 25H63.5Q62 35 56 43Q53 48 58 57Q63 68 55 77H45Q37 68 42 57Q47 48 44 43Q38 35 36.5 25Z', '#b8400f') + P('M40 28Q42 38 47 43L45 44Q38 37 38 28Z', '#ff9a4d') + C(80, 74, 8, '#ffd84a') + C(80, 74, 5.8, '#fff0a0'),
  nar: () => glass('#b3122b', 32) + C(76, 80, 8, '#c4203a') + P('M72 73L74 67L77 71L80 67L81 74Z', '#c4203a') + C(73, 78, 2, '#ef7d8c') + E(50, 32, 19, 2.6, '#df4a60'),
  ayran: () => glass('#fdfdf8', 30) + E(50, 30, 19.5, 3, '#eef2ea') + spread(9, 12, (x, y) => C(x, y, 1.2, '#dfe6e0'), 50, 55) + leaf(47, 28, -30) + leaf(54, 27, 30) + leaf(50, 23, 90),
  qehve: () => C(50, 53, 40, '#0002') + C(48, 50, 40, '#fff') + C(48, 50, 34, '#f3ebe6') + P('M70 45H88Q93 50 88 56H70Z', '#b9122d') + C(48, 50, 25, '#b9122d') + C(48, 50, 21, '#fff') + C(48, 50, 19, '#4a2412') + E(44, 46, 12, 8, '#8a5228', -25) + E(43, 45, 6, 3.5, '#b67a45', -25) + '<rect x="70" y="68" width="12" height="12" rx="2" fill="#f4a9bd" transform="rotate(20 76 74)"/>',
};
const art = d => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${CATS.find(c => c.id === d.c).bg}"/>${ART[d.id]()}</svg>`;
// Разрезанный гранат на обложке
const pomegranate = () => {
  const seeds = [];
  for (let i = 0; i < 230; i++) {
    const a = i * 2.39996, r = 70 * Math.sqrt((i + 3) / 233), part = ((a / (Math.PI / 3)) % 1 + 1) % 1;
    if (r < 13 || Math.min(part, 1 - part) * r < 5.5) continue;
    const x = (r * Math.cos(a)).toFixed(1), y = (r * Math.sin(a)).toFixed(1), t = (a * 57.3).toFixed(0);
    seeds.push(E(x, y, 5.6, 4.1, ['#8d0a22', '#a80f2a', '#7a061b'][i % 3], t) + E(x - 1.2, y - 1.4, 1.7, 1, '#ff9fae', t));
  }
  return P('M-22 -76L-30 -99L-12 -88L0 -100L12 -88L30 -99L22 -76Z', '#f2714f') + C(4, 6, 86, '#7d0a1f') + C(0, 0, 86, '#f2714f') + C(0, 0, 80, '#ffe7bd') + seeds.join('');
};
