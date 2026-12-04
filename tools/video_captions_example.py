import subprocess,os
D=os.getcwd()
CSS=open('/home/claude/n2/ov.py').read().split("CSS='''")[1].split("'''")[0]
def render(name,body):
    h=f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{body}</body></html>'
    open(f'ov/{name}.html','w').write(h)
    subprocess.run(['google-chrome','--headless','--no-sandbox','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files','--default-background-color=00000000','--window-size=1080,1920',f'--screenshot={D}/ov/{name}.png',f'file://{D}/ov/{name}.html'],stderr=subprocess.DEVNULL)
def cap(b,s=''): return f'<div class="cap"><div class="b">{b}</div>'+(f'<br><div class="s">{s}</div>' if s else '')+'</div>'
def tag(t='التوصيل فابور · جربيها قبل ما تخلصي'): return f'<div class="tag"><div>{t}</div></div>'
P149='<div class="price"><div><div class="n">99 <span>درهم</span></div><div class="o">وجوج ب 149 درهم</div></div></div>'
P200='<div class="price"><div><div class="n">149 <span>درهم</span></div><div class="o">جوج نظارات • الثانية غير ب 50</div></div></div>'
R={
# V1 try first
'a1':cap('<span>جربيها</span><br>قبل ما تخلصيها 😎'),
'a2':cap('شوفيها <span>بعينيك</span>','قدام الموزع')+tag(),
'a3':cap('دراع <span>كيلمع</span> ✨','تفاصيل كتبان من بعيد')+tag(),
'a4':cap('ومعاها <span>علبة</span> هدية 🎁')+tag(),
'a5':cap('ما عجباتكش؟<br><span>رديها</span>','وما تخلصي حتى درهم'),
'a6':cap('التوصيل <span>فابور</span>','والخلاص عند الاستلام')+P149,
# V2 second for 50
'b1':cap('وحدة ليك ب <span>99</span>…<br>والثانية لي <span>عزيزة عليك</span>','غير ب 50 درهم!'),
'b2':cap('وحدة <span>ليك</span> نتي 💕')+tag(),
'b3':cap('ووحدة <span>لختك</span>','ولا لماماك ولا لصاحبتك')+tag(),
'b4':cap('لون <span>أبيض</span> راقي','كيمشي مع كلشي')+tag(),
'b5':cap('جوج نظارات<br>ب <span>149</span> درهم')+P200,
# V3 luxury look
'c1':cap('كتبان <span>غالية</span>…<br>وهي غير ب 99 درهم'),
'c2':cap('الدراع <span>بالحبات</span> ✨','كيلمع مع الضو')+tag(),
'c3':cap('عدسة <span>كبيرة</span>','طلة ديال النجمات')+tag(),
'c4':cap('إطار <span>خفيف</span>','بلا حواشي… راقية بزاف')+tag(),
'c5':cap('وكتجي ف <span>علبة</span> 🎁')+tag(),
'c6':cap('<span>99</span> درهم','وجوج ب 149 درهم')+tag('ما عجباتكش؟ رديها وما تخلصي حتى درهم'),
# V4 free case
'd1':cap('شوفي شنو<br><span>كيجي معاها</span> 🎁'),
'd2':cap('نظارة <span>كبيرة</span> وأنيقة')+tag(),
'd3':cap('دراع <span>كيلمع</span> ✨')+tag(),
'd4':cap('والعلبة <span>هدية</span>','فابور مع كل نظارة')+tag(),
'd5':cap('<span>جربيها</span><br>قبل ما تخلصي','والتوصيل فابور'),
}
for k,v in R.items(): render(k,v)
end=f'''<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%,#1a2a5c,#0b1633 70%)"></div>
<img src="file://{D}/logo.png" style="position:absolute;top:90px;left:50%;transform:translateX(-50%);width:150px">
<div style="position:absolute;top:330px;left:90px;width:440px;height:800px;border-radius:36px;overflow:hidden;border:4px solid #e7b98f"><img src="file://{D}/end_a.jpg" style="height:100%;margin-right:-180px"></div>
<div style="position:absolute;top:330px;right:90px;width:440px;height:800px;border-radius:36px;overflow:hidden;border:4px solid #e7b98f"><img src="file://{D}/end_b.jpg" style="height:100%;margin-left:-180px"></div>
<div style="position:absolute;top:1160px;left:0;right:0;text-align:center;color:#fff">
<div style="font-size:120px;font-weight:900;color:#e7b98f;line-height:1.1">99 <span style="font-size:52px;color:#fff">درهم</span></div>
<div style="display:inline-block;margin-top:4px;background:#e7b98f;color:#0b1633;font-size:44px;font-weight:800;border-radius:20px;padding:2px 26px 8px">جوج ب 149 درهم • العلبة فابور 🎁</div>
<div style="font-size:40px;font-weight:700;line-height:1.6;margin-top:22px"><span style="color:#5be38a">✓</span> التوصيل فابور لجميع المدن<br><span style="color:#5be38a">✓</span> شوفيها وجربيها قبل ما تخلصي<br><span style="color:#5be38a">✓</span> الخلاص عند الاستلام</div>
<div style="margin:30px auto 0;width:760px;background:#25d366;border-radius:60px;padding:8px 0 14px;font-size:46px;font-weight:900">اطلبي دابا<div style="direction:ltr;font-size:44px;margin-top:-6px">06 97 95 48 15</div></div></div>'''
render('end',end)
