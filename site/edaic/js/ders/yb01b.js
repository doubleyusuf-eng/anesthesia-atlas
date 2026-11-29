(function () {
  'use strict';
  const VIZ = window.VIZ;
  const tr = (n, digits = 1) => n.toLocaleString('tr-TR', {maximumFractionDigits: digits});

  function karar(el, id, baslik) {
    const dallar = YB01B_DALLAR[id];
    const dal = p => dallar.find(d => d.ad === p.dal);
    return SEKIL.sahne(el, {
      baslik, vb: [600, 214], vbDar: [350, 214],
      secenek: {id:'dal', ad:baslik, liste:dallar.map(d => ({d:d.ad, ad:d.ad}))},
      ciz(S, t, p) {
        const x = S.w / 2;
        return dal(p).yol.map((etiket, i) => {
          const y = 8 + 75 * i;
          const ok = i ? S.ok([ [x, y - 26], [x, y - 3] ], {renk:'clin'}) : '';
          return ok + S.kutu(x - 159, y, 318, 45, {
            yazi:etiket, renk:i === 2 ? 'clin' : 'line', dolgu:i === 2 ? 'clin-soft' : 'paper'
          });
        }).join('');
      },
      metin:p => dal(p).metin
    });
  }

  VIZ.yb01b_hiper = el => karar(el, 'hiper', 'Hacim bulgusu');
  VIZ.yb01b_di = el => karar(el, 'di', 'DI tipi');
  VIZ.yb01b_su = el => karar(el, 'su', 'Kayıp veya yük');
  VIZ.yb01b_osmol = el => karar(el, 'osmol', 'Plazma osmolalitesi');
  VIZ.yb01b_hacim = el => karar(el, 'hacim', 'Toplam vücut sodyumu');
  VIZ.yb01b_noral = el => karar(el, 'noral', 'Olası tanı');
  VIZ.yb01b_tedavi = el => karar(el, 'tedavi', 'Hacim durumu');
  VIZ.yb01b_beyin = el => karar(el, 'beyin', 'Zaman ve olay');
  VIZ.yb01b_idrar = el => karar(el, 'idrar', 'Kayıp öyküsü');
  VIZ.yb01b_hiz = el => karar(el, 'hiz', 'Semptomların ağırlığı');

  function suCubugu(S, y, etiket, litre, renk) {
    const genislik = S.w - 32;
    return S.t(16,y,etiket,{c:'b'}) +
      S.kutu(16,y+10,genislik,20,{dolgu:'paper'}) +
      S.kutu(16,y+10,genislik*litre/42,20,{dolgu:renk,renk});
  }

  VIZ.yb01b_acik = el => SEKIL.sahne(el, {
    baslik:'Sabit ozmol miktarında su açığı', vb:[600,154], vbDar:[350,154],
    param:[{id:'na',ad:'Ölçülen Na⁺',min:140,max:160,adim:1,deger:160,birim:'mEq/L'}],
    ciz(S,t,p) {
      const su = 42 * 140 / p.na;
      return suCubugu(S,24,'Normal toplam su · 42 L',42,'clin') +
        suCubugu(S,98,'Hesaplanan su · '+tr(su,2)+' L',su,'accent');
    },
    metin:p => 'Toplam ozmol sayısı sabitse 42 × 140 ÷ '+p.na+' = '+tr(42*140/p.na,2)+' L su kalır ve 42 L’ye göre açık yaklaşık '+tr(42-42*140/p.na,2)+' L olur. [[K7 s. 2152]]'
  });

  VIZ.yb01b_sodyum = el => SEKIL.sahne(el, {
    baslik:'Örnekte hedefe göre sodyum açığı', vb:[600,144], vbDar:[350,144],
    param:[{id:'hedef',ad:'Hedef Na⁺',min:118,max:130,adim:1,deger:130,birim:'mEq/L'}],
    ciz(S,t,p) {
      const miktar = 40 * (p.hedef - 118), w = S.w - 32;
      return S.t(16,27,'Hedef artış · '+(p.hedef-118)+' mEq/L',{c:'b'}) +
        S.t(16,61,'Toplam su · 40 L',{c:'b'}) +
        S.kutu(16,80,w,20,{dolgu:'paper'}) +
        (miktar ? S.kutu(16,80,w*miktar/480,20,{dolgu:'clin',renk:'clin'}) : '') +
        S.t(16,129,'Tahmini açık · '+miktar+' mEq',{c:'b'});
    },
    metin:p => 'Bu örnekte hedef '+p.hedef+' mEq/L seçildiğinde hesap 40 × ('+p.hedef+' − 118) = '+40*(p.hedef-118)+' mEq verir. [[K7 s. 2160]]'
  });
})();
