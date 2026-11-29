(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortala = { a: 'middle', c: 'b' };
  const sayi = n => String(n).replace('.', ',');
  function secim(el, ad, baslik, dugmeler, yukseklik, ciz) {
    return SEKIL.sahne(el, {
      baslik, vb: [560, yukseklik], vbDar: [350, yukseklik],
      secenek: { id: 'secim', ad: baslik, liste: dugmeler.map((ad, i) => ({ ad, d: String(i) })) },
      ciz: (S, t, p) => ciz(S, Number(p.secim)),
      metin: p => YB01A_OKUMA[ad][Number(p.secim)],
    });
  }
  function zincir(S, satirlar) {
    const w = Math.min(340, S.w - 24), x = (S.w - w) / 2;
    return satirlar.map((ad, i) => {
      const y = 10 + i * 68;
      return (i ? S.ok([ [S.w/2, y-24], [S.w/2, y-2] ], { renk: 'muted' }) : '') +
        S.kutu(x,y,w,42,{ yazi: ad, dolgu: i ? 'basic-soft' : 'accent-soft' });
    }).join('');
  }
  function cubuk(S, y, ad, deger, enBuyuk, birim, renk) {
    const w = S.w - 32;
    return S.t(16, y, ad, { c: 'b' }) + S.t(S.w-16, y, sayi(deger)+' '+birim, { a:'end' }) +
      S.kutu(16, y+8, w, 13, { dolgu:'paper', r:3 }) +
      S.kutu(16, y+8, w*deger/enBuyuk, 13, { dolgu:renk, renk, r:3 });
  }
  VIZ.yb01a_uyari = el => secim(el, 'uyari', 'Elektrolit ve klinik risk', ['Sodyum','Potasyum','Kalsiyum','Fosfat','Magnezyum'], 140, (S,i) => zincir(S, [
    ['Hiponatremi','Nörolojik bulgular'], ['Potasyum bozukluğu','Kardiyak bulgu ve kas güçsüzlüğü'],
    ['Semptomatik Ca²⁺ bozukluğu','Acil tedavi'], ['Ağır hipofosfatemi','Solunum kaslarında güçsüzlük'],
    ['Ağır hipermagnezemi','Solunum ve kalp durması'],
  ][i]));
  VIZ.yb01a_tonisite = el => secim(el, 'tonisite', 'Dış sıvı ve hücre hacmi', ['İzotonik','Hipotonik','Hipertonik'], 166, (S,i) => {
    const x=S.w/2, r=[42,60,28][i];
    let svg=S.daire(x,75,r,{ dolgu:'basic-soft', renk:'basic' }) +
      S.t(x,81,'Hücre',ortala) + S.t(x,157,['Hacim korunur','Hücreye su girişi','Hücreden su çıkışı'][i],ortala);
    svg += '<g style="stroke-dasharray:4 5">' + S.daire(x,75,42,{ dolgu:'none',renk:'muted' }) + '</g>';
    if (i) {
      const yol=[ [x-110,75], [x-r-4,75] ];
      svg += S.ok(i===1 ? yol : yol.reverse(),{renk:'accent',w:3});
    }
    return svg;
  });
  VIZ.yb01a_hacim = el => secim(el, 'hacim', '42 litre içinde seçilen alan', ['Hücre içi','İnterstisyum','Plazma'], 150, (S,i) => {
    const litre=[28,10.5,3.5], renk=['basic','accent','clin'];
    let x=12;
    return S.t(S.w/2,26,'Toplam su · 42 L',ortala) + litre.map((n,j)=>{
      const w=(S.w-24)*n/42;
      const alan=S.kutu(x,42,w,45,{r:0,dolgu:renk[j],soluk:i!==j}); x+=w; return alan;
    }).join('') + S.t(S.w/2,119,sayi(litre[i])+' L · toplam sudaki pay %'+[67,25,8][i],ortala);
  });
  VIZ.yb01a_bariyer = el => SEKIL.cizim(el, {
    baslik:'Kapiller duvar ve doku hücresi', giris:'Endotel plazma ile interstisyumu, doku hücresinin zarı ise hücre içini interstisyumdan ayırır. [[K7 s. 2135]] [[K7 s. 2138–2139]]',
    gorunumler:[{ ad:'Duvar kesiti', resim:'img/yogun/01a-kapiller.webp', en:1024, boy:342,
      noktalar:[
        { x:340,y:130,ad:'Plazma',metin:'Damar içindeki sıvıda bulunan albümin, endotel boyunca ozmotik fark oluşturur. [[K7 s. 2138]]' },
        { x:310,y:212,ad:'Endotel hücresi',metin:'Tek sıra endotel hücresi bazal membranla birlikte kapiller duvarı oluşturur. [[K7 s. 2139]]' },
        { x:513,y:213,ad:'Hücreler arası yarık',metin:'Komşu endotel hücreleri arasındaki 6–7 nm genişliğindeki yarık küçük iyonlara geçit verir. [[K7 s. 2139]]' },
        { x:709,y:229,ad:'Bazal membran',metin:'Endotel hücreleri bazal membran üzerinde yer alır, tipik kapiller duvar yaklaşık 0,5 µm kalınlığındadır. [[K7 s. 2139]]' },
        { x:388,y:287,ad:'İnterstisyum',metin:'Endotel ile doku hücresi arasındaki suyun büyük kısmı proteoglikanlarla jel oluşturur. [[K7 s. 2135]] [[K7 s. 2137]]' },
        { x:857,y:282,ad:'Doku hücresi',metin:'Hücre zarını geçemeyen parçacıkların derişim farkı interstisyum ile hücre arasındaki net su hareketini belirler. [[K7 s. 2139]]' },
      ] }],
  });
  VIZ.yb01a_kapiller = el => secim(el, 'kapiller', 'Kapillerde net akış yönü', ['Arteriyel uç','Venöz uç'], 185, (S,i) => {
    const x=S.w/2;
    return S.t(x,26,'Dışa katkılar · '+(i?'10':'30')+' + 5 + 6 mmHg',ortala) +
      S.t(x,56,'İçe katkı · 28 mmHg',ortala) +
      S.kutu(10,80,100,48,{ yazi:'Plazma',dolgu:'clin-soft' }) +
      S.kutu(S.w-123,80,113,48,{ yazi:'Doku',dolgu:'basic-soft' }) +
      S.ok(i ? [ [S.w-129,104],[116,104] ] : [ [116,104],[S.w-129,104] ],{ renk:'accent', w:4 }) +
      S.t(x,163,i?'Net 7 mmHg içe':'Net 13 mmHg dışa',ortala);
  });
  VIZ.yb01a_odem = el => secim(el, 'odem', 'Hücre dışı hacim ve kan hacmi', ['Başlangıç','Ödem'], 195, (S,i) => {
    const w=S.w-65;
    const pts=Array.from({length:61},(_,j)=>{ const u=j/60;return [40+u*w,146-88*(1-Math.pow(1-u,3))]; });
    const vurgulu=i?pts.slice(38):pts.slice(0,39);
    return S.t(40,24,'Kan hacmi', {c:'b'}) +
      S.ok([ [40,155],[40,33] ],{renk:'muted'})+S.ok([ [40,155],[S.w-12,155] ],{renk:'muted'}) +
      S.cizgi(pts,{renk:'muted',kesik:true})+S.cizgi(vurgulu,{renk:'accent',w:5})+
      S.t(S.w-16,185,'Hücre dışı hacim (şematik)',{a:'end'});
  });
  VIZ.yb01a_bilanco = el => secim(el, 'bilanco', 'Günlük su bilançosu', ['Giriş','Çıkış'], 260, (S,i) => {
    const liste=i ? [ ['İdrar',1500],['Solunum',400],['Deri',400],['Ter',100],['Dışkı',100] ] : [ ['Metabolizma',300],['Diğer alım',2200] ];
    return liste.map(([ad,n],j)=>cubuk(S,22+j*50,ad,n,2500,'mL',i?'clin':'basic')).join('');
  });
  VIZ.yb01a_yuk = el => secim(el, 'yuk', 'Sıvı yüküne göre yeni denge', ['Başlangıç','İzotonik salin','Serbest su','Hipertonik yük'], 190, (S,i) =>
    cubuk(S,25,'Hücre içi',[25,25,26.2,23.8][i],44,'L','basic') +
    cubuk(S,81,'Hücre dışı',[17,19,17.8,18.2][i],44,'L','clin') +
    S.t(S.w/2,150,[280,280,267,294][i]+' mOsm/kg',ortala) +
    S.t(S.w/2,177,'Her iki kompartmanda',{a:'middle'}));
  VIZ.yb01a_acik = el => secim(el, 'acik', 'Osmolalite hesabını seçin', ['Toplam','Etkin','Açık'], 193, (S,i) => zincir(S,[
    ['2 × [Na⁺]','+ glukoz / 18','+ BUN / 2,8'],
    ['2 × [Na⁺]','+ glukoz / 18','Etkin osmolalite'],
    ['Ölçülen osmolalite','− hesaplanan toplam','Osmolal açık'],
  ][i]));
  VIZ.yb01a_kontrol = el => secim(el, 'kontrol', 'Su dengesinde geri bildirim', ['Osmolalite ↑','Osmolalite ↓','Gerilme ↓','Gerilme ↑'], 193, (S,i)=>zincir(S,[
    ['Osmoreseptör küçülür','ADH ↑ ve susama ↑','Su tutulur ve alım artar'],
    ['Osmoreseptör şişer','ADH ↓ ve susama ↓','Su diürezi artar'],
    ['Hacim reseptöründe gerilme ↓','Arka hipofizden ADH ↑','Böbrekte su geri emilimi ↑'],
    ['Atriyumda gerilme ↑','ADH ↓ ve ANP ↑','Su ve sodyum atılımı ↑'],
  ][i]));
})();
