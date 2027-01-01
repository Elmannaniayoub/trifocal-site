/* ===== Trif-Ocal site settings ===== */
var PIXEL_ID = '1154842660370021';        // old pixel (TRIFOCAL PERFECT): men's watches + everything else
var WOMEN_PIXEL_ID = '3397038453837543';  // new pixel "Trifocal women" (LETITAK DIMANCHE): women's pages only
var MEN_CLIP_PIXEL_ID = '1431806258339522';   // pixel "SJDIDA" (LESSSJDIDA ad account): the 4 men's clip glasses only (owner, Dec 22; was BOBO romova)
var MEN_CLIP_SLUGS = ['clip-noir-homme','clip-bleu-homme','clip-sans-cadre-homme','clip-3en1-homme'];
var SETS_PIXEL_ID = '1981322409890248';      // pour elle jewelry sites only: /crown/ /green/ /golden/ (Dec 31) /pink/ /crystal/ /emerald/ /leaves/ (Jan 1)
var SETS_SLUGS = ['crown','green','golden','pink','crystal','emerald','leaves'];
// Owner's rule (Dec 20): old pixel = men's products only, new pixel = women's products only. Never both on one page.
var WOMEN_ALSO_OLD = false;
var THANK_YOU = new URL('orders-complated/', (document.currentScript && document.currentScript.src) || location.href).href;
/* =================================== */

// Women's product pages (folder names). Everything else (men's watches, men's glasses, home) stays on the old pixel.
var WOMEN_SLUGS = [
  // women's glasses
  'butterfly','cateye-4','cateye-5','cateye-7','clip-chat-noir','clip-mauve','clip-rose','snow-cateye','v-sunglasses','white-square',
  'clip-dore','clip-marron','clip-bordeaux','clip-carre-noir','clip-cateye-noir','clip-chat-dore','clip-rose-carre','clip-blanc',
  'clip-creme','clip-nude','clip-carre-dore','clip-ecaille','clip-rose-gold','clip-ronde-noire','clip-beige','clip-gris',
  'clip-rose-poudre','clip-gris-epais','clip-noir-rose','clip-rose-zigzag','clip-noir-ecaille','clip-leopard',
  // women's watches
  'pearl-watch','bangle-watch','flower-watch','gold-chain-watch','gold-cuff-watch','fensir-watch','stones-red-watch','stones-white-watch','starry-watch',
  // jewelry (necklaces, sets, hand chains, rings)
  'champagne-set','crown-set','emerald-set','pink-set','crystal-chain','emerald-chain','butterfly-rings','leaf-rings'
];
function tfSlug() {
  var q = new URLSearchParams(location.search).get('s');
  if (/orders-complated/.test(location.pathname) && q) return q;
  var parts = location.pathname.split('/').filter(Boolean);
  return parts.length ? parts[0] : '';
}
var TF_SLUG = tfSlug();
var TF_WOMEN = WOMEN_SLUGS.indexOf(TF_SLUG) >= 0;
// Robot test page (window.TF_NOPIXEL) and its thank-you page (?np=1): no pixel at all
if (/[?&]np=1(&|$)/.test(location.search)) window.TF_NOPIXEL = 1;
var TF_MENCLIP = MEN_CLIP_SLUGS.indexOf(TF_SLUG) >= 0;
var TF_SETS = SETS_SLUGS.indexOf(TF_SLUG) >= 0;
var TF_PIXELS = TF_SETS ? [SETS_PIXEL_ID] : TF_MENCLIP ? [MEN_CLIP_PIXEL_ID] : TF_WOMEN ? (WOMEN_ALSO_OLD ? [WOMEN_PIXEL_ID, PIXEL_ID] : [WOMEN_PIXEL_ID]) : [PIXEL_ID];

// Advanced matching from the order form (saved on this phone at the last order): Meta hashes it before sending
function tfMatch() {
  var c = {}; try { c = JSON.parse(localStorage.getItem('tf_cust') || '{}'); } catch (e) {}
  var m = { country: 'ma' };
  var ph = String(c.ph || '').replace(/\D/g, '');
  if (ph) { if (ph.indexOf('00') === 0) ph = ph.slice(2); if (ph.charAt(0) === '0') ph = '212' + ph.slice(1); if (ph.length === 9) ph = '212' + ph; m.ph = ph; }
  var n = String(c.n || '').trim().toLowerCase().split(/\s+/);
  if (n[0]) m.fn = n[0];
  if (n.length > 1) m.ln = n[n.length - 1];
  var ct = String(c.c || '').trim().toLowerCase().replace(/[^a-z\u0600-\u06ff]/g, '');
  if (ct) m.ct = ct;
  try { var x = localStorage.getItem('tf_xid'); if (!x) { x = 'tf' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); localStorage.setItem('tf_xid', x); } m.external_id = x; } catch (e) {}
  return m;
}

