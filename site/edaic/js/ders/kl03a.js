(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const CW = (S, k) => (S.dar ? (k ? 8.2 : 9.2) : (k ? 7.4 : 8.2));
  const LH = (S, k) => (S.dar ? (k ? 18 : 21) : (k ? 16 : 18));
  function sar(S, s, w, k) {
    const n = Math.max(3, Math.floor(w / CW(S, k))), out = []; let c = '';
    String(s).split(' ').forEach((sz) => { if (c && (c + ' ' + sz).length > n) { out.push(c); c = sz; } else c = c ? c + ' ' + sz : sz; });
    if (c) out.push(c);
    return out;
  }
  function satirlar(S, parts, w) {
    const arr = typeof parts === 'string' ? [ ['' + parts, 'b k'] ] : parts, L = [];
    arr.forEach(([s, c]) => { const k = /\bk\b/.test(c); sar(S, s, w, k).forEach((t) => L.push({ t, c, lh: LH(S, k) })); });
    return { L, h: L.reduce((a, l) => a + l.lh, 0) };
  }
  /* yazı sarmalı kutu (yalnız algoritma eylem kutuları için); {h, svg} */
  function kt(S, x, y, w, parts, o = {}) {
    const m = satirlar(S, parts, w - 14), h = o.h || Math.max(o.min || 30, m.h + 12);
    let yy = y + (h - m.h) / 2, s = S.kutu(x, y, w, h, { dolgu: o.dolgu, renk: o.renk, w: o.w, kesik: o.kesik, r: o.r });
    m.L.forEach((l) => { s += S.t(x + w / 2, yy + l.lh * 0.76, l.t, { a: 'middle', c: l.c, renk: o.yr }); yy += l.lh; });
    return { h, svg: o.op != null ? `<g style="opacity:${o.op}">${s}</g>` : s };
  }
  const ktH = (S, w, parts, min) => Math.max(min || 30, satirlar(S, parts, w - 14).h + 12);
  /* sola yaslı sarmalı yazı; {s, h} */
  function yazi(S, x, y, s, w, c = 'k', a) {
    const k = /\bk\b/.test(c), L = sar(S, s, w, k), lh = LH(S, k);
    return { s: S.t(x, y, L, { a, c, lh }), h: L.length * lh };
  }
  function vbOto(w, wd, durumlar, cz) {
    return (dar) => {
      const S = SEKIL.yardim(dar); S.w = dar ? wd : w; let m = 0;
      durumlar.forEach((p) => { m = Math.max(m, cz(S, p, 0).h); });
      return [S.w, Math.ceil(m) + 8];
    };
  }
  const sec = (id, ad, liste) => ({ id, ad, liste: liste.map(([d, a]) => ({ d, ad: a })) });
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w ?? 2};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.k ? ';stroke-dasharray:' + o.k : ''}"${o.eo ? ' fill-rule="evenodd"' : ''}/>`;
  const G = (tr, s, op) => `<g${tr ? ` transform="${tr}"` : ''}${op != null ? ` style="opacity:${op}"` : ''}>${s}</g>`;
  const r1 = (v) => Math.round(v * 10) / 10;
  const boru = (S, pts, renk, w) => S.cizgi(pts, { renk, w }) + S.cizgi(pts, { renk: renk + '-soft', w: w - 4 });
  const ease = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };

  /* kalp (önden görünüm): gövde, SVC, aort, pulmoner trunkus; merkez (0,0), ≈ 100 × 140 birim */
  function kalp(S, cx, cy, k, o = {}) {
    const govde = 'M-12 -38C-40 -40 -54 -16 -50 8C-46 32 -22 52 16 62C30 65 46 50 48 28C52 2 42 -26 22 -36C10 -42 -2 -40 -12 -38Z';
    let s = boru(S, [ [-30, -30], [-30, -70] ], 'basic', 11);
    s += P(S, 'M-6 -34C-10 -62 4 -76 22 -74C38 -72 44 -60 42 -44', { s: 'crit', w: 12 }) + P(S, 'M-6 -34C-10 -62 4 -76 22 -74C38 -72 44 -60 42 -44', { s: 'crit-soft', w: 8 });
    s += P(S, 'M12 -32C16 -44 24 -50 34 -52', { s: 'basic', w: 11 }) + P(S, 'M12 -32C16 -44 24 -50 34 -52', { s: 'basic-soft', w: 7 });
    s += P(S, govde, { f: 'crit-soft', s: 'crit', w: 2.2 });
    s += P(S, 'M16 -32C4 -2 6 30 22 60', { s: 'crit', w: 1.4, op: 0.55, k: '4 4' }) + P(S, 'M-48 -2C-32 2 -18 -6 -8 -18', { s: 'crit', w: 1.2, op: 0.45 });
    return G(`translate(${r1(cx)} ${r1(cy)}) scale(${r1(k * 100) / 100})`, s, o.op);
  }
  /* akciğerler + trakea; merkez (0,0) */
  function akciger(S, cx, cy, k, o = {}) {
    let s = P(S, 'M-14 -70C-40 -84 -86 -50 -92 4C-98 56 -86 96 -58 100C-36 102 -26 88 -30 66C-36 40 -14 20 -14 -10Z', { f: 'basic-soft', s: o.vurgu ? 'accent' : 'basic', w: o.vurgu ? 2.6 : 1.4 });
    s += P(S, 'M14 -70C40 -84 86 -50 92 4C98 56 90 96 64 100C46 102 40 92 44 76C30 70 26 50 26 30C24 10 14 0 14 -10Z', { f: 'basic-soft', s: o.vurgu ? 'accent' : 'basic', w: o.vurgu ? 2.6 : 1.4 });
    s += P(S, 'M0 -122L0 -74', { s: 'muted', w: 12 }) + P(S, 'M0 -122L0 -74', { s: 'paper', w: 7 });
    s += P(S, 'M0 -76C-6 -66 -12 -62 -22 -56M0 -76C6 -66 12 -62 22 -56', { s: 'muted', w: 8 });
    [-112, -102, -92, -82].forEach((y) => { s += P(S, `M-6 ${y}L6 ${y}`, { s: 'muted', w: 1.4 }); });
    return G(`translate(${r1(cx)} ${r1(cy)}) scale(${r1(k * 100) / 100})`, s);
  }

  /* ========== 1. Hastalığa göre hemodinamik hedefler (değişken göstergeleri) ========== */
  const H_SAT = ['Kalp hızı', 'Ritim', 'SVR (art yük)', 'Ön yük / hacim', 'Kontraktilite / diğer'];
  const HD = {
    ikh: [['yuk', 'taşikardiden kaçın'], null, ['yuk', 'KB ve SVR artışından kaçın'], null, ['not', 'β-blokeri ani kesme']],
    md: [['yuk', 'taşikardiden kaçın'], ['koru', 'sinüs ritmini koru (varsa)'], null, ['iki', 'hipovolemi de sıvı yükü de zararlı'], ['yuk', 'debide büyük artıştan kaçın']],
    my: [['dus', 'yavaş kalp hızından kaçın'], null, ['yuk', 'akut art yük artışından kaçın'], null, ['not', 'şiddete ve LV işlevine göre']],
    ad: [['koruyuk', 'koru; taşikardi tehlikeli'], ['koru', 'sinüs ritmi: atriyal sistol'], ['koru', 'damar direncini koru'], ['koru', 'damar içi hacmi koru'], null],
    ay: [['iki', 'bradikardi geri kaçışı, taşikardi iskemiyi artırır'], null, ['yuk', 'SVR artışından kaçın'], ['koru', 'ön yükü koru; aşırı sıvı ödem yapar'], ['dus', 'aşırı depresyondan kaçın']],
    fallot: [null, null, ['koru', 'SVR’yi koru'], ['koru', 'damar içi hacmi koru'], ['yuk', 'PVR artışından kaçın (asidoz, yüksek hava yolu basıncı)']],
    nakil: [['not', 'refleks taşikardi yok (denerve)'], null, ['dus', 'hızlı vazodilatasyondan kaçın'], null, ['not', 'efedrin < doğrudan etkili vazopresör']]
  };
  const HM = {
    ht: 'Kan basıncı denetimi ne olursa olsun birçok hipertansif hastada indüksiyonda abartılı hipotansiyon, entübasyonda abartılı hipertansiyon görülür. [[K7 s. 702]]',
    ikh: 'Öncelik miyokard gereksinim–sunum dengesidir; otonom kalp hızı ve kan basıncı artışları daha derin anestezi, adrenerjik blokaj, vazodilatör ya da birleşimiyle denetlenir. [[K7 s. 702–703]] β-blokerlerin ani kesilmesi iskemide rebound artış yapabilir. [[K7 s. 702]]',
    md: 'Varsa sinüs ritmi korunur; taşikardi, debide büyük artış, hipovolemi ve sıvı yüklenmesinden kaçınılır. [[K7 s. 703]]',
    my: 'Yavaş kalp hızı ve art yükte akut artış yetersizliği ağırlaştırır; yönetim şiddete ve LV işlevine göre ayarlanır. [[K7 s. 703]]',
    ad: 'Normal sinüs ritmi, kalp hızı, damar direnci ve damar içi hacim korunur; zamanında atriyal sistolün kaybı, özellikle taşikardiyle, hızlı kötüleşme yapar. [[K7 s. 703]]',
    ay: 'Bradikardi ve SVR artışı geri kaçışı artırır, taşikardi iskemiye katkıda bulunabilir; aşırı miyokard depresyonundan kaçınılır, ön yük korunur ama aşırı sıvı pulmoner ödem yapar. [[K7 s. 703]]',
    sant: 'SVR’nin PVR’ye göre artması soldan sağa, PVR’nin artması sağdan sola şantı kolaylaştırır. [[K7 s. 703]] Şant yönü ne olursa olsun IV sıvılarda hava ve partikül titizlikle dışlanır. [[K7 s. 704]]',
    fallot: 'Hacim ve SVR korunur, PVR artışından kaçınılır; sağdan sola şant inhalasyon alımını yavaşlatır, IV ajanların başlangıcını hızlandırabilir. [[K7 s. 704]]',
    nakil: 'Kalp denervedir; refleks taşikardi olmadığından hızlı vazodilatasyona duyarlıdır, dolaylı vazopresörler miyokard katekolamin deposu olmadığından daha az etkilidir. [[K7 s. 704]]'
  };
  function htCz(S) {
    const W = S.w, base = 130, x0 = 12, pw = W - 20, pts = [];
    const g = (u, m, s) => Math.exp(-Math.pow((u - m) / s, 2));
    for (let i = 0; i <= 90; i++) { const u = i / 90; pts.push([x0 + u * pw, base + 56 * g(u, 0.3, 0.075) - 62 * g(u, 0.68, 0.055)]); }
    const xd = x0 + 0.3 * pw, xs = x0 + 0.68 * pw, lh = LH(S, true);
    let s = S.t(0, 12, 'Kan basıncı (şematik)', { c: 'k m' });
    s += S.cizgi([ [x0, base], [W - 8, base] ], { renk: 'muted', kesik: true, w: 1.2 });
    s += S.cizgi(pts, { renk: 'accent', w: 3.2 });
    s += S.daire(xd, base + 56, 5.5, { dolgu: 'crit', renk: 'paper' }) + S.daire(xs, base - 62, 5.5, { dolgu: 'crit', renk: 'paper' });
    s += S.t(xs, 24, ['Entübasyon', 'abartılı hipertansiyon'], { a: 'middle', c: 'b k', lh });
    s += S.t(xd, base + 56 + 24, ['İndüksiyon', 'abartılı hipotansiyon'], { a: 'middle', c: 'b k', lh });
    const yb = base + 56 + 24 + lh * 2 + 18;
    s += S.t(W / 2, yb, 'Preoperatif kan basıncı denetiminden bağımsız', { a: 'middle', c: 'k', renk: 'clin' });
    return { s, h: yb + 8 };
  }
  function terazi(S, cx, y0, agirSol, ad, ok) {
    const hl = S.dar ? 74 : 84, yc = y0 + 58, d = 16, ly = yc + (agirSol ? d : -d), ry = yc + (agirSol ? -d : d);
    let s = S.t(cx, y0 + 18, ad, { a: 'middle', c: 'b' });
    s += S.cizgi([ [cx, yc], [cx - 13, yc + 42], [cx + 13, yc + 42], [cx, yc] ], { dolgu: 'line', renk: 'muted', w: 1.4 });
    s += S.cizgi([ [cx - hl, ly], [cx + hl, ry] ], { w: 3.4 });
    const kefe = (x, y, on, t) => P(S, `M${x - 30} ${y + 12}C${x - 26} ${y + 34} ${x + 26} ${y + 34} ${x + 30} ${y + 12}Z`, { f: on ? 'warn-soft' : 'paper', s: on ? 'warn' : 'line', w: 1.6 }) + S.t(x, y + 27, t, { a: 'middle', c: 'b k' });
    s += S.cizgi([ [cx - hl, ly], [cx - hl, ly + 12] ], { w: 1.4 }) + S.cizgi([ [cx + hl, ry], [cx + hl, ry + 12] ], { w: 1.4 });
    s += kefe(cx - hl, ly, agirSol, 'SVR') + kefe(cx + hl, ry, !agirSol, 'PVR');
    const ya = y0 + 138;
    s += agirSol ? S.ok([ [cx - hl, ya], [cx + hl, ya] ], { renk: 'crit', w: 3 }) : S.ok([ [cx + hl, ya], [cx - hl, ya] ], { renk: 'crit', w: 3 });
    s += S.t(cx, ya + 24, ok, { a: 'middle', c: 'b k' });
    return s;
  }
  function santCz(S) {
    const dar = S.dar;
    let s = terazi(S, dar ? S.w / 2 : S.w / 4, 0, true, 'SVR > PVR', 'soldan sağa şant');
    s += terazi(S, dar ? S.w / 2 : (3 * S.w) / 4, dar ? 176 : 0, false, 'PVR > SVR', 'sağdan sola şant');
    const y = dar ? 364 : 192, n = yazi(S, S.w / 2, y, 'IV sıvıda hava kabarcığı ve partikül olmamalı: paradoks emboli (beyin, koroner)', S.w - 10, 'b k', 'middle');
    return { s: s + n.s.replace('class="sk-t', `style="fill:var(--crit)" class="sk-t`), h: y + n.h };
  }
  function gosterge(S, x, y, w, r) {
    const z = w / 3, d = r ? r[0] : null, cx = x + w / 2;
    const L = d === 'dus' || d === 'iki', R = d === 'yuk' || d === 'iki' || d === 'koruyuk', M = d === 'koru' || d === 'koruyuk';
    const bolge = (i, on, f, st) => S.kutu(x + i * z + 1, y - 7, z - 2, 14, { dolgu: on ? f : 'paper', renk: on ? st : 'line', r: 7, w: on ? 1.8 : 1.2 });
    let s = bolge(0, L, 'crit-soft', 'crit') + bolge(1, M, 'ok-soft', 'ok') + bolge(2, R, 'crit-soft', 'crit');
    s += S.t(x - 6, y + 5, '↓', { a: 'end', c: 'b k m' }) + S.t(x + w + 6, y + 5, '↑', { c: 'b k m' });
    const yasak = (yon) => { const xe = cx + yon * z * 1.05; return S.ok([ [cx, y], [xe, y] ], { renk: 'crit', w: 2.6 }) + P(S, `M${xe + yon * 8 - 5} ${y - 15}l10 10m0 -10l-10 10`, { s: 'crit', w: 2.4 }); };
    if (L) s += yasak(-1);
    if (R) s += yasak(1);
    if (M) s += S.daire(cx, y, 8, { dolgu: 'ok', renk: 'paper', w: 2 }) + P(S, `M${cx - 4} ${y}l3 3 5 -6`, { s: 'paper', w: 2 });
    else if (d === 'not') s += S.daire(cx, y, 8, { dolgu: 'accent', renk: 'paper', w: 2 }) + S.t(cx, y + 5, '!', { a: 'middle', c: 'b k', renk: 'paper' });
    else if (!L && !R) s += S.daire(cx, y, 5, { dolgu: 'muted', renk: 'paper', w: 1.4 });
    return s;
  }
  function hedefCz(S, p) {
    const d = p.h;
    if (d === 'ht') return htCz(S);
    if (d === 'sant') return santCz(S);
    const D = HD[d], dar = S.dar, lw = dar ? 112 : 170, tx = dar ? lw + 18 : lw + 30, tw = S.w - tx - 18;
    let y = 0, s = S.t(tx + tw / 2, 14, S.dar ? 'kırmızı: kaçın · yeşil: koru' : 'kırmızı: kaçınılacak değişim · yeşil: korunacak', { a: 'middle', c: 'k m' });
    y = 30;
    D.forEach((r, i) => {
      const cap = r ? yazi(S, tx + tw / 2, 0, r[1], tw, 'k', 'middle') : { h: LH(S, true) };
      const lab = yazi(S, 0, 0, H_SAT[i], lw, 'b k');
      const h = Math.max(lab.h + 6, 22 + cap.h + 8), yc = y + 12;
      s += S.t(0, yc + 5 - (lab.h - LH(S, true)) / 2, sar(S, H_SAT[i], lw, true), { c: r ? 'b k' : 'k m', lh: LH(S, true) });
      s += G('', gosterge(S, tx, yc, tw, r), r ? 1 : 0.45);
      const capS = r ? yazi(S, tx + tw / 2, yc + 28, r[1], tw, 'k', 'middle').s : S.t(tx + tw / 2, yc + 28, 'kitapta özel hedef yok', { a: 'middle', c: 'k m' });
      s += capS;
      y += h + 8;
    });
    return { s, h: y };
  }
  VIZ.kl03a_hedefler = (el) => {
    const durumlar = ['ht', 'ikh', 'md', 'my', 'ad', 'ay', 'sant', 'fallot', 'nakil'].map((h) => ({ h }));
    return SEKIL.sahne(el, {
      baslik: 'Hastalığa göre hemodinamik hedefler', vb: vbOto(640, 360, durumlar, hedefCz),
      secenek: sec('h', 'Durum', [['ht', 'Hipertansiyon'], ['ikh', 'İskemik kalp hastalığı'], ['md', 'Mitral darlık'], ['my', 'Mitral yetersizlik'], ['ad', 'Aort darlığı'], ['ay', 'Aort yetersizliği'], ['sant', 'Şantlı doğumsal'], ['fallot', 'Fallot tetralojisi'], ['nakil', 'Kalp nakli']]),
      ciz: (S, t, p) => hedefCz(S, p).s, metin: (p) => HM[p.h]
    });
  };

  /* ========== 2. Dolaşıma bindirilen yükler (dolaşım animasyonu) ========== */
  const YK = [['stres', 'Nöroendokrin stres yanıtı', 'Cerrahi uyarıya nöroendokrin yanıt zaten zayıflamış dolaşıma ek yük bindirir. [[K7 s. 704]]'],
    ['ajan', 'Anestezik ajanlar', 'Anesteziklerin çoğu kalbi baskılar, damarları genişletir ya da ikisini birden yapar. [[K7 s. 704]]'],
    ['entub', 'Entübasyon', 'Endotrakeal entübasyon zaten zayıflamış kardiyovasküler sisteme ek yük bindirir. [[K7 s. 704]]'],
    ['pbv', 'Pozitif basınçlı ventilasyon', 'Pozitif basınçlı ventilasyon zaten zayıflamış kardiyovasküler sisteme ek yük bindirir. [[K7 s. 704]]'],
    ['kan', 'Kan kaybı', 'Kan kaybı zaten zayıflamış kardiyovasküler sisteme ek yük bindirir. [[K7 s. 704]]'],
    ['sivi', 'Sıvı kaymaları', 'Sıvı kaymaları zaten zayıflamış kardiyovasküler sisteme ek yük bindirir. [[K7 s. 704]]'],
    ['sic', 'Vücut sıcaklığı değişimi', 'Vücut sıcaklığındaki değişiklikler zaten zayıflamış kardiyovasküler sisteme ek yük bindirir. [[K7 s. 704]]']];
  const YM = { sempatik: 'Kalp yetersizliği ya da akut kan kaybı nedeniyle artmış sempatik etkinliğe bağımlı hastada doğrudan dolaşım etkisi olmayan bir ajan bile belirgin depresyon yapabilir; anestezinin sempatik etkinliği azaltması akut dolaşım kollapsına yol açabilir. [[K7 s. 704]]' };
  YK.forEach((k) => { YM[k[0]] = k[2]; });
  const BAS = { stres: [0.58, 0.36, 1.7], ajan: [0.3, 0.2, 1.2], entub: [0.6, 0.38, 1.5], kan: [0.28, 0.18, 1.7], sivi: [0.36, 0.26, 1.35] };
  const dalga = (u) => { u -= Math.floor(u); if (u < 0.12) return Math.sin((u / 0.12) * Math.PI / 2); if (u < 0.32) return 1 - (0.55 * (u - 0.12)) / 0.2; if (u < 0.38) return 0.45 + 0.1 * Math.sin(((u - 0.32) / 0.06) * Math.PI); return 0.45 * Math.exp(-(u - 0.38) * 2.6); };
  /* sempatiğe bağımlı hastada zamana göre tonus ve basınç (döngü 9 sn; 3,5 sn'de anestezi) */
  const SEMP = (tau) => { const u = ease((tau - 3.5) / 2.2); return { ton: 0.9 - 0.75 * u, m: 0.45 - 0.33 * u, a: 0.34 - 0.24 * u, hr: 1.5 - 0.3 * u }; };
  function yukCz(S, p, t = 0) {
    const dar = S.dar, y = p.y, semp = y === 'sempatik';
    const L = dar ? { cx: 104, cy: 150, k: 0.9, aY: 30, xR: 336, bt: 110, bb: 196, vY: 292, tx: 16, tw: 280, ty: 330, th: 84, gx: 322, H: 436 }
      : { cx: 160, cy: 140, k: 1, aY: 70, xR: 600, bt: 160, bb: 250, vY: 302, tx: 262, tw: 236, ty: 120, th: 150, gx: 522, H: 344 };
    const { k } = L, hx = L.cx + 6 * k, hy = L.cy + 36 * k;
    const vaz = y === 'ajan', ivc = [hx - 30 * k, hy + 40 * k], ao = [hx + 42 * k, hy - 44 * k];
    const art = [ ao, [ao[0] + 6, L.aY], [L.xR, L.aY], [L.xR, L.bt] ], ven = [ [L.xR, L.bb], [L.xR, L.vY], [ivc[0], L.vY], ivc ];
    const nefes = y === 'pbv' ? 1 + 0.05 * Math.sin(t * 2 * Math.PI / 4) : 1;
    const bp = semp ? SEMP(t % 9) : (BAS[y] ? { m: BAS[y][0], a: BAS[y][1], hr: BAS[y][2] } : { m: 0.45, a: 0.34, hr: 1.2 });
    const atim = Math.pow(Math.max(0, Math.sin(t * 2 * Math.PI * bp.hr)), 2), gen = vaz ? 0.025 : (semp ? 0.05 * (0.5 + bp.ton) : 0.05);
    let s = '';
    s += G(`translate(${L.cx} ${L.cy}) scale(${r1(nefes * 1000) / 1000}) translate(${-L.cx} ${-L.cy})`, akciger(S, L.cx, L.cy, k, { vurgu: y === 'pbv' }));
    /* doku yatağı (kapiller) */
    const bx = L.xR, kap = []; for (let i = 0; i <= 24; i++) { const u = i / 24; kap.push([bx + 13 * Math.sin(u * Math.PI * 6), L.bt + u * (L.bb - L.bt)]); }
    s += S.kutu(bx - 24, L.bt - 6, 48, L.bb - L.bt + 12, { dolgu: y === 'sic' ? 'warn-soft' : 'clin-soft', renk: y === 'sic' ? 'warn' : 'clin', r: 14, w: 1.2 });
    s += S.cizgi(kap, { renk: 'crit', w: 2.2 });
    const aw = vaz ? 17 : 12;
    s += boru(S, art, 'crit', aw) + boru(S, ven, 'basic', 13);
    const azKan = y === 'kan' || (semp && t % 9 > 5);
    s += S.akis(art, t, { renk: 'crit', n: azKan ? 3 : 6, hiz: 0.18 * bp.hr, r: 3.4 }) + S.akis(ven, t, { renk: 'basic', n: azKan ? 3 : 6, hiz: 0.16 * bp.hr, r: 3.4 });
    s += kalp(S, hx, hy, k * (1 + gen * atim));
    /* yüke özgü işaretler */
    const vur = (x, yy, ad, a) => S.t(x, yy, ad, { a: a || 'middle', c: 'b k', renk: 'accent' });
    if (y === 'stres') { for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1; s += `<circle cx="${r1(hx)}" cy="${r1(hy + 8)}" r="${r1(58 * k + u * 40)}" style="fill:none;stroke:var(--accent);stroke-width:2;opacity:${r1((1 - u) * 0.8 * 100) / 100}"/>`; } s += vur(hx + 20, L.vY - 12, 'kalp hızı ve basınç ↑'); }
    if (y === 'ajan') {
      const sx = dar ? 210 : 420, sy = L.vY + 16;
      s += G(`translate(${sx} ${sy})`, S.kutu(-34, -7, 44, 14, { dolgu: 'clin-soft', renk: 'clin', r: 3 }) + S.cizgi([ [10, 0], [26, 0] ], { renk: 'clin', w: 2 }) + S.cizgi([ [26, -7], [26, 7] ], { renk: 'clin', w: 2 }) + S.cizgi([ [-34, 0], [-46, -14] ], { renk: 'muted', w: 1.6 }));
      s += vur(sx - 6, sy + 30, 'IV anestezik: kalp baskılanır, damar genişler');
    }
    if (y === 'entub') {
      const tx0 = L.cx, ty0 = L.cy - 122 * k;
      s += S.cizgi([ [tx0 - 40, ty0 - 24], [tx0, ty0 - 8], [tx0, L.cy - 82 * k] ], { renk: 'clin', w: 5 }) + `<ellipse cx="${tx0}" cy="${r1(L.cy - 88 * k)}" rx="8" ry="5" style="fill:var(--c-clin-soft);stroke:var(--c-clin);stroke-width:1.6"/>`;
      s += vur(tx0 + 14, ty0 + 2, 'endotrakeal tüp', 'start');
    }
    if (y === 'pbv') {
      const tx0 = L.cx, ty0 = L.cy - 122 * k, bxv = tx0 - 70, byv = ty0 - 2;
      const ac = 1 + 0.35 * Math.sin(t * 2 * Math.PI / 4);
      s += S.cizgi([ [bxv + 14, byv], [tx0, byv], [tx0, ty0 + 6] ], { renk: 'clin', w: 4 });
      let z = ''; for (let i = 0; i < 5; i++) z += `${i ? 'L' : 'M'}${r1(bxv - 12 + (i % 2) * 24)} ${r1(byv - 16 * ac + i * 8 * ac)}`;
      s += P(S, z, { s: 'clin', w: 2.4 });
      s += vur(tx0 + 14, ty0 + 2, 'pozitif basınçlı soluk', 'start');
    }
    if (y === 'kan') {
      const dx = dar ? 250 : 470;
      for (let i = 0; i < 3; i++) { const u = (t * 0.5 + i / 3) % 1; s += P(S, `M${dx} ${r1(L.aY + 8 + u * 46)}c4 6 5 9 0 11c-5 -2 -4 -5 0 -11Z`, { f: 'crit', s: 'crit', w: 1, op: 1 - u * 0.7 }); }
      s += vur(dx, L.aY + 76, 'damar içi hacim ↓');
    }
    if (y === 'sivi') {
      for (let i = 0; i < 4; i++) { const x = (dar ? 120 : 300) + i * (dar ? 48 : 60), u = (t * 0.4 + i / 4) % 1; s += S.ok([ [x, L.vY + 8], [x, L.vY + 18 + u * 10] ], { renk: 'clin', w: 2.2 }); }
      s += vur(dar ? 192 : 390, L.vY + 46, 'damar dışına sıvı kayması');
    }
    if (y === 'sic') {
      const tx0 = L.xR - 52, ty0 = L.bt + 6, lv = 0.5 + 0.35 * Math.sin(t * 1.2);
      s += S.kutu(tx0 - 5, ty0, 10, 52, { dolgu: 'paper', renk: 'muted', r: 5, w: 1.4 }) + S.daire(tx0, ty0 + 60, 9, { dolgu: 'crit', renk: 'muted', w: 1.4 });
      s += S.kutu(tx0 - 2.5, ty0 + 52 - 46 * lv, 5, 46 * lv + 6, { dolgu: 'crit', renk: 'crit', r: 2, w: 0.5 });
      s += vur(L.xR, L.bb + 26, 'sıcaklık değişimi');
    }
    /* etiketler */
    s += S.t(L.xR - 30, L.bt + 6, 'doku', { a: 'end', c: 'k m' });
    s += S.t(dar ? L.xR - 6 : (L.xR + ao[0]) / 2, L.aY - 12, 'arter', { a: dar ? 'end' : 'middle', c: 'k m' }) + S.t((L.xR + ivc[0]) / 2 + (dar ? 40 : 0), L.vY + (y === 'sivi' || y === 'ajan' ? -14 : 26), 'ven', { a: 'middle', c: 'k m' });
    /* arter basıncı izi */
    const pts = [], N = 120, pxs = L.tw / 4;
    for (let i = 0; i <= N; i++) {
      const x = L.tx + (i / N) * L.tw, tau = t - (L.tw - (x - L.tx)) / pxs;
      const q = semp ? SEMP(((tau % 9) + 9) % 9) : bp;
      pts.push([x, L.ty + L.th - 8 - (q.m * 0.8 + q.a * dalga(tau * q.hr)) * (L.th - 24)]);
    }
    s += S.kutu(L.tx - 6, L.ty - 22, L.tw + 12, L.th + 26, { dolgu: 'paper', renk: 'line', r: 10, w: 1.2 });
    s += S.t(L.tx, L.ty - 6, 'Arter basıncı (şematik)', { c: 'k m' });
    s += S.cizgi(pts, { renk: semp && t % 9 > 5 ? 'crit' : 'accent', w: 2.6 });
    if (semp) {
      const tn = SEMP(t % 9).ton, gy = L.ty - 10, gh = L.th + 4;
      s += S.kutu(L.gx, gy, 14, gh, { dolgu: 'paper', renk: 'warn', r: 6, w: 1.4 }) + S.kutu(L.gx + 2, gy + gh - 2 - (gh - 4) * tn, 10, (gh - 4) * tn, { dolgu: 'warn', renk: 'warn', r: 4, w: 0.5 });
      s += S.t(L.gx + 7, gy + gh + 18, 'sempatik', { a: 'middle', c: 'k' }) + S.t(L.gx + 7, gy + gh + 34, 'tonus', { a: 'middle', c: 'k' });
      const an = t % 9 > 3.5;
      s += S.t(L.tx + L.tw, L.ty - 6, an ? (t % 9 > 5 ? 'anestezi → akut kollaps' : 'anestezi verildi') : 'tonus basıncı taşıyor', { a: 'end', c: 'b k', renk: an ? 'crit' : 'warn' });
    }
    return { s, h: L.H + (semp ? 18 : 0) };
  }
  VIZ.kl03a_yuk = (el) => {
    const durumlar = YK.map((k) => ({ y: k[0] })).concat([{ y: 'sempatik' }]);
    return SEKIL.sahne(el, {
      baslik: 'Anestezi ve cerrahinin dolaşıma bindirdiği yükler', vb: vbOto(640, 360, durumlar, yukCz), hareket: true,
      secenek: sec('y', 'Yük', YK.map((k) => [k[0], k[1]]).concat([['sempatik', 'Sempatiğe bağımlı hasta']])),
      ciz: (S, t, p) => yukCz(S, p, t).s, metin: (p) => YM[p.y]
    });
  };

  /* ========== 3. MET basamakları (Tablo 21–1) ========== */
  const ACT = [
    ['bakim', 'Kendi bakımı', 'Kendi bakımı (yemek, giyinme, tuvalet)', 1], ['ev', 'Ev içi dolaşma', 'Ev içinde dolaşma', 1],
    ['yuruyus', '1–2 blok yürüme', 'Düz yolda 1–2 blok yürüme (3,2–4,8 km/sa)', 1], ['hafif', 'Hafif ev işi', 'Hafif ev işi (toz alma, bulaşık)', 1],
    ['merdiven', 'Bir kat merdiven', 'Bir kat merdiven ya da yokuş çıkma', 2], ['hizli', '6,4 km/sa yürüme', 'Düz yolda 6,4 km/sa yürüme', 2],
    ['kos', 'Kısa koşu', 'Kısa mesafe koşma', 2], ['agir', 'Ağır ev işi', 'Ağır ev işi (yer ovma, mobilya kaldırma)', 2],
    ['orta', 'Golf, dans, tenis (çift)', 'Golf, bowling, dans, çiftler tenisi, top atma', 2], ['spor', 'Yüzme, tekler tenisi…', 'Yüzme, tekler tenisi, futbol, basketbol, kayak', 3]];
  const BANT = {
    1: { ad: '1–4 MET', c: ['warn-soft', 'warn'], son: ['<4 MET:', 'Adım 6'], m: 'Bu işler 4 MET’e kadar olan kapasiteyi gösterir; riski artmış hastada <4 MET kapasitede testin kararı değiştirip değiştirmeyeceği sorulur (Adım 6). [[K7 s. 706]][[K7 s. 710]]' },
    2: { ad: '4–10 MET', c: ['ok-soft', 'ok'], son: ['test yok', '(IIb)'], m: 'Bu işler 4 MET ve üstünü gösterir; riski artmış hastada 4–10 MET kapasite ek değerlendirmesiz cerrahiye izin verir (sınıf IIb). [[K7 s. 706]][[K7 s. 709–710]]' },
    3: { ad: '>10 MET', c: ['accent-soft', 'accent'], son: ['test yok', '(IIa)'], m: 'Yorucu sporlar 10 MET’ten fazladır; mükemmel kapasitede ek test yapılmaz (sınıf IIa). [[K7 s. 706]][[K7 s. 709–710]]' }
  };
  function metCz(S, p, t = 0) {
    const a = ACT.find((z) => z[0] === p.e), dar = S.dar, W = S.w, x0 = dar ? 46 : 70, x1 = W - 6, g = dar ? 326 : 296, kk = dar ? 15.5 : 15;
    const Y = (m) => g - m * kk, sw = (x1 - x0) / 3, top = [Y(4), Y(10), Y(14)];
    let s = '';
    /* eksen */
    s += S.cizgi([ [x0 - 16, g], [x0 - 16, Y(14) - 8] ], { renk: 'muted', w: 1.4 });
    [[1, '1'], [4, '4'], [10, '10']].forEach(([m, l]) => { s += S.cizgi([ [x0 - 21, Y(m)], [x0 - 16, Y(m)] ], { renk: 'muted', w: 1.4 }) + S.t(x0 - 25, Y(m) + 5, l, { a: 'end', c: 'k m' }); });
    s += S.t(x0 - 20, Y(14) - 16, 'MET', { a: 'middle', c: 'b k m' });
    s += S.cizgi([ [x0 - 20, g], [x1, g] ], { renk: 'muted', w: 1.4 });
    /* basamaklar */
    [1, 2, 3].forEach((b) => {
      const B = BANT[b], on = a[3] === b, xl = x0 + (b - 1) * sw, yt = top[b - 1];
      s += P(S, `M${r1(xl)} ${g}V${r1(yt)}H${r1(xl + sw)}V${g}Z`, { f: B.c[0], s: B.c[1], w: on ? 3 : 1.4, op: on ? 1 : 0.6 });
      s += P(S, `M${r1(xl)} ${r1(yt)}H${r1(xl + sw)}`, { s: B.c[1], w: on ? 5 : 3, op: on ? 1 : 0.6 });
      const fy = b === 1 ? yt + 18 : (yt + Y(4)) / 2 - 10;
      s += S.t(xl + sw / 2, fy, B.ad, { a: 'middle', c: 'b k' }) + S.t(xl + sw / 2, fy + LH(S, true) + 2, B.son, { a: 'middle', c: 'k', lh: LH(S, true) });
    });
    /* 4 MET eşiği */
    s += S.cizgi([ [x0 - 16, Y(4)], [x1, Y(4)] ], { renk: 'crit', w: 1.8, kesik: true });
    s += S.t(x1 - 4, Y(4) + 20, '4 MET eşiği', { a: 'end', c: 'b k', renk: 'crit' });
    /* etkinlik noktaları ve tırmanan top */
    const pos = (z) => { const grp = ACT.filter((q) => q[3] === z[3]), i = grp.indexOf(z), xl = x0 + (z[3] - 1) * sw; return [xl + sw * (i + 1) / (grp.length + 1), top[z[3] - 1] - 10]; };
    ACT.forEach((z) => { if (z !== a) { const q = pos(z); s += S.daire(q[0], q[1] + 2, 4, { dolgu: 'muted', renk: 'paper', w: 1 }); } });
    const hedef = pos(a), yol = [ [x0 - 10, g - 10], [x0 + 4, g - 10], [x0 + 4, top[0] - 10] ];
    for (let b = 1; b < a[3]; b++) yol.push([x0 + b * sw - 6, top[b - 1] - 10], [x0 + b * sw + 6, top[b] - 10]);
    yol.push(hedef);
    const top0 = S.boyunca(yol, ease(((t + 2.6) % 4.5) / 1.8));
    s += S.daire(top0[0], top0[1], 9, { dolgu: 'accent', renk: 'paper', w: 2.5 });
    const ad = yazi(S, x0, 18, a[2], dar ? W - x0 - 8 : 2 * sw - 20, 'b');
    s += ad.s.replace('class="sk-t', 'style="fill:var(--accent-ink)" class="sk-t');
    s += S.cizgi([ [x0 + 20, 18 + ad.h - 8], [hedef[0], hedef[1] - 14] ], { renk: 'accent', w: 1.4, kesik: true });
    return { s, h: g + 8 };
  }
  VIZ.kl03a_met = (el) => {
    const durumlar = ACT.map((z) => ({ e: z[0] }));
    return SEKIL.sahne(el, {
      baslik: 'Günlük işlerden fonksiyonel kapasiteye', vb: vbOto(640, 360, durumlar, metCz), hareket: true,
      secenek: sec('e', 'Etkinlik', ACT.map((z) => [z[0], z[1]])),
      ciz: (S, t, p) => metCz(S, p, t).s, metin: (p) => BANT[ACT.find((z) => z[0] === p.e)[3]].m
    });
  };

  /* ========== 4. Risk etkeni mi, aktif durum mu? (karar kapısı) ========== */
  const RD = [
    ['ikh', 'İskemik kalp hst.', 'etken', 'İskemik kalp hastalığı (MI öyküsü, EKG kanıtı, göğüs ağrısı) artmış perioperatif riskle ilişkilidir; MACE riski algoritmada tahmin edilir. [[K7 s. 706]][[K7 s. 710]]'],
    ['kky', 'Konjestif KY', 'etken', 'Konjestif kalp yetersizliği (dispne, pulmoner ödem) artmış riskle ilişkilidir. [[K7 s. 707]]'],
    ['inme', 'İnme', 'etken', 'Serebrovasküler hastalık (inme) artmış riskle ilişkilidir. [[K7 s. 707]]'],
    ['cerr', 'Vasküler/torasik cerrahi', 'etken', 'Yüksek riskli cerrahi (vasküler, torasik) artmış riskle ilişkilidir. [[K7 s. 707]]'],
    ['dm', 'Diyabet', 'etken', 'Diabetes mellitus artmış riskle ilişkilidir. [[K7 s. 707]]'],
    ['kre', 'Kreatinin >2 mg/dL', 'etken', 'Preoperatif kreatininin 2 mg/dL’nin üzerinde olması artmış riskle ilişkilidir. [[K7 s. 707]]'],
    ['aks', 'Kararsız koroner sendrom', 'aktif', 'Kararsız koroner sendromlar (yakın MI, kararsız angina) aktif durumdur: acil cerrahi dışında her girişimden önce yoğun yönetim ve kardiyoloji değerlendirmesi gerekir. MI son 7 gün içinde ya da risk altında miyokardla son 1 ay içindeyse aktif sayılır. [[K7 s. 707]]'],
    ['dky', 'Dekompanse KY', 'aktif', 'Dekompanse kalp yetersizliği aktif kardiyak durumdur; hasta kardiyoloğa değerlendirtilir ve kılavuza göre tedavi edilir. [[K7 s. 707]]'],
    ['ari', 'Anlamlı aritmi', 'aktif', 'Anlamlı aritmiler aktif kardiyak durumdur; acil olmayan cerrahiden önce yoğun yönetim gerekir. [[K7 s. 707]]'],
    ['kap', 'Ağır kapak hst.', 'aktif', 'Ağır kapak hastalığı aktif kardiyak durumdur; acil olmayan cerrahiden önce yoğun yönetim gerekir. [[K7 s. 707]]'],
    ['eski', 'Eski MI, risk altında miyokard yok', 'dusuk', 'Risk altında miyokard bulunmayan eski bir MI, kalp dışı cerrahi sonrası perioperatif enfarktüs için düşük risk sayılır. [[K7 s. 707]]']];
  function karo(S, cx, cy, w, h, sat, on) {
    const d = `M${r1(cx)} ${r1(cy - h / 2)}L${r1(cx + w / 2)} ${r1(cy)}L${r1(cx)} ${r1(cy + h / 2)}L${r1(cx - w / 2)} ${r1(cy)}Z`, lh = LH(S, true);
    return G('', P(S, d, { f: on ? 'accent-soft' : 'basic-soft', s: on ? 'accent' : 'basic', w: on ? 2.8 : 1.6 }) + S.t(cx, cy + 5 - ((sat.length - 1) * lh) / 2, sat, { a: 'middle', c: 'b k', lh }), on ? 1 : 0.5);
  }
  function durIkon(S, x, y, r) { let d = ''; for (let i = 0; i < 8; i++) { const a = (Math.PI / 8) * (2 * i + 1); d += `${i ? 'L' : 'M'}${r1(x + r * Math.cos(a))} ${r1(y + r * Math.sin(a))}`; } return P(S, d + 'Z', { f: 'crit', s: 'crit', w: 2 }) + S.kutu(x - r * 0.6, y - r * 0.14, r * 1.2, r * 0.28, { dolgu: 'paper', renk: 'paper', r: 2, w: 0.5 }); }
  function olcer(S, x, y, r, aci) {
    const yay = (a1, a2, c) => P(S, `M${r1(x + r * Math.cos(a1))} ${r1(y + r * Math.sin(a1))}A${r} ${r} 0 0 1 ${r1(x + r * Math.cos(a2))} ${r1(y + r * Math.sin(a2))}`, { s: c, w: 8 });
    let s = yay(Math.PI, Math.PI * 1.33, 'ok') + yay(Math.PI * 1.36, Math.PI * 1.64, 'warn') + yay(Math.PI * 1.67, Math.PI * 2, 'crit');
    const a = Math.PI + aci * Math.PI;
    return s + S.cizgi([ [x, y], [x + (r - 10) * Math.cos(a), y + (r - 10) * Math.sin(a)] ], { renk: 'ink', w: 2.6 }) + S.daire(x, y, 4, { dolgu: 'ink', renk: 'ink', w: 1 });
  }
  function tamamIkon(S, x, y, r) { return S.daire(x, y, r, { dolgu: 'ok-soft', renk: 'ok', w: 2.4 }) + P(S, `M${x - r * 0.45} ${y + 1}l${r * 0.32} ${r * 0.34} ${r * 0.6} -${r * 0.7}`, { s: 'ok', w: 3.4 }); }
  function riskCz(S, p, t = 0) {
    const R = RD.find((z) => z[0] === p.d), g = R[2], dar = S.dar;
    const L = dar ? { dx: 96, dw: 172, dh: 76, y1: 104, y2: 268, y3: 412, ix: 268, H: 452 } : { dx: 160, dw: 196, dh: 80, y1: 104, y2: 234, y3: 346, ix: 372, H: 384 };
    const lh = LH(S, true), oA = g === 'aktif', oB = g === 'etken', oC = g === 'dusuk';
    let s = '';
    /* giriş: seçilen durum */
    s += S.rozet(dar ? S.w / 2 : L.dx, 20, R[1], { dolgu: 'accent-soft', renk: 'accent' });
    const e = (pts, on, lab, lx, ly, a) => S.ok(pts, { renk: on ? 'accent' : 'line', w: on ? 3.2 : 1.6 }) + (lab ? S.t(lx, ly, lab, { a: a || 'start', c: on ? 'b k a' : 'k m' }) : '');
    const yA = [ [dar ? S.w / 2 : L.dx, 33], [L.dx, L.y1 - L.dh / 2] ];
    s += S.ok(yA, { renk: 'accent', w: 3.2 });
    s += e([ [L.dx + L.dw / 2, L.y1], [L.ix - 32, L.y1] ], oA, 'Evet', L.dx + L.dw / 2 + 6, L.y1 - 8);
    s += e([ [L.dx, L.y1 + L.dh / 2], [L.dx, L.y2 - L.dh / 2] ], !oA, 'Hayır', L.dx + 8, (L.y1 + L.y2) / 2 + 5);
    s += e([ [L.dx + L.dw / 2, L.y2], [L.ix - 36, L.y2] ], oB, 'Evet', L.dx + L.dw / 2 + 6, L.y2 - 8);
    s += e([ [L.dx, L.y2 + L.dh / 2], [L.dx, L.y3 - 26] ], oC, 'Hayır', L.dx + 8, (L.y2 + L.y3) / 2 + 2);
    s += karo(S, L.dx, L.y1, L.dw, L.dh, ['Aktif kardiyak', 'durum mu?'], true);
    s += karo(S, L.dx, L.y2, L.dw, L.dh, ['Risk etkeni', 'var mı?'], !oA);
    /* sonuçlar */
    const txt = (x, y, b, k, on, a) => G('', S.t(x, y, b, { a, c: 'b k' }) + S.t(x, y + lh, k, { a, c: 'k', lh }), on ? 1 : 0.35);
    s += G('', durIkon(S, L.ix, L.y1, 28), oA ? 1 : 0.3);
    s += G('', olcer(S, L.ix, L.y2 + 12, 34, oB ? 0.5 + 0.35 * Math.sin(t * 1.6) : 0.3), oB ? 1 : 0.3);
    s += G('', tamamIkon(S, L.dx, L.y3, 24), oC ? 1 : 0.3);
    if (dar) {
      s += txt(L.ix, L.y1 + 50, 'Ertele: kardiyoloji', ['değerlendirmesi + tedavi', '(acil cerrahi hariç)'], oA, 'middle');
      s += txt(L.ix, L.y2 + 42, 'Adım 3: MACE riski', ['NSQIP ya da RCRI', '+ cerrahi risk'], oB, 'middle');
      s += txt(L.dx + 34, L.y3 - 4, 'Perioperatif enfarktüs', ['riski düşük'], oC);
    } else {
      s += txt(L.ix + 44, L.y1 - 8, 'Ertele: kardiyoloji değerlendirmesi + tedavi', ['ACC/AHA kılavuzuna göre;', 'acil cerrahi beklemez'], oA);
      s += txt(L.ix + 46, L.y2 - 8, 'Algoritmaya: Adım 3 MACE riski', ['NSQIP hesaplayıcısı ya da RCRI', '+ cerrahinin riski'], oB);
      s += txt(L.dx + 36, L.y3 - 4, 'Perioperatif enfarktüs riski düşük', ['(eski MI, risk altında miyokard yok)'], oC);
    }
    /* ilerleyen işaret */
    const yol = [yA[0], [L.dx, L.y1 - L.dh / 2], [L.dx, L.y1]];
    if (oA) yol.push([L.ix - 32, L.y1]); else { yol.push([L.dx, L.y2]); if (oB) yol.push([L.ix - 36, L.y2]); else yol.push([L.dx, L.y3 - 26]); }
    const q = S.boyunca(yol, ease((t % 4) / 2.4));
    s += S.daire(q[0], q[1], 7, { dolgu: 'accent', renk: 'paper', w: 2.2 });
    return { s, h: L.H };
  }
  VIZ.kl03a_risk = (el) => {
    const durumlar = RD.map((z) => ({ d: z[0] }));
    return SEKIL.sahne(el, {
      baslik: 'Risk etkeni mi, aktif durum mu?', vb: vbOto(640, 360, durumlar, riskCz), hareket: true,
      secenek: sec('d', 'Durum', RD.map((z) => [z[0], z[1]])),
      ciz: (S, t, p) => riskCz(S, p, t).s, metin: (p) => RD.find((z) => z[0] === p.d)[3]
    });
  };

  /* ========== 5. Öneri sınıfı (terazi) ve kanıt düzeyi (piramit) ========== */
  const SN = {
    I: { ad: 'Sınıf I', o: 'yarar >>> risk', y: 3, r: 1, a: -15, c: ['ok-soft', 'ok'], m: 'Sınıf I: yarar riskten çok büyüktür; algoritmada yeşil. Örnek: anormal stres testinde kılavuza göre koroner revaskülarizasyon. [[K7 s. 707]][[K7 s. 709–710]]' },
    IIa: { ad: 'Sınıf IIa', o: 'yarar >> risk', y: 2, r: 1, a: -10, c: ['warn-soft', 'warn'], m: 'Sınıf IIa: yarar riskten belirgin büyüktür; sarı. Örnek: >10 MET’te ek test yok; farmakolojik stres testi. [[K7 s. 707]][[K7 s. 709–710]]' },
    IIb: { ad: 'Sınıf IIb', o: 'yarar ≥ risk', y: 1, r: 1, a: -3, c: ['warn', 'warn'], m: 'Sınıf IIb: yarar en az risk kadardır; turuncu. Örnek: 4–10 MET’te ek test yok. [[K7 s. 707]][[K7 s. 709–710]]' },
    III: { ad: 'Sınıf III', o: 'yarar yok ya da zarar', y: 0, r: 2, a: 11, c: ['crit-soft', 'crit'], m: 'Sınıf III: yarar yok ya da zarar; kırmızı. Örnek: MACE riski <%1 olan hastada ek test (sınıf III: yarar yok). [[K7 s. 707]][[K7 s. 709–710]]' }
  };
  const KD = { A: ['Çok sayıda randomize çalışma', 'A: çok sayıda randomize çalışma. [[K7 s. 707]]'], B: ['Sınırlı çalışma, randomize olmayan çalışmalar', 'B: sınırlı çalışma, randomize olmayan çalışmalar. [[K7 s. 707]]'], C: ['Uzman uzlaşısı, olgu çalışmaları', 'C: uzman uzlaşısı, olgu çalışmaları. [[K7 s. 707]]'] };
  function belge(S, x, y, kesik) { return S.kutu(x, y, 12, 15, { dolgu: 'paper', renk: 'basic', r: 2, w: 1.3, kesik }) + S.cizgi([ [x + 3, y + 5], [x + 9, y + 5] ], { renk: 'basic', w: 1 }) + S.cizgi([ [x + 3, y + 9], [x + 9, y + 9] ], { renk: 'basic', w: 1 }); }
  function balon(S, x, y) { return P(S, `M${x} ${y}h16a3 3 0 0 1 3 3v7a3 3 0 0 1 -3 3h-9l-4 4v-4h-3a3 3 0 0 1 -3 -3v-7a3 3 0 0 1 3 -3Z`, { f: 'paper', s: 'basic', w: 1.3 }); }
  function sinifCz(S, p, t = 0) {
    const dar = S.dar, C = SN[p.s], K = KD[p.s];
    const bx = dar ? S.w / 2 : 140, hl = dar ? 104 : 106, py = 104, aci = C ? C.a * (1 + 0.3 * Math.exp(-3 * t) * Math.cos(9 * t)) : 0, rad = (aci * Math.PI) / 180;
    let s = '';
    /* terazi */
    let b = '';
    b += P(S, `M${bx - 40} ${py + 120}h80l-12 -14h-56Z`, { f: 'line', s: 'muted', w: 1.4 }) + S.cizgi([ [bx, py], [bx, py + 106] ], { renk: 'muted', w: 6 });
    const ucS = [bx - hl * Math.cos(rad), py - hl * Math.sin(rad)], ucR = [bx + hl * Math.cos(rad), py + hl * Math.sin(rad)];
    const kefe = (q, n, renk, ad) => {
      const ky = q[1] + 46;
      let k = S.cizgi([ q, [q[0] - 30, ky] ], { renk: 'muted', w: 1.2 }) + S.cizgi([ q, [q[0] + 30, ky] ], { renk: 'muted', w: 1.2 });
      for (let i = 0; i < n; i++) { const row = i < 2 ? 0 : 1, col = i < 2 ? i : 0, xx = q[0] - (row ? 9 : (n > 1 ? 19 : 9)) + col * 20; k += S.kutu(xx, ky - 15 - row * 15, 18, 14, { dolgu: renk, renk, r: 3, w: 1 }); }
      k += P(S, `M${r1(q[0] - 36)} ${r1(ky)}C${r1(q[0] - 30)} ${r1(ky + 18)} ${r1(q[0] + 30)} ${r1(ky + 18)} ${r1(q[0] + 36)} ${r1(ky)}Z`, { f: 'paper', s: 'ink', w: 1.6 });
      return k + S.t(q[0], ky + 34, ad, { a: 'middle', c: 'b k' });
    };
    b += kefe(ucS, C ? C.y : 1, 'ok', 'Yarar') + kefe(ucR, C ? C.r : 1, 'crit', 'Risk / zarar');
    b += S.cizgi([ ucS, ucR ], { renk: C ? C.c[1] : 'muted', w: 6 }) + S.daire(bx, py, 6, { dolgu: 'paper', renk: 'ink', w: 2 });
    b += C ? S.t(bx, 22, C.ad, { a: 'middle', c: 'b', renk: C.c[1] }) + S.t(bx, 42, C.o, { a: 'middle', c: 'b k' }) : S.t(bx, 30, 'Öneri sınıfı: yarar–risk dengesi', { a: 'middle', c: 'k m' });
    s += G('', b, C ? 1 : 0.45);
    /* piramit */
    const px = dar ? 6 : 286, pw = dar ? 150 : 176, ptop = dar ? 290 : 30, ph = dar ? 186 : 186, pyb = ptop + ph;
    const tx = dar ? 168 : 474, tw = S.w - tx - 2;
    const kat = (i) => { const y0 = ptop + (ph * i) / 3, y1 = ptop + (ph * (i + 1)) / 3, hw = (y) => (pw / 2) * ((y - ptop) / ph), cx = px + pw / 2; return { d: `M${r1(cx - hw(y0))} ${r1(y0)}L${r1(cx + hw(y0))} ${r1(y0)}L${r1(cx + hw(y1))} ${r1(y1)}L${r1(cx - hw(y1))} ${r1(y1)}Z`, cy: (y0 + y1) / 2 + (i === 0 ? 14 : 6), cx }; };
    ['A', 'B', 'C'].forEach((l, i) => {
      const k = kat(i), on = p.s === l;
      s += P(S, k.d, { f: on ? 'basic' : 'basic-soft', s: 'basic', w: on ? 2.6 : 1.4, op: C ? 0.7 : 1 });
      s += S.t(k.cx, k.cy + 4, l, { a: 'middle', c: 'b', renk: on ? 'paper' : 'ink' });
      const iy = ptop + (ph * i) / 3 + 10, ix = tx;
      let ik = '';
      if (l === 'A') ik = belge(S, ix, iy, false) + belge(S, ix + 7, iy + 4, false) + belge(S, ix + 14, iy + 8, false);
      else if (l === 'B') ik = belge(S, ix, iy + 4, false) + belge(S, ix + 14, iy + 4, true);
      else ik = balon(S, ix + 3, iy + 2) + balon(S, ix + 12, iy + 12);
      const ay = yazi(S, ix + 34, iy + 12, KD[l][0], tw - 34, on ? 'b k' : 'k');
      s += G('', ik + ay.s, K ? (on ? 1 : 0.4) : 0.85);
    });
    s += dar ? S.t(2, pyb + 22, 'Kanıt düzeyi (güç yukarı doğru artar)', { c: 'k m' }) : S.t(px + pw / 2, pyb + 22, 'Kanıt düzeyi (güç yukarı doğru artar)', { a: 'middle', c: 'k m' });
    return { s, h: (dar ? pyb + 30 : Math.max(pyb + 30, py + 210)) };
  }
  VIZ.kl03a_sinif = (el) => {
    const keys = Object.keys(SN).concat(Object.keys(KD)), durumlar = keys.map((s) => ({ s }));
    return SEKIL.sahne(el, {
      baslik: 'Öneri sınıfı ve kanıt düzeyi', vb: vbOto(640, 360, durumlar, sinifCz), hareket: true, sure: 1.2, dongu: false,
      secenek: sec('s', 'Seç', Object.keys(SN).map((k) => [k, SN[k].ad]).concat(Object.keys(KD).map((k) => [k, 'Düzey ' + k]))),
      ciz: (S, t, p) => sinifCz(S, p, t).s, metin: (p) => (SN[p.s] ? SN[p.s].m : KD[p.s][1])
    });
  };

  /* ========== 6. Basamaklı algoritma (Şekil 21–1): karar eşkenar dörtgenleri ========== */
  const KARO = { n1: ['Adım 1', 'Acil mi?'], n2: ['Adım 2', 'AKS var mı?'], n3: ['Adım 3', 'MACE riski?'], n5: ['Adım 5', 'Kapasite (DASI)?'], n6: ['Adım 6', 'Test kararı ya da', 'bakımı değiştirir mi?'], ns: ['Test', 'sonucu?'] };
  const KARO_D = { n1: ['Acil mi?'], n2: ['AKS var mı?'], n3: ['MACE riski?'], n5: ['Kapasite?'], n6: ['Test', 'değiştirir?'], ns: ['Test', 'sonucu?'] };
  const EYLEM = {
    r1: ['Klinik risk etkenleri belirlenir → uygun izlemle cerrahi', 'n'], r2: ['Kardiyoloji: GDMT (UA/NSTEMI, STEMI kılavuzu) → Adım 3', 'n'],
    r4: ['Adım 4 · Ek test yok (III: yarar yok) → cerrahi', 'III'], r10: ['>10 MET: ek test yok (IIa) → cerrahi', 'IIa'], r410: ['4–10 MET: ek test yok (IIb) → cerrahi', 'IIb'],
    rf: ['Farmakolojik stres testi (IIa)', 'IIa'], n7: ['Adım 7 · GDMT ile cerrahi ya da alternatif strateji', 'n'],
    rnorm: ['GDMT ile cerrahi', 'n'], ranorm: ['Revaskülarizasyon (I) → GDMT ile cerrahi ya da alternatif', 'I']
  };
  const NCOL = { n: ['paper', 'line'], I: ['ok-soft', 'ok'], IIa: ['warn-soft', 'warn'], IIb: ['warn', 'warn'], III: ['crit-soft', 'crit'] };
  const YOL = {
    acil: ['n1', 'r1'], aks: ['n1', 'n2', 'r2'], dusuk: ['n1', 'n2', 'n3', 'r4'], mukemmel: ['n1', 'n2', 'n3', 'n5', 'r10'], orta: ['n1', 'n2', 'n3', 'n5', 'r410'],
    'test-normal': ['n1', 'n2', 'n3', 'n5', 'n6', 'rf', 'ns', 'rnorm'], 'test-anormal': ['n1', 'n2', 'n3', 'n5', 'n6', 'rf', 'ns', 'ranorm'], degistirmez: ['n1', 'n2', 'n3', 'n5', 'n6', 'n7']
  };
  const AM = {
    acil: 'Adım 1: cerrahi acildir; yönetimi etkileyecek klinik risk etkenleri belirlenir ve uygun izlem ile cerrahiye geçilir. [[K7 s. 710]]',
    aks: 'Adım 1 hayır → Adım 2: AKS varsa hasta kardiyolojiye yönlendirilir ve UA/NSTEMI ve STEMI kılavuzlarına göre GDMT ile değerlendirilir; ardından Adım 3’e dönülür. [[K7 s. 709–710]]',
    dusuk: 'Adım 3: birleşik klinik/cerrahi risk tahmin edilir. [[K7 s. 710]]<br>Adım 4: MACE <%1 ise ek test gerekmez, hasta cerrahiye alınır. [[K7 s. 710]]<br>Örnek: birden çok risk etkenli hastada çok düşük riskli göz cerrahisi. [[K7 s. 710]]',
    mukemmel: 'Adım 5: risk artmıştır; kapasite DASI gibi nesnel bir ölçütle belirlenir. Mükemmel (>10 MET) kapasitede ek test yapılmadan cerrahiye geçilir. [[K7 s. 709–710]]',
    orta: 'Adım 5: orta ya da iyi kapasite (4–10 MET) de ek değerlendirme olmadan cerrahiye izin verir. [[K7 s. 709–710]]',
    'test-normal': 'Adım 6: kapasite <4 MET ya da bilinmiyor; test kararı (cerrahi, CABG ya da PCI kabulü) veya bakımı değiştirecekse farmakolojik stres testi uygundur; kapasitesi bilinmeyen hastada egzersiz testi makul olabilir. Test normalse GDMT ile cerrahiye geçilir. [[K7 s. 710]]',
    'test-anormal': 'Adım 6: test anormalse yaygınlığına göre koroner anjiyografi ve revaskülarizasyon düşünülür; ardından GDMT ile cerrahi ya da noninvaziv tedavi veya palyasyon. [[K7 s. 709–710]]',
    degistirmez: 'Adım 7: test kararı ya da bakımı değiştirmeyecekse GDMT ile cerrahiye geçilir ya da alternatif strateji (noninvaziv tedavi, palyasyon) düşünülür. [[K7 s. 710]]'
  };
  function algYer(S) {
    const dar = S.dar;
    const L = dar ? { lx: 66, dw: 130, dh: 64, rx: 176, rw: 178, Y: { n1: 40, n2: 136, n3: 232, n5: 348, n6: 482, n7: 590, ns: 600, rnorm: 690, ranorm: 770 }, r10: 316, r410: 384 }
      : { lx: 104, dw: 176, dh: 66, rx: 282, rw: 340, Y: { n1: 40, n2: 130, n3: 220, n5: 326, n6: 446, n7: 548, ns: 540 }, r10: 300, r410: 356 };
    const N = {};
    Object.keys(KARO).forEach((id) => { const h = id === 'n6' && !dar ? L.dh + 22 : L.dh; N[id] = { t: 'd', x: id === 'ns' ? (dar ? L.rx + L.rw / 2 : L.rx + 170) : L.lx, y: L.Y[id], w: id === 'ns' ? 124 : L.dw, h }; });
    const kutu = (id, x, cy, w) => { const h = ktH(S, w, [[EYLEM[id][0], 'b k']], 36); N[id] = { t: 'b', x: x + w / 2, y: cy, w, h, x0: x }; };
    kutu('r1', L.rx, L.Y.n1, L.rw); kutu('r2', L.rx, L.Y.n2, L.rw); kutu('r4', L.rx, L.Y.n3, L.rw);
    kutu('r10', L.rx, L.r10, L.rw); kutu('r410', L.rx, L.r410, L.rw); kutu('rf', L.rx, L.Y.n6, L.rw);
    kutu('n7', 2, L.Y.n7 + 14, dar ? L.lx * 2 - 6 : L.lx * 2 - 4);
    if (dar) { kutu('rnorm', L.rx, L.Y.rnorm, L.rw - 14); kutu('ranorm', L.rx, L.Y.ranorm, L.rw - 14); }
    else { kutu('rnorm', L.rx, 630, 160); kutu('ranorm', L.rx + 180, 630, 160); }
    return { L, N };
  }
  function algCz(S, p, t = 0) {
    const { L, N } = algYer(S), dar = S.dar, yol = YOL[p.yol], on = new Set(yol);
    const sag = (id) => [N[id].x + N[id].w / 2, N[id].y], alt = (id) => [N[id].x, N[id].y + N[id].h / 2], ust = (id) => [N[id].x, N[id].y - N[id].h / 2], sol = (id) => [N[id].t === 'b' ? N[id].x0 : N[id].x - N[id].w / 2, N[id].y];
    const jx = (sag('n5')[0] + L.rx) / 2;
    const K = {
      'n1>r1': [[sag('n1'), sol('r1')], 'Evet'], 'n1>n2': [[alt('n1'), ust('n2')], 'Hayır'],
      'n2>r2': [[sag('n2'), sol('r2')], 'Evet'], 'n2>n3': [[alt('n2'), ust('n3')], 'Hayır'],
      'n3>r4': [[sag('n3'), sol('r4')], '<%1'], 'n3>n5': [[alt('n3'), ust('n5')], 'Artmış'],
      'n5>r10': [[sag('n5'), [jx, N.n5.y], [jx, N.r10.y], sol('r10')], '>10'], 'n5>r410': [[sag('n5'), [jx, N.n5.y], [jx, N.r410.y], sol('r410')], '4–10'],
      'n5>n6': [[alt('n5'), ust('n6')], '<4 / bilinmiyor'], 'n6>rf': [[sag('n6'), sol('rf')], 'Evet'], 'n6>n7': [[alt('n6'), [N.n6.x, N.n7.y - N.n7.h / 2]], 'Hayır'],
      'rf>ns': [[ [N.ns.x, N.rf.y + N.rf.h / 2], ust('ns')], null]
    };
    if (dar) {
      K['ns>rnorm'] = [[alt('ns'), [N.ns.x, N.rnorm.y - N.rnorm.h / 2]], 'Normal'];
      K['ns>ranorm'] = [[sag('ns'), [S.w - 6, N.ns.y], [S.w - 6, N.ranorm.y], [N.ranorm.x0 + N.ranorm.w, N.ranorm.y]], 'Anormal'];
    } else {
      K['ns>rnorm'] = [[sol('ns'), [N.rnorm.x, N.ns.y], [N.rnorm.x, N.rnorm.y - N.rnorm.h / 2]], 'Normal'];
      K['ns>ranorm'] = [[sag('ns'), [N.ranorm.x, N.ns.y], [N.ranorm.x, N.ranorm.y - N.ranorm.h / 2]], 'Anormal'];
    }
    const aktif = new Set(); for (let i = 1; i < yol.length; i++) aktif.add(yol[i - 1] + '>' + yol[i]);
    let s = '';
    Object.keys(K).forEach((key) => {
      const [pts, lab] = K[key], a = aktif.has(key);
      s += S.ok(pts, { renk: a ? 'accent' : 'line', w: a ? 3.2 : 1.6 });
      if (lab) {
        const p0 = pts[0], p1 = pts[1], yatay = Math.abs(p1[1] - p0[1]) < 2;
        const son = key === 'n5>r10' || key === 'n5>r410', q0 = son ? pts[2] : p0;
        const geri = yatay && p1[0] < p0[0], an = dar && key === 'ns>ranorm';
        const lx = son ? (dar ? q0[0] - 4 : q0[0] + 5) : (yatay ? p0[0] + (geri ? -6 : 6) : p0[0] + 8), ly = son ? q0[1] - 7 : (yatay ? p0[1] - 7 : (key === 'n5>n6' ? p0[1] + 24 : (p0[1] + p1[1]) / 2 + 5));
        s += S.t(an ? S.w - 10 : lx, an ? ly + 56 : ly, key === 'n5>n6' && dar ? ['<4 /', 'bilinmiyor'] : lab, { a: geri || an || (son && dar) ? 'end' : undefined, c: a ? 'b k a' : 'k m', lh: LH(S, true) });
      }
    });
    Object.keys(N).forEach((id) => {
      const n = N[id], o = on.has(id);
      if (n.t === 'd') s += dar ? karo(S, n.x, n.y, n.w, n.h, KARO_D[id], o) + (id === 'ns' ? '' : S.t(0, n.y - n.h / 2 + 4, KARO[id][0], { c: o ? 'b k a' : 'k m' })) : karo(S, n.x, n.y, n.w, n.h, KARO[id], o);
      else { const c = NCOL[EYLEM[id][1]]; s += kt(S, n.x0, n.y - n.h / 2, n.w, [[EYLEM[id][0], 'b k']], { dolgu: c[0], renk: c[1], w: o ? 3.2 : 1.6, h: n.h, op: o ? 1 : 0.42, yr: c[0] === 'warn' ? 'paper' : undefined }).svg; }
    });
    /* hasta işareti: seçilen yol boyunca ilerler */
    const pts = [ust(yol[0])];
    for (let i = 1; i < yol.length; i++) { const k = K[yol[i - 1] + '>' + yol[i]][0]; pts.push(...k); }
    const sonuc = N[yol[yol.length - 1]]; pts.push([sonuc.x, sonuc.y]);
    const q = S.boyunca(pts, ease((t % 6) / 4.5));
    s += S.daire(q[0], q[1], 7, { dolgu: 'accent', renk: 'paper', w: 2.2 });
    const alt0 = Math.max(...Object.values(N).map((n) => n.y + n.h / 2));
    return { s, h: alt0 + 4 };
  }
  VIZ.kl03a_algoritma = (el) => {
    const durumlar = Object.keys(YOL).map((yol) => ({ yol }));
    return SEKIL.sahne(el, {
      baslik: 'Basamaklı perioperatif kardiyak değerlendirme', vb: vbOto(640, 360, durumlar, algCz), hareket: true,
      secenek: sec('yol', 'Hasta yolu', [['acil', 'Acil cerrahi'], ['aks', 'Elektif + AKS'], ['dusuk', 'MACE <%1'], ['mukemmel', 'Artmış risk, >10 MET'], ['orta', 'Artmış risk, 4–10 MET'], ['test-normal', '<4 MET, test normal'], ['test-anormal', '<4 MET, test anormal'], ['degistirmez', '<4 MET, test değiştirmez']]),
      ciz: (S, t, p) => algCz(S, p, t).s, metin: (p) => AM[p.yol]
    });
  };

  /* ========== 7. Hasta profiline göre ek test (Tablo 21–2 ısı haritası) ========== */
  const TS = [['ekg', 'İstirahat EKG'], ['lv', 'LV işlevi'], ['egz', 'Egzersiz stres testi'], ['kpet', 'Kardiyopulmoner egzersiz testi'], ['farm', 'Farmakolojik stres (DSE/MPI)'], ['anj', 'Koroner anjiyografi']];
  const TP = [
    ['dusukasem', 'Asemptomatik, düşük riskli cerrahi', ['y', 'y', 'y', 'n', 'y', 'y'], 'Düşük riskli cerrahide rutin EKG ve noninvaziv stres testi yarar sağlamaz; rutin LV değerlendirmesi ve anjiyografi önerilmez. [[K7 s. 711]]'],
    ['kkh', 'Bilinen koroner/yapısal kalp hastalığı, düşük riskli olmayan cerrahi', ['u', 'y', 'n', 'n', 'n', 'y'], 'Bu hastada istirahat 12 derivasyonlu EKG uygundur; rutin anjiyografi önerilmez. [[K7 s. 711]]'],
    ['asem', 'Asemptomatik, düşük riskli olmayan cerrahi', ['o', 'y', 'n', 'n', 'n', 'y'], 'Asemptomatik hastada düşük riskli cerrahi dışında istirahat EKG’si düşünülebilir. [[K7 s. 711]]'],
    ['dispne', 'Nedeni bilinmeyen dispne ya da kötüleşen kalp yetersizliği', ['n', 'u', 'n', 'n', 'n', 'y'], 'Nedeni bilinmeyen dispnede ve dispnesi kötüleşen ya da kliniği değişen kalp yetersizliğinde LV işlevinin değerlendirilmesi uygundur; klinik olarak stabil hastada yeniden değerlendirme düşünülebilir. [[K7 s. 711]]'],
    ['mukemmel', 'Artmış risk, mükemmel kapasite', ['n', 'y', 'u', 'o', 'n', 'y'], 'Riski artmış ve kapasitesi mükemmel hastada egzersiz testi yapılmadan cerrahiye geçilmesi uygundur; artmış riskli girişimde kardiyopulmoner egzersiz testi düşünülebilir. [[K7 s. 711]]'],
    ['ortaiyi', 'Artmış risk, orta–iyi kapasite', ['n', 'y', 'o', 'o', 'n', 'y'], 'Orta–iyi kapasitede egzersiz testi yapılmadan cerrahiye geçilmesi uygun olabilir; kardiyopulmoner egzersiz testi düşünülebilir. [[K7 s. 711]]'],
    ['dusukkap', 'Artmış risk, düşük ya da bilinmeyen kapasite', ['n', 'y', 'o', 'o', 'u', 'y'], 'Kapasite bilinmiyorsa yönetimi değiştirecekse egzersiz testi, düşük ya da bilinmeyen kapasitede iskemi için görüntülemeli test uygun olabilir; düşük kapasitede yönetimi değiştirecekse DSE ya da MPI uygundur. [[K7 s. 711]]']];
  const TB = { u: ['ok-soft', 'ok', 'Uygun'], o: ['warn-soft', 'warn', 'Uygun olabilir'], y: ['crit-soft', 'crit', 'Yarar yok'], n: ['paper', 'line', 'Öneri yok'] };
  function testIkon(S, id, x, y, k) {
    let s = '';
    if (id === 'ekg') s = S.cizgi([ [0, 14], [6, 14], [8, 11], [10, 14], [12, 14], [14, 2], [16, 22], [18, 14], [24, 14] ], { renk: 'crit', w: 1.8 });
    if (id === 'lv') s = P(S, 'M12 1L1 19A13 13 0 0 0 23 19Z', { f: 'basic-soft', s: 'basic', w: 1.4 }) + `<ellipse cx="12" cy="15" rx="4.5" ry="3.2" style="fill:var(--crit-soft);stroke:var(--crit);stroke-width:1.2"/>`;
    if (id === 'egz' || id === 'kpet') s = S.kutu(1, 17, 22, 5, { dolgu: 'line', renk: 'muted', r: 2.5, w: 1.2 }) + S.cizgi([ [19, 17], [22, 5], [15, 5] ], { renk: 'muted', w: 1.8 }) + (id === 'kpet' ? P(S, 'M1 9C4 3 7 15 10 9S15 3 17 7', { s: 'basic', w: 1.6 }) : '');
    if (id === 'farm') s = S.kutu(6, 9, 13, 7, { dolgu: 'clin-soft', renk: 'clin', r: 1.5, w: 1.3 }) + S.cizgi([ [19, 12.5], [24, 12.5] ], { renk: 'clin', w: 1.6 }) + S.cizgi([ [24, 9], [24, 16] ], { renk: 'clin', w: 1.6 }) + S.cizgi([ [6, 12.5], [0, 12.5] ], { renk: 'muted', w: 1.2 });
    if (id === 'anj') s = P(S, 'M1 23C7 19 9 12 13 7', { s: 'muted', w: 2 }) + P(S, 'M13 7C17 4 21 5 23 9M16 5C17 10 19 14 23 17M19 11C21 12 22 13 23 13', { s: 'crit', w: 1.5 });
    return G(`translate(${r1(x)} ${r1(y)}) scale(${k})`, s);
  }
  function hucre(S, x, y, w, h, kk, on) {
    const c = TB[kk], cx = x + w / 2, cy = y + h / 2;
    let s = S.kutu(x + 2, y + 2, w - 4, h - 4, { dolgu: c[0], renk: c[1], r: 6, w: on ? 2.4 : 1.2, kesik: kk === 'n' });
    if (kk === 'u') s += P(S, `M${cx - 7} ${cy}l5 5 9 -10`, { s: 'ok', w: 2.8 });
    if (kk === 'y') s += P(S, `M${cx - 6} ${cy - 6}l12 12m0 -12l-12 12`, { s: 'crit', w: 2.6 });
    if (kk === 'o') s += S.daire(cx, cy, 7, { dolgu: 'paper', renk: 'warn', w: 2 }) + P(S, `M${cx} ${cy - 7}A7 7 0 0 1 ${cx} ${cy + 7}Z`, { f: 'warn', s: 'warn', w: 1 });
    return s;
  }
  function testCz(S, p) {
    const dar = S.dar, sel = TP.findIndex((z) => z[0] === p.p), P0 = TP[sel];
    const iw = dar ? 22 : 30, lw = dar ? 98 : 168, x0 = iw + lw + 8, cw = (S.w - x0 - 2) / 7, lh = LH(S, true);
    let s = '';
    const bas = yazi(S, 0, 16, (sel + 1) + ' · ' + P0[1], S.w - 4, 'b');
    s += bas.s;
    let y = bas.h + 12;
    const ust = y; let daire = '';
    TP.forEach((z, i) => { const on = i === sel; daire += S.daire(x0 + (i + 0.5) * cw, y + 12, 11, { dolgu: on ? 'accent' : 'paper', renk: on ? 'accent' : 'line', w: 1.6 }) + S.t(x0 + (i + 0.5) * cw, y + 17, String(i + 1), { a: 'middle', c: 'b k', renk: on ? 'paper' : 'muted' }); });
    y += 32;
    let rows = '';
    TS.forEach(([id, ad], j) => {
      const L = sar(S, ad, lw, true), h = Math.max(dar ? 36 : 40, L.length * lh + 8);
      rows += testIkon(S, id, 0, y + h / 2 - (dar ? 10 : 12), dar ? 0.85 : 1);
      rows += S.t(iw + 6, y + h / 2 + 5 - ((L.length - 1) * lh) / 2, L, { c: 'k', lh });
      TP.forEach((z, i) => { rows += G('', hucre(S, x0 + i * cw, y, cw, h, z[2][j], i === sel), i === sel ? 1 : 0.72); });
      y += h;
    });
    s += P(S, `M${r1(x0 + sel * cw)} ${ust - 2}h${r1(cw)}V${r1(y + 2)}h${r1(-cw)}Z`, { f: 'accent-soft', s: 'accent', w: 2.4 }) + daire + rows;
    y += 14;
    const lg = [['u', 'Uygun'], ['o', 'Uygun olabilir'], ['y', 'Yarar yok'], ['n', 'Öneri yok']];
    const lgw = dar ? S.w / 2 : S.w / 4;
    lg.forEach(([kk, ad], i) => { const lx = (dar ? i % 2 : i) * lgw, ly = y + (dar ? Math.floor(i / 2) * 32 : 0); s += hucre(S, lx, ly, 30, 28, kk, false) + S.t(lx + 36, ly + 19, ad, { c: 'k' }); });
    return { s, h: y + (dar ? 64 : 32) };
  }
  VIZ.kl03a_test = (el) => {
    const durumlar = TP.map((q) => ({ p: q[0] }));
    return SEKIL.sahne(el, {
      baslik: 'Hasta profiline göre ek test', vb: vbOto(640, 360, durumlar, testCz),
      secenek: sec('p', 'Profil', [['dusukasem', '1 · Düşük riskli cerrahi'], ['kkh', '2 · Bilinen kalp hastalığı'], ['asem', '3 · Asemptomatik'], ['dispne', '4 · Dispne / KY'], ['mukemmel', '5 · Mükemmel kapasite'], ['ortaiyi', '6 · Orta–iyi kapasite'], ['dusukkap', '7 · Düşük kapasite']]),
      ciz: (S, t, p) => testCz(S, p).s, metin: (p) => TP.find((z) => z[0] === p.p)[3]
    });
  };

  /* ========== 8. MI'dan bu yana geçen süre: LV kısa eksen kesiti + zaman şeridi ========== */
  function sektor(cx, cy, R, r, a1, a2) {
    const q = (rr, a) => `${r1(cx + rr * Math.cos((a * Math.PI) / 180))} ${r1(cy + rr * Math.sin((a * Math.PI) / 180))}`, b = a2 - a1 > 180 ? 1 : 0;
    return `M${q(R, a1)}A${R} ${R} 0 ${b} 1 ${q(R, a2)}L${q(r, a2)}A${r} ${r} 0 ${b} 0 ${q(r, a1)}Z`;
  }
  const GUN = [0, 7, 30, 60, 180, 240], FR = [0, 0.1, 0.3, 0.48, 0.86, 1];
  const gunX = (d, x0, w) => { for (let i = 1; i < GUN.length; i++) if (d <= GUN[i]) return x0 + w * (FR[i - 1] + ((d - GUN[i - 1]) / (GUN[i] - GUN[i - 1])) * (FR[i] - FR[i - 1])); return x0 + w; };
  function miCz(S, p, t = 0) {
    const dar = S.dar, g = p.gun, v = p.m === 'var';
    const cx = dar ? S.w / 2 + 20 : 112, cy = dar ? 92 : 112, R = dar ? 62 : 68, r = dar ? 38 : 42;
    let s = '';
    /* sağ ventrikül hilali + LV halkası */
    const ry = Math.sqrt(R * R - 28 * 28) * 0.92;
    s += P(S, `M${r1(cx - 28)} ${r1(cy - ry)}C${r1(cx - R - 44)} ${r1(cy - ry)} ${r1(cx - R - 44)} ${r1(cy + ry)} ${r1(cx - 28)} ${r1(cy + ry)}A${R} ${R} 0 0 1 ${r1(cx - 28)} ${r1(cy - ry)}Z`, { f: 'basic-soft', s: 'basic', w: 1.6 });
    s += P(S, `M${cx + R} ${cy}A${R} ${R} 0 1 0 ${cx - R} ${cy}A${R} ${R} 0 1 0 ${cx + R} ${cy}ZM${cx + r} ${cy}A${r} ${r} 0 1 0 ${cx - r} ${cy}A${r} ${r} 0 1 0 ${cx + r} ${cy}Z`, { f: 'crit-soft', s: 'crit', w: 1.8, eo: true });
    const nab = 0.45 + 0.35 * Math.sin(t * 3);
    if (v) s += P(S, sektor(cx, cy, R, r, 6, 36), { f: 'warn', s: 'warn', w: 1, op: nab }) + P(S, sektor(cx, cy, R, r, 112, 142), { f: 'warn', s: 'warn', w: 1, op: nab });
    s += P(S, sektor(cx, cy, R, r, 36, 112), { f: 'crit', s: 'crit', w: 1.4, op: 0.85 });
    s += S.t(cx, cy + 5, 'LV', { a: 'middle', c: 'b k m' }) + S.t(cx - R - 14, cy + 5, 'RV', { a: 'middle', c: 'b k m' });
    const ex = cx + (R + 4) * Math.cos(1.3), ey = cy + (R + 4) * Math.sin(1.3);
    s += S.cizgi([ [ex, ey], [ex + 22, ey + 16] ], { renk: 'crit', w: 1.2 }) + S.t(ex + 24, ey + 22, 'enfarkt', { c: 'b k', renk: 'crit' });
    if (v) { const wx = cx + (R + 2) * Math.cos(0.36), wy = cy + (R + 2) * Math.sin(0.36); s += S.cizgi([ [wx, wy], [wx + 22, wy - 30] ], { renk: 'warn', w: 1.2 }) + S.t(wx + 10, wy - 52, ['risk altında', 'miyokard'], { c: 'b k', renk: 'warn', lh: LH(S, true) }); }
    /* zaman şeridi */
    const x0 = dar ? 12 : 268, w = dar ? S.w - 24 : S.w - 280, top = dar ? 212 : 30, X = (d) => gunX(d, x0, w), lh = LH(S, true);
    const aktif1 = g <= 7 || (g <= 30 && v), aktif2 = g < 60, aktif3 = g <= 180;
    const seritler = [
      ['Aktif kardiyak durum', aktif1, [[0, 7, 'crit', false], [7, 30, v ? 'crit' : 'crit-soft', !v]]],
      ['≥60 gün bekle (girişimle tedavi edilmemiş MI)', aktif2, [[0, 60, 'warn', false]]],
      ['6 ay içinde: perioperatif mortalite ↑', aktif3, [[0, 180, 'warn-soft', false]]]];
    const bot = top + seritler.length * (lh + 34) + 6;
    [[7, '7 g'], [30, '30 g'], [60, '60 g'], [180, '6 ay']].forEach(([d, l]) => { s += S.cizgi([ [X(d), top - 8], [X(d), bot] ], { renk: 'muted', kesik: true, w: 1.1 }) + S.t(X(d), bot + 18, l, { a: 'middle', c: 'k m' }); });
    s += S.cizgi([ [x0, bot], [x0 + w, bot] ], { renk: 'muted', w: 1.4 }) + S.t(x0, bot + 18, '0', { a: 'middle', c: 'k m' }) + S.t(x0 + w, bot + 36, 'MI’dan sonra gün', { a: 'end', c: 'k m' });
    seritler.forEach(([ad, act, segs], i) => {
      const yL = top + i * (lh + 34);
      s += S.t(x0, yL + 12, ad, { c: act ? 'b k' : 'k m' });
      segs.forEach(([a, b, d, ks]) => { s += S.kutu(X(a), yL + 20, X(b) - X(a), 18, { dolgu: d, renk: d.replace('-soft', ''), r: 5, kesik: ks, w: act ? 2.2 : 1.2, soluk: !act }); });
    });
    const mx = X(g);
    s += S.cizgi([ [mx, top - 10], [mx, bot] ], { renk: 'accent', w: 3 }) + S.daire(mx, top - 12, 6, { dolgu: 'accent', renk: 'paper', w: 2 });
    return { s, h: bot + 42 };
  }
  function miMetin(p) {
    const g = p.gun, v = p.m === 'var', ek = '<br>İleri yaş ve kırılganlık da akut koroner sendrom ve inme riskini artırır. [[K7 s. 712]]';
    let t;
    if (g <= 7) t = 'MI son 7 gün içindedir: aktif kardiyak durum; acil olmayan cerrahiden önce kardiyoloji değerlendirmesi. [[K7 s. 707]]';
    else if (g <= 30) t = v ? '1 ay içindeki MI, risk altında miyokardla birlikte aktif durum sayılır. [[K7 s. 707]]' : 'Aktif durum ölçütü karşılanmıyor; ancak girişimle tedavi edilmemiş MI’da 60 gün beklenmesi önerilir. [[K7 s. 707]][[K7 s. 712]]';
    else if (g < 60) t = 'Koroner girişimle tedavi edilmemiş MI’dan sonra en az 60 gün geçmesi önerilir. [[K7 s. 712]]';
    else if (g <= 180) t = '60 gün geçmiştir; ancak son 6 ay içindeki MI artmış perioperatif mortaliteyle ilişkilidir. [[K7 s. 712]]';
    else t = v ? '6 ay geçmiştir; risk altında miyokard varlığı algoritmada MACE riskini değerlendirmeyi gerektirir. [[K7 s. 707]][[K7 s. 710]]' : 'Risk altında miyokardı olmayan eski MI, perioperatif enfarktüs için düşük risktir. [[K7 s. 707]]';
    return t + ek;
  }
  VIZ.kl03a_mi = (el) => SEKIL.sahne(el, {
    baslik: 'MI’dan bu yana geçen süre', vb: vbOto(640, 360, [{ gun: 0, m: 'var' }], miCz), hareket: true,
    param: [{ id: 'gun', ad: 'MI’dan bu yana', min: 0, max: 240, adim: 1, deger: 20, birim: 'gün' }],
    secenek: { id: 'm', ad: 'Risk altında miyokard', liste: [{ d: 'yok', ad: 'Risk altında miyokard: yok' }, { d: 'var', ad: 'Risk altında miyokard: var' }] },
    ciz: (S, t, p) => miCz(S, p, t).s, metin: (p) => miMetin(p)
  });

  /* ---------- 9) Klinik resimler (SEKIL.cizim) ---------- */
  VIZ.kl03a_muayene_res = (el) => SEKIL.cizim(el, {
    baslik: 'Preoperatif kardiyak fizik muayene',
    giris: 'Oskültasyon odağını, cihaz izini ve eşlik eden tetkikleri inceleyin. [[K7 s. 706]] [[K7 s. 711]]',
    gorunumler: [{ ad: 'Poliklinik muayenesi', resim: 'img/klinik/03a-muayene.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 518, y: 412, ad: 'Aort odağı (sağ 2. İKA)', metin: 'Aort darlığını düşündüren sert sistolik üfürüm ek ultrason değerlendirmesi gerektirir; aort darlığı riski belirgin artırır. [[K7 s. 706]]' },
        { x: 625, y: 455, ad: 'Akciğer alanı', metin: 'Her hastada fizik muayenede kalp ve akciğerler dinlenir; eşlik eden akciğer hastalığı sorgulanır. [[K7 s. 706]]' },
        { x: 225, y: 535, ad: 'İstirahat EKG ve tansiyon', metin: 'Bilinen koroner hastalık ya da yapısal hastalıkta düşük riskli olmayan cerrahiden önce 12 derivasyonlu EKG uygundur. [[K7 s. 711]]' },
        { x: 632, y: 362, ad: 'Sol infraklaviküler iz', metin: 'Öyküde ICD, koroner stent ve önceki girişimler mutlaka sorulur. [[K7 s. 706]]' }
      ] }]
  });

  VIZ.kl03a_kapasite_res = (el) => SEKIL.cizim(el, {
    baslik: 'Fonksiyonel kapasite: düz yol ile bir kat merdiven',
    giris: 'Günlük etkinlik düzeylerini 4 MET eşiğiyle karşılaştırın. [[K7 s. 706]] [[K7 s. 710]]',
    gorunumler: [{ ad: 'Günlük efor', resim: 'img/klinik/03a-merdiven.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 145, y: 495, ad: 'Düz yolda yürüme (<4 MET)', metin: 'Ev içi dolaşma ve 3,2–4,8 km/sa hızla 1–2 blok düz yürüme 4 MET’e kadar kapasiteyi gösterir. [[K7 s. 706]]' },
        { x: 535, y: 325, ad: 'Bir kat merdiven (≈4 MET)', metin: 'Bir kat merdiven ya da yokuş çıkabilme 4 MET ve üzeri kapasiteyi gösterir; artmış riskte bu eşik karar değiştirir. [[K7 s. 706]] [[K7 s. 710]]' },
        { x: 462, y: 375, ad: 'Günlük iş (çanta taşıma)', metin: 'Günlük yaşam işlerini yapabilme hastanın ameliyat öncesi egzersiz toleransını yansıtır. [[K7 s. 706]]' }
      ] }]
  });

  VIZ.kl03a_stres_res = (el) => SEKIL.cizim(el, {
    baslik: 'Dobutamin stres ekokardiyografisi düzeni',
    giris: 'Düşük kapasiteli ve artmış riskli hastada karar değiştirecekse istenen stres testi düzeneğini inceleyin. [[K7 s. 710–711]]',
    gorunumler: [{ ad: 'Stres testi', resim: 'img/klinik/03a-stres-eko.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 575, y: 195, ad: 'İnfüzyon pompası (dobutamin)', metin: 'Egzersiz yapamayan seçilmiş artmış riskli hastalarda farmakolojik stres testi uygundur (sınıf IIa). [[K7 s. 710–711]]' },
        { x: 575, y: 382, ad: 'Ekokardiyografi probu', metin: 'Dobutamin stres ekokardiyografisi, sonucu cerrahi ya da revaskülarizasyon kararını değiştirecekse istenir. [[K7 s. 710–711]]' },
        { x: 660, y: 462, ad: 'EKG elektrotları', metin: 'Farmakolojik stres testi anormalse koroner anjiyografi ve revaskülarizasyon düşünülür; normalse GDMT ile cerrahiye geçilir. [[K7 s. 710]]' },
        { x: 715, y: 553, ad: 'Tansiyon manşonu', metin: 'Düşük riskli cerrahi öncesinde rutin noninvaziv stres testi taraması yarar sağlamaz. [[K7 s. 711]]' }
      ] }]
  });
})();
