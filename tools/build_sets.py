# builds the 3 ensemble sites: crown/ green/ golden/  (own pixel, see SETS_PIXEL_ID in t.js).  python3 tools/build_sets.py
import os
from PIL import Image
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
FORM='https://script.google.com/macros/s/AKfycbyZqEClmS7FjhlY4qy6xOH4J3c1-ZdD7uYYAQ2Y-Swn9dBIeH88DzP36v_nhFP2EzfGtg/exec'
S=[
dict(id='crown',src='crown-set',ic='👑',p1=299,p2=499,t='طقم التاج الملكي',ar='طقم التاج البنفسجي (تاج + عقد + قرطان)',fr="Parure violette avec couronne (couronne + collier + boucles d'oreilles)",
 bg='#f4edfa',ink='#2c1440',ac='#6b2fa0',dk='#3a1259',lt='#e6d5f5',gd='#c9a24a',cut=(0,0,912,1152),zoom=('c_7fbd81cae9',(120,120,420,420)),zt='أحجار بنفسجية',
 h1='كوني ملكة ف نهارك',p='تاج وعقد وقرطان، بنفس الأحجار البنفسجية. كلشي متناسق من الراس حتى للعنق.',big='c_fd97e699e7',
 pcs=[('c_aee54c8a10','التاج','أحجار كبار على شكل قطرة'),('c_e5186a09da','العقد','شكل V وحجرة مدلية'),('c_12dd388a45','القرطان','بنفس شكل العقد')],
 use=['👰 العرس','💍 الخطوبة','🌿 الحنة','🎁 هدية'],inn='التاج + العقد + القرطان',col='بنفسجي وأبيض، ولون ذهبي',q=('واش كلشي ف طلب واحد؟','إيه. التاج والعقد والقرطان كاملين ب <span class="n">299</span> درهم.')),
dict(id='green',src='emerald-set',ic='💚',p1=169,p2=249,t='الطقم الأخضر الملكي',ar='الطقم الأخضر (عقد + قرطان)',fr="Parure émeraude verte et rose (collier + boucles d'oreilles)",
 bg='#0d2b20',ink='#f6f1e2',ac='#1c7a50',dk='#0a3a28',lt='#d8ecdf',gd='#d9b866',dark=1,cut=(0,310,756,1255),zoom=('c_84db82ee28',(20,170,380,530)),zt='حجر أخضر',
 h1='حجرة خضراء كتخطف العين',p='عقد وقرطان بأحجار خضراء، ومحيطة بيها فصوص وردية على شكل وردة.',big='c_877af28760',
 pcs=[('c_84db82ee28','الحجرة','خضراء على شكل قطرة'),('c_bed32570d9','السلسلة','أحجار خضراء على طولها'),('@ear','القرطان','بنفس شكل العقد')],
 use=['👗 القفطان','✨ السهرات','💍 المناسبات','🎁 هدية'],inn='العقد + القرطان',col='أخضر ووردي، ولون ذهبي',q=('واش القرطان داخلين؟','إيه. العقد والقرطان بجوج ب <span class="n">169</span> درهم.')),
dict(id='golden',src='champagne-set',ic='✨',p1=169,p2=249,t='الطقم الذهبي',ar='طقم الشمبانيا الذهبي (عقد + قرطان)',fr="Parure champagne dorée (collier + boucles d'oreilles)",
 bg='#fbf5ea',ink='#3a2712',ac='#9a6a24',dk='#5e3d12',lt='#f3e3c6',gd='#c9983f',cut=(0,310,756,1255),zoom=('c_87b7b17000',(110,90,490,470)),zt='كتلمع ف الضو',
 h1='كيلمع مع كل حركة',p='عقد وقرطان بأحجار شمبانيا وبيضاء، على سلسلة بلون ذهبي.',big='c_b91ea2df12',
 pcs=[('c_87b7b17000','العقد','وردة ف الوسط'),('c_8acd2935ec','القرطان','بنفس شكل العقد'),('c_fbf2f43d12','اللمعة','كتبان من بعيد')],
 use=['👗 القفطان','✨ السهرات','💍 المناسبات','🎁 هدية'],inn='العقد + القرطان',col='شمبانيا وأبيض، ولون ذهبي',q=('واش القرطان داخلين؟','إيه. العقد والقرطان بجوج ب <span class="n">169</span> درهم.')),
]
CSS='''*{box-sizing:border-box;margin:0}html{scroll-behavior:smooth}html,body{background:var(--bg);overflow-x:hidden}
body{font-family:Cairo,Tahoma,sans-serif;color:var(--ink);direction:rtl;font-size:17px;line-height:1.7}.n{direction:ltr;unicode-bidi:isolate}img{display:block;max-width:100%}
.w{max-width:500px;margin:0 auto;padding:0 12px}
.hero{position:relative;margin:0 -12px;aspect-ratio:4/5;overflow:hidden;border-radius:0 0 34px 34px;box-shadow:0 18px 40px rgba(0,0,0,.22)}.hero>img{width:100%;height:100%;object-fit:cover}
.hero:after{content:"";position:absolute;inset:auto 0 0;height:34%;background:linear-gradient(transparent,var(--dk));opacity:.92}
.pr{position:absolute;top:14px;left:14px;background:var(--dk);color:#fff;border:2px solid var(--gd);border-radius:20px;padding:4px 14px 8px;text-align:center;line-height:1.15}.pr b{display:block;font-size:40px;font-weight:900}.pr b small{font-size:16px}.pr span.s{font-size:14px;font-weight:800;color:var(--gd)}
.zm{position:absolute;top:14px;right:14px;width:104px;text-align:center}.zm img{width:104px;height:104px;border-radius:50%;border:3px solid var(--gd);object-fit:cover;box-shadow:0 8px 20px rgba(0,0,0,.35)}.zm b{display:inline-block;margin-top:-12px;position:relative;background:#fff;color:var(--dk);font-size:12.5px;font-weight:900;border-radius:12px;padding:0 9px 2px;white-space:nowrap}
.tl{position:absolute;z-index:2;bottom:8px;right:16px;left:16px;color:#fff;text-align:center}.tl h1{font-size:25px;font-weight:900;line-height:1.2}.tl p{font-size:15.5px;line-height:1.4;font-weight:800;color:var(--gd)}
.rd{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:22px 0 12px}.col{position:relative;background:#fff;color:#2a2020;border:2.5px solid transparent;border-radius:20px;text-align:center;padding:14px 6px 10px;cursor:pointer;line-height:1.25;box-shadow:0 6px 16px rgba(0,0,0,.08)}.col b{display:block;font-size:17px;font-weight:900}.col strong{display:block;font-size:31px;font-weight:900;color:var(--ac)}.col strong small{font-size:14px}.col em{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:var(--gd);color:#231605;font-style:normal;font-size:12.5px;font-weight:900;border-radius:12px;padding:0 12px 2px;white-space:nowrap}.col i{display:none;position:absolute;bottom:-9px;left:-7px;width:26px;height:26px;border-radius:50%;background:var(--ac);color:#fff;font-style:normal;font-weight:900;font-size:15px;line-height:25px}.col u{display:block;text-decoration:none;font-size:13px;font-weight:800;color:#6d6060}
#q1:checked~.cols .k1,#q2:checked~.cols .k2{border-color:var(--ac);background:#fff}#q1:checked~.cols .k1 i,#q2:checked~.cols .k2 i{display:block}
.card{background:#fff;color:#2a2020;border-radius:26px;padding:18px 14px 16px;box-shadow:0 14px 34px rgba(0,0,0,.12)}.card h2{text-align:center;font-size:19px;font-weight:900;margin-bottom:12px}
.f{display:block;margin-bottom:10px}.f span{display:block;font-size:14.5px;font-weight:800;margin:0 4px 2px}.fi{display:block;width:100%;height:54px;border:2px solid #e4dcd6;border-radius:15px;padding:0 14px;font:700 17px Cairo,Tahoma,sans-serif;background:#fbf9f7;color:#2a2020;outline:0}.fi:focus{border-color:var(--ac);background:#fff}.fi::placeholder{color:#a79d97;font-weight:600}
.btn,.go{display:block;width:100%;border:0;border-radius:20px;padding:10px 10px 13px;background:var(--ac);color:#fff;font:900 25px/1.35 Cairo,Tahoma,sans-serif;text-align:center;text-decoration:none;cursor:pointer;box-shadow:0 12px 26px rgba(0,0,0,.24)}.btn small,.go small{display:block;font-size:15.5px;font-weight:800;opacity:.95}.btn{animation:pl 1.9s infinite}@keyframes pl{50%{transform:scale(1.025)}}@media(prefers-reduced-motion:reduce){.btn{animation:none}}
.tr{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:14px;text-align:center;font-size:13px;font-weight:800;line-height:1.4}.tr i{display:block;font-style:normal;font-size:23px}
.dn{text-align:center;font-weight:900;margin:22px 0 0;color:var(--h)}section{margin-top:38px}section>h2{text-align:center;font-size:27px;font-weight:900;line-height:1.35;margin-bottom:6px;color:var(--h)}section>p{text-align:center;font-weight:600;margin-bottom:16px;opacity:.88}
.big{border-radius:26px;overflow:hidden;border:2px solid var(--gd)}.big img{width:100%;max-height:640px;object-fit:cover}
.pc{display:grid;gap:12px;margin-top:14px}.pc div{display:grid;grid-template-columns:132px 1fr;gap:14px;align-items:center;background:#fff;color:#2a2020;border-radius:20px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.08)}.pc img{width:132px;height:132px;object-fit:cover}.pc b{display:block;font-size:20px;font-weight:900;color:var(--ac)}.pc span{font-size:15.5px;font-weight:700}
.us{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.us b{background:var(--lt);color:var(--dk);border-radius:16px;text-align:center;padding:12px 4px;font-weight:900;font-size:17px}
.st{display:grid;gap:10px;margin-top:14px}.st div{display:flex;gap:12px;align-items:center;font-weight:800;background:#fff;color:#2a2020;border-radius:18px;padding:12px 14px}.st b{flex:0 0 36px;height:36px;border-radius:50%;background:var(--ac);color:#fff;text-align:center;line-height:34px;font-weight:900}
.qa details{background:#fff;color:#2a2020;border-radius:16px;margin-top:8px;padding:10px 14px}.qa summary{font-weight:900;cursor:pointer}.qa p{font-weight:600;padding-top:4px}
.go{margin-top:24px}.wa{display:block;text-align:center;font-weight:900;color:var(--h);text-decoration:none;padding:18px 0 110px}
.sk{position:fixed;inset:auto 0 0;z-index:9;background:rgba(255,255,255,.96);padding:8px 12px 10px;box-shadow:0 -8px 24px rgba(0,0,0,.16);transform:translateY(110%);transition:.25s}.sk.on{transform:none}.sk a{display:flex;justify-content:center;align-items:center;gap:12px;max-width:476px;margin:0 auto;background:var(--ac);color:#fff;border-radius:16px;padding:7px 10px 10px;font-weight:900;font-size:20px;text-decoration:none}.sk a span.v{background:#fff;color:var(--dk);border-radius:11px;padding:0 10px 2px;font-size:17px}
'''
NOSCRIPT='<noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=1981322409890248&ev=PageView&noscript=1"/></noscript>'
for s in S:
    d='img/'+s['id'];os.makedirs(d,exist_ok=True);os.makedirs(s['id'],exist_ok=True);o=lambda n:Image.open(f"img/{s['src']}/{n}.jpg").convert('RGB')
    sv=lambda im,n:im.save(f'{d}/{n}.jpg',quality=84,optimize=True,progressive=True)
    m=o('main');h=m.crop(s['cut']);sv(h.resize((900,round(900*h.height/h.width)),Image.LANCZOS) if h.width<900 else h,'hero')
    z,b=s['zoom'];sv(o(z).crop(b).resize((260,260),Image.LANCZOS),'zoom');b=o(s['big']);sv(b,'big')
    for i,(n,_,_) in enumerate(s['pcs'],1):
        im=m.crop((468,700,752,984)) if n=='@ear' else o(n);w=min(im.size);im=im.crop(((im.width-w)//2,(im.height-w)//2,(im.width+w)//2,(im.height+w)//2));sv(im.resize((400,400),Image.LANCZOS),f'p{i}')
    u=f"https://trifocalstore.shop/{s['id']}/";h_=s['gd'] if s.get('dark') else s['dk'];P1,P2=s['p1'],s['p2']
    html=f'''<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{s['t']}</title><meta name="description" content="{s['ar']} • {P1} درهم • الجوج ب {P2} • التوصيل فابور • جربيه قبل ما تخلصيه">
<meta property="og:title" content="{s['t']} – {P1} درهم"><meta property="og:image" content="https://trifocalstore.shop/{d}/hero.jpg"><meta property="og:url" content="{u}"><meta property="og:type" content="product">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>{s['ic']}</text></svg>">
<link rel="preload" as="image" href="../{d}/hero.jpg"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap" rel="stylesheet">
<!-- Meta Pixel 1981322409890248: loaded by t.js (SETS_PIXEL_ID) -->
<script src="../t.js?v=sets1"></script>
<style>:root{{--bg:{s['bg']};--ink:{s['ink']};--ac:{s['ac']};--dk:{s['dk']};--lt:{s['lt']};--gd:{s['gd']};--h:{h_}}}
{CSS}</style></head><body data-page="product" data-value="{P1}">{NOSCRIPT}
<div class="w"><form id="order" action="{FORM}" method="POST" accept-charset="UTF-8">
<input type="hidden" name="المنتج" value="{s['ar']}"><input type="hidden" name="produit" value="{s['fr']}"><input type="hidden" name="slug" value="{s['src']}"><input type="hidden" name="الأثمنة" value="1 = {P1} درهم / 2 = {P2} درهم"><input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">
<div class="hero"><img src="../{d}/hero.jpg" alt="{s['t']}" width="900" height="1125"><div class="pr"><b><span class="n">{P1}</span> <small>درهم</small></b><span class="s">الجوج ب <span class="n">{P2}</span></span></div><div class="zm"><img src="../{d}/zoom.jpg" alt=""><b>{s['zt']}</b></div><div class="tl"><h1>{s['t']}</h1><p>جربيه قبل ما تخلصيه</p></div></div>
<input type="radio" class="rd" name="الكمية" id="q1" value="طقم واحد = {P1} درهم" checked><input type="radio" class="rd" name="الكمية" id="q2" value="جوج طقمات (واحد ليك وواحد لي عزيزة عليك) = {P2} درهم">
<div class="cols"><label for="q1" class="col k1"><b>طقم واحد</b><strong><span class="n">{P1}</span> <small>درهم</small></strong><u>كامل</u><i>✓</i></label><label for="q2" class="col k2"><em>الأكثر طلبا</em><b>جوج طقمات</b><strong><span class="n">{P2}</span> <small>درهم</small></strong><u>كتربحي <span class="n">{2*P1-P2}</span> درهم</u><i>✓</i></label></div>
<div class="card"><h2>عمري هادشي ونعيطو ليك</h2>
<label class="f"><span>السمية</span><input class="fi" type="text" name="الاسم" autocomplete="name" required placeholder="مثلا: فاطمة"></label>
<label class="f"><span>التيليفون</span><input class="fi" type="tel" inputmode="tel" name="الهاتف" autocomplete="tel" required pattern="[0-9+ ]{{9,16}}" title="دخلي رقم الهاتف، مثلا 0612345678" placeholder="06 12 34 56 78"></label>
<label class="f"><span>المدينة</span><input class="fi" type="text" name="المدينة" required placeholder="مثلا: مراكش"></label>
<label class="f"><span>العنوان</span><input class="fi" type="text" name="العنوان" required placeholder="الحي أو الزنقة"></label>
<button type="submit" class="btn">طلبيه دابا<small>جربيه قبل ما تخلصيه</small></button>
<div class="tr"><div><i>🚚</i>التوصيل فابور</div><div><i>👀</i>كتشوفيه هو الأول</div><div><i>💵</i>كتخلصي ف الدار</div></div></div></form>
<p class="dn">👇 شوفيه من قريب</p>
<section><h2>{s['h1']}</h2><p>{s['p']}</p><div class="big"><img src="../{d}/big.jpg" alt="{s['t']} من قريب" loading="lazy"></div>
<div class="pc">{''.join(f'<div><img src="../{d}/p{i}.jpg" alt="{a}" loading="lazy" width="400" height="400"><p><b>{a}</b><span>{b}</span></p></div>' for i,(_,a,b) in enumerate(s['pcs'],1))}</div>
<a class="go" href="#q">بغيتو<small><span class="n">{P1}</span> درهم، والتوصيل فابور</small></a></section>
<section><h2>فوقاش تلبسيه؟</h2><div class="us">{''.join(f'<b>{x}</b>' for x in s['use'])}</div></section>
<section><h2>كيفاش كتشري؟</h2><div class="st"><div><b>1</b>كتعمري السمية والتيليفون والعنوان</div><div><b>2</b>كنعيطو ليك باش نأكدو</div><div><b>3</b>كيوصلك حتى للدار، كتجربيه، عاد كتخلصي</div></div></section>
<section class="qa"><h2>أسئلة</h2><details open><summary>{s['q'][0]}</summary><p>{s['q'][1]}</p></details><details><summary>وإلا ما عجبنيش؟</summary><p>كتشوفيه وكتجربيه قدام الليفرور. ما عجبكش؟ رديه وما تخلصيش.</p></details><details><summary>فوقاش يوصلني؟</summary><p>ما بين <span class="n">24</span> و <span class="n">48</span> ساعة من بعد التأكيد.</p></details><details><summary>شنو كاين ف البواطة؟</summary><p>{s['inn']}. اللون: {s['col']}.</p></details></section>
<a class="go" href="#q">طلبيه دابا<small>جربيه قبل ما تخلصيه</small></a><a class="wa" href="https://wa.me/212697954815">واتساب: <span class="n">06 97 95 48 15</span></a></div>
<div class="sk" id="sk"><a href="#q">طلبيه دابا <span class="v"><span class="n">{P1}</span> درهم</span></a></div>
<script>(function(){{var c=document.querySelector('.card'),k=document.getElementById('sk'),q1=document.getElementById('q1'),v=k.querySelector('.n');document.querySelector('.cols').id='q';
document.addEventListener('change',function(e){{if(e.target.name==='الكمية')v.textContent=q1.checked?{P1}:{P2}}});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){{var r=e[0];k.classList.toggle('on',!r.isIntersecting&&r.boundingClientRect.top<0)}}).observe(c)}})();</script>
</body></html>
'''
    open(s['id']+'/index.html','w').write(html);print(s['id'],len(html),sum(os.path.getsize(f'{d}/{f}') for f in os.listdir(d))//1024,'KB')
