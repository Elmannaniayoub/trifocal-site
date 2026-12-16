const THANK_YOU = 'https://trifocalstore.shop/orders-complated/';

// Conversions API: only orders from these sites are sent, each to its own pixel.
// The access token is NOT written here: Project Settings → Script Properties → CAPI_TOKEN
const CAPI_PIXELS = { 'trifocal.shop': '1630948614995098', 'www.trifocal.shop': '1630948614995098' };
const IMG = 'https://raw.githubusercontent.com/Elmannaniayoub/trifocal-site/main/img/p/';
const IMG_NEW = 'https://raw.githubusercontent.com/Elmannaniayoub/trifocal-shop/main/img/p/';   // pictures of trifocal.shop products
const SHEET = 'Commandes';
const HEAD = ['Date', 'Statut', 'Photo', 'Produit', 'Nom', 'Téléphone', 'Ville', 'Adresse', 'Couleurs / Quantité', 'Qté', 'Prix (DH)', 'IP'];
const IP_COL = 12;          // column L, hidden
const OZ_CITY = 13, OZ_NOTE = 14, OZ_RES = 15;   // M: Ville Ozon (dropdown), N: Commentaire pour le livreur, O: résultat Ozon
const CITIES_TAB = 'Villes Ozon', NOTES_TAB = 'Commentaires', CONF_TAB = 'Confirmées';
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
  if (sh.getRange(1, OZ_CITY).getValue() !== 'Ville Ozon') {
    sh.getRange(1, OZ_CITY, 1, 3).setValues([['Ville Ozon', 'Commentaire Ozon', 'Ozon']])
      .setFontWeight('bold').setBackground('#3a1622').setFontColor('#ffffff');
  }
  return sh;
}

