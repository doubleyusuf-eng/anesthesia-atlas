(function () {
  'use strict';
  const VIZ = window.VIZ;
  const kutu = (S, x, y, w, h, yazi, vurgu) => S.kutu(x, y, w, h, {
    yazi, renk: vurgu ? 'clin' : 'line', dolgu: vurgu ? 'clin-soft' : 'paper'
  });
  function sar(yazi, sinir) {
    const satir = [''];
    for (const kelime of yazi.split(' ')) {
      const i = satir.length - 1;
      if (satir[i] && satir[i].length + kelime.length + 1 > sinir) satir.push(kelime);
      else satir[i] += (satir[i] ? ' ' : '') + kelime;
    }
    return satir;
  }
  // Önce klinik ayrımı göster, ardından seçilen dala özgü kararı aç.
  function karar(el, id, baslik, dallar, dalIndeksi) {
    const veriler = RS02C_DALLAR[id];
    return SEKIL.sahne(el, {
      baslik, vb: [620, 245], vbDar: [330, 245],
      secenek: { id: 'secim', ad: 'Klinik durum', liste: veriler.map(([ad], i) => ({ad, d: String(i)})) },
      ciz(S, t, p) {
        const i = Number(p.secim), dal = dalIndeksi[i], yari = S.w / 2;
        const x = dal === 0 ? yari / 2 : yari * 1.5;
        let c = kutu(S, 8, 8, S.w - 16, 46, sar(baslik, S.dar ? 28 : 50), false);
        dallar.forEach((ad, d) => {
          const orta = yari * (d + 0.5);
          c += S.ok([ [yari, 54], [yari, 65], [orta, 65], [orta, 81] ], {renk: d === dal ? 'clin' : 'line'});
          c += kutu(S, yari * d + 5, 84, yari - 10, 42, ad, d === dal);
        });
        c += S.ok([ [x, 126], [x, 139], [yari, 139], [yari, 153] ], {renk:'clin'});
        c += kutu(S, 8, 156, S.w - 16, 80, sar(veriler[i][2], S.dar ? 27 : 48), true);
        return c;
      },
      metin: p => '<b>' + veriler[p.secim][1] + '</b> · ' + veriler[p.secim][3]
    });
  }
  VIZ.rs02c_arrest = el => karar(el, 'arrest', 'Nabızsız ritim', ['NEA', 'Asistoli'], [0, 1, 1]);
  VIZ.rs02c_bradi = el => karar(el, 'bradi', 'Bradikardi bozulmaya yol açıyor mu?', ['Hayır', 'Evet'], [0, 1, 1]);
  VIZ.rs02c_taki = el => karar(el, 'taki', 'Taşikardi bozulmaya yol açıyor mu?', ['Hayır', 'Evet'], [1, 0, 0, 1]);
  VIZ.rs02c_bakim = el => SEKIL.sahne(el, {
    baslik: 'Dolaşım döndükten sonra bakım', vb: [620, 247], vbDar: [330, 247],
    secenek: { id: 'evre', ad: 'Değerlendirme', liste: RS02C_DALLAR.bakim.map(([ad], i) => ({ad, d: String(i)})) },
    ciz(S, t, p) {
      const i = Number(p.evre), orta = S.w / 2;
      let c = kutu(S, 5, 5, S.w - 10, 44, 'Hava yolu · solunum · dolaşım', i === 0);
      c += S.ok([ [orta, 50], [orta, 66] ], {renk:'clin'});
      c += kutu(S, 5, 70, orta - 10, 62, ['EKG ve', 'hemodinami'], i === 1);
      c += kutu(S, orta + 5, 70, orta - 10, 62, ['Komut', 'alıyor mu?'], i >= 2);
      c += S.cizgi([ [orta/2, 69], [orta/2, 61], [orta*1.5, 61], [orta*1.5, 69] ], {renk:'clin'});
      const sonuc = ['İlk stabilizasyon hedefleri', 'Acil kardiyak girişim gereksinimi', 'Uyanık → yoğun bakımı sürdür', 'Komada → sıcaklık, beyin BT, EEG'];
      const x = i === 1 ? orta / 2 : orta * 1.5;
      if (i > 0) c += S.ok([ [x, 133], [x, 149], [orta, 149], [orta, 166] ], {renk:'clin'});
      return c + kutu(S, 5, 170, S.w - 10, 66, sar(sonuc[i], S.dar ? 28 : 48), true);
    },
    metin: p => RS02C_DALLAR.bakim[p.evre][3]
  });
  VIZ.rs02c_sync = el => SEKIL.adim(el, {
    baslik: 'Senkronize şokun hazırlanması', vb: [620, 215], vbDar: [330, 215], oto: false,
    adimlar: RS02C_DALLAR.sync.map(([ad, bulgu, sonuc, metin], i) => ({
      ad, metin, ciz(S) {
        const orta = S.w / 2, tip = S.w / 3;
        let c = S.t(orta, 23, bulgu, {a:'middle', c:'b'});
        // R işareti tepenin üzerinde, şok işareti tepenin hemen sağında.
        for (let k = 0; k < 2; k++) {
          const r = (k + 1) * tip;
          c += S.cizgi([ [r-tip/2, 101], [r-13, 101], [r-8, 106], [r, 65], [r+6, 111], [r+11, 101], [r+tip/2, 101] ], {renk:'basic', w:2.5});
          if (i === 1 || i === 2) c += S.daire(r, 52, 4, {renk:'clin', dolgu:'clin'});
          if (i === 2 && k === 0) c += S.ok([ [r+7, 127], [r+7, 113] ], {renk:'crit'});
        }
        return c + kutu(S, 8, 143, S.w-16, 62, sar(sonuc, S.dar ? 30 : 50), true);
      }
    }))
  });
  VIZ.rs02c_giysi = el => SEKIL.cizim(el, {
    baslik: 'Pnömatik antişok giysisi', giris: 'Karın ve bacak bölümlerini seçerek basının etkisini inceleyin. [[K7 s. 2417–2418]]',
    gorunumler: [{ ad:'Önden', resim:'img/resus/02c-antisok.webp', en:1024, boy:683, kirp:[0, 136, 1024, 410],
      noktalar: [
        {x:399, y:329, ad:'Karın bölümü', metin:'Karın bölümünün şişirilmesi akut böbrek hasarına, akciğer hacimlerinde değişikliğe ve dış kompresyon sırasında iç organ yaralanmasına yol açabilir. [[K7 s. 2418]]'},
        {x:733, y:285, ad:'Alt gövde ve bacaklara bası', metin:'Hava keseleri şişince periferik damar direnci ve arter basıncı yükselir. [[K7 s. 2417–2418]] Alt vücut yarısında akım ve kanama azalır, bu etki torasik aort klempine benzer. [[K7 s. 2418]]'}
      ]
    }]
  });
})();
