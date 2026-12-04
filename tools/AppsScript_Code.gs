const THANK_YOU = 'https://trifocalstore.shop/orders-complated/';
const IMG = 'https://raw.githubusercontent.com/Elmannaniayoub/trifocal-site/main/img/p/';
const SHEET = 'Commandes';
const HEAD = ['Date', 'Statut', 'Photo', 'Produit', 'Nom', 'Téléphone', 'Ville', 'Adresse', 'Couleurs / Quantité', 'Qté', 'Prix (DH)'];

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
  ['أسود', 'Noir'], ['أبيض', 'Blanc'], ['بيج', 'Beige'], ['وردي', 'Rose'], ['أحمر', 'Rouge'], ['أزرق', 'Bleu'],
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
  return sh;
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
    const n = Number(p['العدد']) || colors.length || 1;
    const price = Number(p['الثمن']) || ({1: 149, 2: 200, 3: 250})[n] || '';
    const phone = "'" + String(p['الهاتف'] || '').replace(/\s+/g, '');
    const photo = prod[2] ? '=IMAGE("' + IMG + prod[2] + '.jpg")' : '';
    sh.appendRow([
      Utilities.formatDate(new Date(), 'Africa/Casablanca', 'yyyy-MM-dd HH:mm'), 'Nouveau', photo, prod[1],
      p['الاسم'] || '', phone, p['المدينة'] || '', p['العنوان'] || '', colors.join(' + '), n, price
    ]);
    sh.setRowHeight(sh.getLastRow(), 90);
  }
  return HtmlService.createHtmlOutput('<script>window.top.location.href="' + THANK_YOU + '";</script>' +
    '<a href="' + THANK_YOU + '" target="_top">✅</a>');
}