function lastOrderRow(sh) {
  const a = sh.getRange(1, 1, sh.getMaxRows(), 1).getValues();
  for (let i = a.length - 1; i >= 0; i--) if (String(a[i][0]).trim() !== '') return i + 1;
  return 1;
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
    const last = lastOrderRow(sh);   // last row with a date in column A (the WhatsApp formulas fill the columns down to the bottom)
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
    const row = last + 1;
    if (row > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 200);
    sh.getRange(row, 1, 1, 12).setValues([[
      Utilities.formatDate(new Date(), 'Africa/Casablanca', 'yyyy-MM-dd HH:mm'), 'Nouveau', photo, prod[1],
      p['الاسم'] || '', phone, p['المدينة'] || '', p['العنوان'] || '', colors.join(' + '), n, price, ip
    ]]);
    sh.setRowHeight(row, 90);
    sh.getRange(row, 2).setDataValidation(statusRule());
    try { sendCapi(p, price); } catch (err) { console.log('CAPI error: ' + err); }
    try {
      const city = matchCity(p['المدينة']);
      const cr = sh.getRange(row, OZ_CITY);
      cr.setDataValidation(cityRule());
      if (city) cr.setValue(city); else cr.setBackground('#ffe7c2');
      const ard = Object.keys(p).filter(k => k.indexOf('موديل') === 0).map(k => k.replace('موديل', '').trim());
      sh.getRange(row, OZ_NOTE).setValue(makeNote(prod[2], prod[0], n, price, ard));
    } catch (err) { console.log('Ozon prep error: ' + err); }
    try { setBlacklist(sh, row, p['الهاتف']); } catch (err) { console.log('Black liste error: ' + err); }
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


// =====================================================================
// ===== OZON EXPRESS: Statut = "Confirmer" → the parcel is created in Ozon
// Script Properties: OZON_ID (Client ID) and OZON_KEY (API key) from Ozon → Paramètres → Mon compte → Afficher la clé API
// Optional: OZON_STOCK = 1 if Ozon keeps your stock (default 0 = ramassage), OZON_OPEN = 2 to forbid opening (default 1 = she can open/try)
// =====================================================================
const OZ_BASE = 'https://api.ozonexpress.ma';

// Words the delivery man understands, per product page (the tab «Commentaires» overrides this list)
const NOTES = {
  'aviator-3in1': 'نظارة رجال 3 ف 1', 'reading-glasses': 'نضارة القرب +1', 'square-black': 'نظارة شمس مربعة كحلة',
  'drive-day-night': 'نظارة السياقة رجال', 'white-square': 'نظارة شمس بيضاء كبيرة', 'v-sunglasses': 'نظارة شمس V',
  'cateye-7': 'نظارة كات آي', 'cateye-5': 'نظارة كات آي', 'cateye-4': 'نظارة كات آي', 'butterfly': 'نظارة الفراشة',
  'snow-cateye': 'نضارة نساء 2 ف 1 81013 gris', 'clip-rose': 'نظارة + كليب شمس شوكولا', 'clip-noir': 'نظارة + كليب شمس كحلة',
  'clip-dore': 'نظارة + كليب شمس ذهبية', 'clip-chat-noir': 'نظارة كات آي + كليب شمس كحلة', 'clip-mauve': 'نضارة نساء 2 ف 1 (81759 rose)',
  'clip-marron': 'نضارة نساء 2 ف 1 (16 marron)',
  'gold-diver-watch': 'ساعة Comudur', 'triangle-watch': 'ساعة LIBOGER', 'orange-sport-watch': 'ساعة KIMSDUN',
  'five-dial-watch': 'ساعة الخمس واجهات', 'starry-watch': 'ساعة السما و النجوم', 'skeleton-red-watch': 'ساعة سكيليتون',
  'flower-watch': 'ساعة BAOHE', 'gold-chain-watch': 'ساعة السلاسل الذهبية', 'gold-cuff-watch': 'ساعة السوار الذهبي',
  'stones-white-watch': 'ساعة بيضاء', 'stones-red-watch': 'ساعة بحزام أحمر', 'fensir-watch': 'ساعة FENSIR',
  'sport-watch': 'ساعة TIMEARTX', 'vintage-watch': 'ساعة ڤينتاج', 'bangle-watch': 'ساعة + دبليج', 'pearl-watch': 'ساعة اللؤلؤة',
  'crown-set': 'طقم التاج و السلسلة و الحلقات', 'emerald-set': 'طقم أخضر: سلسلة و حلقات', 'champagne-set': 'طقم ذهبي: سلسلة و حلقات',
  'pink-set': 'طقم وردي: سلسلة و حلقات', 'crystal-chain': 'سلسلة اليد بالكريستال', 'emerald-chain': 'سلسلة اليد بالحجر الأخضر',
  'butterfly-rings': 'خواتم الفراشات', 'leaf-rings': 'خواتم الأوراق',
  'sechoir-mural': 'سشوار ديال الحيط', 'coussin-sieste': 'مخدة القيلولة', 'coussin-dos': 'كوسان الكرسي', 'oreiller-cou': 'مخدة الرقبة',
  'coussin-vague': 'مخدة الموجة'
};

const PROD_FR = {
"Lunettes 2en1 Clip Solaire Polarisé – Noir": "clip-noir",
"Lunettes 2en1 Clip Solaire Polarisé – Doré": "clip-dore",
"Lunettes Soleil Star V": "v-sunglasses",
"Cat-Eye Bicolore (7 couleurs)": "cateye-7",
"Montre fleur dorée bracelet maille (BAOHE)": "flower-watch",
"Montre pierres colorées tournantes (bracelet blanc)": "stones-white-watch",
"Cat-Eye Classique (5 couleurs)": "cateye-5",
"Bagues Papillons Dorées": "butterfly-rings",
"Montre ciel étoilé (bracelet cuir bleu)": "starry-watch",
"Montre squelette transparente (rouge)": "skeleton-red-watch",
"Montre dorée fond transparent (COMUDIR, quartz)": "gold-diver-watch",
"Bijou Main Feuilles Cristal": "crystal-chain",
"Coussin sieste bureau": "coussin-sieste",
"Lunettes 2en1 Clip Solaire Polarisé – Cat-Eye Noir": "clip-chat-noir",
"Coussin assise avec dossier": "coussin-dos",
"Montre dorée bracelet multi-chaînes (Jinshid)": "gold-chain-watch",
"Oreiller cervical mémoire de forme": "oreiller-cou",
"Montre vintage bracelet cuir": "vintage-watch",
"Cat-Eye Neige 2-en-1 (clip solaire)": "snow-cateye",
"Cat-Eye Anti-Lumière Bleue (4 couleurs)": "cateye-4",
"Bijou Main Émeraude": "emerald-chain",
"Parure champagne dorée (collier + boucles d'oreilles)": "champagne-set",
"Montre 5 cadrans (noire et dorée)": "five-dial-watch",
"Lunettes de lecture +1 homme anti lumière bleue": "reading-glasses",
"Montre FENSIR strass (or rose et rouge)": "fensir-watch",
"Parure violette avec couronne (couronne + collier + boucles d'oreilles)": "crown-set",
"Lunettes Jour (polarisées photochromiques) + Nuit (jaunes)": "drive-day-night",
"Montre pierres colorées tournantes (bracelet rouge)": "stones-red-watch",
"Lunettes de soleil carrées noires polarisées": "square-black",
"Lunettes 2en1 Clip Solaire Polarisé – Choco": "clip-rose",
"Lunettes 2en1 Clip Solaire Polarisé – Mauve": "clip-mauve",
"Sèche-cheveux mural": "sechoir-mural",
"Montre sport prestige rouge et blanche": "sport-watch",
"Parure émeraude verte et rose (collier + boucles d'oreilles)": "emerald-set",
"Lunettes Aviateur 3en1 (monture + clip solaire + clip nuit jaune)": "aviator-3in1",
"Parure rose (collier + boucles d'oreilles)": "pink-set",
"Lunettes Soleil Carré Blanc": "white-square",
"Bagues Feuilles Brillantes": "leaf-rings",
"Montre sport noire et orange (KIMSDUN)": "orange-sport-watch",
"Montre triangle noire et or rose (LIBOGER)": "triangle-watch",
"Montre Perle SUNLIFEX": "pearl-watch",
"Lunettes Papillon": "butterfly",
"Montre bracelet jonc dorée à perle (SUNLIFEX)": "bangle-watch",
"Lunettes 2en1 Clip Solaire Polarisé – Marron": "clip-marron",
"Montre manchette dorée (cadran rectangle)": "gold-cuff-watch",
"Lunettes 2en1 Clip Solaire Polarisé – Rose": "clip-rose",
"Coussin ergonomique vague (8 positions)": "coussin-vague"
};

function notesMap() {
  const m = Object.assign({}, NOTES);
  const t = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NOTES_TAB);
  if (t && t.getLastRow() > 1) t.getRange(2, 1, t.getLastRow() - 1, 3).getDisplayValues()
    .forEach(r => { if (r[0] && r[2]) m[String(r[0]).trim()] = String(r[2]).trim(); });
  return m;
}
// e.g. «طقم التاج و السلسلة و الحلقات – 299 درهم» / «نظارة كات آي × 2 (أسود + وردي) – 200 درهم»
function makeNote(slug, arName, n, price, colorsAr) {
  let t = notesMap()[slug] || String(arName || '').split('•')[0].trim();
  if (n > 1) t += ' × ' + n;
  if (colorsAr && colorsAr.length) t += ' (' + colorsAr.join(' + ') + ')';
  return t + ' – ' + price + ' درهم';
}

