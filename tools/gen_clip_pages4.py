# (copy for the 6 single videos uploaded later on Dec 20) Builds the new 2-in-1 / 3-in-1 pages from the Dec 20 videos, one page per model,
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
 dict(slug='clip-rose-poudre', k='rosepoudre', rk='rose', men=False, ar=W+' – روز فاتح', fr='Lunettes 2en1 Clip Solaire Polarisé – Rose Poudré', short='روز فاتحة',
      f1=('كليب روز فاتح', 'كليب ديال الشمس بلون روز فاتح و الحاشية التحتانية نمري، بعدسات قهوية متدرجة.'),
      f2=('إطار معدني رقيق', 'نظارة بإطار معدني رقيق بلون روز، خفيف على الوجه.'),
      clip='روز فاتح بلمسة نمري، عدسات قهوية متدرجة', frame='إطار معدني رقيق روز'),
 dict(slug='clip-gris-epais', k='grisep', rk='black', men=False, ar=W+' – رمادي عريض', fr='Lunettes 2en1 Clip Solaire Polarisé – Gris Épais Cat-Eye', short='رمادية عريضة',
      f1=('كات آي رمادي عريض', 'إطار كات آي عريض بلون رمادي غامق، و الذراعات فيهم نقشة ذهبية.'),
      f2=('كليب رمادي متدرج', 'كليب ديال الشمس بعدسات رمادية متدرجة، ستيل راقي فالزنقة.'),
      clip='رمادي، عدسات رمادية متدرجة', frame='إطار كات آي عريض رمادي، ذراعات بنقشة ذهبية'),
 dict(slug='clip-noir-rose', k='noirrose', rk='nuit', men=False, ar=W+' – كحلة و روز', fr='Lunettes 2en1 Clip Solaire Polarisé – Noir et Rose Cat-Eye', short='كحلة بلمسة روز',
      f1=('كليب كحل بلمسة روز', 'كليب ديال الشمس كات آي كحل بحاشية روز، بعدسات متدرجة.'),
      f2=('إطار معدني رقيق', 'إطار معدني رقيق كحل و ذهبي، خفيف على الوجه.'),
      clip='كات آي كحل بلمسة روز، عدسات متدرجة', frame='إطار معدني رقيق كحل و ذهبي'),
 dict(slug='clip-rose-zigzag', k='rosezig', rk='rose', men=False, ar=W+' – روز و كحل', fr='Lunettes 2en1 Clip Solaire Polarisé – Rose Clip Noir', short='روز بكليب كحل',
      f1=('إطار روز', 'إطار معدني رقيق بلون روز، و الذراعات فيهم شكل زيگزاگ.'),
      f2=('كليب كحل', 'كليب ديال الشمس كحل بعدسات متدرجة، كيعطي لوك شيك فثانية.'),
      clip='كحل، عدسات متدرجة', frame='إطار معدني رقيق روز'),
 dict(slug='clip-noir-ecaille', k='noirecaille', rk='metal', men=False, ar=W+' – كحلة و نمرية', fr='Lunettes 2en1 Clip Solaire Polarisé – Noir Écaille Cat-Eye', short='كحلة بلمسة نمري',
      f1=('كليب كحل و نمري', 'كليب ديال الشمس كات آي، كحل من الفوق و نمري من التحت.'),
      f2=('إطار كحل و ذهبي', 'إطار معدني رقيق كحل بلمسة ذهبية، خفيف على الوجه.'),
      clip='كات آي كحل و نمري، عدسات رمادية متدرجة', frame='إطار معدني كحل و ذهبي'),
 dict(slug='clip-leopard', k='leopard', rk='nuit', men=False, ar=W+' – نمري رمادي', fr='Lunettes 2en1 Clip Solaire Polarisé – Léopard Gris', short='نمرية رمادية',
      f1=('نقشة نمري رمادي', 'إطار دايري بنقشة نمري رمادي و أبيض، لوك مختلف و راقي.'),
      f2=('كليب متدرج', 'كليب ديال الشمس بعدسات قهوية متدرجة، لوك ناعم تحت الشمس.'),
      clip='نمري رمادي، عدسات قهوية متدرجة', frame='إطار دايري نمري رمادي'),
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
