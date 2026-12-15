# Rebuilds the 4 clip-on pages (2-in-1 glasses) with the snow-cateye layout,
# keeping each model's own colors and photos. Run from the repo root.
SCRIPT = "https://script.google.com/macros/s/AKfycbyZqEClmS7FjhlY4qy6xOH4J3c1-ZdD7uYYAQ2Y-Swn9dBIeH88DzP36v_nhFP2EzfGtg/exec"

M = [
 dict(slug='clip-chat-noir', k='nuit', ar='نظارة + كليب ديال الشمس – كات آي كحلة', fr='Lunettes 2en1 Clip Solaire Polarisé – Cat-Eye Noir',
      short='كات آي كحلة', root='--ink:#2a2428;--deep:#1b1719;--acc:#d4a5b5;--acc2:#9e5f77;--accL:#f2d3dd;--tint:#fbf2f5;--line:#eedde3;--field:#fdf9fa;--muted:#7a6870;--btn:linear-gradient(90deg,#2a2428,#646063 50%,#b9839a);--btnsh:rgba(42,36,40,.35);--sh:rgba(42,36,40,.12);--x:#f2c9d6,#d4a5b5,#efe3e7,#9e8890,#e8b4c4',
      f1=('كليب كات آي كحل','كليب ديال الشمس بشكل عين القطة، كحل لامع، كيعطيك ستيل راقي فثانية.'),
      f2=('نظارة خفيفة و رقيقة','إطار رقيق و خفيف على الوجه، كتلبسيه النهار كامل بلا ما تحسي بيه.'),
      clip='كات آي كحل، عدسات رمادية متدرجة', frame='إطار رقيق كحل'),
 dict(slug='clip-mauve', k='lilac', ar='نظارة + كليب ديال الشمس – موف', fr='Lunettes 2en1 Clip Solaire Polarisé – Mauve',
      short='موف', root='--ink:#4e3a4c;--deep:#2a1f29;--acc:#b98bb3;--acc2:#8a5d86;--accL:#ecd6ea;--tint:#faf2f9;--line:#eadbe8;--field:#fdf9fd;--muted:#7d6a7a;--btn:linear-gradient(90deg,#6e5866,#8f6c8b 55%,#a87ca2);--btnsh:rgba(110,88,102,.35);--sh:rgba(110,88,102,.14);--x:#e9cde6,#cfa8cb,#f5e6f3,#b98bb3,#f2c6d3',
      f1=('لون موف ناعم','إطار شفاف بلون موف، رقيق و أنثوي، كيمشي مع كل لبسة.'),
      f2=('كليب موف متدرج','كليب ديال الشمس بعدسات موف متدرجة، أنيق فالزنقة و فالبحر.'),
      clip='موف متدرج', frame='إطار موف شفاف'),
 dict(slug='clip-marron', k='brown', ar='نظارة + كليب ديال الشمس – قهوي', fr='Lunettes 2en1 Clip Solaire Polarisé – Marron',
      short='قهوي', root='--ink:#4a2e22;--deep:#26170f;--acc:#c4967a;--acc2:#9a6446;--accL:#f1d9c8;--tint:#fcf3ec;--line:#efdfd3;--field:#fffaf6;--muted:#84695b;--btn:linear-gradient(90deg,#57321d,#8c5f43 55%,#a87a5c);--btnsh:rgba(87,50,29,.35);--sh:rgba(87,50,29,.14);--x:#f1d1c3,#d9a98f,#f7e6dc,#c4967a,#ecc0b8',
      f1=('قهوي متدرج','إطار قهوي كيتدرج للشفاف، لون دافي كيليق لكل بشرة.'),
      f2=('كليب قهوي متدرج','كليب ديال الشمس بعدسات قهوية متدرجة، كيعطي لوك ناعم و راقي.'),
      clip='قهوي متدرج', frame='إطار قهوي متدرج للشفاف'),
 dict(slug='clip-rose', k='rose', ar='نظارة + كليب ديال الشمس – شوكولا', fr='Lunettes 2en1 Clip Solaire Polarisé – Choco',
      short='شوكولا', root='--ink:#5a3a37;--deep:#2e1d1c;--acc:#c98b93;--acc2:#a55f6b;--accL:#f6d5d8;--tint:#fdf1f1;--line:#f0dcdc;--field:#fffafa;--muted:#8a6b67;--btn:linear-gradient(90deg,#88615b,#a8707a 55%,#c08690);--btnsh:rgba(136,97,91,.35);--sh:rgba(136,97,91,.14);--x:#f3c6cb,#e8a8b0,#c98b93,#fbe3e5,#d3b8ad',
      f1=('لون شوكولا','كليب بلون الشوكولا متدرج، لون دافي و أنثوي كيمشي مع كل لبسة.'),
      f2=('إطار رقيق بلون روز','نظارة رقيقة و خفيفة على الوجه، كتلبسيها النهار كامل.'),
      clip='شوكولا متدرج', frame='إطار رقيق بلون روز'),
]