// ----- cities -----
function citiesList() {
  const c = CacheService.getScriptCache(), k = 'oz_cities';
  const hit = c.get(k); if (hit) return JSON.parse(hit);
  const j = JSON.parse(UrlFetchApp.fetch(OZ_BASE + '/cities').getContentText());
  const list = Object.keys(j.CITIES || {}).map(id => [String(j.CITIES[id].NAME).trim(), Number(j.CITIES[id].ID), j.CITIES[id]['DELIVERED-PRICE']]);
  c.put(k, JSON.stringify(list), 21600);
  return list;
}
// Run once (and again if Ozon adds cities): writes all Ozon cities in the tab «Villes Ozon» used by the dropdown
function setupOzon() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let t = ss.getSheetByName(CITIES_TAB) || ss.insertSheet(CITIES_TAB);
  const list = citiesList().sort((a, b) => a[0].localeCompare(b[0]));
  t.clear(); t.getRange(1, 1, 1, 3).setValues([['Ville', 'ID', 'Prix livraison']]).setFontWeight('bold');
  t.getRange(2, 1, list.length, 3).setValues(list);
  const sh = sheet();
  sh.getRange(2, OZ_CITY, Math.max(sh.getMaxRows() - 1, 1), 1).setDataValidation(cityRule());
  ScriptApp.getProjectTriggers().filter(x => x.getHandlerFunction() === 'onStatutEdit').forEach(x => ScriptApp.deleteTrigger(x));
  ScriptApp.newTrigger('onStatutEdit').forSpreadsheet(ss).onEdit().create();
}
function cityRule() {
  const t = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CITIES_TAB);
  return t ? SpreadsheetApp.newDataValidation().requireValueInRange(t.getRange('A2:A'), true).setAllowInvalid(true).build()
           : SpreadsheetApp.newDataValidation().setAllowInvalid(true).requireTextIsEmail().build();
}
const CITY_AR = {
  'اكادير': 'Agadir', 'أكادير': 'Agadir', 'انزكان': 'Inzegane', 'إنزكان': 'Inzegane', 'ايت ملول': 'Ait Melloul', 'أيت ملول': 'Ait Melloul',
  'الدشيرة': 'Dcheira', 'الرباط': 'Rabat', 'مراكش': 'Marrakech', 'فاس': 'Fes', 'مكناس': 'Meknes', 'طنجة': 'Tanger', 'تطوان': 'Tetouan',
  'وجدة': 'Oujda', 'القنيطرة': 'Kenitra', 'سلا': 'Sale', 'تمارة': 'Temara', 'الجديدة': 'El Jadida', 'اسفي': 'Safi', 'آسفي': 'Safi',
  'بني ملال': 'Beni Mellal', 'خريبكة': 'Khouribga', 'سطات': 'Settat', 'الناظور': 'Nador', 'الحسيمة': 'Al Hoceima',
  'تارودانت': 'Taroudant', 'تيزنيت': 'Tiznit', 'العيون': 'Laayoune', 'الداخلة': 'Dakhla', 'كلميم': 'Guelmim', 'ورزازات': 'Ouarzazat',
  'الراشيدية': 'Errachidia', 'برشيد': 'Berrechid', 'المحمدية': 'Mohammedia', 'تازة': 'Taza', 'الصويرة': 'Essaouira',
  'خنيفرة': 'Khenifra', 'العرائش': 'Larache', 'القصر الكبير': 'Ksar El Kebir', 'بركان': 'Berkane', 'الفقيه بن صالح': 'fquih ben saleh',
  'سيدي قاسم': 'Sidi Kacem', 'سيدي سليمان': 'SIDI SLIMAN', 'الخميسات': 'Khemisset', 'تاونات': 'Taounate', 'شفشاون': 'Chefchaouen',
  'وزان': 'Ouazzane', 'ازرو': 'Azrou', 'إفران': 'IFRAN', 'ميدلت': 'Midelt', 'زاكورة': 'Zagora', 'طانطان': 'Tan-Tan', 'بيوكرى': 'Biougra',
  'اولاد تايمة': 'Oulad Teima', 'أولاد تايمة': 'Oulad Teima', 'الصخيرات': 'Skhirat', 'بنسليمان': 'Benslimane', 'اليوسفية': 'Youssoufia',
  'قلعة السراغنة': 'Kelâa des Sraghna', 'الحاجب': 'El Hajeb', 'صفرو': 'Sefrou', 'جرسيف': 'Guercif', 'الفنيدق': 'Fnideq', 'المضيق': 'Mdiq'
};
function norm(v) {
  return String(v || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9؀-ۿ]/g, '');
}
// Returns the Ozon city name, or '' when not sure (then the cell is orange: choose it in the dropdown)
function matchCity(input) {
  const raw = String(input || '').trim();
  if (!raw) return '';
  if (/كازا|الدار البيضاء|البيضاء|casa/i.test(raw)) return '';   // Casablanca is split in districts at Ozon → choose by hand
  const list = citiesList();
  const want = [norm(raw)];
  Object.keys(CITY_AR).forEach(a => { if (raw.indexOf(a) >= 0) want.unshift(norm(CITY_AR[a])); });
  for (const w of want) {
    const exact = list.find(c => norm(c[0]) === w) || list.find(c => norm(c[0]) === w + 'ville');
    if (exact) return exact[0];
  }
  for (const w of want) {
    if (w.length < 4) continue;
    const hits = list.filter(c => norm(c[0]).indexOf(w) === 0);
    if (hits.length === 1) return hits[0][0];
  }
  return '';
}

