const THANK_YOU = 'https://trifocalstore.shop/orders-complated/';

// Conversions API: only orders from these sites are sent, each to its own pixel.
// The access token is NOT written here: Project Settings → Script Properties → CAPI_TOKEN
const CAPI_PIXELS = { 'trifocal.shop': '1630948614995098', 'www.trifocal.shop': '1630948614995098' };
const IMG = 'https://raw.githubusercontent.com/Elmannaniayoub/trifocal-site/main/img/p/';
const IMG_NEW = 'https://raw.githubusercontent.com/Elmannaniayoub/trifocal-shop/main/img/p/';   // pictures of trifocal.shop products
const SHEET = 'Commandes';
const HEAD = ['Date', 'Statut', 'Photo', 'Produit', 'Nom', 'Téléphone', 'Ville', 'Adresse', 'Couleurs / Quantité', 'Qté', 'Prix (DH)', 'IP'];
const IP_COL = 12;          // column L, hidden
const WA_COL = 13;          // column M: WhatsApp message sent or not
const STATUTS = ['Nouveau', 'Confirmer', 'Annuler', 'Pas de réponse'];   // dropdown in column B
const BLOCKED = 'Bloqués';  // tab: one IP per line in column A → orders from these IPs are ignored

// Arabic product name on the site → French name + picture
const PRODUCTS = [
  ['V الشمسية',          'Lunettes Soleil Star V',          'v-sunglasses'],
  ['كات آي بلونين',       'Cat-Eye Bicolore (7 couleurs)',   'cateye-7'],
  ['كات آي (5',           'Cat-Eye Classique (5 couleurs)',  'cateye-5'],
  ['كات آي (4',           'Cat-Eye Anti-Lumière Bleue (4 couleurs)', 'cateye-4'],
  ['الفراشة',             'Lunettes Papillon',               'butterfly'],
  ['اللؤلؤة',             'Montre Perle SUNLIFEX',           'pearl-watch'],
  ['أوراق الكريستال',     'Bijou Main Feuilles Cristal',     'crystal-chain'],
  ['الحجر الأخضر',        'Bijou Main Émeraude',             'emerald-chain'],
  ['الفراشات الذهبية',    'Bagues Papillons Dorées',         'butterfly-rings'],
  ['الأوراق اللامعة',     'Bagues Feuilles Brillantes',      'leaf-rings']
];

const COLORS = [
  ['مرقّط', 'Léopard'], ['مرقط', 'Léopard'], ['ليوبار', 'Léopard'], ['صدفي', 'Écaille'], ['عنابي', 'Bordeaux'],
  ['أسود', 'Noir'], ['ذهبي', 'Doré'], ['أبيض', 'Blanc'], ['بيج', 'Beige'], ['وردي', 'Rose'], ['أحمر', 'Rouge'], ['أزرق', 'Bleu'],
  ['أخضر', 'Vert'], ['كراميل', 'Caramel'], ['رمادي', 'Gris'], ['بني', 'Marron'], ['أصفر', 'Jaune'],
  ['شفاف', 'Transparent'], ['بنفسجي', 'Violet'], ['عسلي', 'Miel'], ['مرآة', 'Miroir'], [' و', ' et ']
];

function fr(txt) {
  let t = String(txt || '');
  if (/ساعة واحدة/.test(t)) return '1 montre';
  if (/ساعتان/.test(t)) return '2 montres';
  if (/قطعة وحدة/.test(t)) return '1 pièce';
  if (/جوج قطع/.test(t)) return '2 pièces';
  if (/نظارة وحدة/.test(t)) return '1 paire';
  if (/جوج نظارات/.test(t)) return '2 paires';
  if (/تلاتة نظارات/.test(t)) return '3 paires';
  COLORS.forEach(c => { t = t.split(c[0]).join(c[1]); });
  return t.replace(/\s+/g, ' ').trim();
}

function sheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET) || ss.getSheetByName('الطلبات');
  if (!sh) {
    sh = ss.insertSheet(SHEET, 0);
    sh.appendRow(HEAD);
    sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold').setBackground('#3a1622').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  }
  if (sh.getRange(1, IP_COL).getValue() !== 'IP') {   // add the hidden IP column once
    sh.getRange(1, IP_COL).setValue('IP').setFontWeight('bold').setBackground('#3a1622').setFontColor('#ffffff');
    sh.hideColumns(IP_COL);
  }
  if (sh.getRange(1, WA_COL).getValue() !== 'WhatsApp') {
    sh.getRange(1, WA_COL).setValue('WhatsApp').setFontWeight('bold').setBackground('#3a1622').setFontColor('#ffffff');
  }
  return sh;
}

function blockedIps() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let b = ss.getSheetByName(BLOCKED);
  if (!b) { b = ss.insertSheet(BLOCKED); b.getRange(1, 1, 1, 2).setValues([['IP bloquée', 'Note']]).setFontWeight('bold'); }
  return b.getRange(1, 1, Math.max(b.getLastRow(), 1), 1).getDisplayValues().map(r => String(r[0]).trim()).filter(Boolean);
}

