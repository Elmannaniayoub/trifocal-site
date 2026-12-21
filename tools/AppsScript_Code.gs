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
  if (p && p.robot) return robotApi(p);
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
    if (digits && last > 1 && !p._upsell && String(p['produit'] || '').indexOf('TEST') !== 0) {   // robot test page orders: no 12 h limit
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

// ----- Casablanca: Ozon splits it in districts → guess the district from the address -----
const CASA_Q = [
  [/hay ?hassani|hay ?hasani|الحي الحسني|الحسني|sidi ?el ?khadir|sidi ?khadir|سيدي الخدير|nassim|النسيم|laymoun|الليمون|hay ?el ?hana|الحي الهناء|القدس الحسني/i, 'Casablanca – Hay Hassani'],
  [/lissasfa|lissasfa|ليساسفة|السلسفة|farah ?s+a?la?m|فرح السلام|ouled ?azzouz|nassim 2/i, 'Casablanca – Lissasfa'],
  [/oulfa|ulfa|الالفة|الألفة|الولفة|hay ?el ?oulfa/i, 'Casablanca – Oulfa'],
  [/ain ?chock|ain ?chok|ain ?chouk|عين الشق|hay ?moulay ?abdellah|مولاي عبد الله|chouhada|الشهداء|hay ?el ?inara|الإنارة|الانارة/i, 'Casablanca – Ain Chock'],
  [/sidi ?maarouf|sidi ?marouf|سيدي معروف|casanearshore/i, 'Casablanca – Sidi Maarouf'],
  [/moulay ?rachid|مولاي رشيد|mly ?rachid|hay ?salama|حي السلامة|السلامة|ahl ?loghlam|أهل الغلام|اهل الغلام|attacharouk ?moulay/i, 'Casablanca – Moulay Rachid'],
  [/sidi ?othmane|sidi ?otmane|sidi ?outmane|سيدي عثمان|mabrouka|المبروكة|jamila|الجميلة|hay ?el ?jamila/i, 'Casablanca – Sidi Othmane'],
  [/sidi ?moumen|sidi ?mmoumen|سيدي مومن|سيدي مؤمن|rhamna|الرحامنة|douar ?skouila|attacharouk|التشارك|thomas/i, 'Casablanca – Sidi Moumen'],
  [/b[ae]?rn[ou]+s+i|برنوصي|البرنوصي|برنوسي|qods|القدس|hay ?el ?qods|sidi ?bernoussi|zenata|زناتة|hay ?el ?azhar|الأزهر/i, 'Casablanca – Bernoussi'],
  [/ain ?sebaa|ain ?sbaa|عين السبع|hay ?el ?mohammadi ?ain|lissasfa ain/i, 'Casablanca – Ain Sebaa'],
  [/hay ?mohammadi|hay ?mohamadi|الحي المحمدي|carriere ?centrale|كاريان سنطرال|درب مولاي الشريف|moulay ?cherif/i, 'Casablanca – Hay Mohammadi'],
  [/roches? ?noires?|الصخور السوداء|belvedere|بلفدير|bellevue/i, 'Casablanca – Roches Noires'],
  [/oulad ?ziane|ouled ?ziane|اولاد زيان|أولاد زيان|derb ?sultan|derb ?soltan|درب السلطان|el ?fida|al ?fida|الفداء|درب الكبير|derb ?kabir|درب بوشنتوف|bouchentouf/i, 'Casablanca – Derb Sultan'],
  [/derb ?omar|درب عمر|mers ?sultan|مرس السلطان|garage ?allal|كراج علال/i, 'Casablanca – Derb Omar'],
  [/maarif|maârif|المعاريف|معاريف|racine|راسين|derb ?ghallef|درب غلف|twin|roudani|الروداني/i, 'Casablanca – Maarif'],
  [/bourgogne|بورگون|بوركون|بورغون/i, 'Casablanca – Bourgogne'],
  [/ain ?diab|عين الذياب|corniche|الكورنيش|anfa ?place/i, 'Casablanca – Ain Diab'],
  [/anfa|أنفا|انفا|gauthier|غوتيي|polo ?anfa/i, 'Casablanca – Anfa'],
  [/californie|كاليفورنيا|polo|البولو/i, 'Casablanca – Californie'],
  [/oasis|ouasis|الواحة|الوازيس/i, 'Casablanca – Ouasis'],
  [/beaus[ée]jour|بوسيجور/i, 'Casablanca – Beauséjour'],
  [/sbata|سباتة|ben ?m'?s?s?ick|بن مسيك|بنمسيك|ben ?msik/i, 'Casablanca – Sbata'],
  [/2 ?mars|deux ?mars|2 مارس|زنقة 2 مارس/i, 'Casablanca – 2 Mars'],
  [/ain ?borja|عين البرجة/i, 'Casablanca – Ain Borja'],
  [/anassi|الأناسي|الاناسي|nassi/i, 'Casablanca – Anassi'],
  [/centre ?ville|centre|وسط المدينة|medina|المدينة القديمة|hassan ?(2|ii)\b|الحسن الثاني|mohammed ?v|محمد الخامس|place ?des ?nations|habous|الأحباس|الاحباس/i, 'Casablanca – Centre Ville'],
  [/lahraouyine|lhraouyine|الهراويين|هراويين/i, 'Lahraouyine-casablanca'],
  [/bouskoura|بوسكورة/i, 'BOUSKOURA'],
  [/dar ?bouazza|دار بوعزة/i, 'DAR BOUAZZA'],
  [/mediouna|مديونة/i, 'Mediouna'],
  [/nouaceur|النواصر/i, 'Nouaceur'],
  [/tit ?mellil|تيط مليل/i, 'TIT MELLIL'],
  [/errahma|الرحمة/i, 'ERRAHMA VILLE'],
  [/bournazel|برنازيل/i, 'Bournazel-casablanca']
];

// Guess the Ozon city from what the client wrote (city + address). '' = not sure → choose by hand
function guessCity(cityTxt, addrTxt) {
  const both = String(cityTxt || '') + ' ' + String(addrTxt || '');
  const list = citiesList().map(c => c[0]);
  const isCasa = /كازا|الدار البيضاء|البيضاء|casa|dar ?beida|darbida/i.test(both);
  const hit = CASA_Q.find(q => q[0].test(both));
  if (hit && (isCasa || hit[1].indexOf('Casablanca') < 0) && list.indexOf(hit[1]) >= 0) return hit[1];
  if (isCasa) return '';
  return matchCity(cityTxt) || matchCity(addrTxt) || '';
}

// «Confirmées» tab: fills «Ville Ozon» (G) when Ville (E) or Adresse (F) is typed or pasted
function confAutoCity(sh, r1, r2) {
  const v = sh.getRange(r1, 1, r2 - r1 + 1, 7).getDisplayValues();
  v.forEach((x, i) => {
    const row = r1 + i, g = sh.getRange(row, 7);
    if (!(x[4] || x[5])) return;
    if (x[6] && g.getBackground() !== '#cfe2ff' && g.getBackground() !== '#ffe7c2') return;   // chosen by hand: keep it
    const c = guessCity(x[4], x[5]);
    g.setDataValidation(cityRule());
    if (c) g.setValue(c).setBackground('#cfe2ff'); else g.setValue('').setBackground('#ffe7c2');
  });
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
      return;
    }
    const r1 = Math.max(3, r.getRow()), r2 = r.getLastRow();
    if (r2 < 3) return;
    if (r.getColumn() <= 6 && r.getLastColumn() >= 5) confAutoCity(r.getSheet(), r1, r2);       // Ville or Adresse typed
    else if (r.getColumn() === 7 && r.getLastColumn() === 7) r.setBackground(null);               // Ville Ozon chosen by hand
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

// Client history with YOUR shop on Ozon: GET parcels?search=<phone> (read only, creates nothing)
function blSearch(ph) {
  const all = []; let retried = false;
  for (let page = 1; page <= 5; page++) {
    const r = UrlFetchApp.fetch(OZ_NEW + 'parcels?search=' + ph + '&page=' + page, { method: 'get', muteHttpExceptions: true,
      headers: { Authorization: 'Bearer ' + ozToken(), Accept: 'application/json' } });
    if (r.getResponseCode() === 401 && !retried) { CacheService.getScriptCache().remove('OZ_TOKEN'); retried = true; page--; continue; }
    if (r.getResponseCode() !== 200) return null;
    let j = {}; try { j = JSON.parse(r.getContentText()); } catch (e) { return null; }
    const d = j.data || {}, list = d.parcels || [];
    list.forEach(x => all.push(x));
    const pg = d.pagination || {};
    if (!list.length || !pg.total_pages || page >= pg.total_pages) break;
  }
  return all;
}

// Ozon «Liste noire» (national history of a phone, all sellers): GET blacklist/check (read only, creates nothing)
const BL_WAYS = ['blacklist/check?phone=', 'blacklist/check?telephone=', 'blacklist/check?tel=', 'blacklist/check?receiver_phone=',
  'blacklist/check?parcel-phone=', 'blacklist/check?number=', 'blacklist/check?q=', 'blacklist/check?search='];

function blGet(path) {
  let r = UrlFetchApp.fetch(OZ_NEW + path, { method: 'get', muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + ozToken(), Accept: 'application/json' } });
  if (r.getResponseCode() === 401) {
    CacheService.getScriptCache().remove('OZ_TOKEN');
    r = UrlFetchApp.fetch(OZ_NEW + path, { method: 'get', muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + ozToken(), Accept: 'application/json' } });
  }
  return r;
}

