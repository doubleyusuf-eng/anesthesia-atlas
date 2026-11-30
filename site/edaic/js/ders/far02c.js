(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sahne = { vb: [440, 254], vbDar: [380, 254], hareket: true };
  const secim = (ad, ilk, ikinci) => ({ id: 'durum', ad, liste: [ilk, ikinci].map(([d, ad]) => ({ d, ad })) });
  const yol = (S, d, renk, dolgu = 'none', w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const elips = (S, x, y, rx, ry, renk, dolgu) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" stroke="${S.renk(renk)}" fill="${S.renk(dolgu)}"/>`;
  const ad = (S, x, y, s, renk = 'ink') => S.t(x, y, s, { c: 'b', renk });
  const ortala = (S, svg) => `<g transform="translate(${(S.w - 380) / 2},0)">${svg}</g>`;

  function boru(S, d, renk, ic, en) {
    return yol(S, d, renk, 'none', en) + yol(S, d, ic, 'none', en - 4);
  }
  function molekul(S, x, y, isaret) {
    return `<g transform="translate(${x},${y})">` +
      yol(S, 'M-7 -4 L0 -8 L7 -4 V4 L0 8 L-7 4 Z', 'clin', 'clin-soft') +
      (isaret ? yol(S, isaret === '+' ? 'M-3 0 H3 M0 -3 V3' : 'M-3 0 H3', 'clin') : '') + '</g>';
  }

  VIZ.a02c_idrar = el => SEKIL.sahne(el, {
    ...sahne, baslik: 'Tübül lümeninde iyon tuzaklanması ve yüksüz ilacın geri emilimi',
    secenek: secim('İdrar', ['alkali', 'Alkali'], ['asit', 'Asidik']),
    ciz(S, t, p) {
      const alkali = p.durum === 'alkali';
      let svg = ad(S, 14, 25, alkali ? 'Asidik ilaç · alkali idrar' : 'Bazik ilaç · asidik idrar');
      svg += yol(S, 'M12 52 Q90 46 182 53 T368 51 L368 115 Q280 122 183 114 T12 115 Z', 'basic', 'basic-soft');
      svg += ad(S, 18, 77, 'Lümen', 'basic') + S.ok([ [274, 77], [352, 77] ], { renk: 'basic' });
      for (let i = 0; i < 8; i++) {
        const x = 12 + i * 44.5;
        svg += `<g transform="translate(${x},0)">` +
          yol(S, 'M0 115 Q19 108 44 115 L43 147 Q24 154 1 148 Z', 'basic', 'paper', 1.5) +
          elips(S, 20, 136, 6, 4, 'basic', 'basic-soft') + '</g>';
      }
      svg += boru(S, 'M18 202 Q90 184 186 199 T362 199', 'clin', 'clin-soft', 31);
      svg += ad(S, 16, 239, 'Peritübüler kan', 'clin') + ad(S, 231, 239, 'Geri emilim');
      svg += S.ok([ [256, 95], [256, 192] ], { renk: 'muted', kesik: true });
      for (let i = 0; i < 3; i++) svg += molekul(S, 22 + ((t * 34 + i * 109) % 330), 96, alkali ? '−' : '+');
      svg += molekul(S, 256, 98 + (t * 22 + 54) % 99, '');
      return ortala(S, svg);
    },
    metin: p => p.durum === 'alkali'
      ? 'Alkali idrarda asidik ilacın negatif yüklü fraksiyonu artar. İyon lümende kalırken yüksüz ilaç pasif difüzyonla geri emilebilir. Asidik ilaç alkali idrarda öncelikle atılır. [[K3 s. 22]]'
      : 'Asidik idrarda bazik ilaç pozitif yüklü biçimde tutulur. Yüksüz ilaç geri emilebilirken katyon idrarla ilerler. Bazik ilaç asidik idrarda öncelikle atılır. [[K3 s. 22]]',
  });

  VIZ.a02c_dongu = el => SEKIL.sahne(el, {
    ...sahne, baslik: 'Safrayla ince bağırsağa geçiş, portal dönüş ve hepatik çıkış',
    secenek: secim('Karaciğere dönen fraksiyon', ['tut', 'Yeniden konjugasyon'], ['cik', 'Sistemik geçiş']),
    ciz(S, t, p) {
      const tut = p.durum === 'tut';
      const safra = [ [133, 76], [120, 107], [120, 153], [111, 173] ];
      const portal = [ [212, 176], [206, 145], [172, 116], [153, 80] ];
      const bagirsak = [ [111, 169], [99, 174], [96, 186], [100, 198], [111, 202], [121, 198], [133, 184], [145, 180], [157, 183], [169, 202], [180, 213], [191, 215], [201, 208], [208, 186], [212, 176] ];
      const cikis = [ [167, 60], [192, 48], [220, 37], [269, 37] ];
      let svg = boru(S, 'M159 63 Q195 38 222 37 H270', 'clin', 'clin-soft', 13);
      // Karaciğerin kubbesi, alt kenarı ve hilustan çıkan kanal.
      svg += yol(S, 'M46 83 C42 60 51 36 76 27 C106 15 127 21 153 28 C178 34 196 28 215 32 C204 51 179 62 166 71 Q150 85 133 78 C108 76 82 92 59 99 Q48 101 46 83Z', 'clin', 'clin-soft', 2.5);
      svg += yol(S, 'M146 29 C141 48 150 60 136 77 M56 84 Q83 66 109 64', 'clin');
      svg += ad(S, 48, 16, 'Karaciğer');
      svg += boru(S, 'M133 76 L120 107 V153 L111 173', 'ok', 'ok-soft', 10);
      svg += boru(S, 'M111 164 C86 167 83 198 105 204 C130 214 130 181 149 180 C176 174 173 216 193 215 C214 215 202 178 223 174 C249 169 251 194 236 204', 'basic', 'basic-soft', 26);
      svg += boru(S, 'M212 176 L206 145 L172 116 L153 80', 'clin', 'clin-soft', 12);
      // Konjugata ekli halka hidrolizden sonra ayrılır. Serbest ilaç portal yola devam eder.
      for (let i = 0; i < 3; i++) {
        const u = (0.17 * t + i / 3) % 1;
        const [x, y] = S.boyunca(bagirsak, u);
        svg += S.daire(x, y, 3.3, { renk: 'clin', dolgu: 'clin' });
        if (u < 0.56) svg += S.daire(x + 4, y - 4, 2.8, { renk: 'ok', dolgu: 'paper' });
      }
      svg += S.ok([ [120, 117], [120, 142] ], { renk: 'ok' }) +
        S.ok([ [197, 137], [182, 124] ], { renk: 'clin' });
      svg += S.akis(portal, t, { renk: 'clin', n: 3, hiz: 0.26 });
      svg += S.akis(safra, t, { renk: 'ok', n: tut ? 3 : 1, hiz: 0.26 });
      svg += S.akis(cikis, t, { renk: 'clin', n: tut ? 1 : 3, hiz: 0.26 });
      svg += ad(S, 277, 42, 'Sistemik kan', 'clin') + ad(S, 55, 133, 'Safra', 'ok');
      svg += ad(S, 215, 130, 'Portal kan', 'clin') + ad(S, 91, 245, 'İnce bağırsak · hidroliz');
      return ortala(S, svg);
    },
    metin: p => 'İnce bağırsakta bakteriyel glukuronidaz konjugatı parçalayabilir. Açığa çıkan aktif ilaç emilerek portal kanla karaciğere dönebilir. [[K3 s. 22]] ' +
      (p.durum === 'tut' ? 'Karaciğerde tutulan fraksiyon yeniden konjuge edilir ve safraya geçer, geri kalanı sistemik dolaşıma katılır. Döngü tekrarlanabilir. [[K3 s. 22]]' : 'Karaciğerin tutmadığı fraksiyon sistemik dolaşıma katılır. [[K3 s. 22]]'),
  });

  // Eş yoğunlukta tanecikler, aynı hedef konsantrasyonda farklı ilaç miktarlarını gösterir.
  VIZ.a02c_doz = el => SEKIL.sahne(el, {
    ...sahne, baslik: 'Dağılım hacmi ve renal çıkış için kompartıman modeli',
    secenek: secim('Dağılım hacmi', ['ayni', 'Aynı'], ['artti', 'Artmış']),
    ciz(S, t, p) {
      const buyuk = p.durum === 'artti';
      const sol = buyuk ? 24 : 91, sag = 247;
      let svg = ad(S, 15, 25, 'Dağılım hacmi', 'basic') + ad(S, 277, 25, 'Renal çıkış', 'clin');
      svg += boru(S, 'M241 156 H269 Q279 156 279 168 V183 Q279 192 291 192 H351', 'clin', 'clin-soft', 10);
      svg += yol(S, `M${sol} 66 V163 Q${sol} 180 ${sol + 16} 180 H${sag - 16} Q${sag} 180 ${sag} 164 V66`, 'basic', 'basic-soft', 3);
      svg += elips(S, (sol + sag) / 2, 66, (sag - sol) / 2, 9, 'basic', 'paper');
      svg += yol(S, `M${sol + 3} 92 Q${(sol + sag) / 2} 104 ${sag - 3} 92`, 'basic');
      for (let x = sag - 19; x > sol + 9; x -= 24) {
        for (let y = 110; y <= 165; y += 23) svg += molekul(S, x + 2 * Math.sin(t + x), y + 2 * Math.cos(t + y + x), '');
      }
      svg += S.akis([ [248, 156], [275, 156], [280, 186], [291, 192], [351, 192] ], t, { renk: 'clin', n: 2, hiz: 0.15, r: 3 });
      svg += ad(S, 15, 224, buyuk ? 'Yükleme artabilir' : 'Yükleme aynı') + ad(S, 210, 224, 'Klirens düşük', 'clin');
      return ortala(S, svg);
    },
    metin: p => (p.durum === 'ayni' ? 'Dağılım hacmi korunursa aynı hedef konsantrasyon için yükleme dozu korunur.' : 'Sıvı retansiyonuyla dağılım hacmi genişlediğinde aynı hedef konsantrasyon için daha yüksek yükleme gerekebilir.') +
      ' [[K3 s. 22]] Düşük renal klirens nedeniyle tekrarlanan dozları azaltmak ve aralarını uzatmak gerekebilir. [[K3 s. 22]]',
  });

  VIZ.a02c_test = el => SEKIL.sahne(el, {
    ...sahne, baslik: 'Hepatositte protein sentezi ve inflamatuvar hasarın kan bulguları',
    secenek: secim('Test grubu', ['sentez', 'Sentez'], ['hasar', 'Hasar']),
    ciz(S, t, p) {
      const hasar = p.durum === 'hasar';
      let svg = ad(S, 26, 25, 'Hepatosit') + ad(S, 267, 25, 'Kan');
      svg += boru(S, 'M279 58 Q264 96 283 130 T277 194', 'clin', 'clin-soft', 47);
      svg += yol(S, 'M42 92 Q44 68 69 64 L119 46 Q131 43 148 52 L180 70 Q197 77 197 92 L200 154 Q200 168 185 177 L137 200 Q123 206 109 199 L57 179 Q42 173 40 155 Z', 'basic', 'basic-soft', 3);
      svg += elips(S, 89, 118, 24, 28, 'basic', 'paper') + elips(S, 95, 119, 7, 8, 'basic', 'basic-soft');
      for (let i = 0; i < 4; i++) {
        svg += yol(S, `M117 ${95 + i * 7} q20 -13 41 -4`, 'basic', 'none', 2);
        svg += yol(S, `M111 ${153 + i * 5} q18 9 37 -3`, 'basic');
      }
      if (hasar) svg += yol(S, 'M193 110 l-11 7 10 6 -14 8 13 6 -9 10', 'warn', 'none', 4);
      const renk = hasar ? 'warn' : 'accent';
      for (let i = 0; i < 4; i++) {
        const x = 157 + ((i * 33 + t * 24) % 135);
        const y = 129 + 4 * Math.sin(x / 17);
        svg += `<g transform="translate(${x},${y})">` + yol(S, hasar ? 'M-6 -4 Q-3 -9 1 -4 L5 -6 Q11 2 4 5 Q-5 10 -6 -4Z' : 'M-7 1 Q-7 -6 -2 -4 Q2 -9 6 -3 Q10 5 3 6 Q-3 9 -7 1Z', renk, renk + '-soft') + '</g>';
      }
      svg += ad(S, 22, 239, hasar ? 'İnflamatuvar hasar' : 'Protein sentezi', 'basic') + ad(S, 210, 239, hasar ? 'Transaminaz ↑' : 'Albümin', renk);
      return ortala(S, svg);
    },
    metin: p => p.durum === 'sentez' ? 'Albümin karaciğerin sentez işlevini yansıtır. Akut hastalıkta sentez akut faz proteinlerine kayar ve albümin düzeyi düşer. [[K3 s. 23]]'
      : 'Transaminaz yüksekliği inflamatuvar hasarı yansıtır. Belirgin inflamasyona rağmen protein sentezi makul düzeyde kalabilir. [[K3 s. 23]]',
  });

  VIZ.a02c_yas = el => SEKIL.sahne(el, {
    ...sahne, hareket: false, baslik: 'Kreatinin klirensinin yenidoğanda göreli sınırı ve yaşlıda değişim yönü',
    secenek: secim('Yaşam dönemi', ['yeni', 'Yenidoğan'], ['yasli', 'Yaşlı']),
    ciz(S, t, p) {
      if (p.durum === 'yasli') {
        return ortala(S, ad(S, 18, 26, 'Kreatinin klirensi') +
          S.ok([ [42, 197], [42, 49] ], { renk: 'muted' }) +
          S.ok([ [42, 197], [350, 197] ], { renk: 'muted' }) +
          S.ok([ [67, 73], [139, 91], [212, 118], [318, 155] ], { renk: 'clin', w: 5 }) +
          ad(S, 170, 230, 'İlerleyen yaş →') + S.t(168, 61, 'Nitel eğilim', { renk: 'muted' }));
      }
      const x = 25, tam = 330, sinir = x + tam / 10;
      let svg = ad(S, x, 26, 'Ağırlık başına kreatinin klirensi');
      svg += ad(S, x, 70, 'Erişkin · referans', 'basic') +
        yol(S, `M${x} 97 h${tam}`, 'basic', 'none', 12);
      svg += ad(S, x, 151, 'Yenidoğan · erişkinin %10’undan az', 'clin');
      svg += yol(S, `M${x} 181 H${sinir} V200 H${x} Z`, 'none', 'clin-soft');
      for (let k = 3; k < 30; k += 6) svg += yol(S, `M${x + k} 197 l4 -13`, 'clin', 'none', 1.5);
      svg += S.cizgi([ [sinir, 168], [sinir, 206] ], { renk: 'clin', kesik: true }) +
        S.t(sinir, 227, '%10 sınırı', { renk: 'clin' });
      return ortala(S, svg);
    },
    metin: p => p.durum === 'yeni' ? 'Taralı alan yenidoğandaki olası değerleri gösterir. Birim vücut ağırlığı başına kreatinin klirensi erişkin hızının %10’undan düşüktür. [[K3 s. 24]]'
      : 'Kreatinin klirensi yaş ilerledikçe sürekli düşer. Ok bu değişimin yönünü gösterir. [[K3 s. 24]]',
  });
})();