function doPost(e) {
  let p = (e && e.parameter) || {};
  if (!p['الاسم'] && e && e.postData) {
    try { const j = JSON.parse(e.postData.contents); p = j.form_data || j; } catch (err) {}
  }
  if (!p._honey && p['الاسم']) {
    const sh = sheet();
    const ar = p['المنتج'] || '';
    const prod = p['produit'] ? [ar, p['produit'], p['slug'] || ''] : (PRODUCTS.find(x => ar.indexOf(x[0]) >= 0) || [ar, ar, '']);
    const colors = Object.keys(p).filter(k => k.indexOf('موديل') === 0).map(k => fr(k.replace('موديل', '')));
    if (p['الكمية']) colors.push(fr(p['الكمية']));
    if (p['زوج من نفس الموديل']) colors.push('x2 même modèle');
    const n = Number(p['العدد']) || colors.length || 1;
    const price = Number(p['الثمن']) || ({1: 149, 2: 200, 3: 250})[n] || '';
    const ip = String(p._ip || '').trim();
    if (ip && blockedIps().indexOf(ip) >= 0) return HtmlService.createHtmlOutput('<script>window.top.location.href="' + THANK_YOU + '";</script>');
    const phone = "'" + String(p['الهاتف'] || '').replace(/\s+/g, '');
    // same phone number already ordered in the last 12 hours → ignore this order (fake / repeated orders)
    const digits = String(p['الهاتف'] || '').replace(/\D/g, '').slice(-9);
    const last = sh.getLastRow();
    // an extra item added on the thank-you page (-30% offer) is allowed even with the same phone
    if (digits && last > 1 && !p._upsell) {
      const from = Math.max(2, last - 300);
      const rows = sh.getRange(from, 1, last - from + 1, 6).getDisplayValues();
      const cutoff = Date.now() - 12 * 3600 * 1000;
      const dup = rows.some(r => String(r[5]).replace(/\D/g, '').slice(-9) === digits &&
        new Date(String(r[0]).replace(' ', 'T') + ':00+01:00').getTime() > cutoff);
      if (dup) return HtmlService.createHtmlOutput('<script>window.top.location.href="' + THANK_YOU + '";</script>');
    }
    const photo = prod[2] ? '=IMAGE("' + (/trifocal\.shop$/.test(p._site || '') ? IMG_NEW : IMG) + prod[2] + '.jpg")' : '';
    sh.appendRow([
      Utilities.formatDate(new Date(), 'Africa/Casablanca', 'yyyy-MM-dd HH:mm'), 'Nouveau', photo, prod[1],
      p['الاسم'] || '', phone, p['المدينة'] || '', p['العنوان'] || '', colors.join(' + '), n, price, ip
    ]);
    const row = sh.getLastRow();
    sh.setRowHeight(row, 90);
    sh.getRange(row, 2).setDataValidation(statusRule());
    try { sendCapi(p, price); } catch (err) { console.log('CAPI error: ' + err); }
    let wa = '';
    try { wa = sendWhatsApp(p, price, prod[2] ? (/trifocal\.shop$/.test(p._site || '') ? IMG_NEW : IMG) + prod[2] + '.jpg' : ''); }
    catch (err) { wa = '❌ ' + err; }
    if (wa) sh.getRange(row, WA_COL).setValue(wa);
  }
  return HtmlService.createHtmlOutput('<script>window.top.location.href="' + THANK_YOU + '";</script>' +
    '<a href="' + THANK_YOU + '" target="_top">✅</a>');
}

// ===== Meta Conversions API =====
function sha(v) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, v, Utilities.Charset.UTF_8)
    .map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');
}
function maPhone(v) {
  let d = String(v || '').replace(/\D/g, '');
  if (d.indexOf('00') === 0) d = d.slice(2);
  if (d.indexOf('0') === 0) d = '212' + d.slice(1);
  return d;
}
function sendCapi(p, price) {
  const pixel = CAPI_PIXELS[p._site || ''];
  const token = PropertiesService.getScriptProperties().getProperty('CAPI_TOKEN');
  if (!pixel || !token) return;
  const ud = { country: [sha('ma')] };
  const ph = maPhone(p['الهاتف']); if (ph) ud.ph = [sha(ph)];
  const ct = String(p['المدينة'] || '').toLowerCase().replace(/\s+/g, ''); if (ct) ud.ct = [sha(ct)];
  const fn = String(p['الاسم'] || '').trim().split(/\s+/)[0].toLowerCase(); if (fn) ud.fn = [sha(fn)];
  if (p._fbp) ud.fbp = p._fbp;
  if (p._fbc) ud.fbc = p._fbc;
  if (p._ua) ud.client_user_agent = p._ua;
  const ev = {
    event_name: 'Purchase', event_time: Math.floor(Date.now() / 1000), action_source: 'website',
    event_source_url: p._url || ('https://' + p._site + '/'), user_data: ud,
    custom_data: { currency: 'MAD', value: Number(price) || 0, content_name: p['produit'] || p['المنتج'] || '' }
  };
  if (p._eid) ev.event_id = p._eid;
  const r = UrlFetchApp.fetch('https://graph.facebook.com/v21.0/' + pixel + '/events?access_token=' + encodeURIComponent(token), {
    method: 'post', contentType: 'application/json', payload: JSON.stringify({ data: [ev] }), muteHttpExceptions: true
  });
  console.log('CAPI ' + r.getResponseCode() + ' ' + r.getContentText());
}

