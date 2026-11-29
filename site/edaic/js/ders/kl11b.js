(function () {
  'use strict';
  const VIZ = window.VIZ;

  // İlişkiler dallara özgüdür. Bağımsız bulguları nedensellik okuyla bağlama.
  const iliskiler = {
    neden: [['sonuç', 'öncelik'], ['sık nedenler', 'ilaç öyküsü'], ['sonuç', 'öncelik']],
    diyaliz: [['eşlik eden etken', 'ortak sonuç'], ['etki', 'sonuç'], ['mekanizma', 'bulgu']],
    metabolik: [['sıklıkla', 'risk'], ['etki', 'sonuç'], ['seyrelme', 'sonuç']],
    organ: [['dolaşım yanıtı', 'amaç'], ['etki', 'yatkınlık'], ['ödem', 'sonuç']],
    inceleme: [['değerlendir', 'ayrıca incele'], ['değerlendir', 'ayrıca incele'], ['değerlendir', 'ayrıca incele']]
  };
  function baglanti(S, satir, baglar) {
    const genislik = Math.min(340, S.w - 16);
    const x = (S.w - genislik) / 2;
    let svg = '';
    satir.slice(1, 4).forEach((etiket, i) => {
      const y = 5 + 84 * i;
      const merkez = S.w / 2;
      svg += S.kutu(x, y, genislik, 41, {
        yazi: S.esc(etiket), renk: i === 2 ? 'clin' : 'accent',
        dolgu: i === 2 ? 'clin-soft' : 'accent-soft'
      });
      if (i < 2) {
        svg += S.ok([[merkez, y + 43], [merkez, y + 78]], {renk:'muted'});
        svg += S.t(S.w / 2 + 10, y + 66, baglar[i], {c:'m'});
      }
    });
    return svg;
  }
  function hipotansiyon(S) {
    const etkenler = ['Diyalizatla vazodilatasyon', 'Otonom nöropati', 'Hızlı sıvı çekilmesi'];
    const w = S.w * .64;
    const ortakX = S.w * .78;
    let svg = etkenler.map((ad, i) => {
      const y = 4 + i * 44;
      return S.kutu(6, y, w, 36, {yazi:ad, dolgu:'accent-soft', renk:'accent'}) +
        S.cizgi([[w+6, y+18], [ortakX, y+18]], {renk:'muted'});
    }).join('');
    svg += S.ok([[ortakX, 22], [ortakX, 145], [S.w/2, 145], [S.w/2, 167]], {renk:'muted'});
    return svg + S.kutu(6, 170, S.w-12, 42, {yazi:'Diyaliz sırasında hipotansiyon', dolgu:'clin-soft', renk:'clin'});
  }
  function dallan(el, id, baslik) {
    const dallar = KL11B_DALLAR[id];
    return SEKIL.sahne(el, {
      baslik, vb:[560,220], vbDar:[350,220],
      secenek:{id:'dal', ad:baslik, liste:dallar.map(([ad], i) => ({d:String(i), ad}))},
      ciz:(S,t,p) => id === 'diyaliz' && p.dal === '0' ? hipotansiyon(S) : baglanti(S, dallar[p.dal], iliskiler[id][p.dal]),
      metin:p => dallar[p.dal][4]
    });
  }

  VIZ.kl11b_neden = el => dallan(el, 'neden', 'Yetmezliğin kökeni');
  VIZ.kl11b_diyaliz = el => dallan(el, 'diyaliz', 'Diyaliz sonrası bulgu');
  VIZ.kl11b_metabolik = el => dallan(el, 'metabolik', 'Metabolik denge');
  VIZ.kl11b_organ = el => dallan(el, 'organ', 'Organ etkisi');
  VIZ.kl11b_inceleme = el => dallan(el, 'inceleme', 'Klinik soru');

  VIZ.kl11b_seyir = el => SEKIL.adim(el, {
    baslik:'İntrinsik yetmezliğin oligürik seyri', vb:[560,208], vbDar:[350,208], oto:false,
    ortak:(S, secili) => KL11B_DALLAR.seyir.map(([ad,,,sonuc], i) => {
      const y = 5 + 68 * i;
      const merkez = S.w / 2;
      return S.kutu(8, y, S.w - 16, 50, {
        yazi:[ad, sonuc], renk:i === secili ? 'accent' : 'line',
        dolgu:i === secili ? 'accent-soft' : 'paper'
      }) + (i < 2 ? S.ok([[merkez, y + 51], [merkez, y + 66]], {renk:'muted'}) : '');
    }).join(''),
    adimlar:KL11B_DALLAR.seyir.map(([ad,,,,metin]) => ({ad, metin}))
  });
  VIZ.kl11b_erisim = el => SEKIL.cizim(el, {
    baslik:'Hemodiyaliz için geçici venöz erişim',
    giris:'Geçici hemodiyaliz kateteri için kullanılabilen venleri bulun. [[K7 s. 1281]]',
    gorunumler:[{ad:'Boyun, klavikula ve kasık', resim:'img/klinik/11b-venler.webp', en:1024, boy:683,
      noktalar:KL11B_VENLER}]
  });
})();
