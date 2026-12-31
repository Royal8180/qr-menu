{
const T = [{
  demo: 'Nümunə: uydurma kafe', guest: 'Qonaq', kitchen: 'Mətbəx', table: 'Masa', call: 'Ofisiantı çağır', bill: 'Hesabı istə', add: 'Əlavə et', off: 'Bitib', cart: 'Səbət', note: 'Mətbəxə qeyd', ph: 'Məsələn, soğansız olsun', total: 'Cəmi', send: 'Sifarişi göndər', close: 'Menyuya qayıt',
  sent: 'Sifariş mətbəxə getdi', called: 'Ofisiant indi yaxınlaşır', billed: 'Hesab gətirilir', nobill: 'Hələ sifariş verməmisiniz', st: ['Qəbul olundu', 'Hazırlanır', 'Hazırdır'], your: 'Sifarişiniz', orders: 'Sifarişlər', menu: 'Menyu', next: ['Hazırlamağa başla', 'Hazırdır', 'Süfrəyə verildi'], none: 'Hələ sifariş yoxdur. Qonaq göndərən kimi burada görünəcək.', wcall: 'ofisiant çağırır', wbill: 'hesab istəyir', going: 'Gedirəm', there: 'Var', price: 'Qiymət', less: 'Azalt', more: 'Artır',
  end: 'Qiymətlər manatla göstərilib. Allergiyanız varsa, ofisianta deyin.' }, {
  demo: 'Образец: кафе вымышленное', guest: 'Гость', kitchen: 'Кухня', table: 'Стол', call: 'Позвать официанта', bill: 'Попросить счёт', add: 'Добавить', off: 'Закончилось', cart: 'Корзина', note: 'Пожелание кухне', ph: 'Например, без лука', total: 'Итого', send: 'Отправить заказ', close: 'Вернуться в меню',
  sent: 'Заказ ушёл на кухню', called: 'Официант уже идёт', billed: 'Счёт сейчас принесут', nobill: 'Вы ещё ничего не заказали', st: ['Принят', 'Готовится', 'Готов'], your: 'Ваш заказ', orders: 'Заказы', menu: 'Меню', next: ['Начать готовить', 'Готово', 'Отдано на стол'], none: 'Заказов пока нет. Они появятся здесь, как только гость их отправит.', wcall: 'зовёт официанта', wbill: 'просит счёт', going: 'Иду', there: 'Есть', price: 'Цена', less: 'Меньше', more: 'Больше',
  end: 'Цены указаны в манатах. Если у вас аллергия, скажите официанту.' }, {
  demo: 'Sample: invented cafe', guest: 'Guest', kitchen: 'Kitchen', table: 'Table', call: 'Call the waiter', bill: 'Ask for the bill', add: 'Add', off: 'Sold out', cart: 'Cart', note: 'Note for the kitchen', ph: 'For example, no onion', total: 'Total', send: 'Send order', close: 'Back to the menu',
  sent: 'Your order is in the kitchen', called: 'A waiter is on the way', billed: 'Your bill is coming', nobill: 'You have not ordered yet', st: ['Received', 'Cooking', 'Ready'], your: 'Your order', orders: 'Orders', menu: 'Menu', next: ['Start cooking', 'Ready', 'Served'], none: 'No orders yet. They appear here as soon as a guest sends one.', wcall: 'is calling a waiter', wbill: 'wants the bill', going: 'On my way', there: 'Available', price: 'Price', less: 'Less', more: 'More',
  end: 'Prices are in manat. If you have an allergy, please tell the waiter.' }];
const $ = i => document.getElementById(i), L = ['az', 'ru', 'en'], TABLE = 5;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const now = () => new Date().toTimeString().slice(0, 5);
let S = { l: 0, view: 'guest', tab: 'orders', cart: {}, note: '', off: { levengi: 1 }, price: {}, calls: [], spent: 0, no: 12,
  orders: [{ no: 11, t: 3, at: now(), s: 1, note: '', items: [['lule', 2], ['coban', 1], ['ayran', 2]] }] };
const by = id => DISHES.find(d => d.id === id);
const price = id => S.price[id] ?? by(id).p;
const money = n => `${n.toFixed(2).replace(/\.00$/, '')} ₼`;
const items = () => Object.entries(S.cart).filter(([, q]) => q);
const sum = () => items().reduce((a, [id, q]) => a + q * price(id), 0);
const stepper = (id, q, k) => `<span class="qty"><button id="${k}m-${id}" data-m="${id}" aria-label="${T[S.l].less}">−</button><b>${q}</b><button id="${k}a-${id}" data-a="${id}" aria-label="${T[S.l].more}">+</button></span>`;
let timer;
const toast = m => { $('toast').textContent = m; $('toast').classList.add('on'); clearTimeout(timer); timer = setTimeout(() => $('toast').classList.remove('on'), 2600); };

function draw() {
  const t = T[S.l], l = S.l, focus = document.activeElement?.id;
  document.documentElement.lang = L[l]; document.body.dataset.view = S.view;
  $('demo').textContent = t.demo; $('table').textContent = `${t.table} ${TABLE}`; $('call').textContent = t.call; $('bill').textContent = t.bill; $('end').textContent = t.end;
  L.forEach((x, i) => $('l-' + x).setAttribute('aria-pressed', i === l));
  for (const v of ['guest', 'kitchen']) { $('v-' + v).textContent = t[v] + (v === 'kitchen' && S.orders.length + S.calls.length ? ` ${S.orders.length + S.calls.length}` : ''); $('v-' + v).setAttribute('aria-pressed', S.view === v); }
  const cur = document.querySelector('.tabs [aria-current=true]')?.dataset.c || CATS[0].id;
  $('tabs').innerHTML = CATS.map(c => `<button id="t-${c.id}" data-c="${c.id}" aria-current="${c.id === cur}">${c.n[l]}</button>`).join('');
  $('track').innerHTML = S.orders.filter(o => o.t === TABLE).map(o => `<div class="track"><b>${t.your} №${o.no}</b><ol>${t.st.map((s, i) => `<li class="${i <= o.s ? 'on' : ''}">${s}</li>`).join('')}</ol></div>`).join('');
  $('menu').innerHTML = CATS.map(c => `<section class="cat" id="c-${c.id}"><h2>${c.n[l]}</h2><div class="list">${DISHES.filter(d => d.c === c.id).map(d => { const off = S.off[d.id], q = S.cart[d.id];
    return `<article class="dish ${off ? 'off' : ''}">${art(d)}<div><h3>${d.n[l]}</h3><p>${d.d[l]}</p><div class="row"><span class="price">${money(price(d.id))}</span>${off ? `<b>${t.off}</b>` : q ? stepper(d.id, q, 'm') : `<button class="add" id="ma-${d.id}" data-a="${d.id}" aria-label="${t.add}: ${d.n[l]}">${t.add}</button>`}</div></div></article>`; }).join('')}</div></section>`).join('');
  const n = items().reduce((a, [, q]) => a + q, 0);
  $('bar').hidden = !n; $('open').innerHTML = `<span>${t.cart} · ${n}</span><span>${money(sum())}</span>`;
  if (!n && $('cart').open) $('cart').close();
  $('sheet').innerHTML = `<h2>${t.cart}</h2>${items().map(([id, q]) => `<div class="line"><span>${by(id).n[l]}<br><b>${money(q * price(id))}</b></span>${stepper(id, q, 's')}</div>`).join('')}<label for="note">${t.note}</label><textarea id="note" rows="2" maxlength="200" placeholder="${t.ph}">${esc(S.note)}</textarea><div class="total"><span>${t.total}</span><span>${money(sum())}</span></div><button class="send" id="send">${t.send}</button><button class="close" id="close">${t.close}</button>`;
  $('kitchen').innerHTML = `<h2>${t.kitchen}</h2><div class="seg"><button id="k-orders" data-k="orders" aria-pressed="${S.tab === 'orders'}">${t.orders} ${S.orders.length}</button><button id="k-menu" data-k="menu" aria-pressed="${S.tab === 'menu'}">${t.menu}</button></div>` + (S.tab === 'orders'
    ? S.calls.map((c, i) => `<div class="call"><span>${t.table} ${TABLE} ${t[c.k]}${c.sum ? `, ${money(c.sum)}` : ''}</span><button id="go-${i}" data-go="${i}">${t.going}</button></div>`).join('') + (S.orders.map(o => `<article class="order s${o.s}"><header><h3>${t.table} ${o.t}</h3><span>№${o.no}, ${o.at}</span></header><ul>${o.items.map(([id, q]) => `<li><b>${q}×</b> ${by(id).n[l]}</li>`).join('')}</ul>${o.note ? `<p class="note">${esc(o.note)}</p>` : ''}<button id="o-${o.no}" data-o="${o.no}">${t.next[o.s]}</button></article>`).join('') || `<p>${t.none}</p>`)
    : DISHES.map(d => `<div class="edit"><span>${d.n[l]}</span><input id="p-${d.id}" data-p="${d.id}" inputmode="decimal" aria-label="${t.price}: ${d.n[l]}" value="${price(d.id)}"><button id="x-${d.id}" data-x="${d.id}" aria-pressed="${!!S.off[d.id]}">${S.off[d.id] ? t.off : t.there}</button></div>`).join(''));
  if (focus) $(focus)?.focus({ preventScroll: true });
}
function view(v) { S.view = v; draw(); scrollTo(0, 0); }

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const t = T[S.l], d = b.dataset;
  if (d.a) S.cart[d.a] = (S.cart[d.a] || 0) + 1;
  else if (d.m) { S.cart[d.m]--; if (!S.cart[d.m]) delete S.cart[d.m]; }
  else if (d.c) return $('c-' + d.c).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  else if (d.k) S.tab = d.k;
  else if (d.go) S.calls.splice(d.go, 1);
  else if (d.x) { if (S.off[d.x]) delete S.off[d.x]; else { S.off[d.x] = 1; delete S.cart[d.x]; } }
  else if (d.o) { const o = S.orders.find(o => o.no == d.o); if (++o.s > 2) S.orders = S.orders.filter(x => x !== o); }
  else if (b.id.startsWith('l-')) S.l = L.indexOf(b.id.slice(2));
  else if (b.id.startsWith('v-')) return view(b.id.slice(2));
  else if (b.id === 'open') return $('cart').showModal();
  else if (b.id === 'close') return $('cart').close();
  else if (b.id === 'send') { S.spent += sum(); S.orders.push({ no: S.no++, t: TABLE, at: now(), s: 0, note: S.note.trim(), items: items() }); S.cart = {}; S.note = ''; S.tab = 'orders'; toast(t.sent); draw(); return scrollTo(0, 0); }
  else if (b.id === 'call') { if (!S.calls.some(c => c.k === 'wcall')) S.calls.push({ k: 'wcall' }); toast(t.called); }
  else if (b.id === 'bill') { if (!S.spent) return toast(t.nobill); S.calls = S.calls.filter(c => c.k !== 'wbill'); S.calls.push({ k: 'wbill', sum: S.spent }); toast(t.billed); }
  draw();
});
document.addEventListener('input', e => { if (e.target.id === 'note') S.note = e.target.value; });
document.addEventListener('change', e => { const id = e.target.dataset?.p; if (!id) return; const v = parseFloat(e.target.value.replace(',', '.')); if (v > 0 && v < 1000) S.price[id] = Math.round(v * 100) / 100; draw(); });
$('cart').addEventListener('click', e => { if (e.target === $('cart')) $('cart').close(); });
addEventListener('scroll', () => { let c = CATS[0].id; for (const x of CATS) if ($('c-' + x.id).getBoundingClientRect().top < 120) c = x.id;
  for (const b of $('tabs').children) { const on = b.dataset.c === c; if (on && b.getAttribute('aria-current') !== 'true') $('tabs').scrollTo({ left: b.offsetLeft - 40 }); b.setAttribute('aria-current', on); } }, { passive: true });

$('nar').innerHTML = pomegranate();
const start = d => { if (d?.orders) S = d; draw(); };
window.claude?.hot?.snapshot?.(() => S);
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data);
}
