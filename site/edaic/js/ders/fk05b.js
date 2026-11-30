(function () {
  'use strict';
  const VIZ = window.VIZ;
  const frame = { vb: [640, 260], vbDar: [360, 240] };
  const cycle = 2 * Math.PI;
  const choice = (ad, labels) => ({ id: 'mod', ad, liste: labels.map(ad => ({ ad, d: ad })) });
  const range = (id, ad, min, max, adim, deger) => ({ id, ad, min, max, adim, deger });
  const ratio = n => n.toLocaleString('tr-TR', { maximumFractionDigits: 3 });

  VIZ.fk05b_hareket = el => SEKIL.grafik(el, {
    ...frame, baslik: 'Sarkaç uzunluğu ve salınım periyodu',
    x: { min: 0, max: 4, ad: 'Zaman / başlangıç periyodu', adimlar: [0, 1, 2, 3, 4] },
    y: { min: -1, max: 1, ad: 'Yer değiştirme / genlik', adimlar: [-1, 0, 1] },
    param: [range('L', 'Uzunluk / başlangıç uzunluğu', 1, 4, 1, 1)],
    egriler: [{ f: (x, p) => Math.sin(cycle * x / Math.sqrt(p.L)) }],
    okuma: p => 'Periyot başlangıç değerinin <b>' + ratio(Math.sqrt(p.L)) + '</b> katı, frekans ise <b>' +
      ratio(1 / Math.sqrt(p.L)) + '</b> katıdır. [[K6 s. 87]]',
  });

  VIZ.fk05b_sonum = el => SEKIL.grafik(el, {
    ...frame, baslik: 'Aynı yer değiştirmeden dengeye dönüş',
    secenek: choice('Sönüm', ['Hafif', 'Kritik', 'Ağır']),
    x: { min: 0, max: 12, adimlar: [], ad: 'Zaman →' },
    y: { min: -1, max: 1, adimlar: [0], ad: 'Yer değiştirme' },
    yatay: () => [{ y: 0 }],
    ek: (S, p, X, Y) => S.t(X(0) + 6, Y(0) + 18, 'Denge', { c: 'k m' }),
    egriler: [{ f: (x, p) => {
      // Aynı başlangıç konumu ve sıfır başlangıç hızı için nitel karşılaştırma.
      if (p.mod === 'Kritik') return (1 + x) * Math.exp(-x);
      if (p.mod === 'Ağır') return (4 * Math.exp(-x / 4) - 0.25 * Math.exp(-4 * x)) / 3.75;
      return Math.exp(-0.14 * x) * (Math.cos(x) + 0.14 * Math.sin(x));
    } }],
    okuma: p => ({
      Hafif: 'Kütle dengeyi tekrar tekrar geçer, her tepenin genliği öncekinden küçüktür. [[K6 s. 88–89]]',
      Kritik: 'Kritik sönüm cihaz tasarımında önemli bir unsurdur; hafif sönüm aşırı sıçramaya, ağır sönüm çok yavaş dönüşe yol açar. [[K6 s. 88–89]]',
      Ağır: 'Salınım bastırılmıştır, ancak sistemin dengeye dönmesi uzun sürer. [[K6 s. 88–89]]',
    })[p.mod],
  });

  VIZ.fk05b_transduser = el => SEKIL.cizim(el, {
    baslik: 'Arter kateteri ve transdüser diyaframı',
    giris: 'Salınımı başlatabilen ve sönüme katkı veren parçaları bulun. [[K6 s. 89]]',
    gorunumler: [{ ad: 'Boyuna kesit', resim: 'img/fizik/05b-transduser.webp', en: 1024, boy: 512,
      kirp: [0, 120, 1024, 300], noktalar: [
        { x: 320, y: 269, ad: 'Kateter', metin: 'Kateter içindeki sürtünme salınımı söndürür. [[K6 s. 89]]' },
        { x: 822, y: 270, ad: 'Transdüser diyaframı', metin: 'Diyafram salınma eğilimindedir; sönüm çok az ya da çok fazla olursa kaydedilen dalga biçimi bozulur ve basınç ölçümü hatalı olur. [[K6 s. 89]]' },
      ] }],
  });

  VIZ.fk05b_tel = el => SEKIL.sahne(el, {
    baslik: 'Sabit uçlu telin dört titreşim modu', vb: [640, 300], vbDar: [360, 300],
    hareket: true, sure: 4,
    param: [range('n', 'Vurgulanan harmonik', 1, 4, 1, 1)],
    ciz: (S, t, { n }) => {
      const left = 53, right = S.w - 26;
      let svg = S.t(left, 20, 'Sabit uçlar arasında titreşim', { c: 'k m' });
      for (let mode = 1; mode <= 4; mode++) {
        const y = 60 + (mode - 1) * 66;
        const selected = mode === n;
        const points = phase => Array.from({ length: 97 }, (_, i) => [
          S.lerp(left, right, i / 96), y - 22 * Math.sin(mode * Math.PI * i / 96) * phase
        ]);
        const ink = selected ? 'accent' : 'muted';
        if (selected) {
          svg += S.cizgi([...points(1), ...points(-1).reverse()], { renk: 'none', dolgu: 'accent-soft' });
          svg += S.cizgi(points(1), { renk: ink, kesik: true, w: 1, soluk: true }) +
            S.cizgi(points(-1), { renk: ink, kesik: true, w: 1, soluk: true });
        }
        svg += S.t(left - 16, y + 5, mode === 1 ? 'f' : mode + 'f', { a: 'end', c: 'b', renk: ink });
        for (const x of [left, right]) {
          svg += S.kutu(x - 3, y - 10, 6, 20, { r: 1, dolgu: 'line', renk: 'muted' });
        }
        svg += S.cizgi([ [left, y], [right, y] ], { renk: 'line', kesik: true, w: 1 }) +
          S.cizgi(points(Math.cos(cycle * mode * t / 4)), { renk: ink, w: selected ? 3.5 : 2 });
        for (let j = 0; j <= mode; j++) {
          svg += S.daire(S.lerp(left, right, j / mode), y, selected ? 4 : 3,
            { renk: ink, dolgu: 'paper', w: 2 });
        }
      }
      return svg;
    },
    metin: ({ n }) => 'Vurgulanan telin frekansı <b>' + (n === 1 ? 'f' : n + 'f') +
      '</b>. İki uçla birlikte <b>' + (n + 1) + ' düğüm</b> titreşim boyunca yerinde kalır. [[K6 s. 89–90]]',
  });

  VIZ.fk05b_fourier = el => SEKIL.grafik(el, {
    ...frame, baslik: 'Bileşenlerden dalga biçimine',
    x: { min: 0, max: 1, ad: 'Bir kalp döngüsü', adimlar: [0, 1] },
    y: { min: -2, max: 2, ad: 'Bağıl genlik', adimlar: [0] },
    param: [range('a', 'İkinci bileşenin bağıl genliği', 0, 1, 0.1, 0.5)],
    egriler: [
      { f: x => Math.sin(cycle * x), renk: 'basic', kesik: true, w: 2 },
      { f: (x, p) => p.a * Math.sin(2 * cycle * x), renk: 'clin', kesik: true, w: 2 },
      { f: (x, p) => Math.sin(cycle * x) + p.a * Math.sin(2 * cycle * x) },
    ],
    okuma: p => p.a === 0 ? 'İkinci bileşen sıfırken toplam, temel sinüs dalgasıyla çakışır. [[K6 s. 90–91]]' :
      'Kesikli çizgiler temel frekans ile ikinci harmoniği, düz çizgi her andaki toplamlarını gösterir. [[K6 s. 90–91]]',
  });

  VIZ.fk05b_spektrum = el => SEKIL.grafik(el, {
    baslik: 'Arter basıncının çizgi spektrumu', vb: [640, 280], vbDar: [360, 285],
    secenek: choice('Gösterilen bileşenler', ['Kalp ve solunum', 'Kalp']),
    x: { min: 0, max: 4.15, ad: 'Frekans (Hz)', adimlar: [0.15, 1.25, 2.5, 3.75] },
    y: { min: 0, max: 1.22, ad: 'Bağıl genlik', adimlar: [] },
    ek: (S, p, X, Y) => {
      const peaks = [
        { hz: 1.25, height: 1, label: 'Kalp', color: 'accent' },
        { hz: 2.5, height: 0.55, label: '2f', color: 'basic' },
        { hz: 3.75, height: 0.27, label: '3f', color: 'basic' },
      ];
      if (p.mod === 'Kalp ve solunum') peaks.push({ hz: 0.15, height: 0.18, label: 'Solunum', color: 'clin' });
      return peaks.map(({ hz, height, label, color }) =>
        S.cizgi([ [X(hz), Y(0)], [X(hz), Y(height)] ], { renk: color, w: 4 }) +
        S.daire(X(hz), Y(height), 4, { renk: color, dolgu: 'paper' }) +
        S.t(X(hz), Y(height) - 10, label, { a: hz < 1 ? 'start' : 'middle', c: 'b k', renk: color })
      ).join('');
    },
    okuma: p => '75 atım/dk, <b>1,25 Hz</b> temel frekansa karşılık gelir. Harmonikler 2,5 ve 3,75 Hz’dedir. [[K6 s. 91]]' +
      (p.mod === 'Kalp ve solunum' ? ' Ventilasyon <b>0,15 Hz</b> tepesiyle ayırt edilir. [[K6 s. 91]]' : ''),
  });

  function ambulance(S, x, y, direction) {
    const wheel = dx => S.daire(dx, -3, 7, { dolgu: 'ink' }) + S.daire(dx, -3, 2.5, { dolgu: 'paper' });
    return `<g transform="translate(${x} ${y}) scale(${direction || 1} 1)">
      <path d="M-28 -5 V-27 Q-28 -31 -24 -31 H8 L19 -26 L27 -15 L32 -12 V-5 Z"
        fill="${S.renk('paper')}" stroke="${S.renk('ink')}" stroke-width="2"/>
      <path d="M8 -27 L17 -23 L22 -16 H8 Z" fill="${S.renk('basic-soft')}" stroke="${S.renk('basic')}"/>
      <path d="M-24 -11 H27" stroke="${S.renk('clin')}" stroke-width="3"/>
      <path d="M-16 -22 H-6 M-11 -27 V-17" stroke="${S.renk('clin')}" stroke-width="3"/>
      <rect x="-4" y="-36" width="8" height="5" rx="2" fill="${S.renk('accent')}"/>
      ${wheel(-17)}${wheel(18)}</g>`;
  }

  function listener(S, x, y, facing) {
    return `<g transform="translate(${x} ${y}) scale(${facing} 1)" fill="${S.renk('basic-soft')}"
      stroke="${S.renk('basic')}" stroke-linejoin="round" stroke-width="2">
      <path d="M-5 -21 Q-10 -25 -8 -32 Q-6 -39 1 -37 Q6 -36 6 -31 L9 -27 L6 -26 Q7 -21 2 -21 V-17 H-5 Z"/>
      <path d="M-5 -18 Q-12 -16 -12 -5 V0 H8 V-8 Q8 -16 2 -18 Z"/></g>`;
  }

  VIZ.fk05b_doppler = el => SEKIL.sahne(el, {
    baslik: 'Ambulans sireninden yayılan ses', vb: [640, 235], vbDar: [360, 235],
    hareket: true, sure: 8,
    secenek: choice('Kaynağın hareketi', ['Sağa doğru', 'Durağan', 'Sola doğru']),
    ciz: (S, t, p) => {
      const dir = p.mod === 'Durağan' ? 0 : p.mod === 'Sağa doğru' ? 1 : -1;
      const speed = S.w * 0.035, sound = S.w * 0.105, road = 143, sirenY = road - 41;
      const position = time => S.w / 2 + dir * speed * (time - 4);
      let svg = S.kutu(0, road, S.w, 12, { r: 0, renk: 'none', dolgu: 'line' });
      // Her cephe, sirenin yayım anındaki konumundan aynı hızla genişler.
      svg += '<g clip-path="url(#fk05b-ses-alani)"><defs><clipPath id="fk05b-ses-alani"><rect width="' +
        S.w + '" height="169"/></clipPath></defs>';
      for (let emission = Math.floor(t) - 10; emission <= t; emission++) {
        svg += S.daire(position(emission), sirenY, (t - emission) * sound,
          { dolgu: 'none', renk: 'basic', w: 1.4 });
      }
      svg += '</g>' + ambulance(S, position(t), road - 5, dir) +
        listener(S, 22, road, 1) + listener(S, S.w - 22, road, -1);
      const pitch = side => dir === 0 ? 'Aynı perde' : dir === side ? 'Tiz ses' : 'Pes ses';
      return svg + S.t(13, 198, pitch(-1), { c: 'b' }) +
        S.t(S.w - 13, 198, pitch(1), { a: 'end', c: 'b' });
    },
    metin: p => p.mod === 'Durağan' ? 'Siren dururken iki dinleyiciye de ses cepheleri aynı sıklıkta ulaşır. [[K6 s. 92]]' :
      'Sirenin yaklaştığı dinleyiciye cepheler daha sık, uzaklaştığı dinleyiciye daha seyrek ulaşır. Sesin yayılma hızı aynıdır. [[K6 s. 92]]',
  });

  VIZ.fk05b_isik = el => SEKIL.grafik(el, {
    ...frame, baslik: 'Uzaklığa göre yüzeye düşen güç',
    x: { min: 1, max: 4, ad: 'Bağıl uzaklık (r/r₀)', adimlar: [1, 2, 3, 4] },
    y: { min: 0, max: 1, ad: 'Bağıl ışınım şiddeti', adimlar: [0, 1] },
    param: [range('r', 'Uzaklık / başlangıç uzaklığı', 1, 4, 1, 2)],
    egriler: [{ f: r => 1 / (r * r) }],
    noktalar: p => [{ x: p.r, y: 1 / (p.r * p.r) }],
    okuma: p => 'Uzaklık <b>' + p.r + 'r₀</b> iken aynı güç <b>' + p.r ** 2 +
      '</b> kat alana yayılır ve birim alana düşen güç başlangıcın <b>1/' + p.r ** 2 + '</b>’i olur. [[K6 s. 93]]',
  });
})();
