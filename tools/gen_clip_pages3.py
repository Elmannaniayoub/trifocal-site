# Builds the 12 new 2-in-1 / 3-in-1 pages from the Dec 20 videos, one page per model,
# with the same template as gen_clip_pages2.py. Run from the repo root.
# Men's models (caption in the owner's video is masculine) get masculine Darija.
# No "acier inoxydable" claim: not confirmed for these models yet.
import re
src = open('tools/gen_clip_pages.py', encoding='utf-8').read()
ns = {}
exec(src.split('\nSIZES =')[0], ns)
SCRIPT, T = ns['SCRIPT'], ns['T']
exec('ROOTS = ' + src.split('ROOTS = ')[1].split('\n')[0], ns)
ROOTS = ns['ROOTS']
H = 'نظارة رجالية + كليب ديال الشمس'
W = 'نظارة + كليب ديال الشمس'
N = [
 dict(slug='clip-creme', k='creme', rk='metal', men=False, ar=W+' – كريمي', fr='Lunettes 2en1 Clip Solaire Polarisé – Crème Cat-Eye', short='كريمية',
      f1=('كليب كات آي كريمي', 'كليب ديال الشمس بلون كريمي و بشكل عين القطة، بعدسات رمادية متدرجة.'),
      f2=('إطار معدني رقيق', 'نظارة بإطار معدني رقيق و خفيف على الوجه، و الذراعات فيهم نقشة.'),
      clip='كات آي كريمي، عدسات رمادية متدرجة', frame='إطار معدني رقيق'),
 dict(slug='clip-noir-homme', k='hnoir', rk='metal', men=True, ar=H+' – كحلة مربعة', fr='Lunettes Homme 2en1 Clip Solaire Polarisé – Noir Carré', short='كحلة مربعة',
      f1=('كحل كلاسيك', 'إطار مربع كحل، ستيل رجالي كيمشي مع كلشي.'),
      f2=('كليب كحل', 'كليب ديال الشمس كحل، كتحطو فوق النظارة و كترجع نظارة شمس فثانية.'),
      clip='كحل، عدسات كحلة', frame='إطار مربع كحل'),
 dict(slug='clip-nude', k='nude', rk='rose', men=False, ar=W+' – روز قهوي', fr='Lunettes 2en1 Clip Solaire Polarisé – Vieux Rose', short='روز قهوي',
      f1=('لون روز قهوي', 'إطار عريض بلون روز قهوي كيتدرج للشفاف، لون دافي و أنثوي.'),
      f2=('كليب قهوي متدرج', 'كليب ديال الشمس بعدسات قهوية متدرجة، لوك ناعم تحت الشمس.'),
      clip='روز قهوي، عدسات قهوية متدرجة', frame='إطار عريض روز قهوي متدرج للشفاف'),
 dict(slug='clip-bleu-homme', k='hbleu', rk='black', men=True, ar=H+' – زرقة', fr='Lunettes Homme 2en1 Clip Solaire Polarisé – Bleu', short='زرقة',
      f1=('زرق مخطط', 'إطار زرق غامق بخطوط، ستيل رجالي مختلف.'),
      f2=('كليب كحل', 'كليب ديال الشمس كحل، كيحمي عينيك فالطريق و تحت الشمس.'),
      clip='كحل، عدسات كحلة', frame='إطار زرق غامق مخطط'),
 dict(slug='clip-carre-dore', k='sqgold', rk='metal', men=False, ar=W+' – مربعة كحلة و ذهبية', fr='Lunettes 2en1 Clip Solaire Polarisé – Carré Noir et Doré', short='مربعة كحلة بلمسة ذهبية',
      f1=('كليب مربع كحل', 'كليب ديال الشمس مربع، كحل لامع، كيعطيك ستيل شيك فثانية.'),
      f2=('إطار كحل و ذهبي', 'إطار معدني رقيق كحل بلمسة ذهبية، خفيف على الوجه.'),
      clip='مربع كحل، عدسات رمادية', frame='إطار معدني كحل و ذهبي'),
 dict(slug='clip-ecaille', k='ecaille', rk='brown', men=False, ar=W+' – نمري', fr='Lunettes 2en1 Clip Solaire Polarisé – Écaille', short='نمرية',
      f1=('لون نمري', 'إطار كات آي بلون نمري، قهوي و كحل، لوك راقي و كلاسيك.'),
      f2=('كليب متدرج', 'كليب ديال الشمس بعدسات رمادية متدرجة، كيعطي لوك شيك فالزنقة.'),
      clip='نمري، عدسات رمادية متدرجة', frame='إطار كات آي نمري'),
 dict(slug='clip-sans-cadre-homme', k='hrim', rk='metal', men=True, ar='نظارة رجالية بلا إطار + كليب ديال الشمس', fr='Lunettes Homme 2en1 Sans Monture + Clip Solaire Polarisé', short='بلا إطار',
      f1=('بلا إطار', 'عدسات بلا إطار و ذراعات كحلين، خفيفة بزاف على الوجه.'),
      f2=('كليب رمادي', 'كليب ديال الشمس رمادي متدرج، لوك رجالي أنيق.'),
      clip='رمادي متدرج', frame='بلا إطار، ذراعات كحلين'),
 dict(slug='clip-rose-gold', k='rosegold', rk='rose', men=False, ar=W+' – روز ذهبي', fr='Lunettes 2en1 Clip Solaire Polarisé – Rose Doré Cat-Eye', short='روز ذهبية',
      f1=('كات آي روز ذهبي', 'إطار معدني رقيق بلون روز ذهبي، أنثوي و راقي.'),
      f2=('كليب روز متدرج', 'كليب ديال الشمس بعدسات روز قهوية متدرجة.'),
      clip='روز ذهبي، عدسات متدرجة', frame='إطار معدني رقيق روز ذهبي'),
 dict(slug='clip-ronde-noire', k='ronde', rk='nuit', men=False, ar=W+' – كحلة دايرة', fr='Lunettes 2en1 Clip Solaire Polarisé – Ronde Noire', short='كحلة دايرة',
      f1=('شكل دايري', 'إطار دايري كحل كيتدرج للرمادي، كيليق لبزاف ديال الوجوه.'),
      f2=('كليب كحل متدرج', 'كليب ديال الشمس بعدسات رمادية متدرجة.'),
      clip='كحل، عدسات رمادية متدرجة', frame='إطار دايري كحل و رمادي'),
 dict(slug='clip-beige', k='beige', rk='brown', men=False, ar=W+' – بيج', fr='Lunettes 2en1 Clip Solaire Polarisé – Beige Cat-Eye', short='بيج',
      f1=('كات آي بيج', 'إطار كات آي عريض بلون بيج، و الذراعات فيهم نقشة ذهبية.'),
      f2=('كليب قهوي متدرج', 'كليب ديال الشمس بعدسات قهوية متدرجة، لون دافي كيليق لكل بشرة.'),
      clip='بيج، عدسات قهوية متدرجة', frame='إطار كات آي بيج، ذراعات بنقشة ذهبية'),
 dict(slug='clip-gris', k='gris', rk='nuit', men=False, ar=W+' – رمادي', fr='Lunettes 2en1 Clip Solaire Polarisé – Gris Cat-Eye', short='رمادية',
      f1=('كات آي رمادي', 'كليب ديال الشمس بشكل عين القطة بلون رمادي فاتح.'),
      f2=('إطار معدني رقيق', 'إطار معدني رقيق رمادي بلمسة ذهبية، خفيف على الوجه.'),
      clip='كات آي رمادي، عدسات متدرجة', frame='إطار معدني رمادي بلمسة ذهبية'),
 dict(slug='clip-3en1-homme', k='h3en1', rk='metal', men=True, night=True, ar='نظارة رجالية 3 ف 1 – كليب الشمس + كليب الليل', fr='Lunettes Homme 3en1 Clip Solaire Polarisé + Clip Nuit', short='دايرة كحلة',
      f1=('كليب صفر لليل', 'فالليل كتحط الكليب الصفر و كتسوق مرتاح.'),
      f2=('كليب كحل للشمس', 'كليب ديال الشمس كحل Polarisé للنهار و للطريق.'),
      clip='كحل للنهار + كليب صفر لليل', frame='إطار دايري كحل'),
]
MEN = [  # feminine -> masculine (order matters: longest first)
 ('جربيها قدام الموزع: عجباتك خلصي 199 درهم، ما عجباتكش رديها و ما تخلصي والو', 'جربها قدام الموزع: عجباتك خلص 199 درهم، ما عجباتكش ردها و ما تخلص والو'),
 ('جربيها قبل ما تخلصيها', 'جربها قبل ما تخلصها'), ('جربيها قبل ما تخلصي', 'جربها قبل ما تخلص'),
 ('جربيها و من بعد خلصي', 'جربها و من بعد خلص'), ('ما كتخلصي والو حتى تشوفي', 'ما كتخلص والو حتى تشوف'),
 ('دخلي رقم الهاتف', 'دخل رقم الهاتف'), ('اطلبي دابا', 'طلب دابا'), ('غادي تجربيها بيديك', 'غادي تجربها بيديك'),
 ('كترتاحي عينيك', 'كيرتاحو عينيك'), ('إلا كدوزي سوايع', 'إلا كدوز سوايع'), ('عمري الاستمارة', 'عمر الاستمارة'),
 ('نظارة نسائية 2 ف 1', 'نظارة رجالية 2 ف 1'), ('شوفيها ف الفيديو', 'شوفها ف الفيديو'), ('كتحطيه فوقها', 'كتحطو فوقها'),
 ('وحدة ليك و وحدة لي عزيزة عليك 💝', 'وحدة ليك و وحدة لي عزيز عليك 💝'),
]
FEM_LEFT = ['جربيها', 'تخلصي', 'اطلبي', 'دخلي', 'عمري', 'شوفيها', 'كتحطيه', 'نسائية', 'تقدري']
for m in N:
    m['root'] = ROOTS[m['rk']]
    m['main'] = 'new_%s_main.jpg' % m['k']
    m.update(simg='', sw=0, sh_=0, sl=0, sb=0, sa=0)
    html = T.format(script=SCRIPT, f1t=m['f1'][0], f1p=m['f1'][1], f2t=m['f2'][0], f2p=m['f2'][1], **m)
    html = re.sub(r'<!--SZ-->.*?<!--/SZ-->', '', html, flags=re.S)
    html = re.sub(r'<div class="glass ft"><img src="../img/c2/t_layers.jpg".*?</div></div>\n', '', html)
    html = html.replace('شفافة ضد الضو الزرق، مع حماية UV400', 'شفافة ضد الضو الزرق')
    html = re.sub(r'<tr><td>عدسات الطبيب</td>.*?</tr>\n', '', html)
    html = html.replace('فيديو حقيقي ديال النظارة و الكليب، بلا تعديل.', 'فيديو حقيقي ديال النظارة و الكليب.')
    if m.get('night'):
        html = html.replace('<h2>جوج نظارات ف وحدة</h2>', '<h2>3 نظارات ف وحدة</h2>')
        html = html.replace('و معاها كليب ديال الشمس Polarisé كتحطيه فوقها و كترجع نظارة شمس فثانية.',
                            'و معاها جوج كليبات: كليب كحل ديال الشمس Polarisé للنهار، و كليب صفر لليل.')
        html = html.replace('<td>نظارة بعدسات شفافة + كليب ديال الشمس</td>', '<td>نظارة بعدسات شفافة + كليب ديال الشمس + كليب صفر لليل</td>')
        html = html.replace('نظارة نسائية 2 ف 1', 'نظارة رجالية 3 ف 1')
        html = html.replace('<span>🕶️ نظارة + كليب</span>', '<span>🌙 كليب الليل</span>')
        html = html.replace('<b>تحت الشمس</b><span>كليب Polarisé</span>', '<b>فالليل</b><span>الكليب الصفر</span>')
        html = html.replace('جوج ف وحدة… غير ب 199 درهم', '3 ف وحدة… غير ب 199 درهم')
    if m['men']:
        for a, b in MEN: html = html.replace(a, b)
        left = [w for w in FEM_LEFT if w in html]
        assert not left, (m['slug'], left)
        html = html.replace('💝', '👌')
    open(f"{m['slug']}/index.html", 'w', encoding='utf-8').write(html) if __import__('os').makedirs(m['slug'], exist_ok=True) is None else None
    print('wrote', m['slug'])