// ----- sending -----
// Installed by setupOzon(): runs when someone changes a cell
function onStatutEdit(e) {
  const r = e && e.range;
  if (!r) return;
  // «Confirmées» tab: ticking the DONE box (B1) sends every order of the tab to Ozon
  if (r.getSheet().getName() === CONF_TAB) {
    if (r.getA1Notation() === 'B1' && r.getValue() === true) {
      try { sendConfirmedTab(r.getSheet()); } finally { r.setValue(false); }
    }
    return;
  }
  if (r.getSheet().getName() !== SHEET || r.getColumn() > 2 || r.getLastColumn() < 2 || r.getRow() < 2) return;
  const sh = r.getSheet();
  for (let row = r.getRow(); row <= r.getLastRow(); row++) {
    const st = sh.getRange(row, 2).getValue(), res = String(sh.getRange(row, OZ_RES).getValue());
    if (st === 'Confirmer' && !res.match(/^✅/)) sendOzon(sh, row);
    // Ozon's API has no "delete parcel": flag it in red so it gets removed by hand in the Ozon dashboard
    if (st === 'Annuler' && res.match(/^✅/)) sh.getRange(row, OZ_RES)
      .setValue('⚠️ À supprimer sur Ozon : ' + res.replace(/^✅\s*/, '')).setBackground('#f8d4d4');
  }
}
// Ozon refuses very short addresses («Invalid address length»): add the client's city and the Ozon city
function fullAddress(addr, cityClient, cityOzon) {
  let a = String(addr || '').trim();
  if (a.length < 15) a = [a, String(cityClient || '').trim(), String(cityOzon || '').trim()]
    .filter((x, i, arr) => x && arr.indexOf(x) === i).join(' - ');
  return a;
}
function findKey(o, key) {
  if (!o || typeof o !== 'object') return undefined;
  if (key in o) return o[key];
  for (const k in o) { const v = findKey(o[k], key); if (v !== undefined) return v; }
  return undefined;
}
function sendOzon(sh, row) {
  const pr = PropertiesService.getScriptProperties();
  const id = pr.getProperty('OZON_ID'), key = pr.getProperty('OZON_KEY');
  const out = sh.getRange(row, OZ_RES);
  if (!id || !key) { out.setValue('❌ clé Ozon manquante'); return; }
  const v = sh.getRange(row, 1, 1, OZ_NOTE).getDisplayValues()[0];
  const cityName = v[OZ_CITY - 1];
  const city = citiesList().find(c => c[0] === cityName);
  if (!city) { out.setValue('❌ choisir la Ville Ozon (colonne M)'); sh.getRange(row, OZ_CITY).setBackground('#ffe7c2'); return; }
  let note = v[OZ_NOTE - 1];
  if (!note) {   // old orders: build it from the product + quantity + price
    const slug = (String(sh.getRange(row, 3).getFormula()).match(/\/([a-z0-9-]+)\.jpg/) || [])[1] || PROD_FR[v[3]] || '';
    note = makeNote(slug, v[3], Number(v[9]) || 1, v[10], []);
    sh.getRange(row, OZ_NOTE).setValue(note);
  }
  const form = {
    'parcel-receiver': v[4], 'parcel-phone': String(v[5]).replace(/[^\d+]/g, ''), 'parcel-city': String(city[1]),
    'parcel-address': fullAddress(v[7] || v[6], v[6], cityName), 'parcel-price': String(Number(v[10]) || 0), 'parcel-note': note, 'parcel-nature': note.split(' – ')[0],
    'parcel-stock': pr.getProperty('OZON_STOCK') || '0', 'parcel-open': pr.getProperty('OZON_OPEN') || '1',
    'parcel-fragile': '0', 'parcel-replace': '0'
  };
  const res = UrlFetchApp.fetch(OZ_BASE + '/customers/' + encodeURIComponent(id) + '/' + encodeURIComponent(key) + '/add-parcel',
    { method: 'post', payload: form, muteHttpExceptions: true });
  const txt = res.getContentText();
  let j = {}; try { j = JSON.parse(txt); } catch (err) {}
  const tracking = findKey(j, 'TRACKING-NUMBER');
  if (res.getResponseCode() === 200 && tracking) {
    out.setValue('✅ ' + tracking).setBackground('#d9f2d9');
  } else {
    out.setValue('❌ ' + (findKey(j, 'MESSAGE') || txt).toString().slice(0, 150)).setBackground('#f8d4d4');
  }
}
// Run once: fills «Ville Ozon» (M) and «Commentaire Ozon» (N) for all the orders already in the sheet (empty cells only)
function fillOzonColumns() {
  const sh = sheet(), last = lastOrderRow(sh);
  if (last < 2) return;
  const vals = sh.getRange(2, 1, last - 1, OZ_NOTE).getDisplayValues();
  const forms = sh.getRange(2, 3, last - 1, 1).getFormulas();
  const outM = [], outN = [];
  vals.forEach((v, i) => {
    let m = v[OZ_CITY - 1], n = v[OZ_NOTE - 1];
    if (!m) m = matchCity(v[6]) || matchCity(v[7]);
    if (!n && v[3]) {
      const slug = (String(forms[i][0]).match(/\/([a-z0-9-]+)\.jpg/) || [])[1] || PROD_FR[v[3]] || '';
      n = makeNote(slug, v[3], Number(v[9]) || 1, v[10], []);
    }
    outM.push([m]); outN.push([n]);
  });
  sh.getRange(2, OZ_CITY, outM.length, 1).setValues(outM).setDataValidation(cityRule());
  sh.getRange(2, OZ_NOTE, outN.length, 1).setValues(outN);
  outM.forEach((r, i) => { if (!r[0]) sh.getRange(i + 2, OZ_CITY).setBackground('#ffe7c2'); });
}

