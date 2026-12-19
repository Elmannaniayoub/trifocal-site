# Builds the 6 new 2-in-1 pages (Dec 2026 videos), one page per model,
# reusing the template of gen_clip_pages.py. Run from the repo root.
# Confirmed by the owner: anti blue light frame, polarized clip, stainless steel
# (acier inoxydable) frame. The black plastic cat-eye is acetate, so no steel claim.
import re

src = open('tools/gen_clip_pages.py', encoding='utf-8').read()
ns = {}
exec(src.split('\nSIZES =')[0], ns)   # SCRIPT, M (old), T only; writes nothing
SCRIPT, T = ns['SCRIPT'], ns['T']
exec('ROOTS = ' + src.split('ROOTS = ')[1].split('\n')[0], ns)
ROOTS = ns['ROOTS']

AC = 'Acier inoxydable'
N = [
 dict(slug='clip-bordeaux', k='bordo', rk='brown', steel=True,
      ar='نظارة + كليب ديال الشمس – بوردو', fr='Lunettes 2en1 Clip Solaire Polarisé – Bordeaux Écaille', short='بوردو',
      f1=('كليب بوردو بلمسة نمري', 'كليب ديال الشمس بلون بوردو و الحاشية التحتانية نمري، بعدسات قهوية كتعطي لوك دافي و راقي.'),
      f2=('إطار رقيق و خفيف', 'نظارة بإطار رقيق بلون ذهبي روز، ' + AC + ' ما كيصديش.'),
      clip='بوردو بلمسة نمري، عدسات قهوية', frame='إطار ' + AC + ' رقيق بلون ذهبي روز'),
 dict(slug='clip-carre-noir', k='sqblack', rk='metal', steel=True,
      ar='نظارة + كليب ديال الشمس – مربعة كحلة', fr='Lunettes 2en1 Clip Solaire Polarisé – Carré Noir Doré', short='مربعة كحلة بلمسة ذهبية',
      f1=('كليب مربع كحل', 'كليب ديال الشمس مربع، كحل لامع، كيعطيك ستيل شيك فثانية.'),
      f2=('إطار كحل و ذهبي', 'إطار ' + AC + ' كحل بلمسة ذهبية، خفيف و ما كيصديش.'),
      clip='مربع كحل، عدسات رمادية', frame='إطار ' + AC + ' كحل بلمسة ذهبية'),
 dict(slug='clip-cateye-noir', k='acetate', rk='nuit', steel=False,
      ar='نظارة + كليب ديال الشمس – كات آي عريضة كحلة', fr='Lunettes 2en1 Clip Solaire Polarisé – Cat-Eye Épais Noir', short='كات آي كحلة عريضة',
      f1=('كات آي كحل لامع', 'إطار كات آي عريض كحل لامع، و الذراعات فيهم نقشة ذهبية.'),
      f2=('كليب كحل متدرج', 'كليب ديال الشمس بعدسات رمادية متدرجة، ستيل راقي فالزنقة.'),
      clip='كات آي كحل، عدسات رمادية متدرجة', frame='إطار كات آي عريض كحل لامع، ذراعات بنقشة ذهبية'),
 dict(slug='clip-rose-carre', k='pinksq', rk='rose', steel=True,
      ar='نظارة + كليب ديال الشمس – روز', fr='Lunettes 2en1 Clip Solaire Polarisé – Rose Carré', short='روز',
      f1=('لون روز ناعم', 'إطار ' + AC + ' بلون روز، رقيق و أنثوي، كيمشي مع كل لبسة.'),
      f2=('كليب روز متدرج', 'كليب ديال الشمس بعدسات روز متدرجة، كيعطي لوك ناعم تحت الشمس.'),
      clip='روز، عدسات روز متدرجة', frame='إطار ' + AC + ' روز'),
 dict(slug='clip-chat-dore', k='catmetal', rk='metal', steel=True,
      ar='نظارة + كليب ديال الشمس – كات آي كحلة و ذهبية', fr='Lunettes 2en1 Clip Solaire Polarisé – Cat-Eye Noir Doré', short='كات آي كحلة بلمسة ذهبية',
      f1=('كليب كات آي كحل', 'كليب ديال الشمس بشكل عين القطة، كحل لامع، كيعطيك ستيل راقي فثانية.'),
      f2=('إطار كحل و ذهبي', 'إطار ' + AC + ' رقيق، كحل من الفوق و ذهبي من التحت، ما كيصديش.'),
      clip='كات آي كحل، عدسات رمادية', frame='إطار ' + AC + ' كحل و ذهبي'),
 dict(slug='clip-blanc', k='white', rk='metal', steel=True,
      ar='نظارة + كليب ديال الشمس – بيضة', fr='Lunettes 2en1 Clip Solaire Polarisé – Blanc', short='بيضة',
      f1=('كليب أبيض كريمي', 'كليب ديال الشمس بلون أبيض كريمي، بعدسات رمادية متدرجة.'),
      f2=('إطار فضي و ذهبي', 'إطار ' + AC + ' رقيق بلون فضي و ذهبي، خفيف على الوجه.'),
      clip='أبيض كريمي، عدسات رمادية متدرجة', frame='إطار ' + AC + ' فضي و ذهبي'),
]

for m in N:
    m['root'] = ROOTS[m['rk']]
    m['main'] = m.get('main', 'new_%s_main.jpg' % m['k'])
    m.update(simg='', sw=0, sh_=0, sl=0, sb=0, sa=0)
    html = T.format(script=SCRIPT, f1t=m['f1'][0], f1p=m['f1'][1], f2t=m['f2'][0], f2p=m['f2'][1], **m)
    html = re.sub(r'<!--SZ-->.*?<!--/SZ-->', '', html, flags=re.S)          # no size data yet
    # only claims the owner confirmed: drop UV400 / UV layer and lens-fitting lines
    html = re.sub(r'<div class="glass ft"><img src="../img/c2/t_layers.jpg".*?</div></div>\n', '', html)
    html = html.replace('شفافة ضد الضو الزرق، مع حماية UV400', 'شفافة ضد الضو الزرق')
    html = re.sub(r'<tr><td>عدسات الطبيب</td>.*?</tr>\n', '', html)
    html = html.replace('فيديو حقيقي ديال النظارة و الكليب، بلا تعديل.', 'فيديو حقيقي ديال النظارة و الكليب.')
    if m['steel']:
        html = html.replace('<span>🕶️ نظارة + كليب</span>', '<span>🛡️ ' + AC + '</span><span>🕶️ نظارة + كليب</span>')
        html = html.replace('• ضد الضو الزرق • 199', '• ضد الضو الزرق • ' + AC + ' • 199')
    open(f"{m['slug']}/index.html", 'w', encoding='utf-8').write(html)
    print('wrote', m['slug'])
