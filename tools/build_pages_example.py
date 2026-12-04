import re,base64,io,os
from PIL import Image
exec(open('/home/claude/build_site.py').read().split("page('v-sunglasses'")[0])  # fixform, HEAD, FOOT, OUT
os.makedirs(f'{OUT}/img/p',exist_ok=True)
def first_img(h,slug):
    m=re.search(r'src="data:image/jpeg;base64,([^"]+)"',h)
    im=Image.open(io.BytesIO(base64.b64decode(m.group(1)))).convert('RGB')
    w=600; im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS); im.save(f'{OUT}/img/p/{slug}.jpg',quality=80)
def jewel_form(name,hero,theme=('#5a1f35','#3a1622')):
    t=open('/home/claude/w2/codes/watch_form.html').read()
    im=Image.open(hero).convert('RGB'); im=im.resize((720,round(im.height*720/im.width)),Image.LANCZOS); b=io.BytesIO(); im.save(b,'JPEG',quality=80)
    data='data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
    t=re.sub(r'src="data:image/[^"]+"',f'src="{data}"',t,count=1)
    t=t.replace('#3b4558',theme[0]).replace('#1f2633',theme[1]).replace('rgba(31,38,51','rgba(58,22,34').replace('#f3f4f6','#fbf0ea').replace('#e2e5ea','#f3dccd').replace('#eef1f6','#fbeef2')
    t=t.replace('1 = 149 درهم / 2 = 199 درهم','1 = 199 درهم / 2 = 299 درهم')
    t=t.replace('value="ساعة واحدة - 149 درهم"','value="قطعة وحدة - 199 درهم"').replace('value="ساعتان - 199 درهم"','value="جوج قطع - 299 درهم"')
    t=t.replace('alt="ساعة اللؤلؤة"',f'alt="{name}"')
    t=re.sub(r'<div class="tf-pr">.*?</div>','',t,count=1)  # hero image already shows price
    t=t.replace('شحال من ساعة بغيتي؟','شحال من قطعة بغيتي؟ 👇')
    t=t.replace('<b>ساعة وحدة</b><strong>149</strong>','<b>قطعة وحدة</b><strong>199</strong>')
    t=t.replace('<b>جوج ساعات</b><strong>199</strong><span>درهم</span><em>الثانية غير ب 50</em>','<b>جوج قطع</b><strong>299</strong><span>درهم</span><em>الثانية غير ب 100</em>')
    t=t.replace('طلب جديد - ساعة اللؤلؤة',f'طلب جديد - {name}')
    return t
P=[  # slug, title, h1/product, files(form last), section
 ('cateye-5','نظارة كات آي – 5 ألوان','نظارة كات آي (5 ألوان)',['n1/codes/ce5_code1.html','n1/codes/ce5_code2.html','n1/codes/ce5_code3.html','n1/codes/ce5_form.html'],'g','149 درهم'),
 ('cateye-4','نظارة كات آي – 4 ألوان','نظارة كات آي (4 ألوان)',['ce/codes/ce_code1.html','ce/codes/ce_code2.html','ce/codes/ce_code3.html','ce/codes/ce_form.html'],'g','149 درهم'),
 ('butterfly','نظارة الفراشة','نظارة الفراشة',['bfad/bf_code1.html','bfad/bf_code2.html','bfad/bf_code3.html','bfad/pick_form.html'],'g','149 درهم'),
 ('pearl-watch','ساعة اللؤلؤة SUNLIFEX','ساعة اللؤلؤة SUNLIFEX',['w2/codes/watch_code1.html','w2/codes/watch_code2.html','w2/codes/watch_code3.html','w2/codes/watch_form.html'],'w','149 درهم'),
]
J=[('crystal-chain','طقم اليد بأوراق الكريستال','cc','crystal_chain'),('emerald-chain','طقم اليد بالحجر الأخضر','ec','emerald_chain'),
   ('butterfly-rings','خواتم الفراشات الذهبية','bc','butterfly_rings'),('leaf-rings','خواتم الأوراق اللامعة','lv','leaf_rings')]