// Reads «Livré : 2 / Retourné : 1» from Ozon's answer (text message or JSON numbers). null = not understood
function blRead(txt) {
  const t = String(txt || '');
  let j = null; try { j = JSON.parse(t); } catch (e) {}
  if (j && j.status === 'error') return null;
  const num = k => { const m = t.match(new RegExp('"(?:' + k + ')"\\s*:\\s*"?(\\d+)', 'i')); return m ? m[1] : null; };
  const l = num('delivered|livre|livres|livr[ée]s?|nb_livre|delivered_count|total_delivered|colis_livres')
    || (t.match(/Livr[ée]+s?\s*:?\s*(\d+)/i) || [])[1];
  const r = num('returned|retourne|retournes|retourn[ée]s?|nb_retourne|returned_count|total_returned|colis_retournes')
    || (t.match(/Retourn[ée]+s?\s*:?\s*(\d+)/i) || [])[1];
  if (l != null || r != null) return (l || 0) + '-' + (r || 0);
  if (j && j.status === 'success') return '0-0';      // known by Ozon as a new number
  return null;
}

// Returns «livrés-retournés» from Ozon's national black list, e.g. «2-1»; '' if Ozon did not answer
function blacklistCheck(phone) {
  const ph = blPhone(phone);
  if (ph.length !== 10) return '';
  const pr = PropertiesService.getScriptProperties();
  const known = pr.getProperty('BL_WAY');
  const ways = known !== null ? [Number(known)] : BL_WAYS.map((_, i) => i);
  for (const i of ways) {
    const r = blGet(BL_WAYS[i] + ph);
    if (r.getResponseCode() !== 200) continue;
    const v = blRead(r.getContentText());
    if (v !== null) { if (known === null) pr.setProperty('BL_WAY', String(i)); return v; }
  }
  return '';
}

