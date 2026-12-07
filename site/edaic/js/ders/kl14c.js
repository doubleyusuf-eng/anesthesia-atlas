(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const f1 = (v) => String(Math.round(v * 10) / 10);
  const CIFT = /(-?\d+(?:\.\d+)?)[ ,]+(-?\d+(?:\.\d+)?)/g;
  /* hz: tasarım koordinatını ekrana taşıyan eşleme; d() yalnız mutlak M/L/C/Q/Z yollarını dönüştürür */
  const hz = (pf, k = 1) => ({ k, p: pf, d: (s) => s.replace(CIFT, (m, a, b) => { const q = pf(+a, +b); return f1(q[0]) + ' ' + f1(q[1]); }) });
  const olcek = (k, ox, oy, x0 = 0, y0 = 0) => hz((x, y) => [ox + (x - x0) * k, oy + (y - y0) * k], k);
  const ic = (H, k, dx, dy, ayna) => hz((x, y) => H.p(dx + (ayna ? 230 - x : x) * k, dy + y * k), H.k * k);
  const yol = (S, d, dolgu, renk, w = 1.8, op = 1, kesik) =>
    `<path d="${d}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${f1(w)};opacity:${op};stroke-linejoin:round;stroke-linecap:round${kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const elips = (S, x, y, rx, ry, dolgu, renk, w = 1.2, op = 1) =>
    `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${w};opacity:${op}"/>`;
  const boru = (S, d, renk, w) => yol(S, d, null, renk, w) + yol(S, d, null, renk + '-soft', Math.max(1, w - 4));
  const nokta = (S, x, y, r, renk, op = 1) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" style="fill:${S.renk(renk)};stroke:${S.renk('paper')};stroke-width:1;opacity:${op}"/>`;
  const etiket = (S, q, s, o) => S.t(q[0], q[1], s, o);
  const akisH = (S, H, pts, t, o) => S.akis(pts.map((q) => H.p(q[0], q[1])), t, o);
  /* yumru (tümör) yolu: merkez, yarıçap, girinti */
  const yumru = (S, H, cx, cy, r, oran = 0.85) => {
    const pts = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * 2 * Math.PI, rr = r * (1 + 0.08 * Math.sin(3 * a) + 0.05 * Math.cos(5 * a));
      pts.push(H.p(cx + rr * Math.cos(a), cy + rr * oran * Math.sin(a)));
    }
    return S.d(pts) + 'Z';
  };

  /* Böbrek + adrenal bez (yerel kutu 0..230 × 0..250); korteks dışta, medulla içte */
  const BOBREK = 'M60 112C22 118 14 205 56 228C92 246 158 240 176 206C166 188 150 178 152 162C154 146 168 136 176 122C160 98 100 100 60 112Z';
  const PELVIS = 'M174 160C150 158 132 166 130 176C128 188 146 194 172 190';
  const URETER = 'M160 192C166 206 170 222 172 244';
  const KORTEKS = 'M50 118C54 72 92 34 120 28C146 46 172 82 180 120C148 104 88 102 50 118Z';
  const MEDULLA = 'M82 106C90 80 108 60 120 54C134 70 146 88 152 106C128 98 104 98 82 106Z';
  function bez(S, H, o = {}) {
    let s = yol(S, H.d(BOBREK), 'basic-soft', 'basic', 1.8);
    s += yol(S, H.d(PELVIS), 'paper', 'basic', 1.3) + yol(S, H.d(URETER), null, 'basic', Math.max(1.5, 4 * H.k));
    const op = o.atrofi ? 0.35 : 1;
    s += yol(S, H.d(KORTEKS), 'warn-soft', 'warn', 1.8, op, o.atrofi);
    s += yol(S, H.d(MEDULLA), 'clin-soft', 'clin', 1.3, op);
    if (o.adenom) s += yol(S, yumru(S, H, 154, 90, 13, 0.9), 'crit-soft', 'crit', 1.6);
    if (o.tumor) s += yol(S, yumru(S, H, 116, 62, 40), 'crit-soft', 'crit', 1.8);
    return s;
  }

  /* ---------- 1) Adrenal bez, RAAS ve distal tübül (mekanizma animasyonu) ---------- */
  VIZ.kl14c_adrenal = (el) => SEKIL.sahne(el, {
    baslik: 'Adrenal bez, renin–aldosteron ekseni ve distal tübül', vb: [640, 330], vbDar: [360, 628], hareket: true,
    secenek: { id: 'm', ad: 'Durum seçin', liste: [
      { d: 'normal', ad: 'Normal fizyoloji' }, { d: 'primer', ad: 'Primer' }, { d: 'sekonder', ad: 'Sekonder' }, { d: 'eksik', ad: 'Eksiklik' }] },
    ciz: adrCiz, metin: (p) => ADR_METIN[p.m]
  });
  const ADR = {
    normal: { ren: 0.5, ald: 0.5, kor: 0.5, sonuc: 'Na⁺ ve su tutulur, K⁺ ve H⁺ atılır', renk: 'ok', neden: null },
    primer: { ren: 0.12, ald: 0.95, kor: 0.5, sonuc: 'ECF ↑ · K⁺ ↓ · metabolik alkaloz', renk: 'crit',
      neden: ['Kaynak: tek taraflı adenom (Conn), iki taraflı', 'hiperplazi, çok nadiren karsinom'] },
    sekonder: { ren: 0.95, ald: 0.9, kor: 0.5, sonuc: 'ECF ↑ · K⁺ ↓ · metabolik alkaloz', renk: 'crit',
      neden: ['Renin kaynağı: KKY, asitli siroz, nefrotik', 'sendrom, renal arter stenozu'] },
    eksik: { ren: null, ald: 0.08, kor: 0.08, sonuc: 'Hipovolemi · Na⁺ ↓ · K⁺ ↑ · asidoz', renk: 'warn',
      neden: ['İki bezin atrofisi/yıkımı: kortizol de eksik;', 'izole mineralokortikoid eksikliği çok nadir'] }
  };
  const ADR_METIN = {
    normal: 'Korteks aldosteron, kortizol (stres yokken ≈20 mg/gün) ve androjen salgılar; medulla katekolamin üretir, bunun %80’i epinefrindir. [[K7 s. 1426–1427]] Renin–anjiyotensin sistemi (özellikle anjiyotensin III), ACTH, asidoz ve hiperkalemi aldosteronu uyarır; aldosteron distal tübül ve toplayıcı kanalda Na⁺ ile suyu geri emdirir, K⁺ ve H⁺ salgılatır. [[K7 s. 1427]]',
    primer: 'Primer aldosteronizmde aldosteron reninden bağımsız artar; renin baskılanır (kesik ok). Hipokalemi, hipertansiyon ve artmış aldosteron/renin oranı tipiktir. [[K7 s. 1428]] Net etki hacim genişlemesi, K⁺ düşüşü ve metabolik alkalozdur. [[K7 s. 1427]]',
    sekonder: 'Sekonder hiperaldosteronizmde uyarı böbrekten gelir: aldosteronla birlikte plazma renin aktivitesi de yüksektir. Preoperatif spironolakton bozuklukları düzeltir, ortostatizm hacmi gösterir. [[K7 s. 1428]]',
    eksik: 'İki adrenal bezin atrofisi ya da yıkımı aldosteron ve kortizolü birlikte azaltır; Na⁺ idrarla kaybolur, K⁺ ve H⁺ tutulur. [[K7 s. 1428–1430]] Bu tablo hiponatremi, hipovolemi, hipotansiyon, hiperkalemi ve metabolik asidozla seyreder. [[K7 s. 1429–1430]]'
  };
  function gosterge(S, x, y, w, ad, v) {
    const lab = S.dar ? 104 : 92, lx = x + lab, lw = w - lab - 26;
    let s = S.t(x, y + 13, ad, { c: 'k b' });
    s += S.kutu(lx, y, lw, 16, { r: 8, dolgu: 'paper', renk: 'line' });
    s += yol(S, `M${f1(lx + lw / 2)} ${y - 4}L${f1(lx + lw / 2)} ${y + 20}`, null, 'muted', 1.2, 1, true);
    if (v == null) return s + S.t(lx + lw + 8, y + 13, '—', { c: 'k m' });
    const col = v > 0.8 ? 'crit' : v < 0.2 ? 'warn' : 'ok';
    s += S.kutu(lx, y, Math.max(16, lw * v), 16, { r: 8, dolgu: col, renk: col });
    return s + S.t(lx + lw + 8, y + 13, v > 0.8 ? '↑' : v < 0.2 ? '↓' : 'N', { c: 'b', renk: col });
  }
  function tubul(S, x, y, w, t, st, eks) {
    const a = st.ald;
    let s = S.t(x, y - 10, 'Distal tübül ve toplayıcı kanal', { c: 'k b' });
    s += S.kutu(x, y, w, 40, { r: 18, dolgu: 'paper', renk: 'basic' });
    s += S.t(x + w - 10, y + 26, 'lümen → idrar', { a: 'end', c: 'k m' });
    const n = Math.floor(w / 54), cw = w / n;
    for (let i = 0; i < n; i++) {
      s += S.kutu(x + i * cw + 2, y + 44, cw - 4, 50, { r: 12, dolgu: 'basic-soft', renk: 'basic', w: 1.2 });
      s += elips(S, x + i * cw + cw / 2, y + 72, 9, 6, 'basic', 'basic', 1, 0.45);
    }
    s += S.kutu(x, y + 104, w, 36, { r: 18, dolgu: 'crit-soft', renk: 'crit' });
    s += S.t(x + 10, y + 127, 'Peritübüler kapiller', { c: 'k m' });
    const hiz = 0.25 + 0.35 * a;
    [0.14, 0.4, 0.66].forEach((u, i) => {
      const xi = x + w * u, xk = xi + w * 0.08;
      if (!eks) s += S.akis([ [xi, y + 18], [xi, y + 122]], t + i * 0.7, { renk: 'basic', n: Math.max(1, Math.round(1 + a * 3)), hiz, r: 4.5 });
      if (!eks) s += S.akis([ [xk, y + 122], [xk, y + 18]], t + i * 0.4, { renk: i % 2 ? 'crit' : 'warn', n: Math.max(1, Math.round(a * 3)), hiz, r: 4 });
    });
    if (eks) {
      s += S.akis([ [x + 12, y + 20], [x + w - 12, y + 20]], t, { renk: 'basic', n: 7, hiz: 0.18, r: 4.5 });
      for (let i = 0; i < 7; i++) s += nokta(S, x + w * (0.5 + i * 0.07), y + 122 + (i % 2 ? -6 : 6), 4, i % 2 ? 'crit' : 'warn');
    }
    const ly = y + 160, lg = eks ? ['Na⁺ kaybı', 'K⁺ tutulur', 'H⁺ tutulur'] : ['Na⁺ emilir', 'K⁺ atılır', 'H⁺ atılır'];
    ['basic', 'warn', 'crit'].forEach((c, i) => {
      const lx = x + i * (S.dar ? 116 : 108);
      s += nokta(S, lx + 5, ly - 5, 5, c) + S.t(lx + 15, ly, lg[i], { c: 'k' });
    });
    s += S.t(x, ly + 24, st.sonuc, { c: 'b k', renk: st.renk });
    if (st.neden) s += S.t(x, ly + 46, st.neden, { c: 'k m', lh: 17 });
    return s;
  }
  function adrCiz(S, t, p) {
    const m = p.m, st = ADR[m], dar = S.dar;
    const H = dar ? olcek(1, 40, 4) : olcek(1, 20, 30);
    let s = '';
    /* renin → anjiyotensin halkası (böbrekten kortekse) */
    const lev = st.ren == null ? 0.35 : st.ren;
    s += S.ok([ [22, 176], [4, 176], [4, 24], [78, 24], [80, 62]].map((q) => H.p(q[0], q[1])),
      { renk: m === 'sekonder' ? 'crit' : 'muted', w: 1.2 + 3 * lev, kesik: m === 'primer' || m === 'eksik', soluk: m === 'eksik' });
    s += etiket(S, H.p(10, 16), 'Renin → AT II/III', { c: 'k b', renk: m === 'sekonder' ? 'crit' : 'muted' });
    s += bez(S, H, { adenom: m === 'primer', atrofi: m === 'eksik' });
    /* aldosteron oku */
    const yolA = dar ? [H.p(172, 96), [336, 100], [336, 410]] : [H.p(172, 96), [262, 126], [262, 170], [298, 170]];
    s += S.ok(yolA, { renk: 'warn', w: 1.2 + 3.4 * st.ald, soluk: m === 'eksik' });
    s += S.t(dar ? 222 : 196, dar ? 94 : 120, 'Aldosteron', { c: 'k b', renk: 'warn' });
    /* göstergeler */
    const gx = dar ? 10 : 300, gw = dar ? 316 : 320, gy = dar ? 262 : 10;
    s += gosterge(S, gx, gy, gw, 'Renin', st.ren) + gosterge(S, gx, gy + 22, gw, 'Aldosteron', st.ald) + gosterge(S, gx, gy + 44, gw, 'Kortizol', st.kor);
    s += tubul(S, dar ? 10 : 300, dar ? 350 : 100, dar ? 340 : 320, t, st, m === 'eksik');
    /* korteks / medulla lejantı */
    const by = dar ? 600 : 296;
    s += nokta(S, (dar ? 10 : 20) + 5, by - 5, 5, 'warn') + nokta(S, (dar ? 10 : 20) + 5, by + 13, 5, 'clin');
    s += S.t((dar ? 10 : 20) + 15, by, dar ? ['Korteks: aldosteron, kortizol ve androjen', 'Medulla: %80 epinefrin'] : ['Korteks: aldosteron, kortizol, androjen', 'Medulla: katekolamin, %80 epinefrin'], { c: 'k', lh: 18 });
    return s;
  }

  /* ---------- 2) Hidrokortizon stres dozu: iki rejimin 24 saatlik toplam dozu ---------- */
  VIZ.kl14c_steroid = (el) => SEKIL.grafik(el, {
    baslik: 'Hidrokortizon stres dozu: iki rejimin toplam dozu', vb: [640, 340], vbDar: [380, 400],
    x: { min: 0, max: 24, ad: 'Ameliyat başlangıcından sonra saat', adimlar: [0, 8, 16, 24] },
    y: { min: 0, max: 350, ad: 'Toplam hidrokortizon (mg)', adimlar: [0, 100, 200, 300] },
    secenek: { id: 'r', ad: 'Rejim', liste: [{ d: 'iki', ad: 'İki rejim' }, { d: 'gel', ad: 'Geleneksel' }, { d: 'dus', ad: 'Düşük doz' }] },
    param: [{ id: 'h', ad: 'Okunan saat', min: 0, max: 24, adim: 1, deger: 12, birim: 'sa' }],
    egriler: [
      { f: (x) => gel(x), renk: 'clin', w: 3, goster: (p) => p.r !== 'dus' },
      { f: (x) => dus(x), renk: 'ok', w: 3, goster: (p) => p.r !== 'gel' },
      { f: (x) => endo(x), renk: 'muted', kesik: true }
    ],
    dikey: (p) => [{ x: p.h, ad: `${p.h} sa` }],
    noktalar: (p) => [
      ...(p.r !== 'dus' ? [{ x: p.h, y: gel(p.h), renk: 'clin' }] : []),
      ...(p.r !== 'gel' ? [{ x: p.h, y: dus(p.h), renk: 'ok' }] : [])
    ],
    ek: (S, p, X, Y) => {
      let s = S.cizgi([ [X(0), Y(300)], [X(24), Y(300)] ], { renk: 'crit', w: 1.5, kesik: true });
      s += S.t(X(0.4), Y(300) - 8, S.dar ? 'Maks. stres >300 mg/gün' : 'Maksimal streste günlük kortizol >300 mg', { c: 'k', renk: 'crit' });
      if (p.r !== 'dus') [0, 8, 16].forEach((h, i) => {
        s += S.ok([ [X(h) + 1, Y(100 * i) - 2], [X(h) + 1, Y(100 * (i + 1)) + 6]], { renk: 'clin', w: 2.4 });
        s += S.t(X(h) + 7, Y(100 * (i + 1)) + 16, i ? (S.dar ? '100' : '100 mg İV') : (S.dar ? '100 geleneksel' : 'Geleneksel: 100 mg İV'), { c: 'k b', renk: 'clin' });
      });
      if (p.r !== 'gel') {
        s += S.t(X(0) + 7, Y(25) - 8, S.dar ? '25 düşük doz' : 'Düşük doz: 25 mg indüksiyonda', { c: 'k b', renk: 'ok' });
        s += S.t(X(S.dar ? 15 : 17), Y(dus(17)) + (S.dar ? 26 : -12), S.dar ? '+100/24 sa' : '+100 mg / 24 sa infüzyon', { c: 'k b', renk: 'ok', a: 'middle' });
      }
      s += S.t(X(23.6), Y(endo(23.6)) - 8, S.dar ? '≈20 mg/gün' : 'stressiz endojen ≈20 mg/gün', { c: 'k', renk: 'muted', a: 'end' });
      return s;
    },
    okuma: (p) => {
      const h = p.h, g = gel(h), d = Math.round(dus(h)), e = Math.round(endo(h));
      const a = p.r !== 'dus' ? `geleneksel rejimde <b>${g} mg</b>` : '', b = p.r !== 'gel' ? `düşük doz rejimde <b>${d} mg</b>` : '';
      return `${h}. saate kadar verilen toplam hidrokortizon: ${[a, b].filter(Boolean).join(', ')}; stressiz endojen üretim aynı sürede ≈${e} mg’dır. [[K7 s. 1430]] Geleneksel rejim ameliyat sabahından 8 saatte bir 100 mg’dır, çünkü maksimal streste kortizol salgısı 300 mg/gün’ü aşabilir; düşük doz rejim (indüksiyonda 25 mg, sonra 24 saatte 100 mg) eşit ya da daha yüksek kortizol düzeyi sağlar ve diyabetlide uygundur. [[K7 s. 1430]]`;
    }
  });
  const gel = (x) => (x >= 24 ? 300 : 100 * (Math.floor(x / 8) + 1));
  const dus = (x) => 25 + (100 * x) / 24;
  const endo = (x) => (20 * x) / 24;

  /* ---------- 3) Feokromositoma: katekolamin, α₁ reseptör, monitör (mekanizma animasyonu) ---------- */
  VIZ.kl14c_feo = (el) => SEKIL.sahne(el, {
    baslik: 'Feokromositoma: katekolamin, α₁ reseptör ve hemodinami', vb: [640, 336], vbDar: [360, 530], hareket: true,
    secenek: { id: 'd', ad: 'Aşama', liste: [
      { d: 'yok', ad: 'Blokajsız' }, { d: 'alfa', ad: '1 α-blokaj' }, { d: 'beta', ad: '2 α + β' },
      { d: 'manip', ad: '3 Manipülasyon' }, { d: 'lig', ad: '4 Ven ligasyonu' }, { d: 'yanlis', ad: 'Yanlış: α’sız β' }] },
    ciz: feoCiz, metin: (p) => FEO_METIN[p.d]
  });
  const FEO = {
    yok: { cat: 1, a: 0, b: 0, r: 10, kb: 'yuksek', kh: 2.0,
      d: 'Paroksismal HT, baş ağrısı, terleme, çarpıntı', dd: ['Paroksismal HT, baş ağrısı,', 'terleme, çarpıntı'] },
    alfa: { cat: 1, a: 1, b: 0, r: 28, kb: 'normal', kh: 1.9,
      d: 'Fenoksibenzamin: KB ↓, plazma hacmi ↑, Hct ↓ (gizli anemi)', dd: ['Fenoksibenzamin: KB ↓,', 'plazma hacmi ↑, Hct ↓'] },
    beta: { cat: 1, a: 1, b: 1, r: 28, kb: 'normal', kh: 1.15,
      d: 'β-bloker ancak α-blokaj iyice yerleştikten sonra', dd: ['β-bloker ancak α-blokaj', 'iyice yerleştikten sonra'] },
    yanlis: { cat: 1, a: 0, b: 1, r: 7, kb: 'cok', kh: 1.15,
      d: 'α-blokajsız β-blokaj → yıkıcı hipertansiyon', dd: ['α-blokajsız β-blokaj →', 'yıkıcı hipertansiyon'] },
    manip: { cat: 2.2, a: 1, b: 1, r: 18, kb: 'dalga', kh: 1.5,
      d: 'Fentolamin · nitroprussid · nikardipin · klevidipin', dd: ['Fentolamin · nitroprussid ·', 'nikardipin · klevidipin'] },
    lig: { cat: 0, a: 1, b: 1, r: 24, kb: 'dusuk', kh: 1.2, lig: 1, vp: 1,
      d: 'Hipotansiyon → hacim + fenilefrin / norepinefrin', dd: ['Hipotansiyon → hacim +', 'fenilefrin / norepinefrin'] }
  };
  const FEO_METIN = {
    yok: 'Tümörden salınan katekolaminler arteriol α₁ reseptörlerini uyarır: damar daralır, kalp hızlanır. Paroksismal hipertansiyon, baş ağrısı, terleme ve çarpıntı ana bulgulardır; tanısız tümör karın manipülasyonunda beklenmedik hipertansiyon ve taşikardiyle ortaya çıkabilir. [[K7 s. 1431]]',
    alfa: 'Nonkompetitif α-bloker fenoksibenzamin hipertansiyonu ve kronik hipovolemiyi düzeltir; dolaşan hacim genişledikçe hematokritin düşmesi altta yatan anemiyi açığa çıkarabilir. Yeterliği istirahat ve ortostatik KB, kalp hızı, ventriküler ektopi ve EKG iskemisiyle değerlendirilir. [[K7 s. 1431]]',
    beta: 'Kalp hızını kontrol etmek gerekirse β-blokaja ancak α-blokaj iyice sağlandıktan sonra başlanır; monitörde hız yavaşlar, KB normal kalır. [[K7 s. 1431]]',
    yanlis: 'α-blokaj olmadan başlanan β-blokaj feokromositomalı hastada yıkıcı hipertansiyonu tetikleyebilir: reseptörler açık, damar dar, basınç çok yüksek. [[K7 s. 1431]]',
    manip: 'İndüksiyon ve tümör manipülasyonunda katekolamin salımı artar; invaziv arter basıncı izlenir ve entübasyon derin anestezi sağlanmadan denenmez. Fentolamin, nitroprussid, nikardipin ya da klevidipin kullanılır; efedrin, hipoventilasyon, büyük ketamin bolusu, halotan ve yüksek doz atrakuryum ya da morfinden kaçınılır. [[K7 s. 1432]]',
    lig: 'Tümör veni bağlanınca katekolamin akışı durur; hipovolemi, süren adrenerjik blokaj ve yüksek katekolaminlere gelişmiş tolerans hipotansiyon yapar. Hacim eko ya da noninvaziv debi/atım hacmiyle değerlendirilir, sıklıkla fenilefrin ya da norepinefrin infüzyonu gerekir. [[K7 s. 1432]]'
  };
  function feoTumor(S, H, t, st) { /* tasarım kutusu 10..240 × 10..300 */
    const B = ic(H, 0.75, 10, 70);
    let s = yol(S, H.d('M200 24L226 24L226 300L200 300Z'), 'basic-soft', 'basic', 1.6);
    s += boru(S, H.d('M120 103L202 103'), 'basic', Math.max(7, 12 * H.k));
    s += bez(S, B, { tumor: true });
    if (st.lig) s += yol(S, H.d('M161 90L161 116'), null, 'ink', 4) + yol(S, H.d('M171 90L171 116'), null, 'ink', 4);
    if (st.cat > 0) s += akisH(S, H, [ [98, 104], [200, 104], [213, 104], [213, 26]], t, { renk: 'accent', n: Math.round(4 * st.cat), hiz: st.cat > 1.5 ? 0.3 : 0.18, r: 4 });
    s += etiket(S, H.p(14, 56), 'Feokromositoma', { c: 'k b', renk: 'crit' });
    s += etiket(S, H.p(213, 18), 'VCI', { c: 'k b', a: 'middle' });
    if (!S.dar) s += etiket(S, H.p(165, 132), st.lig ? 'Ven bağlandı' : 'Adrenal ven', { c: 'k', a: 'middle', renk: st.lig ? 'ink' : 'muted' });
    else if (st.lig) s += etiket(S, H.p(120, 150), 'Ven bağlandı', { c: 'k b' });
    return s;
  }
  function feoArteriol(S, H, t, st) { /* tasarım kutusu 262..448 × 40..260 */
    const cy = 150, x1 = 262, x2 = 448, dw = 16, k = H.k;
    const r = st.r + Math.sin(t * st.kh * 2 * Math.PI) * 1.2;
    let s = '';
    s += yol(S, H.d(`M${x1} ${cy - r}L${x2} ${cy - r}L${x2} ${cy + r}L${x1} ${cy + r}Z`), 'crit-soft', null, 0, 0.45);
    [ [cy - r - dw, cy - r], [cy + r, cy + r + dw]].forEach(([a, b]) => {
      s += yol(S, H.d(`M${x1} ${a}L${x2} ${a}L${x2} ${b}L${x1} ${b}Z`), 'warn-soft', 'warn', 1.4);
      for (let x = x1 + 12; x < x2 - 6; x += 22) { const q = H.p(x, (a + b) / 2); s += elips(S, q[0], q[1], 9 * k, 3.4 * k, 'warn', null, 0, 0.55); }
    });
    for (let x = x1 + 18; x < x2 - 8; x += 30) {
      [ [cy - r, 1], [cy + r, -1]].forEach(([yy, sg]) => {
        s += yol(S, H.d(`M${x} ${yy}L${x} ${yy + 6 * sg}L${x - 4} ${yy + 11 * sg}M${x} ${yy + 6 * sg}L${x + 4} ${yy + 11 * sg}`), null, 'clin', 1.6);
        const q = H.p(x, yy + 12 * sg);
        if (st.a) s += S.kutu(q[0] - 3.5, q[1] - 3.5, 7, 7, { r: 1.5, dolgu: 'ok', renk: 'ok', w: 1, soluk: st.vp });
        else if (st.cat > 0 && Math.sin(t * 3 + x) > -0.3) s += nokta(S, q[0], q[1], 3.6, 'accent');
      });
    }
    if (st.cat > 0) [-0.4, 0.4].forEach((o, i) => { s += akisH(S, H, [ [x1, cy + r * o], [x2, cy + r * o]], t + i, { renk: 'accent', n: Math.max(1, Math.round(3 * st.cat)), hiz: 0.22, r: 3.6 }); });
    if (st.vp) s += akisH(S, H, [ [x1, cy], [x2, cy]], t, { renk: 'ok', n: 4, hiz: 0.22, r: 4 });
    s += etiket(S, H.p(355, 58), 'Arteriol · α₁ reseptör', { c: 'k b', a: 'middle' });
    const dur = st.r < 12 ? ['Damar dar', 'crit'] : st.r < 22 ? ['Daralma sürüyor', 'warn'] : ['Damar geniş', 'ok'];
    s += etiket(S, H.p(355, 244), dur[0], { c: 'k b', a: 'middle', renk: dur[1] });
    if (st.a) { const q = H.p(300, 270); s += S.rozet(q[0], q[1], 'α-bloker', { dolgu: 'ok-soft', renk: 'ok' }); }
    if (st.vp) { const q = H.p(410, 270); s += S.rozet(q[0], q[1], 'vazopresör', { dolgu: 'ok-soft', renk: 'ok' }); }
    return s;
  }
  const KB = { dusuk: [0.16, 0.38, 'warn', '↓ hipotansiyon'], normal: [0.3, 0.6, 'ok', 'normal'], yuksek: [0.5, 0.84, 'crit', '↑ hipertansiyon'], cok: [0.62, 0.98, 'crit', '↑↑ yıkıcı HT'] };
  function abp(ph) { if (ph < 0.12) return Math.sin((ph / 0.12) * Math.PI / 2); const v = Math.exp(-(ph - 0.12) * 3.2); return v + 0.08 * Math.exp(-Math.pow((ph - 0.36) / 0.03, 2)); }
  function ekg(ph) {
    const g = (c, w, a) => a * Math.exp(-Math.pow((ph - c) / w, 2));
    return g(0.1, 0.025, 0.12) + g(0.22, 0.008, -0.1) + g(0.25, 0.01, 1) + g(0.28, 0.01, -0.25) + g(0.5, 0.05, 0.25);
  }
  function monitor(S, x, y, w, h, t, st) {
    let s = S.kutu(x, y, w, h, { r: 10, dolgu: 'paper', renk: 'line' });
    let sv = st.kb, lv;
    if (sv === 'dalga') { const e = Math.pow(Math.max(0, Math.sin(t * 1.3)), 2); lv = [0.3 + 0.32 * e, 0.6 + 0.38 * e, 'crit', 'ani dalgalanma']; } else lv = KB[sv];
    const ya = y + 30, ha = h * 0.36, ye = ya + ha + 30, he = h * 0.18, N = 90;
    s += S.t(x + 10, y + 20, 'Arter basıncı', { c: 'k b' });
    [KB.normal[0], KB.normal[1]].forEach((v) => { s += yol(S, `M${x + 8} ${f1(ya + ha * (1 - v))}L${x + w - 8} ${f1(ya + ha * (1 - v))}`, null, 'muted', 1, 0.7, true); });
    const pa = [], pe = [];
    for (let i = 0; i <= N; i++) {
      const tau = t - 3 * (1 - i / N), ph = (((tau * st.kh) % 1) + 1) % 1, xx = x + 8 + (w - 16) * (i / N);
      pa.push([xx, ya + ha * (1 - (lv[0] + (lv[1] - lv[0]) * abp(ph)))]);
      pe.push([xx, ye + he * 0.7 - he * 0.75 * ekg(ph)]);
    }
    s += S.cizgi(pa, { renk: lv[2], w: 2.2 }) + S.cizgi(pe, { renk: 'basic', w: 1.8 });
    s += S.t(x + 10, ye - 12, 'EKG', { c: 'k b' });
    const atim = Math.exp(-Math.pow((((t * st.kh) % 1) - 0.25) / 0.08, 2));
    s += S.daire(x + 52, ye - 17, 4 + 2.5 * atim, { dolgu: 'crit', renk: 'paper', w: 1 });
    if (st.b) s += S.rozet(x + w - 46, ye - 17, 'β-bloker', { dolgu: 'basic-soft', renk: 'basic' });
    s += S.t(x + 10, y + h - 30, `KB: ${lv[3]}`, { c: 'k b', renk: lv[2] });
    s += S.t(x + 10, y + h - 11, `Kalp hızı: ${st.kh > 1.7 ? 'taşikardi' : st.kh > 1.3 ? 'artmış' : 'kontrollü'}`, { c: 'k b', renk: st.kh > 1.7 ? 'crit' : 'ink' });
    return s;
  }
  function feoCiz(S, t, p) {
    const st = FEO[p.d], dar = S.dar;
    const A = dar ? olcek(0.7, 10, 6, 10, 10) : olcek(1, 0, 0);
    const B = dar ? olcek(0.85, 180, 6, 262, 40) : olcek(1, 0, 0);
    let s = feoTumor(S, A, t, st) + feoArteriol(S, B, t, st);
    s += dar ? monitor(S, 10, 230, 340, 244, t, st) : monitor(S, 466, 22, 166, 270, t, st);
    s += dar ? S.t(10, 500, st.dd, { c: 'b k', lh: 18, renk: p.d === 'yanlis' ? 'crit' : 'ink' })
      : S.t(20, 324, st.d, { c: 'b k', renk: p.d === 'yanlis' ? 'crit' : 'ink' });
    return s;
  }

  /* ---------- 4) Morbid obezite: FRC – kapanma kapasitesi, diyafram ve alveoller ---------- */
  VIZ.kl14c_obezite = (el) => SEKIL.sahne(el, {
    baslik: 'Obezitede FRC, kapanma kapasitesi ve pozisyon', vb: [640, 336], vbDar: [360, 540], hareket: true,
    secenek: { id: 'poz', ad: 'Pozisyon', liste: Object.keys(POZ).map((d) => ({ d, ad: POZ[d].ad })) },
    param: [{ id: 'vki', ad: 'Vücut kitle indeksi (VKİ)', min: 22, max: 50, adim: 1, deger: 42, birim: 'kg/m²' }],
    ciz: obCiz,
    metin: (p) => {
      const F = frcOf(p), alt = F < CC;
      const sin = `VKİ = kg / m²; K7 ≥24 kg/m²’yi fazla kilolu, ≥30’u obez, >40’ı ileri (morbid) obez sayar. [[K7 s. 1432–1433]] `;
      const mek = alt
        ? `Bu VKİ ve <b>${POZ[p.poz].ad.toLowerCase()}</b> pozisyonda FRC kapanma kapasitesinin altına iner: normal tidal solunumda bağımlı alveoller ekspiryum sonunda kapanır, V/Q uyumsuzluğu ve hipoksemi gelişir. [[K7 s. 1433]]`
        : `Bu VKİ ve <b>${POZ[p.poz].ad.toLowerCase()}</b> pozisyonda FRC henüz kapanma kapasitesinin üzerindedir. Göğüs duvarı yağı kompliyansı azaltır, abdominal kitle diyaframı iter; sırtüstü ve Trendelenburg bu düşüşü artırır. [[K7 s. 1433]]`;
      const poz = p.poz === 'otur' ? ' Postoperatif 45° modifiye oturur pozisyon ventilasyonu ve oksijenasyonu iyileştirir. [[K7 s. 1436]]' : '';
      return sin + mek + poz + ' Hacimler şematiktir.';
    }
  });
  const POZ = { otur: { ad: '45° oturur', d: 0 }, sirt: { ad: 'Sırtüstü', d: 0.08 }, trend: { ad: 'Trendelenburg', d: 0.13 } };
  const CC = 0.4, VT = 0.12;
  const frcOf = (p) => 0.6 - (p.vki - 22) * 0.006 - POZ[p.poz].d;
  function obSinif(v) {
    if (v > 40) return ['İleri (morbid) obezite', 'crit'];
    if (v >= 30) return ['Obezite', 'warn'];
    if (v >= 24) return ['Fazla kilolu (K7)', 'basic'];
    return ['Fazla kilo eşiğinin altı', 'ok'];
  }
  const hacim = (F, tau) => F + (VT * (1 - Math.cos((2 * Math.PI * tau) / 4))) / 2;
  function spiro(S, x0, x1, yb, hh, t, F) {
    const Y = (v) => yb - v * hh;
    let s = yol(S, `M${x0} ${Y(1)}L${x0} ${yb}L${x1} ${yb}`, null, 'line', 1.4);
    s += S.kutu(x0, Y(CC), x1 - x0, yb - Y(CC), { r: 0, dolgu: 'crit-soft', renk: 'crit-soft', w: 0.5 });
    s += S.t(x0 + 8, yb - 10, 'Hava yolu kapanma bölgesi', { c: 'k', renk: 'crit' });
    s += yol(S, `M${x0} ${f1(Y(CC))}L${x1} ${f1(Y(CC))}`, null, 'crit', 1.8, 1, true);
    s += S.t(x1 - 4, Y(CC) + 18, 'Kapanma kapasitesi', { c: 'k b', a: 'end', renk: 'crit' });
    s += yol(S, `M${x0} ${f1(Y(F))}L${x1} ${f1(Y(F))}`, null, 'basic', 1.6);
    s += S.t(x0 + 8, Y(F) - 8, 'FRC', { c: 'k b', renk: 'basic' });
    s += S.t(x0 - 8, (Y(1) + yb) / 2, 'Akciğer hacmi', { c: 'k m', a: 'middle', r: -90 });
    const N = 160, pts = [];
    for (let i = 0; i <= N; i++) { const tau = t - 12 * (1 - i / N); pts.push([x0 + (x1 - x0) * (i / N), Y(hacim(F, tau)), hacim(F, tau)]); }
    s += S.cizgi(pts, { renk: 'ink', w: 2.2 });
    let seg = [];
    pts.forEach((q) => { if (q[2] < CC) seg.push(q); else { if (seg.length > 1) s += S.cizgi(seg, { renk: 'crit', w: 3.4 }); seg = []; } });
    if (seg.length > 1) s += S.cizgi(seg, { renk: 'crit', w: 3.4 });
    const son = pts[N];
    s += S.daire(son[0], son[1], 5, { dolgu: son[2] < CC ? 'crit' : 'accent', renk: 'paper', w: 2 });
    s += S.t(x0 + 8, Y(F + VT) - 10, 'Tidal solunum', { c: 'k m' });
    return s;
  }
  function akciger(S, H, t, p, F) { /* tasarım kutusu 420..630 × 80..320 */
    const v = hacim(F, t), push = S.clamp(((p.vki - 22) / 28) * 0.6 + (POZ[p.poz].d / 0.13) * 0.4, 0, 1);
    const ap = 262 - push * 34, th = 3 + (p.vki - 22) * 0.55;
    let s = '';
    s += yol(S, H.d(`M430 ${ap + 18}C470 ${ap - 4} 566 ${ap - 4} 606 ${ap + 18}L606 318L430 318Z`), 'warn-soft', 'warn', 1.2, 0.8);
    s += etiket(S, H.p(518, 306), 'Abdominal kitle', { c: 'k b', a: 'middle', renk: 'warn' });
    s += yol(S, H.d(`M${428 - th} 100L428 100L428 ${ap + 18}L${428 - th} ${ap + 18}Z`), 'warn-soft', 'warn', 1, 0.9);
    s += yol(S, H.d(`M608 100L${608 + th} 100L${608 + th} ${ap + 18}L608 ${ap + 18}Z`), 'warn-soft', 'warn', 1, 0.9);
    s += yol(S, H.d(`M470 96C444 116 434 180 434 ${ap + 16}C470 ${ap - 6} 566 ${ap - 6} 602 ${ap + 16}C602 180 592 116 566 96C546 86 490 86 470 96Z`), 'basic-soft', 'basic', 1.6);
    s += yol(S, H.d(`M432 ${ap + 17}C470 ${ap - 5} 566 ${ap - 5} 604 ${ap + 17}`), null, 'clin', 3.4);
    const br = [ [518, 82, 518, 126], [518, 126, 482, 150], [518, 126, 554, 150], [482, 150, 462, 138], [482, 150, 474, 186], [554, 150, 574, 138], [554, 150, 562, 186]];
    br.forEach(([a, b, c, d]) => { s += yol(S, H.d(`M${a} ${b}L${c} ${d}`), null, 'basic', Math.max(1.5, 4 * H.k)); });
    const kapali = v < CC, k = H.k;
    [ [456, 132, 0], [580, 132, 0], [472, 198, 1], [564, 198, 1]].forEach(([x, y, bag]) => {
      const q = H.p(x, y);
      if (bag && kapali) { [-9, 0, 9].forEach((o) => { s += elips(S, q[0] + o * k, q[1] + (o ? 2 : -3) * k, 6 * k, 2.2 * k, 'crit-soft', 'crit', 1.2); }); }
      else { const rr = 8 * k * (0.85 + 0.35 * (v - F) / VT); [ [-7, 3], [7, 3], [0, -6]].forEach(([ox, oy]) => { s += S.daire(q[0] + ox * k, q[1] + oy * k, rr, { dolgu: 'paper', renk: 'basic', w: 1.3 }); }); }
    });
    s += etiket(S, H.p(430 - th - 2, 92), 'Göğüs duvarı yağı', { c: 'k', renk: 'warn' });
    s += etiket(S, H.p(612, ap + 4), 'Diyafram', { c: 'k b', a: 'end', renk: 'clin' });
    return s;
  }
  function obCiz(S, t, p) {
    const W = S.w, dar = S.dar, v = p.vki, [snf, col] = obSinif(v), F = frcOf(p);
    let s = '';
    const barX = 16, barW = W - 32, barY = 30, xOf = (z) => barX + ((z - 20) / 30) * barW;
    s += S.t(barX, 18, `VKİ ${v} kg/m² · ${snf}`, { c: 'b k', renk: col });
    [ [20, 24, 'ok'], [24, 30, 'basic'], [30, 40, 'warn'], [40, 50, 'crit']].forEach(([a, b, c]) => { s += S.kutu(xOf(a), barY, xOf(b) - xOf(a), 14, { r: 3, dolgu: c + '-soft', renk: c }); });
    s += S.daire(xOf(v), barY + 7, 8, { dolgu: col, renk: 'paper', w: 2 });
    [24, 30, 40].forEach((e) => { s += S.t(xOf(e), barY + 30, String(e), { a: 'middle', c: 'k m' }); });
    if (dar) {
      s += spiro(S, 34, 344, 290, 200, t, F);
      s += akciger(S, hz((x, y) => [62 + (x - 420) * 1.12, 304 + (y - 80) * 0.95], 1), t, p, F);
    } else {
      s += spiro(S, 40, 400, 322, 240, t, F);
      s += akciger(S, olcek(1, 0, 0), t, p, F);
    }
    if (F < CC) s += S.rozet(dar ? 190 : 220, dar ? 92 : 98, 'FRC < kapanma kapasitesi · V/Q ↓', { dolgu: 'crit-soft', renk: 'crit' });
    return s;
  }

  /* ---------- 5) Karsinoid: portal geçiş, sistemik kaçış ve sağ kalp (mekanizma animasyonu) ---------- */
  VIZ.kl14c_karsinoid = (el) => SEKIL.sahne(el, {
    baslik: 'Karsinoid: portal geçiş, sistemik kaçış ve sağ kalp', vb: [640, 350], vbDar: [360, 290], hareket: true,
    secenek: { id: 'k', ad: 'Tümör yeri', liste: [{ d: 'gi', ad: 'Bağırsak (portal)' }, { d: 'met', ad: 'Karaciğer metastazı' }, { d: 'over', ad: 'Over / akciğer' }] },
    param: [{ id: 'salim', ad: 'Tümör uyarımı (göreli)', min: 1, max: 5, adim: 1, deger: 2 }],
    ciz: karCiz,
    metin: (p) => KAR[p.k] + (p.salim >= 4
      ? ' Tümörün cerrahi manipülasyonu ve histamin salan ilaçların (morfin, atrakuryum) büyük bolusları salımı artırır; somatostatin (uzun etkili analoğu oktreotid) vazoaktif ürün salımını azaltır. [[K7 s. 1437–1438]]'
      : ' Kaydırıcıyı artırarak manipülasyon sırasındaki salımı izleyin. Tanı: idrarda 5-HIAA, plazma kromogranin A. [[K7 s. 1437]]')
  });
  const KAR = {
    gi: 'Gastrointestinal karsinoidin ürünleri portal venle karaciğere gider ve büyük ölçüde yıkılır; bu yüzden rezeksiyona giden çoğu hastada karsinoid sendrom gelişmez. [[K7 s. 1437]]',
    met: 'Karaciğer metastazları portal dolaşımı atlar: serotonin, kallikrein ve histamin hepatik venle VCI’ye ve sağ kalbe ulaşır. Kapak ve miyokartta plak oluşur; triküspit ve pulmoner kapak tutulumu tipiktir. [[K7 s. 1437]]',
    over: 'Akciğer ya da over gibi bağırsak dışı tümörlerin ürünleri karaciğerden geçmeden sistemik dolaşıma girer; kızarma, bronkospazm, sulu ishal, KB dalgalanması (çoğu kez hipotansiyon) ve supraventriküler aritmi görülür. [[K7 s. 1437]]'
  };
  const MED = [ ['Serotonin', 'accent'], ['Kallikrein', 'warn'], ['Histamin', 'crit']];
  const KALP_YOL = [ [451, 134], [451, 100], [468, 70], [540, 140], [586, 96], [586, 30]];
  function karCiz(S, t, p) {
    const dar = S.dar, k = p.k, sis = k !== 'gi', n = 1 + p.salim;
    const H = dar ? olcek(0.55, 6, 100, 0, 20) : olcek(1, 0, 0);
    let s = '';
    /* üst bilgi: etkiler ve mediyatör lejantı */
    if (sis) {
      const ch = ['Kızarma', 'Bronkospazm', 'İshal', 'KB dalgalanması', 'SVT'];
      const yer = dar ? [ [52, 22], [160, 22], [258, 22], [80, 52], [192, 52]] : [ [54, 26], [158, 26], [252, 26], [92, 54], [196, 54]];
      ch.forEach((c, i) => { s += S.rozet(yer[i][0], yer[i][1], c, { dolgu: 'crit-soft', renk: 'crit' }); });
    } else s += S.rozet(dar ? 180 : 170, dar ? 34 : 40, 'Karaciğerde yıkım → sendrom yok', { dolgu: 'ok-soft', renk: 'ok' });
    MED.forEach(([ad, c], i) => { const x = (dar ? 14 : 20) + i * (dar ? 112 : 104), y = dar ? 82 : 84; s += nokta(S, x + 5, y - 5, 5, c) + S.t(x + 15, y, ad, { c: 'k' }); });
    /* yapılar */
    s += boru(S, H.d('M40 300C70 262 112 334 150 292C184 254 214 330 252 292'), 'warn', Math.max(9, 18 * H.k));
    s += boru(S, H.d('M150 286C170 252 228 236 282 206'), 'basic', Math.max(7, 12 * H.k));
    s += yol(S, H.d('M200 150C226 112 330 100 392 120C408 128 404 150 384 168C350 196 292 214 244 210C214 206 194 186 200 150Z'), 'clin-soft', 'clin', 1.8);
    s += boru(S, H.d('M384 138C404 136 424 134 444 134'), 'basic', Math.max(7, 12 * H.k));
    s += yol(S, H.d('M440 92L462 92L462 330L440 330Z'), 'basic-soft', 'basic', 1.5);
    s += boru(S, H.d('M584 100C588 72 590 48 586 22'), 'crit', Math.max(7, 12 * H.k));
    s += yol(S, H.d('M432 92C420 62 446 34 478 38C506 42 514 74 500 96C488 108 446 110 432 92Z'), 'crit-soft', 'crit', 1.8);
    s += yol(S, H.d('M498 98C520 84 572 82 598 104C612 126 590 170 552 190C532 170 506 140 498 98Z'), 'crit-soft', 'crit', 1.8);
    s += yol(S, H.d('M492 88L502 100M508 86L502 100'), null, 'ink', 2) + yol(S, H.d('M578 98L586 90M594 98L586 90'), null, 'ink', 2);
    s += yol(S, yumru(S, H, 110, 300, 13), 'accent-soft', 'accent', 1.6);
    if (k === 'over') s += elips(S, ...H.p(560, 300), 22 * H.k, 14 * H.k, 'accent-soft', 'accent', 1.6) + boru(S, H.d('M538 300L462 300'), 'basic', Math.max(6, 10 * H.k));
    if (k === 'met') [ [330, 150, 12], [362, 134, 9], [296, 178, 10]].forEach(([x, y, r]) => { s += yol(S, yumru(S, H, x, y, r), 'accent-soft', 'accent', 1.4); });
    if (sis) [ [496, 92], [506, 92], [580, 94], [592, 94]].forEach(([x, y]) => { const q = H.p(x, y); s += S.daire(q[0], q[1], Math.max(3, 5 * H.k), { dolgu: 'warn', renk: 'warn', w: 1 }); });
    /* mediyatör akışı */
    MED.forEach(([, c], i) => {
      const o = { renk: c, n, hiz: 0.14 + 0.02 * p.salim, r: dar ? 3.4 : 4.2 };
      if (k === 'gi') s += akisH(S, H, [ [110, 292], [150, 286], [210, 246], [282, 206], [300, 176]], t + i * 1.3, o);
      if (k === 'met') s += akisH(S, H, [ [330, 150], [384, 138], [444, 134], ...KALP_YOL], t + i * 1.3, o);
      if (k === 'over') s += akisH(S, H, [ [560, 300], [462, 300], [451, 300], ...KALP_YOL.slice(1)], t + i * 1.3, o);
    });
    if (k === 'gi') [ [294, 168], [306, 182], [286, 186]].forEach(([x, y]) => { const q = H.p(x, y); s += yol(S, `M${f1(q[0] - 4)} ${f1(q[1] - 4)}L${f1(q[0] + 4)} ${f1(q[1] + 4)}M${f1(q[0] + 4)} ${f1(q[1] - 4)}L${f1(q[0] - 4)} ${f1(q[1] + 4)}`, null, 'ok', 2); });
    /* etiketler */
    s += etiket(S, H.p(300, 128), 'Karaciğer', { c: 'k b', a: 'middle', renk: 'clin' });
    s += etiket(S, H.p(dar ? 230 : 214, 258), 'Portal ven', { c: 'k', renk: 'basic' });
    s += etiket(S, H.p(470, 250), 'VCI', { c: 'k b', renk: 'basic' });
    s += etiket(S, H.p(556, 212), 'Sağ kalp', { c: 'k b', a: 'middle', renk: 'crit' });
    s += etiket(S, H.p(40, 340), 'Bağırsak + tümör', { c: 'k' });
    if (!dar) s += etiket(S, H.p(576, 22), 'Pulmoner arter', { c: 'k', a: 'end' });
    if (k === 'over') s += etiket(S, H.p(560, 336), 'Over tümörü', { c: 'k b', a: 'middle', renk: 'accent' });
    if (sis && !dar) s += etiket(S, H.p(630, 126), ['Triküspit ve', 'pulmoner kapak', 'plakları'], { c: 'k', a: 'end', renk: 'warn', lh: 15 });
    return s;
  }

  /* ---------- 6) MEN: endokrin organ haritası, olgu ve cerrahi sıra ---------- */
  VIZ.kl14c_men = (el) => SEKIL.sahne(el, {
    baslik: 'MEN: endokrin organ haritası, olgu ve cerrahi sıra', vb: [640, 390], vbDar: [360, 270], hareket: true,
    secenek: { id: 'm', ad: 'Başlık seçin', liste: [
      { d: 'vaka', ad: 'Olgu (36 yaş)' }, { d: 'men1', ad: 'MEN 1' }, { d: 'men2a', ad: 'MEN 2a' }, { d: 'men2b', ad: 'MEN 2b (3)' }, { d: 'sira', ad: 'Cerrahi sıra' }] },
    ciz: menCiz, metin: (p) => MEN_METIN[p.m]
  });
  const MEN_ORG = ['hip', 'muk', 'tir', 'par', 'pan', 'adr'];
  const MEN_Y = { hip: 40, muk: 98, tir: 142, par: 176, pan: 248, adr: 306 };
  const MEN = {
    men1: { hip: ['Hipofiz tümörü'], par: ['Paratiroit tümörü'], pan: ['Pankreas: gastrinoma, insülinoma', ['Pankreas: gastrinoma,', 'insülinoma']] },
    men2a: { tir: ['Medüller tiroit karsinomu', ['Medüller tiroit Ca']], par: ['Hiperparatiroidizm'], adr: ['Feokromositoma'] },
    men2b: { muk: ['Multipl mukozal nöromalar', ['Mukozal nöromalar']], tir: ['Medüller tiroit karsinomu', ['Medüller tiroit Ca']], adr: ['Feokromositoma'] },
    vaka: { tir: [ ['Nodül + kalsitonin ↑ → medüller tiroit Ca', 'İshal: kalsitonin ya da diğer peptidler'], ['Nodül + kalsitonin ↑']],
      par: ['Hiperkalsemi → primer hiperparatiroidizm', ['Hiperkalsemi → HPT']],
      adr: [ ['Baş ağrısı + indüksiyonda 240/140 mmHg,', '140/dk, PVC → tanısız feokromositoma?'], ['Kriz: 240/140 mmHg', '→ feokromositoma?']] },
    sira: { adr: [ ['Önce: feokromositomayı medikal kontrol', 've ilk ameliyatta çıkar'], ['Önce feo: medikal', 'kontrol + rezeksiyon']],
      tir: [ ['Sonra: tiroidektomi / paratiroit cerrahisi'], ['Sonra tiroit cerrahisi']] }
  };
  const MEN_METIN = {
    vaka: 'Tiroit nodülü, ishal, baş ağrısı, hiperkalsemi ve yüksek kalsitoninle total tiroidektomiye alınan 36 yaşındaki kadında indüksiyonda KB 240/140 mmHg’ye, kalp hızı sık PVC ile 140/dk’ya çıkar; ameliyat iptal edilir, arter kateteri konur, İV esmolol ve nikardipin verilir. [[K7 s. 1438–1439]] Hiperkalsemi kalsitoninden değil eşlik eden primer hiperparatiroidizmden kaynaklanır. [[K7 s. 1439]]',
    men1: 'MEN tip 1: pankreas (gastrinoma, insülinoma), hipofiz ve paratiroit tümörleri. [[K7 s. 1439]]',
    men2a: 'MEN tip 2a: medüller tiroit karsinomu, feokromositoma ve hiperparatiroidizm; bu olgunun tablosu budur. [[K7 s. 1439]]',
    men2b: 'MEN tip 2b (tip 3): medüller tiroit karsinomu, feokromositoma ve multipl mukozal nöromalar. [[K7 s. 1439]]',
    sira: 'MEN’de feokromositoma birden çok küçük tümör olabilir; herhangi bir cerrahiden önce tıbbi olarak kontrol edilir, çoklu cerrahide ilk çıkarılan odur. Kalıtsal olduğundan aile bireyleri feokromositoma, tiroit kanseri ve hiperparatiroidizm için taranır. [[K7 s. 1439–1440]]'
  };
  function menCiz(S, t, p) {
    const dar = S.dar, M = MEN[p.m], H = dar ? olcek(0.72, 10, 4, 100, 0) : olcek(1.1, 30, 4, 100, 0);
    const on = (o) => !!M[o], op = (o) => (on(o) ? 1 : 0.4), pw = 1.8 + (Math.sin(t * 3) + 1) * 0.6;
    const cz = (o, d, dolgu, renk) => yol(S, H.d(d), dolgu, on(o) ? 'accent' : renk, on(o) ? pw : 1.4, op(o));
    let s = '';
    /* hipofiz */
    s += yol(S, H.d('M178 50C190 68 230 68 242 50'), null, 'muted', 1.6, op('hip')) + yol(S, H.d('M210 12L210 30'), null, 'basic', 3, op('hip'));
    s += cz('hip', 'M192 38C192 26 228 26 228 38C228 52 192 52 192 38Z', 'basic-soft', 'basic');
    /* mukoza */
    s += cz('muk', 'M150 98C165 86 180 110 195 98C210 86 225 110 240 98C255 86 262 104 270 98L270 114L150 114Z', 'crit-soft', 'crit');
    if (on('muk')) [ [172, 96], [214, 94], [250, 97]].forEach(([x, y]) => { const q = H.p(x, y); s += S.daire(q[0], q[1], 5 * H.k, { dolgu: 'accent', renk: 'paper', w: 1 }); });
    /* trakea, tiroit, paratiroitler */
    s += yol(S, H.d('M198 124L222 124L222 200L198 200Z'), 'paper', 'line', 1.2, 0.8);
    s += cz('tir', 'M206 150C190 118 160 122 160 152C160 178 186 188 204 166Z', 'clin-soft', 'clin');
    s += cz('tir', 'M214 150C230 118 260 122 260 152C260 178 234 188 216 166Z', 'clin-soft', 'clin');
    s += cz('tir', 'M200 154L220 154L220 168L200 168Z', 'clin-soft', 'clin');
    [ [170, 138], [250, 138], [172, 172], [248, 172]].forEach(([x, y]) => { const q = H.p(x, y); s += elips(S, q[0], q[1], 6 * H.k, 4.5 * H.k, 'warn', on('par') ? 'accent' : 'warn', on('par') ? 2 : 1, op('par')); });
    /* pankreas */
    s += cz('pan', 'M140 244C150 226 190 230 230 234C262 236 286 226 296 236C300 248 280 254 250 256C210 260 170 268 148 262C138 258 136 250 140 244Z', 'ok-soft', 'ok');
    /* böbrekler + adrenaller */
    [ic(H, 0.34, 108, 270), ic(H, 0.34, 234, 270, true)].forEach((B) => {
      s += `<g style="opacity:${on('adr') ? 1 : 0.35}">${bez(S, B, { tumor: on('adr') })}</g>`;
    });
    /* etiketler ve kılavuz çizgiler */
    const kenar = { hip: 232, muk: 274, tir: 262, par: 254, pan: 300, adr: 316 };
    MEN_ORG.forEach((o) => {
      if (!M[o]) return;
      const yazi = dar && M[o][1] ? M[o][1] : M[o][0], y = MEN_Y[o];
      const a = H.p(kenar[o], y), b = H.p(318, y);
      s += yol(S, `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`, null, 'accent', 1.2);
      const ty = Array.isArray(yazi) ? yazi : [yazi];
      s += S.t(b[0] + 6, b[1] + 5, ty, { c: 'k b', lh: dar ? 17 : 16, renk: p.m === 'sira' ? 'ink' : 'ink' });
    });
    if (p.m === 'sira') {
      [ ['adr', '1'], ['tir', '2']].forEach(([o, n]) => { const q = H.p(o === 'adr' ? 210 : 210, o === 'adr' ? 282 : 112); s += S.daire(q[0], q[1], 11, { dolgu: 'accent', renk: 'paper', w: 2 }) + S.t(q[0], q[1] + 5, n, { c: 'b k', a: 'middle', renk: 'paper' }); });
      /* soyağacı: aile taraması */
      const px = dar ? 196 : 470, py = dar ? 24 : 24, z = 13;
      s += yol(S, `M${px + z} ${py + z / 2}L${px + 56} ${py + z / 2}M${px + 34} ${py + z / 2}L${px + 34} ${py + 32}M${px + 6} ${py + 32}L${px + 70} ${py + 32}`, null, 'ink', 1.4);
      s += S.kutu(px, py, z, z, { r: 0, dolgu: 'paper', renk: 'ink' }) + S.daire(px + 62, py + z / 2, z / 2, { dolgu: 'accent', renk: 'ink' });
      [ [6, 0, 0], [38, 1, 1], [70, 0, 2]].forEach(([dx, kare, i]) => {
        const x = px + dx, y = py + 32;
        s += yol(S, `M${x} ${y}L${x} ${y + 10}`, null, 'ink', 1.4);
        s += kare ? S.daire(x, y + 10 + z / 2, z / 2, { dolgu: 'accent', renk: 'ink' }) : S.kutu(x - z / 2, y + 10, z, z, { r: 0, dolgu: i === 2 ? 'paper' : 'paper', renk: 'ink' });
      });
      s += S.t(px, py + 76, dar ? 'Aile taraması' : ['Aile taraması:', 'feo, tiroit Ca, HPT'], { c: 'k b', lh: 16 });
    }
    return s;
  }

  VIZ.kl14c_adrenal_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Böbrek üstünde adrenal bezler ve korteks–medulla kesiti',
    giris: 'Bezlerin böbrek üstündeki konumunu ve enine kesitte dış korteks ile iç medulla ayrımını inceleyin. [[K7 s. 1426–1427]]',
    gorunumler: [{
      ad: 'Ön anatomik görünüm ve kesit', resim: 'img/klinik/14c-adrenal.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 262, y: 318, ad: 'Sağ adrenal bez', metin: 'Sağ böbreğin üst kutbunda yer alan bez; korteks androjen, mineralokortikoit ve glukokortikoit, medulla katekolamin salgılar. [[K7 s. 1426]]' },
        { x: 518, y: 294, ad: 'Sol adrenal bez', metin: 'Sol böbreğin üst kutbundaki bez; iki bezin de korteks ve medulla bölümleri vardır. [[K7 s. 1426]]' },
        { x: 830, y: 418, ad: 'Adrenal korteks (kesit)', metin: 'Dış bölüm korteks: aldosteron (mineralokortikoit), kortizol (glukokortikoit) ve androjenleri salgılar; androjenlerin anestezi yönetimi açısından önemi hemen hiç yoktur. [[K7 s. 1426–1427]]' },
        { x: 852, y: 468, ad: 'Adrenal medulla', metin: 'İç bölüm medulla: katekolamin salgılar, başlıca adrenalin, az miktarda noradrenalin ve dopamin. [[K7 s. 1426]]' },
        { x: 878, y: 548, ad: 'Adrenal ven', metin: 'Bezden çıkan ven; feokromositomada tümörün venöz akımı bağlandıktan sonra asıl sorun hipotansiyondur. [[K7 s. 1432]]' },
        { x: 566, y: 392, ad: 'Böbrek üst kutbu', metin: 'Bezler böbreklerin üst kutbunda yer alır; resimde böbrek yalnız konum için gösterilmiştir. [[K7 s. 1426]]' }
      ]
    }]
  });

  VIZ.kl14c_obezite_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Morbid obezitede rampa pozisyonu ve derlenmede CPAP',
    giris: 'Entübasyon rampasında kulak–sternal çentik hizalamasını ve ameliyat sonrası 45° oturur CPAP desteğini inceleyin. [[K7 s. 1435–1436]]',
    gorunumler: [{
      ad: 'İndüksiyon ve derlenme pozisyonları', resim: 'img/klinik/14c-rampa.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 220, y: 468, ad: 'Entübasyon rampası (kama yastıklar)', metin: 'Entübasyon rampası obez hastada çok yararlıdır; resimde kama yastıklarla baş-omuz yükseltilmiştir. [[K7 s. 1435]]' },
        { x: 170, y: 384, ad: 'Kulak–sternal çentik hizası', metin: 'Resim, dış kulak yolu ile sternal çentiği aynı hizaya getiren rampa pozisyonunu şematik gösterir (kitapta açıklanmaz). [[K7 s. 1435]]' },
        { x: 125, y: 490, ad: 'Videolaringoskop', metin: 'Entübasyon güç görünüyorsa videolaringoskopi ya da fiberoptik bronkoskopi kullanılır. [[K7 s. 1435]]' },
        { x: 670, y: 400, ad: '45° yarı oturur pozisyon', metin: '45° modifiye oturur pozisyon ventilasyonu ve oksijenasyonu iyileştirir. [[K7 s. 1436]]' },
        { x: 760, y: 185, ad: 'CPAP maskesi', metin: 'Postoperatif hipoksemi riski günlerce sürebilir; oksijen ya da CPAP rutin düşünülmelidir. OSA’lı hastada hava yolunu koruyana kadar CPAP düşünülür. [[K7 s. 1436]][[K7 s. 1434]]' },
        { x: 412, y: 398, ad: 'Abdominal kitle', metin: 'Artmış abdominal kitle diyaframı sefalede iter ve akciğer hacimlerini restriktif hastalığa benzer biçimde azaltır. [[K7 s. 1433]]' }
      ]
    }]
  });

  VIZ.kl14c_karsinoid_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Karsinoid kalp hastalığında sağ kalp kapak ve endokard tutulumu',
    giris: 'Karsinoid sendromda sağ kalp kapak ve miyokartında oluşan plakları inceleyin. [[K7 s. 1437]]',
    gorunumler: [{
      ad: 'Sağ kalp ön kesiti', resim: 'img/klinik/14c-karsinoid-kalp.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 290, y: 470, ad: 'Sağ atriyum', metin: 'Karsinoid sendrom sağ kalp hastalığıyla ilişkilidir; resimde sağ atriyum açılmıştır. [[K7 s. 1437]]' },
        { x: 340, y: 608, ad: 'Kalınlaşmış triküspit kapak', metin: 'Triküspit kapakta plak oluşumu ve bazen tümör yerleşmesi görülür. [[K7 s. 1437]]' },
        { x: 545, y: 745, ad: 'Sağ ventrikül endokard plağı', metin: 'Kapak ve miyokartta plak oluşumu karsinoid sağ kalp hastalığının mekanizmasıdır. [[K7 s. 1437]]' },
        { x: 490, y: 425, ad: 'Kalınlaşmış pulmoner kapak', metin: 'Pulmoner kapakta plak oluşumu ve bazen tümör yerleşmesi görülür. [[K7 s. 1437]]' },
        { x: 600, y: 215, ad: 'Pulmoner arter', metin: 'Pulmoner kapağın ardındaki çıkış damarı; hastalık sağ kalple ilişkilidir. [[K7 s. 1437]]' },
        { x: 290, y: 800, ad: 'Vena kava inferior', metin: 'Bağırsak dışı tümörler ve karaciğer metastazları portal dolaşımı atlar; ürünleri sistemik belirtilere yol açar. [[K7 s. 1437]]' }
      ]
    }]
  });
})();