M += [
 dict(slug='clip-noir', k='black', ar='نظارة + كليب ديال الشمس – كحل', fr='Lunettes 2en1 Clip Solaire Polarisé – Noir',
      short='كحلة', root='--ink:#2b2b34;--deep:#1d1c23;--acc:#9d8bb5;--acc2:#6e5a8a;--accL:#d9cdea;--tint:#f4f0f9;--line:#e3dde9;--field:#faf8fc;--muted:#6f6b78;--btn:linear-gradient(90deg,#2b2b34,#686873 55%,#a796be);--btnsh:rgba(43,43,52,.35);--sh:rgba(43,43,52,.12)',
      f1=('كحل متدرج للشفاف','إطار كحل لامع كيتدرج للشفاف، كلاسيك و كيمشي مع كلشي.'),
      f2=('كليب كحل متدرج','كليب ديال الشمس بعدسات رمادية متدرجة، ستيل راقي فالزنقة.'),
      clip='كحل، عدسات رمادية متدرجة', frame='إطار كحل متدرج للشفاف', main='real_black.jpg', vid='s02'),
 dict(slug='clip-dore', k='metal', ar='نظارة + كليب ديال الشمس – ذهبي', fr='Lunettes 2en1 Clip Solaire Polarisé – Doré',
      short='بإطار رقيق و لمسة ذهبية', root='--ink:#232229;--deep:#18171c;--acc:#c9a46a;--acc2:#a27a45;--accL:#ead2a4;--tint:#fbf5ea;--line:#eadfcd;--field:#fdfaf4;--muted:#75695c;--btn:linear-gradient(90deg,#232229,#566577 50%,#c9a46a);--btnsh:rgba(35,34,41,.35);--sh:rgba(35,34,41,.12)',
      f1=('لمسة ذهبية','إطار رقيق و خفيف بذراعات بلمسة ذهبية، أنيق و راقي.'),
      f2=('كليب كحل متدرج','كليب ديال الشمس بعدسات رمادية متدرجة، كيعطي لوك شيك فثانية.'),
      clip='كحل، عدسات رمادية متدرجة', frame='إطار رقيق بذراعات ذهبية', main='real_metal3.jpg', vid='s01'),
]