function writeBl(c, v) {
  c.setNumberFormat('@').setValue(v).setHorizontalAlignment('center').setFontWeight('bold');
  const m = /^(\d+)-(\d+)$/.exec(v);
  c.setBackground(!m ? null : (+m[2] > 0 && +m[2] >= +m[1]) ? '#ff9c9c' : +m[2] > 0 ? '#ffe08a' : +m[1] > 0 ? '#b7f0c4' : null);
}

function setBlacklist(sh, row, phone) { writeBl(sh.getRange(row, BL_COL), blacklistCheck(phone)); }

// Run from the editor: fills BLACK LISTE for every order that doesn't have it yet.
// Google stops a script after 6 minutes: if the log says «à continuer», run it again.
function fillBlacklist() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET);
  sh.getRange(1, BL_COL).setValue('BLACK LISTE').setFontWeight('bold');
  const last = lastOrderRow(sh), t0 = Date.now(), seen = {};
  const vals = sh.getRange(2, 1, last - 1, BL_COL).getDisplayValues();
  let done = 0, left = 0;
  for (let i = vals.length - 1; i >= 0; i--) {
    if (!vals[i][5] || vals[i][BL_COL - 1]) continue;
    if (Date.now() - t0 > 320000) { left++; continue; }
    const ph = blPhone(vals[i][5]);
    if (!(ph in seen)) seen[ph] = blacklistCheck(ph);
    writeBl(sh.getRange(i + 2, BL_COL), seen[ph]);
    done++;
  }
  console.log('Rempli : ' + done + (left ? ' | à continuer : ' + left + ' → relancez fillBlacklist' : ' | terminé ✅'));
}

