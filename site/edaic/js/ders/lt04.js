(function () {
  'use strict';
  const VIZ = window.VIZ;
  const middle = { a: 'middle', c: 'b' };
  const choice = (ad, pairs) => ({
    id: 'view', ad, liste: pairs.map(([d, label]) => ({ d, ad: label }))
  });

  VIZ.lt04_tani = (el) => SEKIL.sahne(el, {
    baslik: 'Alveol ve komşu kapillerin kesiti', vb: [540, 264], vbDar: [360, 264],
    hareket: true, sure: 8,
    secenek: choice('Bariyer', [ ['odem', 'Geçirgenlik artışı'], ['normal', 'Sağlam bariyer'] ]),
    ciz(S, t, p) {
      const leak = p.view === 'odem';
      const sac = 'M141 26 L141 46 C139 62 85 61 66 103 C44 153 77 192 127 199 C163 207 215 196 234 165 C263 115 230 72 191 59 Q173 54 173 39 L173 26';
      const y = 155 + 3 * Math.sin(t * Math.PI / 2);
      let s = '<defs><clipPath id="lt04-air"><path d="' + sac + 'Z"/></clipPath></defs>';
      s += '<path d="' + sac + '" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="5"/>';
      if (leak) {
        s += '<path d="M48 ' + y + ' q30 -13 62 -3 t66 0 t76 -3 v64 H48Z" clip-path="url(#lt04-air)" fill="var(--accent)" opacity=".55"/>';
      }
      const vessel = 'M35 166 C69 238 214 257 267 160';
      s += '<path d="' + vessel + '" fill="none" stroke="var(--c-clin)" stroke-width="29"/><path d="' + vessel + '" fill="none" stroke="var(--c-clin-soft)" stroke-width="24"/>';
      for (let i = 0; i < 8; i++) {
        const u = (i / 8 + t / 8) % 1, v = 1 - u;
        const x = v ** 3 * 35 + 3*v*v*u*69 + 3*v*u*u*214 + u ** 3 * 267;
        const cy = v ** 3 * 166 + 3*v*v*u*238 + 3*v*u*u*257 + u ** 3 * 160;
        const angle = Math.atan2(v*v*72 + 2*v*u*19 - u*u*97, v*v*34 + 2*v*u*145 + u*u*53) * 180 / Math.PI;
        s += '<g transform="translate(' + x + ' ' + cy + ') rotate(' + angle + ')"><ellipse rx="9" ry="4.8" fill="var(--c-clin)"/><ellipse rx="4" ry="1.7" fill="var(--c-clin-soft)"/></g>';
      }
      if (leak) {
        for (const x of [115, 145, 175]) {
          s += S.akis([ [x, 219], [x + 3, 193], [x - 2, 169] ], t, { n: 3, r: 3, renk: 'accent', hiz: .25 });
        }
      }
      s += S.t(157, 112, 'Alveol', middle) + S.t(157, 256, 'Kapiller', middle);
      if (leak) s += S.t(209, 143, 'Ödem', { a: 'end', c: 'b' });
      return '<g transform="translate(' + (S.w - 310) / 2 + ' 0)">' + s + '</g>';
    },
    metin: p => p.view === 'odem'
      ? 'Artmış alveol-kapiller geçirgenlik inflamatuvar ödeme yol açar. Hava boşluğunun bir bölümünü sıvı doldururken kapillerden kan geçmeye devam eder. [[L09 s. 2]]'
      : 'Sağlam alveol-kapiller bariyer, kapiller kan ile havalanan alveol boşluğunu ayırır. [[L09 s. 2]]'
  });

  VIZ.lt04_fenotip = (el) => SEKIL.cizim(el, {
    baslik: 'Aksiyel toraks kesitlerinde opasitelerin dağılımı',
    giris: 'Aynı kesit düzeyinde açık renkli opasitelerin dağılımını karşılaştırın. Görüntüler radyolojik alt fenotipleri örnekleyen çizimlerdir. [[L09 s. 5]]',
    gorunumler: [{ ad: 'Aksiyel kesit', resim: 'img/literatur/04-tutulum.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 137, y: 372, ad: 'Fokal tutulum', metin: 'Soldaki kesitte yoğunluk artışı arka bölgede sınırlıdır. [[L09 s. 5]]' },
        { x: 908, y: 244, ad: 'Yaygın tutulum', metin: 'Sağdaki kesitte opasiteler iki akciğerin farklı bölgelerine dağılır. LIVE çalışmasında tutulumun yanlış sınıflandırılması ventilasyon stratejisinin seçimini etkilemiştir. [[L09 s. 5]]' }
      ] }]
  });

  VIZ.lt04_oksijen = (el) => SEKIL.cizim(el, {
    baslik: 'Yüksek akımlı nazal oksijen arayüzü',
    giris: 'Isıtılmış ve nemlendirilmiş gazın hortumdan buruna izlediği yolu takip edin. [[L09 s. 6]]',
    gorunumler: [{ ad: 'HFNO', resim: 'img/literatur/04-hfno.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 418, y: 535, ad: 'İnspirasyon hortumu', metin: 'Sistem 60 L/dk’ya kadar ısıtılmış ve nemlendirilmiş gaz verebilir. [[L09 s. 6]]' },
        { x: 696, y: 323, ad: 'Nazal kanül', metin: 'Yüksek akım anatomik ölü boşluğu azaltabilir. Oluşan pozitif basınç akıma ve solunum örüntüsüne bağlıdır. [[L09 s. 6]]' }
      ] }]
  });

  const trials = {
    'Villar': [5, 8, 9, 11], 'Brower': [5, 8, 10, 12],
    'ARDS Net': [4, 8, 12, 12], 'Orme': [4, 8, 10, 15]
  };
  function rangeLabel(lo, hi) { return lo === hi ? String(lo) : lo + '–' + hi; }
  VIZ.lt04_ventilasyon = (el) => SEKIL.grafik(el, {
    baslik: 'Çalışma kollarında tidal hacim', vb: [600, 235], vbDar: [360, 245],
    secenek: choice('Çalışma', Object.keys(trials).map(name => [name, name])),
    x: { min: 3, max: 16, ad: 'Tidal hacim (mL/kg PBW)', adimlar: [4, 6, 8, 10, 12, 15] },
    y: { min: 0, max: 3, ad: '', adimlar: [] },
    ek(S, p, X, Y) {
      const [a, b, c, d] = trials[p.view];
      function interval(lo, hi, row, color, name) {
        const y = Y(row);
        return S.cizgi([ [X(lo), y], [X(hi), y] ], { renk: color, w: 7 })
          + [lo, hi].map(x => S.daire(X(x), y, 5, { dolgu: color, renk: color })).join('')
          + S.t((X(lo) + X(hi)) / 2, y - 15, name + ' · ' + rangeLabel(lo, hi), middle);
      }
      return interval(a, b, 2, 'basic', 'Girişim') + interval(c, d, .8, 'clin', 'Kontrol');
    },
    okuma(p) {
      const [a, b, c, d] = trials[p.view];
      return p.view + ' çalışmasında hedef tidal hacim girişim kolunda ' + rangeLabel(a, b) + ', kontrol kolunda ' + rangeLabel(c, d) + ' mL/kg öngörülen vücut ağırlığıydı. [[L09 s. 10]]';
    }
  });

  VIZ.lt04_manevra = (el) => SEKIL.grafik(el, {
    baslik: 'Çalışmalarda yüksek basıncın tutulduğu süre', vb: [610, 265], vbDar: [360, 275],
    secenek: choice('Çalışma', [ ['lovs', 'LOVS · kısa'], ['kung', 'Kung · uzun'] ]),
    x: { min: 0, max: 125, ad: 'Süre (s)', adimlar: [0, 40, 60, 120] },
    y: { min: 0, max: 50, ad: 'Basınç (cmH₂O)', adimlar: [0, 20, 35, 40] },
    dikey: () => [{ x: 60, renk: 'muted' }],
    ek(S, p, X, Y) {
      const brief = p.view === 'lovs', end = brief ? 40 : 120, pressure = brief ? 40 : 35;
      const color = brief ? 'basic' : 'clin';
      return S.cizgi([ [X(0), Y(pressure)], [X(end), Y(pressure)] ], { renk: color, w: 5 })
        + S.daire(X(end), Y(pressure), 5, { dolgu: color, renk: color })
        + S.t(X(end / 2), Y(pressure) - 12, end + ' s', middle)
        + S.t(X(60) + 6, Y(9), '1 dk', { c: 'k m' });
    },
    okuma: p => p.view === 'lovs'
      ? 'LOVS’ta hava yolu basıncı 40 saniye boyunca 40 cmH₂O’da tutuldu. Kılavuz kısa manevraların rutin kullanımına zayıf karşı öneri verir. [[L09 s. 15]]'
      : 'Kung çalışmasında PEEP iki dakika boyunca 35 cmH₂O’da tutuldu. Kılavuz uzun yüksek basınçlı manevralara güçlü karşı öneri verir. [[L09 s. 14–15]]'
  });

  VIZ.lt04_pozisyon = (el) => SEKIL.cizim(el, {
    baslik: 'Entübe olmayan uyanık hastada yüzüstü yatış',
    giris: 'Uyanık yüzüstü yatışta göğüs kafesinin yatağa göre yönüne ve hastanın uyanık olmasına dikkat edin. [[L09 s. 18]]',
    gorunumler: [{ ad: 'Uyanık yüzüstü', resim: 'img/literatur/04-pron.webp', en: 1024, boy: 525,
      noktalar: [
        { x: 136, y: 232, ad: 'Uyanık hasta', metin: 'COVID-19’a bağlı AHRF’de entübe edilmemiş hastada entübasyon riskini azaltmak için uyanık yüzüstü yatışa zayıf öneri vardır. [[L09 s. 18]]' },
        { x: 345, y: 213, ad: 'Yüzüstü gövde', metin: 'Göğüs yatağa dönüktür. Entübe hastada önerilen kesintisiz en az 16 saatlik seans ayrı bir hasta grubuna aittir. [[L09 s. 17–18]]' }
      ] }]
  });

  VIZ.lt04_ekstra = (el) => SEKIL.sahne(el, {
    baslik: 'Membran lifinin kesitinde gaz değişimi', vb: [560, 260], vbDar: [360, 260],
    hareket: true, sure: 8,
    secenek: choice('Destek', [ ['ecmo', 'VV-ECMO'], ['co2', 'ECCO₂R'] ]),
    ciz(S, t, p) {
      const w = S.w, left = 22, right = w - 22, mid = w / 2;
      // Boyuna kesit: ortada lifin gaz lümeni, iki yanında kan.
      let s = '<rect x="' + left + '" y="32" width="' + (w - 44) + '" height="196" rx="22" fill="var(--c-clin-soft)"/>';
      s += '<path d="M22 99 Q' + mid + ' 87 ' + right + ' 99 V164 Q' + mid + ' 152 22 164Z" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="3"/>';
      for (let i = 0; i < 8; i++) {
        const x = left + 18 + ((i / 8 + t / 8) % 1) * (w - 80);
        const y = i % 2 ? 199 : 58;
        s += '<g transform="translate(' + x + ' ' + y + ') rotate(-12)"><ellipse rx="12" ry="6" fill="var(--c-clin)"/><ellipse rx="6" ry="2.5" fill="var(--c-clin-soft)"/></g>';
      }
      s += S.t(mid, 22, 'Kan', middle) + S.t(mid, 251, 'Kan', middle)
        + S.t(mid, 137, 'Lif içinde gaz', middle);
      function diffusion(x, from, to, name, color) {
        const pts = [ [x, from], [x, to] ];
        return S.ok(pts, { renk: color }) + S.akis(pts, t, { n: 2, hiz: .5, r: 3.5, renk: color })
          + S.t(x + 10, from + 11, name, { c: 'b', renk: color });
      }
      s += diffusion(w * .28, 66, 121, 'CO₂', 'clin');
      if (p.view === 'ecmo') s += diffusion(w * .66, 143, 196, 'O₂', 'basic');
      return s;
    },
    metin: p => p.view === 'ecmo'
      ? 'Membran lifinin duvarından O₂ kana, CO₂ gaz tarafına geçer. VV-ECMO venöz kanı oksijenlendirir ve karbondioksiti uzaklaştırır. [[L09 s. 19–20]]'
      : 'ECCO₂R’nin hedefi CO₂ uzaklaştırmaktır. Tipik kan akımı 200–1500 mL/dk’dır. ARDS’de mortaliteyi azaltmak için randomize çalışmalar dışında kullanımına güçlü karşı öneri vardır. [[L09 s. 25–26]]'
  });
})();