T = r'''<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{ar} • Polarisé – 199 درهم – Trif-Ocal</title><meta name="description" content="{ar} • Polarisé • ضد الضو الزرق • 199 درهم، جوج ب 370 • التوصيل فابور • جربيها قبل ما تخلصي">
<meta property="og:title" content="{ar} – Trif-Ocal"><meta property="og:image" content="https://trifocalstore.shop/img/p/{slug}.jpg"><meta property="og:url" content="https://trifocalstore.shop/{slug}/"><meta property="og:type" content="product">
<link rel="icon" href="../img/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=El+Messiri:wght@600;700&display=swap" rel="stylesheet">
<style>
:root{{{root}}}
html,body{{margin:0;padding:0;overflow-x:hidden}}html{{scroll-behavior:smooth}}
body{{background:var(--deep);min-height:100vh}}
.bg{{position:fixed;inset:0;z-index:0;overflow:hidden}}
.bg i{{position:absolute;inset:-6%;background-size:cover;background-position:center;opacity:0;animation:bgf 24s infinite;filter:saturate(1.1)}}
.bg i:nth-child(1),.bg i:nth-child(3){{background-image:url(../img/c2/bg_{k}_a.jpg)}}
.bg i:nth-child(2),.bg i:nth-child(4){{background-image:url(../img/c2/bg_{k}_b.jpg)}}
.bg i:nth-child(2){{animation-delay:6s}}.bg i:nth-child(3){{animation-delay:12s}}.bg i:nth-child(4){{animation-delay:18s}}
@keyframes bgf{{0%{{opacity:0;transform:scale(1)}}6%{{opacity:1}}25%{{opacity:1}}31%{{opacity:0;transform:scale(1.12)}}100%{{opacity:0}}}}
.bg:after{{content:"";position:absolute;inset:0;background:linear-gradient(180deg,var(--ov1),var(--ov2) 55%,var(--ov3))}}
.brand{{text-align:center;color:#fff;font-family:Cairo,Tahoma,sans-serif;font-weight:900;font-size:22px;letter-spacing:2px;text-shadow:0 2px 10px rgba(0,0,0,.4);padding:10px 0 0}}.brand b{{color:var(--accL)}}
.wrap{{position:relative;z-index:2;max-width:520px;margin:0 auto}}
.more{{display:table;margin:4px auto 0;font-family:Cairo,Tahoma,sans-serif;background:rgba(255,255,255,.92);color:var(--ink);font-weight:900;font-size:16px;border-radius:20px;padding:3px 18px 6px}}
.tf-pk{{box-sizing:border-box;direction:rtl;text-align:right;font-family:"Cairo",Tahoma,sans-serif;color:var(--deep);background:transparent;padding:12px 14px 20px}}
.tf-pk *{{box-sizing:border-box;margin:0}}
.tf-pk .tf-pic{{position:relative;border-radius:24px;overflow:hidden;border:4px solid #fff;box-shadow:0 14px 34px var(--btnsh)}}
.tf-pk .tf-pic img{{display:block;width:100%;height:auto}}
.tf-pk .tf-pr{{position:absolute;top:10px;left:50%;transform:translateX(-50%);background:var(--lens);border:2px solid rgba(255,255,255,.75);color:#fff;border-radius:16px;padding:2px 18px 6px;text-align:center;white-space:nowrap;line-height:1.3}}
.tf-pk .tf-pr b{{font-size:22px;font-weight:900}}.tf-pk .tf-pr small{{display:block;font-size:13px;font-weight:700;color:var(--accL)}}
.tf-pk .tf-tags{{position:absolute;bottom:10px;right:10px;left:10px;display:flex;flex-wrap:wrap;gap:6px;justify-content:center}}
.tf-pk .tf-tags span{{background:rgba(255,255,255,.9);color:var(--ink);font-size:12.5px;font-weight:800;border-radius:20px;padding:2px 10px 4px}}
.tf-pk .tf-hint{{display:table;margin:14px auto 6px;background:rgba(255,255,255,.92);color:var(--ink);border-radius:20px;padding:2px 16px 5px;font-size:15px;font-weight:900}}
.tf-pk .tf-qs{{margin-top:14px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}
.tf-pk .tf-q{{display:block;position:relative;cursor:pointer;background:#fff;border:3px solid #fff;border-radius:18px;text-align:center;padding:10px 4px;box-shadow:0 6px 14px var(--sh);line-height:1.35}}
.tf-pk .tf-q b{{display:block;font-size:16px}}.tf-pk .tf-q strong{{display:block;font-size:30px;font-weight:900;color:var(--ink)}}.tf-pk .tf-q span{{font-size:12.5px;color:var(--muted)}}
.tf-pk .tf-q em{{display:block;font-style:normal;font-size:12.5px;font-weight:800;color:var(--acc2)}}
.tf-pk .tf-best{{position:absolute;top:-11px;left:50%;transform:translateX(-50%);white-space:nowrap;background:var(--acc2);color:#fff;font-style:normal;font-size:11.5px;font-weight:900;border-radius:20px;padding:1px 9px 3px;box-shadow:0 4px 10px var(--btnsh)}}
.tf-pk .tf-rd{{position:absolute;opacity:0;pointer-events:none}}
.tf-pk #q1:checked~.tf-fw .tf-l1,.tf-pk #q2:checked~.tf-fw .tf-l2{{border-color:var(--ink);background:var(--tint)}}
.tf-pk .tf-card{{background:#fff;border-radius:20px;padding:14px;margin-top:16px;box-shadow:0 10px 24px var(--sh)}}
.tf-pk .tf-fi{{display:block;width:100%;border:2px solid var(--line);border-radius:14px;padding:11px 14px;font-family:inherit;font-size:17px;line-height:1.4;background:var(--field);color:var(--deep);outline:none;margin-bottom:10px}}
.tf-pk .tf-fi:focus{{border-color:var(--acc2)}}
.tf-pk .tf-btn{{display:block;width:100%;border:0;border-radius:60px;padding:13px 10px 16px;background:var(--btn);color:#fff;font-family:inherit;font-size:21px;font-weight:900;cursor:pointer;box-shadow:0 10px 22px var(--btnsh)}}
.tf-pk .tf-note{{text-align:center;font-size:13.5px;color:var(--muted);margin-top:8px}}
.rs{{position:relative;overflow:hidden;direction:rtl;text-align:right;color:var(--deep);font-family:"Cairo",Tahoma,sans-serif;font-size:17px;line-height:1.8;padding:26px 14px 30px;background:transparent}}

.rs *{{box-sizing:border-box;margin:0}}
.rs .in{{position:relative;z-index:1;max-width:560px;margin:0 auto}}
.rs img{{display:block;max-width:100%}}
.rs h2,.rs h3{{font-family:"El Messiri","Cairo",serif;line-height:1.35;color:var(--ink)}}
.rs .h{{text-align:center;display:grid;gap:4px;margin-bottom:16px;background:rgba(255,255,255,.9);border-radius:22px;padding:12px 14px;box-shadow:0 8px 20px var(--sh)}}
.rs .h h2{{font-size:29px}}
.rs .h p{{color:var(--muted);font-size:15.5px}}
.rs .orn{{display:none!important;display:flex;align-items:center;justify-content:center;gap:10px;color:var(--acc);font-size:13px}}
.rs .orn:before,.rs .orn:after{{content:"";width:46px;height:1px;background:linear-gradient(90deg,transparent,var(--acc),transparent)}}
.rs .sp{{height:34px}}
.rs .glass{{background:rgba(255,255,255,.93);border:1px solid #fff;border-radius:26px;box-shadow:0 14px 34px var(--sh)}}
.rs .pic{{border-radius:28px;overflow:hidden;border:4px solid #fff;box-shadow:0 16px 38px var(--btnsh)}}
.rs .pic img{{width:100%}}
.rs .three{{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}}
.rs .three div{{border-radius:20px;overflow:hidden;text-align:center;background:rgba(255,255,255,.93);border:1px solid #fff;box-shadow:0 8px 20px var(--sh)}}
.rs .three img{{width:100%;aspect-ratio:1/1;object-fit:cover;background:#fff}}
.rs .three b{{display:block;color:var(--ink);font-size:14.5px;padding:8px 6px 0;line-height:1.5}}
.rs .three span{{display:block;color:var(--muted);font-size:12.5px;padding:2px 6px 10px;line-height:1.5}}
.rs .ans{{margin:24px auto 0;text-align:center;background:var(--btn);color:#fff;font-weight:800;font-size:19px;border-radius:99px;padding:12px 18px;box-shadow:0 10px 24px var(--btnsh)}}
.rs .duo{{display:grid;grid-template-columns:1fr 1fr;gap:10px}}
.rs .duo>div{{overflow:hidden;text-align:center;padding:8px 8px 12px}}
.rs .duo img{{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:16px;background:#fff}}
.rs .duo b{{display:block;color:var(--ink);font-size:15px;margin-top:6px}}
.rs .duo span{{display:block;font-size:13px;color:var(--muted);line-height:1.6}}
.rs .ft{{display:grid;grid-template-columns:42% 1fr;align-items:center;overflow:hidden;margin-bottom:14px}}
.rs .ft img{{width:100%;height:100%;aspect-ratio:1/1;object-fit:cover;background:#fff}}
.rs .ft div{{padding:12px 14px}}
.rs .ft h3{{font-size:19px;margin-bottom:4px}}
.rs .ft h3:before{{content:"✦ ";color:var(--acc);font-size:15px}}
.rs .ft p{{font-size:14.5px;color:var(--muted);line-height:1.7}}
.rs .box{{padding:18px 16px}}
.rs .box h3{{font-size:21px;text-align:center;margin-bottom:12px}}
.rs .note{{text-align:center;color:var(--ink);font-weight:700;font-size:15px;margin-top:12px}}
.rs .st .s{{display:grid;grid-template-columns:46px 1fr;gap:14px;align-items:start;padding:10px 0}}
.rs .st .n{{width:46px;height:46px;border-radius:50%;background:var(--btn);color:#fff;display:grid;place-items:center;font-weight:800;font-size:19px;box-shadow:0 6px 14px var(--btnsh)}}
.rs .st h3{{font-size:18.5px}}
.rs .st p{{color:var(--muted);font-size:15px}}
.rs table{{width:100%;border-collapse:collapse;font-size:15.5px;margin-top:14px}}
.rs td{{padding:11px 10px;border-bottom:1px dashed var(--line);vertical-align:top}}
.rs td:first-child{{color:var(--ink);font-weight:700;width:34%}}
.rs td:last-child{{color:var(--deep);font-weight:600}}
.rs tr:last-child td{{border-bottom:0}}
.rs small{{display:block;color:var(--muted);font-weight:400;font-size:13px}}
.rs .dm{{border-radius:18px;overflow:hidden}}
.rs .vid{{max-width:380px;margin:0 auto;background:#000}}.rs .vid video{{display:block;width:100%;aspect-ratio:9/16;object-fit:cover}}
.rs .wa{{display:table;margin:18px auto 0;background:rgba(255,255,255,.92);border-radius:20px;padding:4px 16px 7px;font-size:14px;font-weight:800;color:var(--ink)}}.rs .wa a{{color:var(--acc2);direction:ltr;unicode-bidi:isolate}}
</style>
<script src="../t.js"></script>
</head><body data-page="product" data-value="199"><div class="bg"><i></i><i></i><i></i><i></i></div><div class="wrap">
<div class="brand">TRIF<b>-</b>OCAL</div>
<div class="tf-pk" id="order">
<form action="{script}" method="POST" accept-charset="UTF-8">
<input type="hidden" name="المنتج" value="{ar}">
<input type="hidden" name="produit" value="{fr}">
<input type="hidden" name="slug" value="{slug}">
<input type="hidden" name="الأثمنة" value="1 = 199 درهم / 2 = 370 درهم">
<input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">
<input type="radio" class="tf-rd" id="q1" name="الكمية" value="نظارة وحدة - 199 درهم" checked>
<input type="radio" class="tf-rd" id="q2" name="الكمية" value="جوج نظارات - 370 درهم">
<div class="tf-fw">
<div class="tf-pic"><img src="../img/c2/{main}" alt="{ar}"><div class="tf-pr"><b>199 درهم</b><small>جربيها قبل ما تخلصيها</small></div><div class="tf-tags"><span>☀️ Polarisé</span><span>🔵 ضد الضو الزرق</span><span>🕶️ نظارة + كليب</span></div></div>
<div class="tf-hint">شحال من نظارة بغيتي؟ 👇</div>
<div class="tf-qs">
<label for="q1" class="tf-q tf-l1"><b>نظارة وحدة</b><strong>199</strong><span>درهم</span></label>
<label for="q2" class="tf-q tf-l2"><i class="tf-best">الأكثر طلبا 🔥</i><b>جوج نظارات</b><strong>370</strong><span>درهم</span><em>وحدة ليك و وحدة لي عزيزة عليك 💝</em></label>
</div>
<div class="tf-card">
<input class="tf-fi" type="text" name="الاسم" placeholder="الاسم الكامل" required>
<input class="tf-fi" type="tel" name="الهاتف" placeholder="رقم الهاتف" pattern="[0-9+ ]{{9,16}}" title="دخلي رقم الهاتف، مثلا 0612345678" dir="rtl" required>
<input class="tf-fi" type="text" name="المدينة" placeholder="المدينة" required>
<input class="tf-fi" type="text" name="العنوان" placeholder="العنوان (الحي، الزنقة، رقم الدار)" required>
<button type="submit" class="tf-btn" id="btn">اطلبي دابا</button>
<div class="tf-note">التوصيل فابور • الخلاص عند الاستلام</div>
</div></div></form></div>
<div class="more">👇 تفاصيل أكثر</div>

<div class="rs"><div class="in">
<div class="orn">✦</div>
<div class="h"><h2>جوج نظارات ف وحدة</h2><p>نظارة {short} بعدسات ضد الضو الزرق، و معاها كليب ديال الشمس Polarisé كتحطيه فوقها و كترجع نظارة شمس فثانية.</p></div>
<div class="pic"><img src="../img/c2/h_{k}_2.jpg" alt="{ar}"></div>
<div class="sp"></div>
<div class="h"><h2>لوك لكل لحظة</h2></div>
<div class="three">
<div><img src="../img/c2/h_{k}_3.jpg" alt="فالدار"><b>فالدار</b><span>ضد الضو الزرق</span></div>
<div><img src="../img/c2/d_clip_{k}.jpg" alt="تحت الشمس"><b>تحت الشمس</b><span>كليب Polarisé</span></div>
<div><img src="../img/c2/hero_{k}.jpg" alt="الكليب فوق النظارة" style="object-position:30% 60%"><b>بحركة وحدة</b><span>الكليب فوق النظارة</span></div>
</div>
<div class="ans">جوج ف وحدة… غير ب 199 درهم 💝</div>
</div></div>

<div class="rs alt"><div class="in">
<div class="orn">✦</div>
<div class="h"><h2>كل تفصيلة باينة</h2><p>زين كيبان من أول نظرة… و جودة غادي تجربيها بيديك.</p></div>
<div class="glass box"><h3>ضد الضو الزرق</h3>
<div class="duo"><div><img src="../img/c2/t_blue1.jpg" alt="قبل"><b>الضو على البطاقة</b><span>من ورا العدسة</span></div><div><img src="../img/c2/t_blue2.jpg" alt="بعد"><b>العدسة كتحبسو</b><span>البلاصة لي تحتها ما كتلونش</span></div></div>
<p class="note">كترتاحي عينيك قدام التيليفون، البيسي و التلفزة.</p></div>
<div class="sp"></div>
<div class="glass box"><h3>كليب ديال الشمس Polarisé</h3>
<div class="duo"><div><img src="../img/c2/t_pol1.jpg" alt="بلا نظارة"><b>بلا نظارة</b><span>الرسمة ما باناش</span></div><div><img src="../img/c2/t_pol2.jpg" alt="مع الكليب"><b>من ورا الكليب</b><span>كتبان الرسمة: Polarisé</span></div></div>
<p class="note">كينقص لمعان الشمس و كيحمي عينيك برا.</p></div>
<div class="sp"></div>
<div class="glass ft"><img src="../img/c2/t_layers.jpg" alt="طبقات العدسة"><div><h3>عدسة بزاف ديال الطبقات</h3><p>طبقة ضد الضو الزرق، طبقة ضد UV، و طبقة كتقوي العدسة.</p></div></div>
<div class="glass ft"><img src="../img/c2/t_screens.jpg" alt="الشاشات"><div><h3>للتيليفون و البيسي</h3><p>إلا كدوزي سوايع قدام الشاشة، هاد العدسات كينقصو العيا من عينيك.</p></div></div>
<div class="glass ft"><img src="../img/c2/h_{k}_3.jpg" alt="{f1t}"><div><h3>{f1t}</h3><p>{f1p}</p></div></div>
<div class="glass ft"><img src="../img/c2/d_clip_{k}.jpg" alt="{f2t}"><div><h3>{f2t}</h3><p>{f2p}</p></div></div>
</div></div>

<div class="rs"><div class="in">
<div class="orn">✦</div>
<div class="h"><h2>جربيها قبل ما تخلصيها</h2><p>ما كتخلصي والو حتى تشوفي النظارة بعينيك.</p></div>
<div class="glass box st">
<div class="s"><div class="n">1</div><div><h3>عمري الاستمارة</h3><p>سميتك، النمرة ديالك و المدينة، صافي.</p></div></div>
<div class="s"><div class="n">2</div><div><h3>كنعيطو ليك نأكدو</h3><p>كنتاصلو بيك فالتيليفون ولا فالواتساب.</p></div></div>
<div class="s"><div class="n">3</div><div><h3>جربيها و من بعد خلصي</h3><p>كتوصلك فابور لباب الدار. جربيها قدام الموزع: عجباتك خلصي 199 درهم، ما عجباتكش رديها و ما تخلصي والو.</p></div></div>
</div>
<div class="sp"></div>
<div class="h"><h2>المواصفات</h2></div>
<div class="glass box">
<div class="dm"><img src="../img/c2/h_{k}_2.jpg" alt="النظارة و الكليب"></div>
<table>
<tr><td>النوع</td><td>نظارة نسائية 2 ف 1</td></tr>
<tr><td>فالعلبة</td><td>نظارة بعدسات شفافة + كليب ديال الشمس</td></tr>
<tr><td>الإطار</td><td>{frame}</td></tr>
<tr><td>العدسات</td><td>شفافة ضد الضو الزرق، مع حماية UV400</td></tr>
<tr><td>الكليب</td><td>Polarisé، {clip}<small>Polarisé: كينقص لمعان الضو فالطريق و الزاج</small></td></tr>
<tr><td>عدسات الطبيب</td><td>تقدري تركبي العدسات ديالك عند أي محل ديال النظارات</td></tr>
<tr><td>الثمن</td><td>199 درهم • جوج ب 370 درهم</td></tr>
<tr><td>التوصيل</td><td>فابور لجميع المدن</td></tr>
<tr><td>الخلاص</td><td>عند الاستلام، من بعد التجربة</td></tr>
</table></div>
<div class="sp"></div>
<!--SZ--><div class="h"><h2>القياسات 📏</h2><p>قارني مع نظارة عندك باش تعرفي واش جات على قدك.</p></div>
<div class="glass box"><div class="dm" style="background:#fff"><img src="../img/c2/{simg}" alt="قياسات النظارة"></div>
<table>
<tr><td>العرض الكامل</td><td>{sw} ملم</td></tr>
<tr><td>العلو ديال العدسة</td><td>{sh_} ملم</td></tr>
<tr><td>العرض ديال العدسة</td><td>{sl} ملم</td></tr>
<tr><td>بين العدستين</td><td>{sb} ملم</td></tr>
<tr><td>الذراع</td><td>{sa} ملم</td></tr>
</table></div>
<div class="sp"></div><!--/SZ-->
<div class="h"><h2>شوفيها ف الفيديو 🎥</h2><p>فيديو حقيقي ديال النظارة و الكليب، بلا تعديل.</p></div>
<div class="pic vid"><video src="../img/{slug}/real1.mp4" poster="../img/{slug}/real1-poster.jpg" autoplay muted loop playsinline controls preload="metadata"></video></div>
<p class="wa">عندك سؤال؟ واتساب: <a href="https://wa.me/212697954815">06 97 95 48 15</a></p>
</div></div>
</div>
<script>
(function(){{
  var btn=document.getElementById('btn');
  function upd(){{ btn.textContent='اطلبي دابا – '+(document.getElementById('q2').checked?370:199)+' درهم'; }}
  document.querySelectorAll('.tf-rd').forEach(function(x){{x.addEventListener('change',upd)}}); upd();
}})();
</script>
</body></html>
'''