FR={'v-sunglasses':'Lunettes Soleil Star V','cateye-7':'Cat-Eye Bicolore (7 couleurs)','cateye-5':'Cat-Eye Classique (5 couleurs)','cateye-4':'Cat-Eye Anti-Lumière Bleue (4 couleurs)','butterfly':'Lunettes Papillon','pearl-watch':'Montre Perle SUNLIFEX','crystal-chain':'Bijou Main Feuilles Cristal','emerald-chain':'Bijou Main Émeraude','butterfly-rings':'Bagues Papillons Dorées','leaf-rings':'Bagues Feuilles Brillantes','snow-cateye':'Cat-Eye Neige 2-en-1 (clip solaire)','white-square':'Lunettes Soleil Carré Blanc'}
def tag(form,slug):
    return form.replace('<input type="hidden" name="الأثمنة"',f'<input type="hidden" name="produit" value="{FR.get(slug,slug)}">\n<input type="hidden" name="slug" value="{slug}">\n<input type="hidden" name="الأثمنة"',1)
OOS={'cateye-5':['mbleu'],'cateye-4':['mpurple'],'butterfly':['mblack','mtort','mred']}
OOS_CSS='''<style>.tf-pk .tf-th.tf-oos{cursor:not-allowed;border-color:#eee;background:#f4f1ef;pointer-events:none}
.tf-pk .tf-th.tf-oos img{filter:grayscale(1);opacity:.45}.tf-pk .tf-th.tf-oos b{color:#a89a92;text-decoration:line-through}
.tf-pk .tf-th{position:relative}.tf-pk .tf-th em{position:absolute;left:0;right:0;top:22%;margin:0 3px;background:rgba(179,38,30,.92);color:#fff;font-style:normal;font-family:Arial,sans-serif;font-size:10.5px;font-weight:800;line-height:1.15;padding:3px 2px;border-radius:7px;text-align:center}</style>'''
def oos(form,slug):
    ids=OOS.get(slug,[])
    if not ids: return form
    for i in ids:
        form=re.sub(r'(<input[^>]*id="'+i+r'")([^>]*>)',lambda m:m.group(1)+(' disabled' if 'disabled' not in m.group(2) else '')+m.group(2).replace(' checked',''),form,count=1)
        def lab(m):
            t=m.group(0)
            if 'tf-oos' not in t: t=re.sub(r'class="(tf-th[^"]*)"',r'class="\1 tf-oos"',t,count=1)
            if 'Rupture' not in t: t=t.replace('<i>✓</i>','<em>Rupture<br>de stock</em><i>✓</i>')
            return t
        form=re.sub(r'<label[^>]*for="'+i+r'"[^>]*>.*?</label>',lab,form,count=1,flags=re.S)
    if not re.search(r'<input[^>]*class="tf-ck"[^>]*checked',form):
        form=re.sub(r'(<input[^>]*class="tf-ck"(?![^>]*disabled)[^>]*?)(>)',r'\1 checked\2',form,count=1)
    return OOS_CSS+form
def write(slug,title,product,form,rest):
    os.makedirs(f'{OUT}/{slug}',exist_ok=True)
    form=fixform(form,product)
    form=tag(form,slug)
    form=oos(form,slug)
    if 'name="المنتج"' not in form:
        form=form.replace('<input type="hidden" name="الأثمنة"',f'<input type="hidden" name="المنتج" value="{product}">\n<input type="hidden" name="الأثمنة"',1)
    html=HEAD.format(t=title+' – Trif-Ocal',d=title+' • التوصيل فابور • جربيها قبل ما تخلصي',h='')+form+'\n<div class="more">👇 تفاصيل أكثر</div>\n'+'\n'.join(rest)+FOOT
    open(f'{OUT}/{slug}/index.html','w').write(html); first_img(form,slug)
for slug,title,product,files,sec,price in P:
    fs=[open('/home/claude/'+f).read() for f in files]
    write(slug,title,product,fs[-1],fs[:-1])
def snow_form():
    t=jewel_form('نظارة كات آي الثلج 2 في 1','/home/claude/sc/img/hero.jpg',theme=('#4a5568','#1f2633'))
    t=t.replace('#fbf0ea','#f3f5f8').replace('#f3dccd','#e2e7ee').replace('#fbeef2','#eef2f7').replace('rgba(58,22,34','rgba(31,38,51')
    t=t.replace('شحال من قطعة بغيتي؟ 👇','شحال من نظارة بغيتي؟ 👇').replace('<b>قطعة وحدة</b>','<b>نظارة وحدة</b>').replace('<b>جوج قطع</b>','<b>جوج نظارات</b>')
    t=t.replace('value="قطعة وحدة - 199 درهم"','value="نظارة وحدة - 199 درهم"').replace('value="جوج قطع - 299 درهم"','value="جوج نظارات - 299 درهم"')
    t=t.replace('<div class="tf-pic"','<div class="tf-pic"',1)
    t=re.sub(r'(alt="[^"]*">)',r'\1<div class="tf-pr"><b>199 درهم</b><small>جربيها قبل ما تخلصيها</small></div>',t,count=1)
    return t
