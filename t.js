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
  if (page === 'product') px('ViewContent', { currency: 'MAD', value: 149 });
});

// Price from the hidden "الأثمنة" field and the number of colors picked
function orderValue(f) {
  var n = f.querySelectorAll('input[type=checkbox][name^="موديل"]:checked').length || 1;
  var pr = f.querySelector('input[name="الأثمنة"]');
  var v = 149;
  if (pr) { var m = pr.value.match(new RegExp(n + '\\s*=\\s*(\\d+)')); if (m) v = +m[1]; }
  return v;
}

// Send order to Google Sheet in the background, then go to thank-you page at once
document.addEventListener('submit', function (e) {
  var f = e.target;
  if (!f.action || f.action.indexOf('/macros/s/') < 0) return;
  e.preventDefault();
  var btn = f.querySelector('button[type=submit]');
  if (btn) { btn.style.pointerEvents = 'none'; btn.textContent = '⏳ جاري الإرسال...'; btn.style.opacity = '.85'; btn.style.animation = 'none'; }
  var value = orderValue(f);
  px('InitiateCheckout', { currency: 'MAD', value: value });
  var body = new URLSearchParams(new FormData(f));
  var sent = false;
  try { sent = navigator.sendBeacon(f.action, body); } catch (err) {}
  if (!sent) { try { fetch(f.action, { method: 'POST', mode: 'no-cors', body: body, keepalive: true }); } catch (err) {} }
  setTimeout(function () { location.href = THANK_YOU + '?v=' + value; }, 200);
}, true);