// Run this once from the editor to check the token works (sends a test event, shown under "Test events")
function testCapi() {
  const code = PropertiesService.getScriptProperties().getProperty('CAPI_TEST_CODE') || '';
  const token = PropertiesService.getScriptProperties().getProperty('CAPI_TOKEN');
  const ev = { event_name: 'Purchase', event_time: Math.floor(Date.now() / 1000), action_source: 'website',
    event_source_url: 'https://trifocal.shop/', user_data: { country: [sha('ma')], ph: [sha('212600000000')] },
    custom_data: { currency: 'MAD', value: 149 } };
  const body = { data: [ev] }; if (code) body.test_event_code = code;
  const r = UrlFetchApp.fetch('https://graph.facebook.com/v21.0/1630948614995098/events?access_token=' + encodeURIComponent(token), {
    method: 'post', contentType: 'application/json', payload: JSON.stringify(body), muteHttpExceptions: true });
  console.log(r.getResponseCode() + ' ' + r.getContentText());
}


// ===== Statut dropdown =====
function statusRule() {
  return SpreadsheetApp.newDataValidation().requireValueInList(STATUTS, true).setAllowInvalid(true).build();
}
// Run once from the editor: puts the dropdown on all existing orders + colors (green / red / orange)
function setupStatut() {
  const sh = sheet();
  const n = Math.max(sh.getMaxRows() - 1, 1);
  const r = sh.getRange(2, 2, n, 1);
  r.setDataValidation(statusRule());
  const rules = sh.getConditionalFormatRules().filter(x => !x.getRanges().some(g => g.getColumn() === 2));
  const c = (t, bg, fg) => SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(t).setBackground(bg).setFontColor(fg).setRanges([r]).build();
  rules.push(c('Confirmer', '#d9f2d9', '#1e6b2a'), c('Annuler', '#f8d4d4', '#9b1c1c'), c('Pas de réponse', '#ffe7c2', '#8a5200'));
  sh.setConditionalFormatRules(rules);
}

// ===== WhatsApp confirmation message (WhatsApp Cloud API) =====
// Script Properties: WA_TOKEN (permanent token), WA_PHONE_ID (Phone number ID),
// optional WA_TEMPLATE (default confirmation_commande) and WA_LANG (default ar).
// The template must be approved by Meta: header = image, body = {{1}} product, {{2}} price, 3 quick-reply buttons.
function sendWhatsApp(p, price, imageUrl) {
  const pr = PropertiesService.getScriptProperties();
  const token = pr.getProperty('WA_TOKEN'), phoneId = pr.getProperty('WA_PHONE_ID');
  if (!token || !phoneId) return '';
  const to = maPhone(p['الهاتف']);
  if (!/^212[5-7]\d{8}$/.test(to)) return '❌ numéro invalide';
  const comps = [];
  if (imageUrl) comps.push({ type: 'header', parameters: [{ type: 'image', image: { link: imageUrl } }] });
  comps.push({ type: 'body', parameters: [
    { type: 'text', text: String(p['المنتج'] || p['produit'] || 'الطلب').slice(0, 60) },
    { type: 'text', text: String(price || '') }
  ]});
  const body = { messaging_product: 'whatsapp', to: to, type: 'template',
    template: { name: pr.getProperty('WA_TEMPLATE') || 'confirmation_commande',
                language: { code: pr.getProperty('WA_LANG') || 'ar' }, components: comps } };
  const r = UrlFetchApp.fetch('https://graph.facebook.com/v21.0/' + phoneId + '/messages', {
    method: 'post', contentType: 'application/json', headers: { Authorization: 'Bearer ' + token },
    payload: JSON.stringify(body), muteHttpExceptions: true });
  console.log('WA ' + r.getResponseCode() + ' ' + r.getContentText());
  return r.getResponseCode() === 200 ? '✅ envoyé ' + Utilities.formatDate(new Date(), 'Africa/Casablanca', 'HH:mm')
                                     : '❌ ' + r.getContentText().slice(0, 120);
}

// Run from the editor to test on your own number (Script Property WA_TEST_PHONE, e.g. 0644041756)
function testWhatsApp() {
  const ph = PropertiesService.getScriptProperties().getProperty('WA_TEST_PHONE');
  console.log(sendWhatsApp({ 'الهاتف': ph, 'المنتج': 'نظارة + كليب ديال الشمس' }, 199, IMG + 'clip-dore.jpg'));
}