// Facebook Pixel
if (PIXEL_ID && !window.TF_NOPIXEL) {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  var TF_AM = tfMatch();
  TF_PIXELS.forEach(function (id) { fbq('init', id, TF_AM); });
  TF_PIXELS.forEach(function (id) { fbq('trackSingle', id, 'PageView'); });
}
// Every event goes only to this page's pixel(s). eventID lets Meta de-duplicate with a server event later.
function px(ev, data, eventID) {
  if (!window.fbq || window.TF_NOPIXEL) return;
  TF_PIXELS.forEach(function (id) { if (eventID) fbq('trackSingle', id, ev, data || {}, { eventID: eventID }); else fbq('trackSingle', id, ev, data || {}); });
}
function tfContent(v) {
  var d = { currency: 'MAD', value: v };
  if (TF_SLUG) { d.content_ids = [TF_SLUG]; d.content_type = 'product'; d.content_name = TF_SLUG; }
  return d;
}

document.addEventListener('DOMContentLoaded', function () {
  var page = document.body.getAttribute('data-page');
  if (page !== 'product') return;
  var base = +(document.body.getAttribute('data-value') || 149);
  px('ViewContent', tfContent(base));
  // AddToCart once, the first time she picks a color / quantity or starts filling the form
  var added = false;
  var add = function (e) {
    if (added) return;
    var f = e.target && e.target.form; if (!f || !f.action || f.action.indexOf('/macros/s/') < 0) return;
    added = true;
    var v = base; try { v = orderInfo(f).v; } catch (e2) {}
    px('AddToCart', tfContent(v));
  };
  document.addEventListener('change', add, true);
  document.addEventListener('focusin', add, true);
});

// Price from the hidden "الأثمنة" field and the number of colors picked
function orderInfo(f) {
  var r = orderBase(f);
  f.querySelectorAll('input[data-add]:checked').forEach(function (x) { r.n += 1; r.v += +x.getAttribute('data-add') || 0; });
  return r;
}
function orderBase(f) {
  var q = f.querySelector('input[type=radio][name="الكمية"]:checked');
  if (q) {
    var nums = q.value.match(/\d+/g) || ['149'];
    return { n: /تلاتة|ثلاث/.test(q.value) ? 3 : /جوج|زوج|ساعتان/.test(q.value) ? 2 : 1, v: +nums[nums.length - 1] };
  }
  var n = f.querySelectorAll('input[type=checkbox][name^="موديل"]:checked').length || 1;
  var pr = f.querySelector('input[name="الأثمنة"]');
  var v = 149;
  if (pr) { var m = pr.value.match(new RegExp(n + '\\s*=\\s*(\\d+)')); if (m) v = +m[1]; }
  return { n: n, v: v };
}

// visitor IP, sent with the order (hidden column in the sheet, used to block fake orders)
// IPs that sent fake orders: the form never sends for them, and no more pixel events
var BLOCKED_IPS = ['102.102.245.200'];
window.__tfip = '';
window.__tfblocked = false;
try { fetch('https://api.ipify.org?format=json').then(function (r) { return r.json(); }).then(function (j) {
  window.__tfip = j.ip || '';
  if (BLOCKED_IPS.indexOf(window.__tfip) >= 0) { window.__tfblocked = true; window.fbq = function () {}; }
}).catch(function () {}); } catch (e) {}