// Sends one parcel to Ozon. Returns { ok, text } where text is «✅ TRACKING» or «❌ message»
function postOzon(form) {
  const pr = PropertiesService.getScriptProperties();
  const id = pr.getProperty('OZON_ID'), key = pr.getProperty('OZON_KEY');
  if (!id || !key) return { ok: false, text: '❌ clé Ozon manquante' };
  form['parcel-stock'] = pr.getProperty('OZON_STOCK') || '0';
  form['parcel-open'] = pr.getProperty('OZON_OPEN') || '1';
  form['parcel-fragile'] = '0'; form['parcel-replace'] = '0';
  const res = UrlFetchApp.fetch(OZ_BASE + '/customers/' + encodeURIComponent(id) + '/' + encodeURIComponent(key) + '/add-parcel',
    { method: 'post', payload: form, muteHttpExceptions: true });
  const txt = res.getContentText();
  let j = {}; try { j = JSON.parse(txt); } catch (err) {}
  const tracking = findKey(j, 'TRACKING-NUMBER');
  if (res.getResponseCode() === 200 && tracking) return { ok: true, text: '✅ ' + tracking };
  return { ok: false, text: '❌ ' + String(findKey(j, 'MESSAGE') || txt).slice(0, 150) };
}

// «Confirmées» tab: A Date | B Produit | C Nom | D Téléphone | E Ville | F Adresse | G Ville Ozon | H Commentaire | I Prix | J Ozon
function sendConfirmedTab(sh) {
  sh = sh || SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONF_TAB);
  const last = sh.getLastRow();
  if (last < 3) return;
  const vals = sh.getRange(3, 1, last - 2, 10).getDisplayValues();
  const cities = citiesList();
  let sent = 0, errors = 0;
  vals.forEach((v, i) => {
    const row = i + 3;
    if (!v[2] || /^✅/.test(v[9])) return;            // empty row or already sent
    const out = sh.getRange(row, 10);
    const city = cities.find(c => c[0] === v[6]);
    const phone = String(v[3]).replace(/[^\d]/g, '');
    const price = Number(String(v[8]).replace(/[^\d.]/g, ''));
    const missing = [!city && 'ville Ozon', !v[7] && 'commentaire', !price && 'prix', !(v[5] || v[4]) && 'adresse', phone.length < 9 && 'téléphone'].filter(Boolean);
    if (missing.length) { out.setValue('⚠️ compléter : ' + missing.join(', ')); errors++; return; }
    const r = postOzon({
      'parcel-receiver': v[2], 'parcel-phone': (phone.length === 9 ? '0' : '') + phone, 'parcel-city': String(city[1]),
      'parcel-address': fullAddress(v[5] || v[4], v[4], v[6]), 'parcel-price': String(price), 'parcel-note': v[7], 'parcel-nature': String(v[7]).split(' – ')[0]
    });
    out.setValue(r.text);
    if (r.ok) sent++; else errors++;
    SpreadsheetApp.flush();
  });
  sh.getRange('C1').setValue('Envoyé à Ozon : ' + sent + ' ✅   |   à corriger : ' + errors + ' ⚠️   (' +
    Utilities.formatDate(new Date(), 'Africa/Casablanca', 'dd/MM HH:mm') + ')');
}