SIZES = {'nuit': ('size_nuit.jpg', 140, 52, 54, 18, 143), 'metal': ('size_metal.jpg', 141, 49, 54, 18, 142), 'lilac': ('size_lilac.jpg', 135, 48, 52, 17, 142), 'rose': ('size_rose.jpg', 140, 47, 53, 18, 140), 'brown': ('size_brown.jpg', 137, 51, 54, 17, 141)}
ROOTS = {'nuit': '--ink:#2a2428;--deep:#1b1719;--lens:linear-gradient(160deg,#2a2428,#646063);--acc:#d4a5b5;--acc2:#9e5f77;--accL:#f2d3dd;--tint:#fbf2f5;--line:#eedde3;--field:#fdf9fa;--muted:#7a6870;--ring:rgba(212,165,181,.25);--btn:linear-gradient(90deg,#2a2428,#646063 50%,#b9839a);--btnsh:rgba(42,36,40,.35);--shade:rgba(27,23,25,.72);--ov1:rgba(27,23,25,.35);--ov2:rgba(251,242,245,.55);--ov3:rgba(251,242,245,.85);--sh:rgba(42,36,40,.12);--petals:#f2c9d6,#d4a5b5,#efe3e7,#9e8890,#e8b4c4', 'lilac': '--ink:#4e3a4c;--deep:#2a1f29;--lens:linear-gradient(160deg,#6e5866,#a98ba6);--acc:#b98bb3;--acc2:#8a5d86;--accL:#ecd6ea;--tint:#faf2f9;--line:#eadbe8;--field:#fdf9fd;--muted:#7d6a7a;--ring:rgba(185,139,179,.25);--btn:linear-gradient(90deg,#6e5866,#8f6c8b 55%,#a87ca2);--btnsh:rgba(110,88,102,.35);--shade:rgba(42,31,41,.7);--ov1:rgba(42,31,41,.3);--ov2:rgba(250,242,249,.55);--ov3:rgba(250,242,249,.85);--sh:rgba(110,88,102,.14);--petals:#e9cde6,#cfa8cb,#f5e6f3,#b98bb3,#f2c6d3', 'brown': '--ink:#4a2e22;--deep:#26170f;--lens:linear-gradient(160deg,#57321d,#a7815f);--acc:#c4967a;--acc2:#9a6446;--accL:#f1d9c8;--tint:#fcf3ec;--line:#efdfd3;--field:#fffaf6;--muted:#84695b;--ring:rgba(196,150,122,.25);--btn:linear-gradient(90deg,#57321d,#8c5f43 55%,#a87a5c);--btnsh:rgba(87,50,29,.35);--shade:rgba(38,23,15,.7);--ov1:rgba(38,23,15,.3);--ov2:rgba(252,243,236,.55);--ov3:rgba(252,243,236,.85);--sh:rgba(87,50,29,.14);--petals:#f1d1c3,#d9a98f,#f7e6dc,#c4967a,#ecc0b8', 'rose': '--ink:#5a3a37;--deep:#2e1d1c;--lens:linear-gradient(160deg,#88615b,#b98d8e);--acc:#c98b93;--acc2:#a55f6b;--accL:#f6d5d8;--tint:#fdf1f1;--line:#f0dcdc;--field:#fffafa;--muted:#8a6b67;--ring:rgba(201,139,147,.25);--btn:linear-gradient(90deg,#88615b,#a8707a 55%,#c08690);--btnsh:rgba(136,97,91,.35);--shade:rgba(60,35,33,.7);--ov1:rgba(60,35,33,.3);--ov2:rgba(253,241,241,.55);--ov3:rgba(253,241,241,.85);--sh:rgba(136,97,91,.14);--petals:#f3c6cb,#e8a8b0,#c98b93,#fbe3e5,#d3b8ad', 'black': '--ink:#2b2b34;--deep:#1d1c23;--lens:linear-gradient(160deg,#2b2b34,#686873);--acc:#9d8bb5;--acc2:#6e5a8a;--accL:#d9cdea;--tint:#f4f0f9;--line:#e3dde9;--field:#faf8fc;--muted:#6f6b78;--ring:rgba(157,139,181,.22);--btn:linear-gradient(90deg,#2b2b34,#686873 55%,#a796be);--btnsh:rgba(43,43,52,.35);--shade:rgba(29,28,35,.72);--ov1:rgba(29,28,35,.35);--ov2:rgba(244,240,249,.55);--ov3:rgba(244,240,249,.84);--sh:rgba(43,43,52,.12);--petals:#c9bedb,#a796be,#e6dff0,#8c8799,#f0c9da', 'metal': '--ink:#232229;--deep:#18171c;--lens:linear-gradient(160deg,#232229,#566577);--acc:#c9a46a;--acc2:#a27a45;--accL:#ead2a4;--tint:#fbf5ea;--line:#eadfcd;--field:#fdfaf4;--muted:#75695c;--ring:rgba(201,164,106,.25);--btn:linear-gradient(90deg,#232229,#566577 50%,#c9a46a);--btnsh:rgba(35,34,41,.35);--shade:rgba(24,23,28,.72);--ov1:rgba(24,23,28,.35);--ov2:rgba(251,245,234,.55);--ov3:rgba(251,245,234,.85);--sh:rgba(35,34,41,.12);--petals:#ead2a4,#d9b47c,#f3dccf,#c9928a,#fff1d6'}
for m in M:
    m['root'] = ROOTS[m['k']]
    m['simg'],m['sw'],m['sh_'],m['sl'],m['sb'],m['sa'] = SIZES.get(m['k'],('',0,0,0,0,0))
    m.setdefault('main', {'lilac':'real_lilac2.jpg','brown':'real_brown2.jpg','nuit':'real_nuit.jpg'}.get(m['k'], 'hero_'+m['k']+'.jpg'))
    html = T.format(script=SCRIPT, f1t=m['f1'][0], f1p=m['f1'][1], f2t=m['f2'][0], f2p=m['f2'][1], **m)
    if m['k']=='nuit':  # best photo first: full glasses on bright marble
        html=html.replace('hero_nuit.jpg','@@').replace('h_nuit_3.jpg','hero_nuit.jpg').replace('@@','h_nuit_3.jpg')
    if not m['simg']:
        import re as _re; html=_re.sub(r'<!--SZ-->.*?<!--/SZ-->','',html,flags=_re.S)
    open(f"{m['slug']}/index.html", 'w').write(html)
    print('wrote', m['slug'])
