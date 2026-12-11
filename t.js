/* ===== Trif-Ocal site settings ===== */
var PIXEL_ID = '1154842660370021';   // ← put your Facebook Pixel ID here, between the quotes (numbers only)
var THANK_YOU = new URL('orders-complated/', (document.currentScript && document.currentScript.src) || location.href).href;
/* =================================== */

// Facebook Pixel
if (PIXEL_ID) {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');
}
function px(ev, data) { if (window.fbq) fbq('track', ev, data || {}); }

document.addEventListener('DOMContentLoaded', function () {
  var page = document.body.getAttribute('data-page');
  if (page === 'product') px('ViewContent', { currency: 'MAD', value: +(document.body.getAttribute('data-value') || 149) });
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
  if (window.__tfblocked || Date.now() - lastOrder() < ORDER_GAP) { blockedBox(); return; }
  markOrder();
  var btn = f.querySelector('button[type=submit]');
  if (btn) { btn.style.pointerEvents = 'none'; btn.textContent = '⏳ جاري الإرسال...'; btn.style.opacity = '.85'; btn.style.animation = 'none'; }
  var info = orderInfo(f), value = info.v;
  px('InitiateCheckout', { currency: 'MAD', value: value });
  var done = false;
  var sl = (f.querySelector('input[name="slug"]') || {}).value || '';
  try { localStorage.setItem('tf_cust', JSON.stringify({ n: (f.querySelector('[name="الاسم"]') || {}).value || '', ph: (f.querySelector('[name="الهاتف"]') || {}).value || '', c: (f.querySelector('[name="المدينة"]') || {}).value || '', a: (f.querySelector('[name="العنوان"]') || {}).value || '', s: sl, act: f.action, t: Date.now() })); } catch (e3) {}
  var go = function () { if (done) return; done = true; location.href = THANK_YOU + '?v=' + value + (sl ? '&s=' + encodeURIComponent(sl) : ''); };
  var body = (function(){ var d = new URLSearchParams(new FormData(f)); d.set('العدد', info.n); d.set('الثمن', info.v); d.set('_ip', window.__tfip || ''); return d; })();
  // keepalive: the browser keeps sending the order even after the page changes
  try { fetch(f.action, { method: 'POST', mode: 'no-cors', body: body, keepalive: true }); }
  catch (err) { try { navigator.sendBeacon(f.action, body); } catch (e2) {} }
  setTimeout(go, 350);
}, true);