// Run from the editor to check your key without creating a parcel
function testOzon() {
  const pr = PropertiesService.getScriptProperties();
  const r = UrlFetchApp.fetch(OZ_BASE + '/customers/' + pr.getProperty('OZON_ID') + '/' + pr.getProperty('OZON_KEY') + '/tracking',
    { method: 'post', payload: { 'tracking-number': 'TEST' }, muteHttpExceptions: true });
  console.log(r.getResponseCode() + ' ' + r.getContentText().slice(0, 300));
  console.log('Agadir → ' + matchCity('اكادير') + ' | tiznit → ' + matchCity('tiznit') + ' | فاس → ' + matchCity('فاس'));
}


// ===== BLACK LISTE (column R) : Ozon history of the phone number → «Livré-Retourné», e.g. 2-1 =====
const BL_COL = 18;
const OZ_NEW = 'https://api-client.ozonexpress.ma/';

function blPhone(v) {
  let d = String(v || '').replace(/\D/g, '');
  if (d.indexOf('212') === 0) d = d.slice(3);
  if (d.length === 9) d = '0' + d;
  return d;
}

// Token of the new Ozon platform (OZON_EMAIL / OZON_PASSWORD in Script Properties), kept 6 hours
function ozToken() {
  const c = CacheService.getScriptCache(), t = c.get('OZ_TOKEN');
  if (t) return t;
  const pr = PropertiesService.getScriptProperties();
  const em = pr.getProperty('OZON_EMAIL'), pw = pr.getProperty('OZON_PASSWORD');
  if (!em || !pw) return '';
  const r = UrlFetchApp.fetch(OZ_NEW + 'auth/login', { method: 'post', contentType: 'application/json',
    payload: JSON.stringify({ email: em, password: pw }), muteHttpExceptions: true });
  let j = {}; try { j = JSON.parse(r.getContentText()); } catch (e) {}
  const tok = findKey(j, 'token') || findKey(j, 'access_token') || findKey(j, 'accessToken') || '';
  if (tok) c.put('OZ_TOKEN', tok, 21600);
  return tok;
}

