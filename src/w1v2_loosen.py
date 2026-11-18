import sys, glob, os
A = sys.argv[1]
WB = 'background:linear-gradient(180deg,#FFFFFF 20%,#FFE1B0 100%);-webkit-background-clip:text;background-clip:text;color:transparent'
BL = 'background:linear-gradient(180deg,#1E78CC 0%,#1259A6 100%);-webkit-background-clip:text;background-clip:text;color:transparent'
def R(s, a, b):
    assert a in s, a[:80]
    return s.replace(a, b)
E = {
 'SEN': [
  ('<h1 class="T abs z" style="left:90px;top:228px;font-size:112px;font-weight:800">20 menit sehari,<br><span style="'+BL+'">lebih nempel</span><br>dari 3 jam semalam.</h1>',
   '<h1 class="T abs z" style="left:90px;top:226px;font-size:112px;font-weight:800">20 menit sehari,<br><span style="'+BL+'">lebih nempel.</span></h1>\n<p class="sub abs z" style="left:96px;top:486px;width:640px;font-size:30px;color:rgba(255,255,255,.95)">Daripada belajar 3 jam semalam sebelum ujian.</p>')],
 'MIN': [
  ('>Les privat SD &amp; SMP</div>', '>Les privat SD &amp; SMP · di rumah</div>'),
  ('font-size:92px;font-weight:800">Belajar di rumah,<br><span style="'+BL+'">tentornya<br>yang datang.</span></h1>',
   'font-size:100px;font-weight:800">Tentornya<br><span style="'+BL+'">yang datang.</span></h1>'),
  ('left:96px;width:520px;top:560px', 'left:96px;width:520px;top:518px')],
 'RAB': [('top:470px;padding:28px 32px', 'top:490px;padding:28px 32px'), ('left:96px;top:792px;font-size:36px', 'left:96px;top:810px;font-size:36px'), ('right:96px;top:850px;display:flex', 'right:96px;top:866px;display:flex')],
 'SEL-1': [
  ('width:900px;font-size:106px;font-weight:800">5 tanda anak <span class="gtb">butuh bantuan</span> belajar.</h1>',
   'width:900px;font-size:106px;font-weight:800">5 tanda anak<br><span class="gtb">butuh bantuan.</span></h1>'),
  ('top:500px;width:620px">Bukan malas. Kenali tandanya sejak awal, sebelum nilainya ikut turun.</p>', 'top:516px;width:620px">Bukan malas. Kenali tandanya sebelum nilainya ikut turun.</p>'),
  ('right:96px;top:540px;color:#1F7FC4', 'right:96px;top:556px;color:#1F7FC4')],
 'SEL-7': [
  ('width:900px;font-size:72px;font-weight:800">Cari tahu <span style="'+WB+'">penyebabnya</span>, bukan langsung menambah jam belajar.</h1>',
   'width:900px;font-size:92px;font-weight:800">Cari tahu<br><span style="'+WB+'">penyebabnya dulu.</span></h1>'),
  ('top:500px;width:820px;font-size:26px;color:rgba(255,255,255,.9)">Bisa jadi cara belajarnya belum cocok. Tentor Prestama membantu mengenali gaya belajar anak, langsung di rumah.</p>',
   'top:484px;width:760px;font-size:27px;color:rgba(255,255,255,.92)">Bisa jadi caranya yang belum cocok, bukan jam belajarnya yang kurang.</p>')],
 'JUM-1': [
  ('width:900px;font-size:92px;font-weight:800">“Les privat cuma untuk anak yang <span class="gtb">nilainya jelek.</span>”</h1>',
   'width:900px;font-size:88px;font-weight:800">“Les privat cuma<br>buat anak yang<br><span class="gtb">nilainya jelek.</span>”</h1>')],
 'JUM-2': [
  ('width:900px;font-size:66px;font-weight:800">Les privat untuk <span style="'+WB+'">setiap anak</span> yang ingin belajar dengan caranya sendiri.</h1>',
   'width:900px;font-size:88px;font-weight:800">Les privat untuk<br><span style="'+WB+'">setiap anak.</span></h1>'),
  ('left:96px;width:620px;top:500px', 'left:96px;width:620px;top:504px')],
 'SAB-1': [('apa saja yang diuji?</span></h1>', 'apa yang diuji?</span></h1>')],
 'SAB-2': [('top:266px;font-size:100px;font-weight:800;white-space:nowrap', 'top:266px;font-size:92px;font-weight:800;white-space:nowrap'), ('left:96px;right:96px;top:500px', 'left:96px;right:96px;top:504px')],
}
# numbered tanda slides 2-6: smaller number, more air between number / headline / sub
for n in range(2, 7):
    E[f'SEL-{n}'] = [('left:92px;top:200px;display:flex', 'left:92px;top:190px;display:flex'),
                     ('font-size:150px;font-weight:800;letter-spacing:-.06em', 'font-size:128px;font-weight:800;letter-spacing:-.05em'),
                     ('left:90px;top:368px;font-size:80px', 'left:90px;top:352px;font-size:78px'),
                     ('left:96px;top:540px;width:640px;font-size:27px', 'left:96px;top:548px;width:640px;font-size:27px'),
                     ('right:96px;top:546px;color:#1F7FC4', 'right:96px;top:552px;color:#1F7FC4')]
E['SEL-3'] += [('<span class="gtb">Menghindari</span><br>pelajaran tertentu', '<span class="gtb">Menghindari</span><br>mapel tertentu')]
E['SEL-4'] += [('Sering terjadi setelah naik kelas atau masuk materi baru.', 'Sering muncul saat naik kelas atau ganti materi.')]
E['SEL-6'] += [('Mudah <span class="gtb">frustrasi</span><br>saat belajar', 'Gampang<br><span class="gtb">frustrasi</span>')]
for k, eds in E.items():
    f = f'{A}/W1V2-{k}.dc.html'; s = open(f).read()
    s = R(s, ".T{font-family:'Inter Tight',sans-serif;letter-spacing:-.045em;line-height:.95}", ".T{font-family:'Inter Tight',sans-serif;letter-spacing:0;line-height:1.05}")
    for a, b in eds: s = R(s, a, b)
    open(f, 'w').write(s)
# SAB-3 gets only the global type change
f = f'{A}/W1V2-SAB-3.dc.html'; s = open(f).read()
s = R(s, ".T{font-family:'Inter Tight',sans-serif;letter-spacing:-.045em;line-height:.95}", ".T{font-family:'Inter Tight',sans-serif;letter-spacing:0;line-height:1.05}")
open(f, 'w').write(s); print('ok')