// Run from the editor: asks Ozon's Liste noire for 0663323358 (should be 2-1). Read only.
function testBlacklist() {
  PropertiesService.getScriptProperties().deleteProperty('BL_WAY');
  BL_WAYS.forEach(w => {
    const r = blGet(w + '0663323358');
    console.log('GET ' + w + ' | HTTP ' + r.getResponseCode() + ' | ' + r.getContentText().replace(/\s+/g, ' ').replace(/,"meta".*$/, '').slice(0, 400));
  });
  console.log('RÉSULTAT : ' + blacklistCheck('0663323358'));
}

// After testBlacklist shows 2-1: empties column R and fills it again with the national history
function refillBlacklist() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET);
  const last = lastOrderRow(sh);
  sh.getRange(2, BL_COL, last - 1, 1).clearContent().setBackground(null);
  fillBlacklist();
}




// ===== AI CALL ROBOT (program on the iMac) =====
// Script Properties: ROBOT_TOKEN = a long secret word, the same as in the robot's config.json
// Columns: S (19) WhatsApp · T (20) Robot log
const WA_COL = 19, ROBOT_COL = 20;

function robotJson(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function robotApi(p) {
  const tok = PropertiesService.getScriptProperties().getProperty('ROBOT_TOKEN');
  if (!tok || p.token !== tok) return robotJson({ ok: false, error: 'bad token' });
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = sheet();
    if (sh.getRange(1, WA_COL).getValue() !== 'WhatsApp') sh.getRange(1, WA_COL, 1, 2).setValues([['WhatsApp', 'Robot']]).setFontWeight('bold');
    if (p.robot === 'next') return robotJson(robotNext(sh, p));
    if (p.robot === 'result') return robotJson(robotResult(sh, p));
    return robotJson({ ok: false, error: 'unknown action' });
  } finally { lock.releaseLock(); }
}

