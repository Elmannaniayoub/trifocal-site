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

// Send order to Google Sheet in the background, then go to thank-you page at once
document.addEventListener('submit', function (e) {
  var f = e.target;
  if (!f.action || f.action.indexOf('/macros/s/') < 0) return;
  e.preventDefault();
  var btn = f.querySelector('button[type=submit]');
  if (btn) { btn.style.pointerEvents = 'none'; btn.textContent = '⏳ جاري الإرسال...'; btn.style.opacity = '.85'; btn.style.animation = 'none'; }
  var info = orderInfo(f), value = info.v;
  px('InitiateCheckout', { currency: 'MAD', value: value });
  var done = false;
  var go = function () { if (done) return; done = true; location.href = THANK_YOU + '?v=' + value; };
  var body = (function(){ var d = new URLSearchParams(new FormData(f)); d.set('العدد', info.n); d.set('الثمن', info.v); return d; })();
  // keepalive: the browser keeps sending the order even after the page changes
  try { fetch(f.action, { method: 'POST', mode: 'no-cors', body: body, keepalive: true }); }
  catch (err) { try { navigator.sendBeacon(f.action, body); } catch (e2) {} }
  setTimeout(go, 350);
}, true);
