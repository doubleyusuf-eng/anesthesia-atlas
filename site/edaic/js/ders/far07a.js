(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = { vb: [640, 285], vbDar: [360, 282] };

  function pompa(S, t, ilac, renk, x, y) {
    const boya = S.renk(renk);
    const piston = 71 + 15 * t / 8;
    const hat = [ [204, 32], [226, 32], [238, 43], [260, 43] ];
    return `<g transform="translate(${x} ${y})">
      <path d="M10 45 Q10 39 16 39 H152 L164 45 H193 Q200 45 200 52 V73 Q200 79 193 79 H16 Q9 79 9 72 Z" fill="var(--chip)" stroke="var(--muted)" stroke-width="2"/>
      <path d="M24 79 v4 h22 v-4 M161 79 v4 h21 v-4" fill="var(--muted)"/>
      <rect x="21" y="54" width="43" height="15" rx="3" fill="var(--paper)" stroke="var(--line)"/>
      <path d="M27 65 h7 v-3 h8 v-4 h14" fill="none" stroke="${boya}" stroke-width="2"/>
      <path d="M68 20 H174 L186 28 H199 V35 H186 L174 43 H68 Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="2"/>
      <path d="M${piston} 23 H173 L185 30 H198 V33 H185 L173 40 H${piston} Z" fill="${boya}" opacity=".53"/>
      <path d="M${piston - 42} 32 h42" stroke="var(--muted)" stroke-width="6"/>
      <path d="M${piston} 22 v19 M${piston - 42} 22 v20" stroke="var(--ink)" stroke-width="5"/>
      <path d="M${piston - 46} 21 v24 h-10 v9 h19 V21 Z" fill="var(--muted)"/>
      <path d="M67 16 v31 M111 19 v8 m10 -8 v5 m10 -5 v8 m10 -8 v5 m10 -5 v8" stroke="var(--muted)" stroke-width="2"/>
      <rect x="198" y="27" width="10" height="10" rx="2" fill="var(--chip)" stroke="var(--muted)"/>
      ${S.cizgi(hat, { renk: 'muted', w: 7 })}${S.cizgi(hat, { renk: 'paper', w: 5 })}
      ${S.akis(hat, t, { renk, n: 3, hiz: 0.25, r: 2.7 })}
      ${S.t(10, 8, ilac, { c: 'b', renk })}</g>`;
  }

  VIZ.a07a_pompa = el => SEKIL.sahne(el, {
    vb: [640, 156], vbDar: [360, 250], hareket: true, sure: 8,
    baslik: 'Enjektör pistonlarının ilerlemesi ve infüzyon hattındaki akış',
    secenek: { id: 'duzen', ad: 'Pompa düzeni', liste: [
      { d: 'ayri', ad: 'Ayrı pompalar' }, { d: 'hizli', ad: 'Remifentanili hızlandır' }, { d: 'karisim', ad: 'Tek pompada karışım' }
    ] },
    ciz: (S, t, p) => {
      if (p.duzen === 'karisim') return pompa(S, t, 'Propofol + alfentanil', 'clin', (S.w - 260) / 2, S.h / 2 - 40);
      return pompa(S, t, 'Propofol', 'basic', S.dar ? 40 : 24, S.dar ? 22 : 32) +
        pompa(S, p.duzen === 'hizli' ? 2 * t : t, 'Remifentanil', 'clin', S.dar ? 40 : 344, S.dar ? 145 : 32);
    },
    metin: p => p.duzen === 'hizli'
      ? 'Yalnız remifentanil pistonu hızlanır. Propofol infüzyonu kendi ayarında sürer. [[K3 s. 75]]'
      : p.duzen === 'ayri'
      ? 'Her piston tek bir ilacı iter. Propofol ve remifentanilin hedefleri ayrı ayrı ayarlanabilir. [[K3 s. 75]]'
      : 'Aynı piston iki ilacı birlikte iter. Alfentanilin hedef konsantrasyonu bağımsız ayarlanamaz. [[K3 s. 75]]'
  });

  // Nitel çizim. Boyutsuz zaman 1 olduğunda iki eğri kesişir ve etki yeri doruğa ulaşır.
  const plazma = u => Math.exp(-u);
  const beyin = u => u * plazma(u);
  VIZ.a07a_bolus = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Bolustan sonra plazma önce, etki yeri gecikerek doruğa ulaşır',
    x: { min: 0, max: 10, ad: 'Bolustan sonra zaman (dk)', adimlar: [0, 2, 10] },
    y: { min: 0, max: 1.05, ad: 'Göreli konsantrasyon' },
    secenek: { id: 'doruk', ad: 'Doruk etki zamanı', liste: [
      { d: '1.7', ad: 'Doruk 1,7 dk' }, { d: '3.9', ad: 'Doruk 3,9 dk' }
    ] },
    egriler: [
      { f: (x,p) => plazma(x / p.doruk), renk: 'basic' },
      { f: (x,p) => beyin(x / p.doruk), renk: 'clin', kesik: true }
    ],
    dikey: p => [{ x: +p.doruk }],
    noktalar: p => [{ x: +p.doruk, y: beyin(1), renk: 'clin' }],
    ek: (S,p,X,Y) => S.t(X(9.8), Y(.94), '━ Plazma', { a: 'end', renk: 'basic', c: 'b' }) +
      S.t(X(9.8), Y(.81), '┄ Etki yeri', { a: 'end', renk: 'clin', c: 'b' }),
    okuma: p => 'Seçilen doruk ' + p.doruk.replace('.', ',') + ' dk. Öncesinde plazma düzeyi, sonrasında beyin düzeyi daha yüksektir. [[K3 s. 76]]'
  });

  VIZ.a07a_analjezi = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'İnfüzyon kesildikten sonra plazma düzeyinin yarıya inmesi',
    x: { min: 0, max: 8, ad: 'Kesildikten sonra zaman (dk)', adimlar: [0, 3, 8] },
    y: { min: 0, max: 1.16, ad: 'Göreli plazma düzeyi' },
    secenek: { id: 'yari', ad: 'Yarılanma aralığının uçları', liste: [
      { d: '3', ad: 'Alt sınır · 3 dk' }, { d: '8', ad: 'Üst sınır · 8 dk' }
    ] },
    egriler: [{ f: (x,p) => x <= +p.yari ? Math.pow(.5, x / p.yari) : NaN, renk: 'clin' }],
    yatay: () => [{ y: .5 }],
    noktalar: p => [{ x: +p.yari, y: .5, renk: 'clin' }],
    ek: (S,p,X,Y) => S.t(X(0) + 4, Y(1) - 10, 'Kesilme anı', { c: 'b' }) +
      S.t(X(0) + 4, Y(.5) + 24, 'Başlangıç düzeyinin yarısı', { c: 'k' }),
    okuma: p => 'Seçilen sınırda plazma düzeyi ' + p.yari + ' dakikada yarıya iner. Analjezi hızla kaybolabileceği için derlenmedeki ağrı önceden planlanır. [[K3 s. 77]]'
  });

  const hiz = dk => dk < 10 ? 10 : dk < 20 ? 8 : 6;
  VIZ.a07a_bristol = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Bristol şemasında bolusu izleyen infüzyon hızları',
    x: { min: 0, max: 30, ad: 'Bolustan sonra zaman (dk)', adimlar: [0, 10, 20] },
    y: { min: 0, max: 12, ad: 'İnfüzyon hızı (mg/kg/h)', adimlar: [0, 6, 8, 10] },
    param: [{ id: 'dk', ad: 'Geçen süre', min: 0, max: 30, adim: 1, deger: 10, birim: 'dk' }],
    ek: (S,p,X,Y) => {
      const basamak = [ [0,10], [10,10], [10,8], [20,8], [20,6], [30,6] ].map(([x,y]) => [X(x),Y(y)]);
      return S.cizgi([...basamak, [X(30),Y(0)], [X(0),Y(0)]], { dolgu: 'basic-soft', renk: 'none' }) +
        S.ok(basamak, { renk: 'basic', w: 3 }) +
        S.cizgi([ [X(p.dk),Y(0)], [X(p.dk),Y(hiz(p.dk))] ], { kesik: true, renk: 'accent' });
    },
    noktalar: p => [{ x: p.dk, y: hiz(p.dk), renk: 'accent' }],
    okuma: p => 'Bolustan sonra ' + p.dk + '. dakikada infüzyon hızı ' + hiz(p.dk) + ' mg/kg/h. [[K3 s. 78]]'
  });
})();