// Next order to call: Statut «Nouveau», fewer than MAX tries, last try older than WAIT minutes
function robotNext(sh, p) {
  const maxTries = Number(p.max_tries) || 3, waitMin = Number(p.retry_minutes) || 120, minAge = Number(p.min_age_minutes) || 2;
  const last = lastOrderRow(sh), from = Math.max(2, last - 400);
  const v = sh.getRange(from, 1, last - from + 1, ROBOT_COL).getDisplayValues();
  const now = Date.now();
  for (let i = 0; i < v.length; i++) {
    const r = v[i], row = from + i;
    if (r[1] !== 'Nouveau' || !r[5]) continue;
    const log = r[ROBOT_COL - 1];
    if (/^(✅|⛔|❌|📞 transféré|⏳|⚠️|🔁)/.test(log)) continue;      // done, waiting for WhatsApp, or a double order
    if (/^☎️ en cours/.test(log)) {                      // a call that crashed: free it after 15 min
      const t = Date.parse((log.match(/\d{4}-\d\d-\d\d \d\d:\d\d/) || [''])[0].replace(' ', 'T') + ':00+01:00');
      if (!(t && now - t > 15 * 60000)) continue;
    }
    const tries = Number((log.match(/(\d+) essai/) || [0, 0])[1]);
    if (tries >= maxTries) continue;
    const lt = Date.parse((log.match(/\d{4}-\d\d-\d\d \d\d:\d\d/) || [''])[0].replace(' ', 'T') + ':00+01:00');
    if (tries && lt && now - lt < waitMin * 60000) continue;
    const od = Date.parse(String(r[0]).replace(' ', 'T') + ':00+01:00');
    if (od && now - od < minAge * 60000) continue;
    const slug = (String(sh.getRange(row, 3).getFormula()).match(/\/([a-z0-9-]+)\.jpg/) || [])[1] || PROD_FR[r[3]] || '';
    const stamp = Utilities.formatDate(new Date(), 'Africa/Casablanca', 'yyyy-MM-dd HH:mm');
    if (!p.peek) sh.getRange(row, ROBOT_COL).setValue('☎️ en cours ' + (tries + 1) + ' essai · ' + stamp);
    // other new orders from the same phone (double orders): one call for all of them
    const key = String(r[5]).replace(/\D/g, '').slice(-9), dups = [];
    for (let j = 0; j < v.length; j++) {
      const o = v[j];
      if (j === i || o[1] !== 'Nouveau' || String(o[5]).replace(/\D/g, '').slice(-9) !== key) continue;
      if (/^(✅|❌|📞 transféré)/.test(o[ROBOT_COL - 1])) continue;
      dups.push({ row: from + j, date: o[0], product: o[3], details: o[8], qty: o[9], price: o[10] });
    }
    return { ok: true, order: { row: row, date: r[0], product: r[3], slug: slug, name: r[4], phone: String(r[5]).replace(/[^\d+]/g, ''),
      city: r[6], address: r[7], details: r[8], qty: r[9], price: r[10], ville_ozon: r[OZ_CITY - 1], note: r[OZ_NOTE - 1],
      blacklist: r[BL_COL - 1], tries: tries, dups: dups } };
  }
  return { ok: true, order: null };
}