// Ozon answers GET parcels/check-phone?phone=… with every parcel sent to that number (all sellers).
function blFetch(ph) {
  const r = UrlFetchApp.fetch(OZ_NEW + 'parcels/check-phone?phone=' + ph, { method: 'get', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + ozToken(), Accept: 'application/json' } });
  if (r.getResponseCode() === 401) { CacheService.getScriptCache().remove('OZ_TOKEN'); }
  let j = null; try { j = JSON.parse(r.getContentText()); } catch (e) {}
  return { code: r.getResponseCode(), json: j, text: r.getContentText() };
}

// Delivered / returned count from a parcel list: only parcels whose receiver is this phone
function blCount(j, ph) {
  const d = (j && j.data) || {};
  const parcels = d.parcels || d.data || (Array.isArray(d) ? d : []);
  const nine = ph.slice(-9);
  let liv = 0, ret = 0;
  parcels.forEach(p => {
    const rp = String((p.receiver && p.receiver.phone) || p.phone || '').replace(/\D/g, '');
    if (rp.slice(-9) !== nine) return;
    const st = JSON.stringify([p.statut, p.statut_ip, p.situation]).toLowerCase();
    if (/retourn|refus|return|annul/.test(st)) ret++;
    else if (/livr|deliver/.test(st)) liv++;
  });
  return liv + '-' + ret;
}

// Ozon's «Ce numéro existe déjà. ( Livré : 2) ( Retourné : 1)» check of the new-parcel form.
// It only checks (needs a served city, 73 = Beni Mellal; receiver «CHECK»), it does not create a parcel.
function blAsk(ph) {
  const form = { 'parcel-receiver': 'CHECK', 'parcel-phone': ph, 'parcel-city': '73', 'parcel-address': 'CHECK CHECK CHECK', 'parcel-price': '0' };
  return UrlFetchApp.fetch(OZ_NEW + 'parcels/check-phone', { method: 'post', payload: form, muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + ozToken(), Accept: 'application/json' } });
}

// Returns «2-1», «0-0» (new client) or '' if Ozon did not answer
function blacklistCheck(phone) {
  const ph = blPhone(phone);
  if (ph.length !== 10) return '';
  let r = blAsk(ph);
  if (r.getResponseCode() === 401) { CacheService.getScriptCache().remove('OZ_TOKEN'); r = blAsk(ph); }
  const t = r.getContentText();
  const l = t.match(/Livr[^\d"]{0,12}(\d+)/i), rt = t.match(/Retourn[^\d"]{0,12}(\d+)/i);
  if (l || rt) return (l ? l[1] : '0') + '-' + (rt ? rt[1] : '0');
  if (r.getResponseCode() === 200) return '0-0';
  return '';
}

function setBlacklist(sh, row, phone) {
  const v = blacklistCheck(phone), c = sh.getRange(row, BL_COL);
  c.setNumberFormat('@').setValue(v).setHorizontalAlignment('center').setFontWeight('bold');
  const m = /^(\d+)-(\d+)$/.exec(v);
  c.setBackground(!m ? null : (+m[2] > 0 && +m[2] >= +m[1]) ? '#ff9c9c' : +m[2] > 0 ? '#ffe08a' : +m[1] > 0 ? '#b7f0c4' : null);
}

// Run once from the editor: fills BLACK LISTE for the last 300 orders that don't have it yet
function fillBlacklist() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET);
  sh.getRange(1, BL_COL).setValue('BLACK LISTE').setFontWeight('bold');
  const last = lastOrderRow(sh), from = Math.max(2, last - 299), t0 = Date.now();
  const vals = sh.getRange(from, 1, last - from + 1, BL_COL).getDisplayValues();
  for (let i = vals.length - 1; i >= 0; i--) {
    if (Date.now() - t0 > 300000) break;              // Google stops scripts after 6 minutes: run it again
    if (!vals[i][5] || vals[i][BL_COL - 1]) continue;
    setBlacklist(sh, from + i, vals[i][5]);
  }
}