// ===== 1 order every 12 hours per browser (stops fake / repeated orders) =====
var ORDER_GAP = 12 * 3600 * 1000;
function lastOrder() {
  var t = 0;
  try { t = +(localStorage.getItem('tf_last_order') || 0); } catch (e) {}
  var m = document.cookie.match('(?:^|; )tf_last_order=(\\d+)'); if (m) t = Math.max(t, +m[1]);
  return t;
}
function markOrder() {
  var now = Date.now();
  try { localStorage.setItem('tf_last_order', String(now)); } catch (e) {}
  document.cookie = 'tf_last_order=' + now + ';max-age=' + (12 * 3600) + ';path=/;SameSite=Lax';
}
function blockedBox() {
  if (document.getElementById('tf-block')) { document.getElementById('tf-block').style.display = 'flex'; return; }
  var msg = encodeURIComponent('السلام عليكم، درت طلب فالموقع و بغيت نزيد ولا نبدل شي حاجة');
  var d = document.createElement('div'); d.id = 'tf-block';
  d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(30,15,20,.55);display:flex;align-items:center;justify-content:center;padding:18px;font-family:Cairo,Tahoma,sans-serif;direction:rtl';
  d.innerHTML = '<div style="background:#fff;border-radius:22px;max-width:360px;width:100%;padding:20px 18px 18px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.3)">' +
    '<div style="font-size:40px;line-height:1">✅</div>' +
    '<div style="font-size:19px;font-weight:900;color:#3a1622;margin-top:8px">الطلب ديالك وصلنا من قبل</div>' +
    '<div style="font-size:15px;font-weight:600;color:#6b4a55;margin-top:6px;line-height:1.6">غادي نتاصلو بيك قريب باش نأكدو الطلب.<br>إلا بغيتي تزيد ولا تبدل شي حاجة، كتب لينا فالواتساب 👇</div>' +
    '<a href="https://wa.me/212697954815?text=' + msg + '" target="_blank" rel="noopener" style="display:block;margin-top:14px;background:#25D366;color:#fff;text-decoration:none;border-radius:14px;padding:11px 10px 13px;font-size:18px;font-weight:900">واتساب 06 97 95 48 15</a>' +
    '<button type="button" style="margin-top:10px;background:none;border:0;color:#8a6b74;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer">سد</button></div>';
  d.querySelector('button').onclick = function () { d.style.display = 'none'; };
  d.onclick = function (ev) { if (ev.target === d) d.style.display = 'none'; };
  document.body.appendChild(d);
}

// Send order to Google Sheet in the background, then go to thank-you page at once
document.addEventListener('submit', function (e) {
  var f = e.target;
  if (!f.action || f.action.indexOf('/macros/s/') < 0) return;
  e.preventDefault();
  if (window.__tfblocked || (!window.TF_TEST && Date.now() - lastOrder() < ORDER_GAP)) { blockedBox(); return; }
  if (!window.TF_TEST) markOrder();
  var btn = f.querySelector('button[type=submit]');
  if (btn) { btn.style.pointerEvents = 'none'; btn.textContent = '⏳ جاري الإرسال...'; btn.style.opacity = '.85'; btn.style.animation = 'none'; }
  var info = orderInfo(f), value = info.v;
  var tfEid = 'ord' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  try { localStorage.setItem('tf_eid', tfEid); } catch (e4) {}
  px('InitiateCheckout', tfContent(value), 'ic_' + tfEid);
  var done = false;
  var sl = (f.querySelector('input[name="slug"]') || {}).value || '';
  var pg = TF_SETS ? TF_SLUG : sl;   // the thank-you page picks the pixel from the page, the sheet keeps the product slug
  try { localStorage.setItem('tf_cust', JSON.stringify({ n: (f.querySelector('[name="الاسم"]') || {}).value || '', ph: (f.querySelector('[name="الهاتف"]') || {}).value || '', c: (f.querySelector('[name="المدينة"]') || {}).value || '', a: (f.querySelector('[name="العنوان"]') || {}).value || '', s: sl, act: f.action, t: Date.now() })); } catch (e3) {}
  var go = function () { if (done) return; done = true; location.href = THANK_YOU + '?v=' + value + (pg ? '&s=' + encodeURIComponent(pg) : '') + '&e=' + tfEid + (window.TF_NOPIXEL ? '&np=1' : ''); };
  var body = (function(){ var d = new URLSearchParams(new FormData(f)); d.set('العدد', info.n); d.set('الثمن', info.v); d.set('_ip', window.__tfip || ''); d.set('_eid', tfEid); return d; })();
  // keepalive: the browser keeps sending the order even after the page changes
  try { fetch(f.action, { method: 'POST', mode: 'no-cors', body: body, keepalive: true }); }
  catch (err) { try { navigator.sendBeacon(f.action, body); } catch (e2) {} }
  setTimeout(go, 350);
}, true);
