(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const yol = (S, d, dolgu, cizgi, w = 1.8, ekstra = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ekstra}"/>`;
  const karar = (S, cx, cy, hw, hh, yazi, acik) =>
    yol(S, `M${cx - hw} ${cy}L${cx} ${cy - hh}L${cx + hw} ${cy}L${cx} ${cy + hh}Z`, acik ? 'accent-soft' : 'paper', acik ? 'accent' : 'muted', acik ? 2.4 : 1.6)
    + S.t(cx, cy + 5 - ((yazi.length - 1) * 16) / 2, yazi, { a: 'middle', c: 'b k', lh: 16 });
  const eylem = (S, x, y, w, h, yazi, ren, acik, lh = 16) =>
    S.kutu(x, y, w, h, { yazi, yc: 'k', lh, renk: acik ? ren : 'line', dolgu: acik ? ren + '-soft' : 'paper', w: acik ? 2.2 : 1.4 });
  const dal = (S, pts, acik, ren = 'accent') => S.ok(pts, { renk: acik ? ren : 'muted', w: acik ? 3 : 1.4, soluk: false });
  // Her iki kadranda bir tur aynı süreyi gösterir.
  function saat(S, x, y, ad, dk, esik, renk, aktif) {
    const aci = v => v * 15;
    const ton = dk > esik ? 'crit' : renk;
    let g = `<g transform="translate(${x} ${y})">`
      + S.t(0, -109, ad, { a:'middle', c:'b' })
      + S.kutu(-7,-89,14,15,{r:2,renk:'muted'})
      + S.kutu(-13,-95,26,9,{r:3,renk:'muted',dolgu:'line'})
      + S.daire(0,0,78,{renk:'muted',dolgu:'line'})
      + S.daire(0,0,73,{renk:'paper',w:3});
    const yay = (r, v, c, w) => `<circle r="${r}" transform="rotate(-90)" stroke-dasharray="${v*Math.PI*r/12} ${2*Math.PI*r}" style="fill:none;stroke:${S.renk(c)};stroke-width:${w}"/>`;
    g += yay(64,24,'line',9) + yay(64,esik,renk+'-soft',9);
    for (let k=0;k<24;k++) {
      g += `<g transform="rotate(${aci(k)})">` + S.cizgi([ [0,-70],[0,k%3 ? -66 : -60] ],{renk:'muted',w:1.4}) + '</g>';
    }
    g += yay(53,dk,ton,6)
      + `<g transform="rotate(${aci(esik)})">` + yol(S,'M-6 -76 H6 L0 -60 Z',renk,renk) + '</g>'
      + `<g transform="rotate(${aci(dk)})">` + yol(S,'M-3 10 L0 -56 L3 10 Z',ton,ton) + '</g>'
      + S.daire(0,0,5,{renk:ton,w:3})
      + S.t(0,102,aktif ? dk.toFixed(1).replace('.',',')+' dk' : 'Bekliyor',{a:'middle',c:'b',renk:ton})
      + S.t(0,124,'Eşik  '+esik+' dk',{a:'middle',c:'b k',renk});
    return g+'</g>';
  }

  VIZ.kl18c_secim = (el) => SEKIL.sahne(el, {
    baslik:'İndüksiyondan ve uterus insizyonundan doğuma kadar geçen süre',
    vb:[640,335], vbDar:[360,333], hareket:true, sure:9,
    secenek:{id:'teknik',ad:'Anestezi',liste:[{d:'ga',ad:'Genel'},{d:'rej',ad:'Rejyonal'}]},
    param:[
      {id:'once',ad:'İndüksiyon → insizyon',min:1,max:14,adim:1,deger:6,birim:'dk'},
      {id:'ins',ad:'İnsizyon → doğum',min:0.5,max:8,adim:0.5,deger:2,birim:'dk'}
    ],
    ciz:(S,t,p)=>{
      const ga=p.teknik==='ga', bas=ga?p.once:0, son=bas+p.ins;
      const dk=son*Math.min(1,t/6), w=S.w, orta=w/2;
      const x=v=>34+(w-68)*v/son;
      let g=ga?saat(S,w/4,135,'İndüksiyon',dk,10,'basic',true):'';
      g+=saat(S,ga?w*0.75:orta,135,S.dar?'Uterus kesisi':'Uterus insizyonu',Math.max(0,dk-bas),3,'clin',dk>=bas);
      if(ga) g+=S.cizgi([ [34,284],[x(bas),284] ],{renk:'basic',w:7});
      return g+S.cizgi([ [x(bas),284],[w-34,284] ],{renk:'clin',w:7})
        +S.daire(x(bas),284,5,{renk:'clin'})
        +S.daire(x(dk),284,8,{renk:'ink',w:3})
        +S.t(orta,317,dk>=son?'Doğum':dk<bas?'İnsizyon öncesi':'İnsizyon sonrası',{a:'middle',c:'b'});
    },
    metin:p=>{
      const n=p.once+p.ins, fmt=v=>String(v).replace('.',',');
      el.querySelector('[data-k="once"]').closest("label").hidden=p.teknik==='rej';
      const a=p.teknik==='rej'?'Rejyonal anestezide fetal ilaç maruziyeti daha azdır [[K7 s. 1625]]. ':
        '<b>İndüksiyondan doğuma '+fmt(n)+' dk.</b> '+(n<=10?'İlk 10 dakika içinde ilaç kaynaklı fetal depresyon çoğunlukla klinik açıdan önemsizdir':'Süre 10 dakikayı aşıyor. Kaynak bu aralık için risk oranı vermiyor')+' [[K7 s. 1626]]. ';
      return a+'<b>İnsizyondan doğuma '+fmt(p.ins)+' dk.</b> '+(p.ins>3?'Bu süre 3 dakikayı aşıyor. Her iki teknikte de bu grupta Apgar skorları ve pH daha düşüktür':'Bu süre, daha düşük Apgar skorları ve pH ile ilişkilendirilen 3 dakika sınırını aşmıyor')+' [[K7 s. 1626]].';
    }
  });

  VIZ.kl18c_lud = (el) => SEKIL.cizim(el, {
    baslik: 'Sezaryende sol uterin yer değiştirme (LUD) ve aortokaval dekompresyon',
    giris: 'Sağ kalça altına konulan kamanın uterusu sola kaydırarak damar basısını nasıl kaldırdığını incelemek için numaralı noktalara dokunun [[K7 s. 1626, 1633]].',
    gorunumler: [
      {
        ad: 'Şematik aksiyal kesit',
        resim: 'img/klinik/18c-lud.webp',
        en: 1024,
        boy: 765,
        noktalar: [
          { x: 180, y: 560, ad: 'Sağ kalça altı kama', metin: 'Hastanın sağ kalçası altına yerleştirilen kama gövdeyi sola eğerek sol uterin yer değiştirme (LUD) sağlar [[K7 s. 1626, 1633]].' },
          { x: 429, y: 443, ad: 'Vena kava inferior (dekomprese)', metin: 'Sırtüstü gebede uterus sola deplase edilir; sağ kalça kaması bunu sağlar [[K7 s. 1626, 1633]]. Kesit şematiktir [[K7 s. 1626, 1633]].' },
          { x: 649, y: 511, ad: 'Abdominal aort', metin: 'Aort omurganın önünde ve hafif solunda yer alır (şematik kesit); aortokaval basıyı azaltmak için uterus sola kaydırılır [[K7 s. 1626, 1633]].' },
          { x: 610, y: 300, ad: 'Sola yer değiştirmiş gebe uterus', metin: 'Spinal enjeksiyondan sonra sırtüstü pozisyonda sola deplase edilir ve %40–50 ek oksijen verilmelidir [[K7 s. 1626]].' },
          { x: 520, y: 471, ad: 'Lomber vertebra korpusu', metin: 'Büyük damarlar lomber vertebra korpusunun önünde yer alır; kama ile pelvis sağdan yükselir (şematik kesit) [[K7 s. 1633]].' },
          { x: 830, y: 675, ad: 'Ameliyat masası düzeyi', metin: 'Rejyonal anestezide hafif Trendelenburg T4 duyu düzeyine ulaşmayı kolaylaştırabilir; aşırı Trendelenburg gaz değişimini bozabilir [[K7 s. 1626]].' }
        ]
      }
    ]
  });

  VIZ.kl18c_hava_res = (el) => SEKIL.cizim(el, {
    baslik: 'Obez gebede düz sırtüstü ve rampa pozisyonları',
    giris: 'Üst paneldeki çene-boyun ilişkisini, alt panelde omuzlar desteklendiğinde oluşan pozisyonla karşılaştırın [[K7 s. 1629–1630]].',
    gorunumler: [{
      ad: 'Yandan karşılaştırma', resim: 'img/klinik/18c-rampa.webp', en: 1024, boy: 768,
      noktalar: [
        { x: 128, y: 102, ad: 'Baş · düz', metin: 'Düz sırtüstü yatış baş ekstansiyonunu kısıtlayabilir [[K7 s. 1630]].' },
        { x: 202, y: 208, ad: 'Atlanto-oksipital bölge · düz', metin: 'Kafa tabanındaki bu eklemde ekstansiyon sınırlı kalabilir [[K7 s. 1629–1630]].' },
        { x: 357, y: 313, ad: 'Omuz altında düz masa', metin: 'Üst panelde omzu yükselten ek destek yoktur [[K7 s. 1630]].' },
        { x: 265, y: 180, ad: 'Boyun · düz', metin: 'Kısa boyun zor entübasyonu öngördüren bulgulardandır [[K7 s. 1629]].' },
        { x: 791, y: 108, ad: 'Gebe karın · düz', metin: 'Karın konturu iki pozisyonda da görülebilir. Karşılaştırılan değişken baş ve boynun konumudur [[K7 s. 1629–1630]].' },
        { x: 124, y: 430, ad: 'Baş · rampa', metin: 'Omuzlar yükseldiğinde baş daha kolay ekstansiyona gelir [[K7 s. 1630]].' },
        { x: 193, y: 508, ad: 'Atlanto-oksipital bölge · rampa', metin: 'Çenenin yükselmesi kafa tabanındaki ekstansiyonu gösterir [[K7 s. 1630]].' },
        { x: 289, y: 660, ad: 'Omuz altı destek', metin: 'Eğimli destek omuzları yükseltir [[K7 s. 1630]].' },
        { x: 271, y: 488, ad: 'Boyun · rampa', metin: 'Servikal omurga hafif fleksiyondayken baş ekstansiyona gelir [[K7 s. 1629–1630]].' },
        { x: 723, y: 548, ad: 'Gebe karın · rampa', metin: 'Karın düzeyinde destek yoktur. Rampa üst gövdeyi yükseltir [[K7 s. 1630]].' }
      ]
    }]
  });

  VIZ.kl18c_alg_res = (el) => SEKIL.cizim(el, {
    baslik: 'Obstetrik zor hava yolu arabası',
    giris: 'Zor hava yolu için hazır bulundurulan araçları inceleyin [[K7 s. 1629–1631]].',
    gorunumler: [{
      ad: 'Araba üzerindeki donanım', resim: 'img/klinik/18c-havayolu-arabasi.webp', en: 1024, boy: 768,
      noktalar: [
        { x: 277, y: 91, ad: 'Videolaringoskop', metin: 'Ekranlı laringoskop zor entübasyon için hazır tutulur [[K7 s. 1629–1630]].' },
        { x: 478, y: 145, ad: 'Kısa saplı laringoskop', metin: 'Büyük memeler uzun sapın hareketini kısıtlayabilir. Kısa sap ve farklı bleydler hazır tutulur [[K7 s. 1629]].' },
        { x: 260, y: 248, ad: 'Stileli 6 mm tüp', metin: 'En az bir yedek 6 mm endotrakeal tüp stilesi takılı olarak hazırlanır [[K7 s. 1629]].' },
        { x: 480, y: 268, ad: 'Magill pensi', metin: 'Nazal entübasyonda tüpü yönlendirmeye yardımcı olur [[K7 s. 1629]].' },
        { x: 603, y: 278, ad: 'Laringeal maske (LMA)', metin: 'Başarısız entübasyonda ventilasyon için kullanılabilir [[K7 s. 1631]].' },
        { x: 741, y: 285, ad: 'Entübasyon LMA’sı', metin: 'Bu laringeal maske entübasyon için tasarlanmıştır [[K7 s. 1629]].' },
        { x: 194, y: 352, ad: 'Fiberoptik bronkoskop', metin: 'Zor hava yolu öngörüldüğünde uyanık fiberoptik entübasyon düşünülebilir [[K7 s. 1630]].' },
        { x: 460, y: 341, ad: 'Transtrakeal jet ventilasyon seti', metin: 'Zor hava yolu donanımı transtrakeal jet ventilasyona olanak sağlamalıdır [[K7 s. 1630]].' },
        { x: 669, y: 367, ad: 'Özofagotrakeal Combitube', metin: 'Gerektiğinde hemen erişilebilir bulundurulabilecek hava yolu aracıdır [[K7 s. 1629–1630]].' },
        { x: 640, y: 455, ad: 'Krikotirotomi seti', metin: 'Ventilasyon sağlanamadığında cerrahi hava yolu gerekebilir [[K7 s. 1631]].' }
      ]
    }]
  });

  VIZ.kl18c_hava = (el) => SEKIL.sahne(el,{
    baslik:'Çene ile göğüs arasındaki mesafe ve omuz desteği',
    vb:[640,465],vbDar:[360,279],
    secenek:{id:'konum',ad:'Pozisyon',liste:[{d:'r',ad:'Rampa'},{d:'d',ad:'Düz sırtüstü'}]},
    ciz:(S,t,p)=>{
      const r=p.konum==='r', k=S.w/640, y=r?334:0;
      const boy=r?420:334;
      const nokta=(x,b,u,v,ad)=>S.cizgi([ [x,b],[u,v] ],{renk:'paper',w:5}) + S.cizgi([ [x,b],[u,v] ],{renk:'ink',w:2})
        +S.daire(x,b,5,{renk:'ink',dolgu:'paper'})
        +S.kutu(u-32,v-25,64,23,{dolgu:'paper',renk:'paper'})+S.t(u,v-8,ad,{a:'middle',c:'b'});
      return `<svg width="${S.w}" height="${boy*k}" viewBox="0 ${y} 640 ${boy}" overflow="hidden"><image href="img/klinik/18c-rampa.webp" width="1024" height="768"/></svg>`
        +nokta((r?310:325)*k,(r?65:109)*k,S.w*.65,34,'Çene')
        +(r?nokta(272*k,352*k,98*k,401*k,'Kama'):'')
        +S.t(S.w/2,boy*k+29,r?'Omuz desteğiyle baş ekstansiyonu':'Göğse yakın çene',{a:'middle',c:'b',renk:r?'basic':'clin'});
    },
    metin:p=>p.konum==='r'?'Omuzlar yükselince boyun hafifçe öne bükülür. Başın atlanto-oksipital eklemde geriye açılması entübasyonu kolaylaştırır [[K7 s. 1630]].':'Kısa boyunlu obez gebede düz yatış başın geriye açılmasını sınırlayabilir [[K7 s. 1629–1630]].'
  });

  /* ---------- 4) Başarısız entübasyon algoritması (Şekil 41–3 mantığı) ---------- */
  VIZ.kl18c_alg = (el) => SEKIL.adim(el, {
    baslik: 'Obstetrik başarısız entübasyon algoritması',
    vb: [640, 340],
    vbDar: [360, 370],
    oto: false,
    ortak: (S, i) => {
      const d = S.dar;
      const yol0 = i <= 1; // ventilasyon yeterli dalı
      const etk = (x, y, a, ak) => S.t(x, y, a, { c: 'b k', renk: ak ? 'accent' : 'muted', a: 'middle' });
      if (!d) {
        return eylem(S, 150, 6, 340, 44, ['Başarısız entübasyon:', 'krikoid bası + maske veya LMA ile ventilasyon'], 'warn', true)
          + dal(S, [ [320, 50], [320, 74] ], true)
          + karar(S, 320, 110, 124, 36, ['Ventilasyon','yeterli mi?'], true)
          + dal(S, [ [196, 110], [165, 110], [165, 158] ], yol0, 'ok') + etk(180, 102, 'Evet', yol0)
          + karar(S, 165, 194, 120, 36, ['Fetal distres', 'var mı?'], yol0)
          + dal(S, [ [45, 194], [45, 266] ], i === 0, 'basic') + etk(75, 236, 'Hayır', i === 0)
          + dal(S, [ [285, 194], [285, 266] ], i === 1, 'crit') + etk(312, 236, 'Evet', i === 1)
          + eylem(S, 2, 266, 166, 56, ['Uyandır', 'Uyanık entübasyon'], 'basic', i === 0)
          + eylem(S, 174, 266, 166, 56, ['O₂ + volatil ajan','Doğumu başlat'], 'crit', i === 1)
          + dal(S, [ [444,110],[510,110],[510,178] ], i===2,'crit') + etk(486,100,'Hayır',i===2)
          + eylem(S,392,178,236,72,['Jet ventilasyon veya','acil krikotirotomi','ya da trakeostomi'],'crit',i===2);
      }
      return eylem(S, 2, 4, 236, 44, ['Başarısız entübasyon:', 'krikoid bası + maske/LMA'], 'warn', true)
        + dal(S, [ [120, 48], [120, 70] ], true)
        + karar(S, 120, 106, 100, 36, ['Ventilasyon','yeterli mi?'], true)
        + dal(S, [ [120, 142], [120, 176] ], yol0, 'ok') + etk(146, 164, 'Evet', yol0)
        + karar(S, 120, 212, 100, 36, ['Fetal distres', 'var mı?'], yol0)
        + dal(S, [ [20, 212], [20, 292] ], i === 0, 'basic') + etk(46, 262, 'Hayır', i === 0)
        + dal(S, [ [220, 212], [220, 292] ], i === 1, 'crit') + etk(196, 262, 'Evet', i === 1)
        + eylem(S, 2, 292, 176, 64, ['Uyandır','Uyanık entübasyon'], 'basic', i === 0)
        + eylem(S, 184, 292, 174, 64, ['O₂ + volatil ajan','Doğumu başlat'], 'crit', i === 1)
        + dal(S, [ [220,106],[291,106],[291,138] ], i===2,'crit') + etk(258,96,'Hayır',i===2)
        + eylem(S,228,138,130,124,['Jet ventilasyon','veya acil','krikotirotomi','ya da','trakeostomi'],'crit',i===2,19);
    },
    adimlar: [
      { ad: 'Yeterli ventilasyon, distres yok', metin: 'Ventilasyon yeterli ve fetal distres yoksa hasta uyandırılır. Topikal ya da rejyonal lokal anestezi altında uyanık entübasyona geçilir [[K7 s. 1631]].' },
      { ad: 'Yeterli ventilasyon, distres var', metin: 'Ventilasyon yeterli ama fetal distres varsa doğum başlatılır: oksijenle güçlü volatil ajan (en az solunum baskılayan sevofluran olabilir), doğumdan sonra N2O eklenerek volatil azaltılır; Fastrach (entübasyon LMA) hazır bulundurulacak gereçler arasındadır [[K7 s. 1629–1631]].' },
      { ad: 'Ventilasyon yetersiz', metin: 'Maske ya da LMA ile ventilasyon da sağlanamıyorsa transtrakeal jet ventilasyon ya da hemen krikotirotomi / trakeostomi gerekir [[K7 s. 1631]]; Combitube hazır tutulacak gereçlerdendir [[K7 s. 1630]]. ' }
    ]
  });

  /* ---------- 5) 10 adımlık GA: anestezi kaydı çizelgesi ---------- */
  VIZ.kl18c_rsi = (el) => SEKIL.sahne(el, {
    baslik:'Genel anestezi kaydı, doğum ve atoniye göre ajan düzeyleri',
    vb:[640,345],vbDar:[360,362],
    secenek:{id:'atoni',ad:'Uterus',liste:[{d:'yok',ad:'Normal kasılıyor'},{d:'var',ad:'Atoni'}]},
    param:[{id:'faz',ad:'Aşama',min:1,max:6,adim:1,deger:4,birim:'/6'}],
    ciz:(S,t,p)=>{
      const at=p.atoni==='var', w=S.w, a=p.faz-1;
      const ad=['Hazırlık','RSI','İdame','Doğum sonrası','Tonus','Çıkış'];
      const x=i=>w*(i+.5)/6;
      const met=(u,v,b,c='ink')=>S.t(u,v,b,{a:'middle',c:'b k',renk:c});
      let g=S.cizgi([ [x(0),22],[x(5),22] ],{renk:'line',w:4});
      ad.forEach((z,i)=>{
        g+=S.daire(x(i),22,7,{dolgu:i===a?'accent':'paper',renk:i===a?'accent':'muted',w:3})
          +met(x(i),51,i===3 && S.dar?['Doğum','sonrası']:z,i===a?'accent':'muted');
      });
      // Ayrı birimler, ayrı ölçekler. Boş alanlar sıfır ölçümü değildir.
      const merkez=i=>w*(i+.5)/3;
      const seri=(i,y,v,etiket,renk)=>{
        const u=merkez(i), h=v*53;
        return S.kutu(u-w/10,y-h,w/5,Math.max(1,h),{r:3,dolgu:renk+'-soft',renk,w:2})
          +met(u,y-h-8,etiket,renk);
      };
      if(a>=2 && a<=4) g+=`<rect x="${(a-2)*w/3}" y="79" width="${w/3}" height="261" rx="9" style="fill:${S.renk('accent-soft')};opacity:.55"/>`;
      return g+met(merkez(0),104,'Doğuma dek')+met(merkez(1),104,'Doğum sonrası')+met(merkez(2),104,at?'Atoni':'İyi tonus')
        +S.cizgi([ [8,199],[w-8,199] ],{renk:'line'})
        +seri(0,199,1,'≤1 MAC','clin')+seri(1,199,.75,'0,75 MAC','clin')
        +(at?seri(2,199,0,'Kes','crit'):met(merkez(2),171,['Ek adım','yok'],'muted'))
        +met(w/2,221,'Volatil ajan','clin')
        +seri(1,306,.7,'≤%70','basic')
        +S.cizgi([ [8,307],[w-8,307] ],{renk:'line'})
        +met(w/2,331,'N₂O eklenebilir','basic');
    },
    metin: (p) => {
      const a = +p.faz, atoni = p.atoni === 'var';
      const m = [
        'Hasta sırtüstü, sağ kalça altında kamayla sola yer değiştirmiş; indüksiyondan 30–45 dk önce 30 mL 0,3 M sodyum sitrat verilmiş olmalı, monitör bağlanırken 3–5 dk %100 O2 ile denitrojenasyon yapılır ve cerrahi alan örtülür [[K7 s. 1629, 1633]].',
        'Cerrahlar hazır olunca krikoid basıyla propofol 2 mg/kg (hipovolemide ketamin 1–2 mg/kg) + süksinilkolin 1,5 mg/kg verilir; tüp doğrulanmadan cerrahi başlamaz ve PaCO2 <25 mm Hg olacak kadar hiperventilasyondan kaçınılır [[K7 s. 1633]].',
        'Bebek doğana dek %50 hava / O2 ile en çok 1 MAC volatil ajan; orta etkili gevşetici (magnezyum alanlarda blok uzayabilir) kullanılır [[K7 s. 1633]].',
        'Doğumdan sonra %70\'e dek N2O eklenir, volatil 0,75 MAC\'e iner (amneziyi korur, uterus kasılmasını bozmaz). Düşük riskli elektif olguda 1 dk içinde yavaş 0,3–1 IU oksitosin bolusu, ardından 4 saat 5–10 IU/sa infüzyon verilir [[K7 s. 1633]].',
        atoni
          ? 'Uterus kolay kasılmazsa opioid verilir ve halojenli ajan kesilir; metilergonovin 0,2 mg (100 mL SF içinde 10 dk) ya da 15-metil PGF2α 0,25 mg IM eklenebilir [[K7 s. 1633–1634]].'
          : 'Uterus iyi kasılıyorsa bu basamak atlanır; kasılmazsa opioid verilip halojenli ajan kesilir, metilergonovin ya da 15-metil PGF2α eklenir [[K7 s. 1633–1634]]. ',
        'Uyanmadan önce orogastrik tüple mide aspire edilir; gevşetici tamamen geri döndürülür, tüp çıkarılır ve hasta tam uyanıkken ekstübe edilir [[K7 s. 1634]].'
      ];
      return `<b>Aşama ${a}.</b> Şematik kayıtta boş alanlar ölçüm göstermez [[K7 s. 1633–1634]]. ${m[a - 1]}`;
    }
  });

  /* ---------- 6) Acil sezaryen karar ağacı ---------- */
  VIZ.kl18c_acil = (el) => SEKIL.adim(el, {
    baslik: 'Acil sezaryen: gerçek acil mi, ek süre var mı?',
    vb: [640, 344],
    vbDar: [360, 348],
    oto: false,
    ortak: (S, i) => {
      const d = S.dar;
      const GA = i === 0 || i === 2, RJ = i === 1;
      const etk = (x, y, a, ak) => S.t(x, y, a, { c: 'b k', renk: ak ? 'accent' : 'muted', a: 'middle' });
      if (!d) {
        return eylem(S, 130, 6, 380, 38, ['Acil sezaryen: obstetrisyenle anlık iletişim'], 'warn', true)
          + dal(S, [ [320, 44], [320, 62] ], true)
          + karar(S, 320, 98, 132, 36, ['Acil risk','var mı?'], true)
          + dal(S, [ [452, 98], [536, 98], [536, 150] ], i === 0, 'crit') + etk(494, 90, 'Evet', i === 0)
          + dal(S, [ [188, 98], [150, 98], [150, 132] ], i !== 0, 'accent') + etk(168, 90, 'Hayır', i !== 0)
          + karar(S, 150, 170, 128, 38, ['Ek süre','var mı?'], i !== 0)
          + dal(S, [ [150, 208], [150, 252] ], RJ, 'ok') + etk(172, 236, 'Evet', RJ)
          + dal(S, [ [278, 170], [370, 170], [370, 196], [436, 196] ], i === 2, 'crit') + etk(322, 162, 'Hayır', i === 2)
          + eylem(S,436,150,200,92,['Hızlı genel anestezi','(RSI)'],'crit',GA)
          + eylem(S,2,252,300,64,['Rejyonal anesteziyi değerlendir','Epidural veya spinal'],'ok',RJ);
      }
      return eylem(S, 10, 4, 340, 44, ['Acil sezaryen:', 'obstetrisyenle anlık iletişim'], 'warn', true)
        + dal(S, [ [110, 48], [110, 64] ], true)
        + karar(S, 110, 100, 104, 36, ['Acil risk','var mı?'], true)
        + dal(S, [ [214, 100], [232, 100] ], i === 0, 'crit') + etk(200, 88, 'Evet', i === 0)
        + eylem(S,232,60,126,128,['Hızlı genel','anestezi','(RSI)'],'crit',GA,19)
        + dal(S, [ [110, 136], [110, 170] ], i !== 0, 'accent') + etk(134, 158, 'Hayır', i !== 0)
        + karar(S, 110, 206, 104, 36, ['Ek süre', 'var mı?'], i !== 0)
        + dal(S, [ [214, 206], [290, 206], [290, 190] ], i === 2, 'crit') + etk(252, 226, 'Hayır', i === 2)
        + dal(S, [ [110, 242], [110, 276] ], RJ, 'ok') + etk(134, 266, 'Evet', RJ)
        + eylem(S,4,276,352,58,['Rejyonal anesteziyi değerlendir','Epidural veya spinal'],'ok',RJ,19);
    },
    adimlar: [
      { ad: 'Gerçek acil', metin: 'Anne, fetüs ya da ikisi hemen tehlikedeyse (masif kanama, kord prolapsusu, şiddetli fetal distres) genel anestezi seçilir: monitör bağlanırken 4 maksimal soluk %100 O2, hipotansif/hipovolemik hastada propofol yerine ketamin 1 mg/kg; videolaringoskop ve alternatif hava yolu gereçleri hazır tutulur [[K7 s. 1634]].' },
      { ad: 'Süre var: rejyonal', metin: 'Hemen doğum şart değilse ve ameliyathanede izlem ek süre olduğunu gösteriyorsa epidural (%3 kloroprokain ya da alkalileştirilmiş %2 lidokain) veya spinal uygun olabilir; zor hava yolu ya da yüksek aspirasyon riskinde özellikle savunulur, ağır hipovolemi/hipotansiyonda sorunlu olabilir [[K7 s. 1634–1635]].' },
      { ad: 'Süre yok: GA', metin: 'Fetal kalp hızı örüntülerinin yalancı pozitifliği yüksektir; skalp pH ya da fetal nabız oksimetrisi ve ameliyathanede sürdürülen izlem gereksiz genel anesteziyi azaltabilir, ancak ek süre yoksa hızlı GA uygulanır [[K7 s. 1634–1635]].' }
    ]
  });
})();