// Result of a call: { row, outcome: answered|no_answer|busy|failed, statut, heure, exception, adresse, whatsapp, transfer, summary }
function robotResult(sh, p) {
  const row = Number(p.row);
  if (!row || row < 2) return { ok: false, error: 'bad row' };
  const stamp = Utilities.formatDate(new Date(), 'Africa/Casablanca', 'yyyy-MM-dd HH:mm');
  const log = sh.getRange(row, ROBOT_COL).getDisplayValue();
  const tries = Number((log.match(/(\d+) essai/) || [0, 1])[1]) || 1;
  if (p.outcome !== 'answered') {
    const maxTries = Number(p.max_tries) || 3;
    if (tries >= maxTries) {
      sh.getRange(row, 2).setValue('Pas de réponse');
      sh.getRange(row, ROBOT_COL).setValue('⛔ ' + tries + ' essai · pas de réponse · ' + stamp);
    } else sh.getRange(row, ROBOT_COL).setValue('📵 ' + tries + ' essai · ' + (p.outcome || 'pas de réponse') + ' · ' + stamp);
    return { ok: true };
  }
  if (p.ville) sh.getRange(row, 7).setValue(p.ville);                 // delivered somewhere else (work, nearest Ozon city)
  if (p.adresse) sh.getRange(row, 8).setValue(p.adresse);
  if (p.ville || p.adresse) {                                           // guess the Ozon city again; orange = choose by hand
    const c = guessCity(sh.getRange(row, 7).getDisplayValue(), sh.getRange(row, 8).getDisplayValue()), m = sh.getRange(row, OZ_CITY);
    if (c) m.setValue(c).setBackground('#cfe2ff'); else if (p.ville) m.setValue('').setBackground('#ffe7c2');
  }
  if (p.whatsapp) sh.getRange(row, WA_COL).setNumberFormat('@').setValue(String(p.whatsapp));
  if (p.heure) {
    const nc = sh.getRange(row, OZ_NOTE), cur = String(nc.getValue() || '');
    nc.setValue((cur ? cur + ' – ' : '') + (p.exception ? '⚠️ ' : '') + p.heure);
  }
  if (p.jour) {                                                         // postponed day: next to the name, for the team
    const nm = sh.getRange(row, 5), cur = String(nm.getValue() || '');
    if (cur.indexOf('(' + p.jour + ')') < 0) nm.setValue(cur + ' (' + p.jour + ')');
  }
  const summary = String(p.summary || '').slice(0, 200), tache = p.tache ? ' · 📝 ' + String(p.tache).slice(0, 150) : '';
  if (p.transfer) {
    sh.getRange(row, ROBOT_COL).setValue('📞 transféré au patron · ' + stamp + tache + (summary ? ' · ' + summary : ''));
    return { ok: true };
  }
  if (p.statut === 'Attente') {                                         // waits for a WhatsApp answer (video, catalog, sister…)
    sh.getRange(row, ROBOT_COL).setValue('⏳ attente WhatsApp · ' + stamp + tache + (summary ? ' · ' + summary : '')).setBackground('#fff3cd');
    return { ok: true };
  }
  const st = ['Confirmer', 'Annuler', 'Pas de réponse'].indexOf(p.statut) >= 0 ? p.statut : 'Pas de réponse';
  sh.getRange(row, 2).setValue(st);
  sh.getRange(row, ROBOT_COL).setValue((st === 'Confirmer' ? '✅ ' : st === 'Annuler' ? '❌ ' : '⛔ ') + 'robot · ' + stamp + tache + (summary ? ' · ' + summary : ''))
    .setBackground(tache ? '#fff3cd' : null);
  if (st === 'Confirmer' && p.send_ozon !== false) { try { sendOzon(sh, row); } catch (e) { console.log('robot sendOzon: ' + e); } }
  // double orders from the same phone: «both» → confirm them too, «one» → cancel the others
  const dups = [].concat(p.dup_rows || []).map(Number).filter(x => x >= 2 && x !== row);
  dups.forEach(d => {
    if (sh.getRange(d, 2).getDisplayValue() !== 'Nouveau') return;
    if (st === 'Confirmer' && p.dup_action === 'both') {
      if (p.heure) sh.getRange(d, OZ_NOTE).setValue(sh.getRange(row, OZ_NOTE).getValue());
      if (p.ville) sh.getRange(d, 7).setValue(p.ville);
      if (p.adresse) sh.getRange(d, 8).setValue(p.adresse);
      if (p.ville || p.adresse) sh.getRange(d, OZ_CITY).setValue(sh.getRange(row, OZ_CITY).getValue());
      sh.getRange(d, 2).setValue('Confirmer');
      sh.getRange(d, ROBOT_COL).setValue('✅ robot · ' + stamp + ' · 2ème commande (le client veut les deux)');
      if (p.send_ozon !== false) { try { sendOzon(sh, d); } catch (e) { console.log('robot sendOzon dup: ' + e); } }
    } else if (p.dup_action === 'one' || st === 'Annuler') {
      sh.getRange(d, 2).setValue('Annuler');
      sh.getRange(d, ROBOT_COL).setValue('❌ robot · ' + stamp + ' · doublon (ligne ' + row + ')');
    } else if (st === 'Confirmer') {
      sh.getRange(d, ROBOT_COL).setValue('⚠️ doublon de la ligne ' + row + ' · à vérifier · ' + stamp).setBackground('#fff3cd');
    }
  });
  return { ok: true };
}