write('snow-cateye','نظارة كات آي الثلج 2 في 1','نظارة كات آي الثلج 2 في 1',snow_form(),[open('/home/claude/fx9/snow_code%d.html'%i).read() for i in (1,2,3)])
def sq_form():
    t=jewel_form('نظارة شمسية كبيرة بيضاء','/home/claude/m6/hero.jpg',theme=('#c0275f','#3a2316'))
    t=t.replace('1 = 199 درهم / 2 = 299 درهم','1 = 99 درهم / 2 = 149 درهم')
    t=t.replace('شحال من قطعة بغيتي؟ 👇','شحال من نظارة بغيتي؟ 👇').replace('<b>قطعة وحدة</b><strong>199</strong>','<b>نظارة وحدة</b><strong>99</strong>')
    t=t.replace('<b>جوج قطع</b><strong>299</strong><span>درهم</span><em>الثانية غير ب 100</em>','<b>جوج نظارات</b><strong>149</strong><span>درهم</span><em>الثانية غير ب 50</em>')
    t=t.replace('value="قطعة وحدة - 199 درهم"','value="نظارة وحدة - 99 درهم"').replace('value="جوج قطع - 299 درهم"','value="جوج نظارات - 149 درهم"')
    return t
SQ_DETAILS='''<style>.sqd{font-family:Cairo,Tahoma,sans-serif;direction:rtl;padding:10px 14px 40px;color:#3a2316}
.sqd h2{text-align:center;font-size:24px;margin:16px 0 12px}.sqd .c{display:flex;gap:12px;align-items:center;background:#fff;border-radius:18px;padding:10px;margin-bottom:12px;box-shadow:0 6px 16px rgba(58,35,22,.08)}
.sqd img{width:120px;height:120px;border-radius:14px;object-fit:cover;flex:none}.sqd b{display:block;font-size:18px;color:#c0275f}.sqd p{margin:2px 0 0;font-size:15px;line-height:1.6}
.sqd .g{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:6px}.sqd .g div{background:#fff;border-radius:14px;padding:10px 4px;text-align:center;font-size:13px;font-weight:800}.sqd .g i{display:block;font-style:normal;font-size:22px}</style>
<div class="sqd"><h2>علاش غادي تعجبك؟</h2>
<div class="c"><img src="../img/sq_sparkle.jpg" alt=""><div><b>دراع كيلمع ✨</b><p>الجنب ديال الدراع مغطي بالحبات اللامعة، كيبان من بعيد.</p></div></div>
<div class="c"><img src="../img/sq_lens.jpg" alt=""><div><b>عدسة كبيرة بلا حواشي</b><p>لون بنفسجي ووردي متدرج، خفيفة وراقية.</p></div></div>
<div class="c"><img src="../img/sq_stand.jpg" alt=""><div><b>طلة ديال النجمات</b><p>إطار أبيض أنيق كيمشي مع كلشي.</p></div></div>\n<div class="c"><img src="../img/sq_case.jpg" alt=""><div><b>علبة هدية فابور 🎁</b><p>كل نظارة كتجيك ف علبة وردية بالسحاب كتحميها.</p></div></div>\n<div class="c" style="background:#3a2316;color:#fff"><div style="padding:6px 4px"><b style="color:#ffb3cf">جربيها قبل ما تخلصيها 👓</b><p>كتشوفيها وكتجربيها قدام الموزع. ما عجباتكش؟ رديها وما تخلصي حتى درهم.</p></div></div>
<div class="g"><div><i>🚚</i>التوصيل فابور</div><div><i>👓</i>جربيها قبل ما تخلصي</div><div><i>🎁</i>علبة هدية</div></div></div>'''
write('white-square','نظارة شمسية كبيرة بيضاء','نظارة شمسية كبيرة بيضاء',sq_form(),[SQ_DETAILS])
for slug,name,d,base in J:
    write(slug,name,name,jewel_form(name,f'/home/claude/{d}/img/hero.jpg'),[open(f'/home/claude/{d}/{base}_code1.html').read(),open(f'/home/claude/{d}/{base}_code2.html').read()])
# thumbnails for the 2 existing pages
for slug in ['v-sunglasses','cateye-7']:
    first_img(open(f'{OUT}/{slug}/index.html').read(),slug)
print('ok')
