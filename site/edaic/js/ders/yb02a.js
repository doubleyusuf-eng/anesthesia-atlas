(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sayi = (n, basamak = 2) => n.toLocaleString('tr-TR', {maximumFractionDigits:basamak});
  const hidrojen = ph => 10 ** (9 - ph);
  VIZ.yb02a_ph = el => SEKIL.grafik(el, {
    baslik:'Arteriyel pH ile H⁺ derişimi', vb:[610,290], vbDar:[340,265],
    x:{min:6.8, max:7.8, ad:'Arteriyel pH', adimlar:[6.8,7.1,7.4,7.8]},
    y:{min:0, max:160, ad:'H⁺ (nEq/L)', adimlar:[16,40,80,160]},
    param:[{id:'ph', ad:'pH', min:6.8, max:7.8, adim:0.01, deger:7.4}],
    egriler:[{f:hidrojen, renk:'clin'}],
    noktalar:p => [{x:p.ph, y:hidrojen(p.ph)}],
    dikey:p => [{x:p.ph}],
    okuma:p => `pH ${p.ph.toFixed(2).replace('.',',')} için [H⁺] yaklaşık <b>${sayi(hidrojen(p.ph),1)} nEq/L</b> bulunur. [[K7 s. 2204–2205]]`
  });

  // Üç kısa basamak dar görünümde de aynı okuma yönünü korur.
  function akis(S, etiketler) {
    const gen = Math.min(S.w - 34, 365), sol = (S.w - gen) / 2;
    return etiketler.map((ad, i) => {
      const y = 8 + i * 62;
      const ok = i ? S.ok([ [S.w/2,y-22], [S.w/2,y-4] ], {renk:'muted'}) : '';
      return ok + S.kutu(sol,y,gen,39,{
        yazi:ad, renk:i===2?'clin':'line', dolgu:i===2?'clin-soft':'paper'
      });
    }).join('');
  }
  function dallar(el, id, baslik) {
    const durumlar = YB02A_GORUNUM[id];
    return SEKIL.sahne(el, {
      baslik, vb:[580,180], vbDar:[340,180],
      secenek:{id:'dal', ad:baslik, liste:durumlar.map((g,i)=>({d:String(i),ad:g.ad}))},
      ciz:(S,t,p)=>akis(S,durumlar[p.dal].yol),
      metin:p=>durumlar[p.dal].metin
    });
  }
  function sureSirasi(S, secili) {
    const zaman = YB02A_GORUNUM.zaman;
    let svg = S.cizgi([ [24,37],[24,151] ],{renk:'muted',w:2});
    zaman.forEach((g,i) => {
      const y = 36 + i * 58, sec = i === secili;
      svg += S.daire(24,y,sec ? 9 : 5,{renk:'clin',dolgu:sec?'clin':'paper'});
      svg += S.t(46,y-2,g.ad,{c:sec?'b':''}) + S.t(46,y+18,g.yol[2],{renk:'muted'});
    });
    return svg;
  }
  function renalYol(S, i) {
    const satirlar = [
      ['Süzülen HCO₃⁻ + H⁺ → CO₂ + H₂O','CO₂ + H₂O → H⁺ + HCO₃⁻','Geri kazanılan HCO₃⁻'],
      ['HPO₄²⁻ + H⁺ → H₂PO₄⁻','H⁺ salgısı · HCO₃⁻ oluşumu','Yeni HCO₃⁻'],
      ['NH₃ + H⁺ → NH₄⁺','Glutamin → NH₃','NH₄⁺ idrarla atılır']
    ][i];
    const alan = ['Tübül lümeni','Tübül hücresi',i===2?'Net atılım':'Kana geçen'];
    return alan.map((ad,k)=>{
      const y = 5 + 64 * k;
      return S.kutu(8,y,S.w-16,59,{renk:'line',dolgu:k===0?'basic-soft':k===2?'clin-soft':'paper'})
        + S.t(20,y+20,ad,{renk:'muted'}) + S.t(S.w/2,y+44,satirlar[k],{a:'middle',c:'b'});
    }).join('');
  }
  function adimlar(el, id, baslik, ciz) {
    return SEKIL.adim(el,{
      baslik, vb:[580,200], vbDar:[340,200], oto:false,
      adimlar:YB02A_GORUNUM[id].map((g,i)=>({ad:g.ad,metin:g.metin,ciz:S=>ciz(S,i)}))
    });
  }
  VIZ.yb02a_iyon = el => dallar(el,'iyon','H⁺ derişiminin bağımsız belirleyicileri');
  VIZ.yb02a_tani = el => dallar(el,'tani','pH ve birincil değişkenle sınıflama');
  VIZ.yb02a_zaman = el => adimlar(el,'zaman','Tamponlamanın zaman çizelgesi',sureSirasi);
  VIZ.yb02a_yuk = el => dallar(el,'yuk','HCl ve CO₂ yükünün karşılaştırılması');

  function solunum(p) {
    const asidoz = p.yon === 'az';
    return {
      bikarbonat:24 + (asidoz ? -p.fark : p.fark),
      alt:40 + (asidoz ? -1.5 : 0.25) * p.fark,
      ust:40 + (asidoz ? -1 : 1) * p.fark
    };
  }
  VIZ.yb02a_solunum = el => SEKIL.sahne(el, {
    baslik:'Metabolik bozuklukta beklenen solunumsal yanıt', vb:[580,180], vbDar:[340,180],
    secenek:{id:'yon',ad:'Bikarbonatın değişim yönü',liste:[{d:'az',ad:'Bikarbonat azalır'},{d:'art',ad:'Bikarbonat artar'}]},
    param:[{id:'fark',ad:'24 mEq/L’ye göre fark',min:1,max:13.5,adim:0.5,deger:3,birim:'mEq/L'}],
    ciz(S,t,p) {
      const r = solunum(p);
      return akis(S,[`HCO₃⁻ ${sayi(r.bikarbonat)} mEq/L`, p.yon==='az'?'Alveoler ventilasyon ↑':'Alveoler ventilasyon ↓',
        `PaCO₂ ${sayi(r.alt)}–${sayi(r.ust)} mmHg`]);
    },
    metin(p) {
      const r = solunum(p);
      const kaynak = p.yon==='az' ? '[[K7 s. 2214]]' : '[[K7 s. 2215]]';
      return `Başlangıç değerleri 24 mEq/L ve 40 mmHg alındığında, bikarbonattaki ${sayi(p.fark)} mEq/L ${p.yon==='az'?'azalma':'artış'} için beklenen PaCO₂ yaklaşık <b>${sayi(r.alt)}–${sayi(r.ust)} mmHg</b> olur. [[K7 s. 2213]] ${kaynak}`;
    }
  });
  VIZ.yb02a_bobrek = el => adimlar(el,'bobrek','Asidemide renal yanıt',renalYol);
  VIZ.yb02a_alkali = el => dallar(el,'alkali','Böbrekte bikarbonatın akıbeti');
  VIZ.yb02a_baz = el => dallar(el,'baz','Baz fazlasının işareti');
})();