// Run from the editor: shows what Ozon answers for 0663323358 (should be 2-1)
function testBlacklist() {
  const ph = '0663323358', r = blFetch(ph);
  console.log('HTTP ' + r.code);
  const d = r.json && r.json.data, list = (d && (d.parcels || d.data)) || [];
  console.log('Colis trouvés : ' + list.length + ' | autres champs : ' + Object.keys(d || {}).join(', '));
  list.slice(0, 6).forEach((p, i) => {
    const c = Object.assign({}, p); console.log('#' + i + ' ' + JSON.stringify(c).slice(0, 1500));
  });
  console.log('RÉSULTAT : ' + blacklistCheck(ph));
}

// Run from the editor: second test — which Ozon request really filters by phone / gives «Livré : x, Retourné : y»
function testBlacklist2() {
  const ph = '0663323358', nine = ph.slice(-9), tok = ozToken();
  const H = { Authorization: 'Bearer ' + tok, Accept: 'application/json' };
  const show = (label, r) => {
    const t = r.getContentText(); let j = null; try { j = JSON.parse(t); } catch (e) {}
    const list = (j && j.data && (j.data.parcels || j.data.data)) || [];
    const mine = list.filter(p => String((p.receiver && p.receiver.phone) || '').replace(/\D/g, '').slice(-9) === nine);
    console.log(label + ' | HTTP ' + r.getResponseCode() + ' | colis ' + list.length + ' dont ce numéro ' + mine.length +
      (mine.length ? ' | statuts : ' + mine.map(p => (p.statut && p.statut.name) + '/' + (p.situation && p.situation.name)).join(', ') : '') +
      (list.length ? '' : ' | ' + t.replace(/\s+/g, ' ').slice(0, 400)));
  };
  ['parcels?phone=', 'parcels?search=', 'parcels?q=', 'parcels?keyword=', 'parcels?receiver_phone=', 'parcels?filter[phone]=',
   'parcels?parcel-phone=', 'parcels/search?q=', 'parcels/search/' ].forEach(u => {
    try { show('GET ' + u, UrlFetchApp.fetch(OZ_NEW + u + ph, { headers: H, muteHttpExceptions: true })); } catch (e) { console.log(u + ' error ' + e); }
  });
  // the «numéro existe déjà» check of the new-parcel form (only checks, the receiver is «TEST»)
  const form = { 'parcel-receiver': 'TEST', 'parcel-phone': ph, 'parcel-city': '97', 'parcel-address': 'TEST TEST TEST', 'parcel-price': '0' };
  try { const r = UrlFetchApp.fetch(OZ_NEW + 'parcels/check-phone', { method: 'post', headers: H, payload: form, muteHttpExceptions: true });
    console.log('POST check-phone (form) | HTTP ' + r.getResponseCode() + ' | ' + r.getContentText().replace(/\s+/g, ' ').slice(0, 700)); } catch (e) { console.log('POST form error ' + e); }
  try { const r = UrlFetchApp.fetch(OZ_NEW + 'parcels/check-phone', { method: 'post', headers: H, contentType: 'application/json', payload: JSON.stringify({ 'parcel-phone': ph, phone: ph }), muteHttpExceptions: true });
    console.log('POST check-phone (phone only) | HTTP ' + r.getResponseCode() + ' | ' + r.getContentText().replace(/\s+/g, ' ').slice(0, 700)); } catch (e) { console.log('POST json error ' + e); }
}

function testBlacklist3() {
  ['0663323358', '0634021737'].forEach(ph => {
    const r = blAsk(ph);
    console.log(ph + ' | HTTP ' + r.getResponseCode() + ' | ' + r.getContentText().replace(/\s+/g, ' ').replace(/,"meta".*$/, '').slice(0, 800));
    console.log(ph + ' → RÉSULTAT : ' + blacklistCheck(ph));
  });
  const H = { Authorization: 'Bearer ' + ozToken(), Accept: 'application/json' };
  ['black_list?phone=', 'black_list?search=', 'black-list?search=', 'black_list/check?phone='].forEach(u => {
    const r = UrlFetchApp.fetch(OZ_NEW + u + '0663323358', { headers: H, muteHttpExceptions: true });
    console.log('GET ' + u + ' | HTTP ' + r.getResponseCode() + ' | ' + r.getContentText().replace(/\s+/g, ' ').replace(/,"meta".*$/, '').slice(0, 500));
  });
}
