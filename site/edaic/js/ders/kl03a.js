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
    const arr = typeof parts === 'string' ? [[parts, 'b k']] : parts, L = [];
    arr.forEach(([s, c]) => { const k = /\bk\b/.test(c); sar(S, s, w, k).forEach((t) => L.push({ t, c, lh: LH(S, k) })); });
    return { L, h: L.reduce((a, l) => a + l.lh, 0) };
  }
  /* otomatik yükseklikli, yazı sarmalı kutu; {h, svg} döner */
  function kt(S, x, y, w, parts, o = {}) {
    const m = satirlar(S, parts, w - 14), h = o.h || Math.max(o.min || 30, m.h + 12);
    let yy = y + (h - m.h) / 2, s = S.kutu(x, y, w, h, { dolgu: o.dolgu, renk: o.renk, w: o.w, kesik: o.kesik, r: o.r });
    m.L.forEach((l) => { s += S.t(o.sol ? x + 8 : x + w / 2, yy + l.lh * 0.76, l.t, { a: o.sol ? undefined : 'middle', c: l.c }); yy += l.lh; });
    return { h, svg: o.soluk ? `<g style="opacity:.35">${s}</g>` : s };
  }
  /* sola yaslı etiket, h yüksekliğinde dikey ortalı */
  function et(S, x, y, h, s, w, c) {
    const k = /\bk\b/.test(c || 'k'), L = sar(S, s, w, k), lh = LH(S, k);
    let yy = y + (h - L.length * lh) / 2, o = '';
    L.forEach((t) => { o += S.t(x, yy + lh * 0.76, t, { c: c || 'k' }); yy += lh; });
    return o;
  }
  const etH = (S, s, w) => sar(S, s, w, true).length * LH(S, true);
  /* vb: bütün durumlar için en yüksek yüksekliğe göre */
  function vbOto(w, wd, durumlar, cz) {
    return (dar) => {
      const S = SEKIL.yardim(dar); S.w = dar ? wd : w; let m = 0;
      durumlar.forEach((p) => { m = Math.max(m, cz(S, p).h); });
      return [S.w, Math.ceil(m) + 8];
    };
  }
  const sec = (id, ad, liste) => ({ id, ad, liste: liste.map(([d, a]) => ({ d, ad: a })) });

  /* ========== 1. Hastalığa göre hemodinamik hedefler ========== */
  const H_SAT = ['Kalp hızı', 'Ritim', 'SVR (art yük)', 'Ön yük / hacim', 'Kontraktilite / diğer'];
  const TIP = { o: ['ok-soft', 'ok'], k: ['crit-soft', 'crit'], n: ['accent-soft', 'accent'] };
  const HD = {
    ikh: { r: [['k', '↑ kaçın'], null, ['k', '↑ kaçın (SVR, kan basıncı)'], null, ['k', 'β-blokeri kesme']],
      not: 'Derin anestezi · adrenerjik blokaj · vazodilatör. Arter kateteri makul; büyük sıvı kaymasında SVB (nadiren PAB).' },
    md: { r: [['k', '↑ kaçın (taşikardi)'], ['o', '= sinüs ritmini koru (varsa)'], null, ['k', '↑↓ kaçın: hipovolemi ve aşırı yük'], ['k', 'Kalp debisinde büyük artış ↑ kaçın']],
      not: 'Sinüs ritmi varsa korunur; taşikardi, debi artışı, hipovolemi ve sıvı yüklenmesi kaçınılır.' },
    my: { r: [['k', '↓ kaçın (yavaş hız)'], null, ['k', '↑ kaçın (akut art yük artışı)'], null, ['n', 'Şiddete ve LV işlevine göre']],
      not: 'Yavaş kalp hızı ve art yükte akut artış yetersizliği ağırlaştırır.' },
    ad: { r: [['k', '= koru · taşikardi ↑ kaçın'], ['o', '= sinüs ritmi (atriyal sistol)'], ['o', '= koru'], ['o', '= koru'], null],
      not: 'Atriyal sistol kaybı + taşikardi → hızlı kötüleşme.' },
    ay: { r: [['k', '↓ kaçın (bradikardi); taşikardi iskemi'], null, ['k', '↑ kaçın'], ['o', '= koru (aşırı sıvı → pulmoner ödem)'], ['k', '↓ kaçın (aşırı depresyon)']],
      not: 'Bradikardi ve SVR artışı geri kaçışı artırır.' },
    fallot: { r: [null, null, ['o', '= koru'], ['o', '= koru'], ['k', 'PVR ↑ kaçın (asidoz, yüksek hava yolu basıncı)']],
      not: 'İnhalasyon ajanı alımı yavaş · IV ajan başlangıcı hızlı olabilir.' },
    nakil: { r: [['n', 'Refleks artış yok (denerve kalp)'], null, ['k', 'Hızlı vazodilatasyon ↓ kaçın'], null, null],
      not: 'Denerve kalp · efedrin (dolaylı) < doğrudan etkili vazopresör.' }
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
    s += S.cizgi([[x0, base], [W - 8, base]], { renk: 'muted', kesik: true, w: 1.2 });
    s += S.cizgi(pts, { renk: 'accent', w: 3.2 });
    s += S.daire(xd, base + 56, 5.5, { dolgu: 'crit', renk: 'paper' }) + S.daire(xs, base - 62, 5.5, { dolgu: 'crit', renk: 'paper' });
    s += S.t(xs, 24, ['Entübasyon', 'abartılı hipertansiyon'], { a: 'middle', c: 'b k', lh });
    s += S.t(xd, base + 56 + 24, ['İndüksiyon', 'abartılı hipotansiyon'], { a: 'middle', c: 'b k', lh });
    const yb = base + 56 + 24 + lh * 2 + 8, n = kt(S, 0, yb, W, 'Preoperatif denetimden bağımsız', { dolgu: 'clin-soft', renk: 'clin' });
    return { s: s + n.svg, h: yb + n.h };
  }
  function terazi(S, cx, y0, agirSol, ad, ok) {
    const hl = S.dar ? 74 : 84, yc = y0 + 58, d = 16, ly = yc + (agirSol ? d : -d), ry = yc + (agirSol ? -d : d);
    let s = S.t(cx, y0 + 18, ad, { a: 'middle', c: 'b' });
    s += S.cizgi([[cx, yc], [cx - 13, yc + 42], [cx + 13, yc + 42], [cx, yc]], { dolgu: 'line', renk: 'muted', w: 1.4 });
    s += S.cizgi([[cx - hl, ly], [cx + hl, ry]], { w: 3.4 });
    const a = kt(S, cx - hl - 32, ly + 12, 64, 'SVR', { min: 28, dolgu: agirSol ? 'warn-soft' : 'paper', renk: agirSol ? 'warn' : 'line' });
    const b = kt(S, cx + hl - 32, ry + 12, 64, 'PVR', { min: 28, dolgu: agirSol ? 'paper' : 'warn-soft', renk: agirSol ? 'line' : 'warn' });
    s += S.cizgi([[cx - hl, ly], [cx - hl, ly + 12]], { w: 1.4 }) + S.cizgi([[cx + hl, ry], [cx + hl, ry + 12]], { w: 1.4 }) + a.svg + b.svg;
    const ya = y0 + 138;
    s += agirSol ? S.ok([[cx - hl, ya], [cx + hl, ya]], { renk: 'crit', w: 3 }) : S.ok([[cx + hl, ya], [cx - hl, ya]], { renk: 'crit', w: 3 });
    s += S.t(cx, ya + 24, ok, { a: 'middle', c: 'b k' });
    return s;
  }
  function santCz(S) {
    const dar = S.dar;
    let s = terazi(S, dar ? S.w / 2 : S.w / 4, 0, true, 'SVR > PVR', 'soldan sağa şant');
    s += terazi(S, dar ? S.w / 2 : (3 * S.w) / 4, dar ? 176 : 0, false, 'PVR > SVR', 'sağdan sola şant');
    const y = dar ? 352 : 176, n = kt(S, 0, y, S.w, 'IV sıvıda hava kabarcığı ve partikül olmamalı: paradoks emboli riski (beyin, koroner)', { dolgu: 'crit-soft', renk: 'crit' });
    return { s: s + n.svg, h: y + n.h };
  }
  function hedefCz(S, p) {
    const d = p.h;
    if (d === 'ht') return htCz(S);
    if (d === 'sant') return santCz(S);
    const D = HD[d], PW = S.dar ? S.w : 400, lw = S.dar ? 124 : 168, bx = lw + 8, bw = PW - bx;
    let y = 0, s = '';
    D.r.forEach((r, i) => {
      const c = r ? TIP[r[0]] : ['paper', 'line'], tx = r ? r[1] : '–';
      const m = kt(S, bx, y, bw, [[tx, r ? 'b k' : 'k m']], { min: 30 }).h, h = Math.max(m, etH(S, H_SAT[i], lw - 4) + 10);
      s += et(S, 0, y, h, H_SAT[i], lw - 4, 'k') + kt(S, bx, y, bw, [[tx, r ? 'b k' : 'k m']], { dolgu: c[0], renk: c[1], h }).svg;
      y += h + 6;
    });
    const nx = S.dar ? 0 : PW + 16, nw = S.w - nx, ny = S.dar ? y + 6 : 0, n = kt(S, nx, ny, nw, [[D.not, 'k']], { dolgu: 'clin-soft', renk: 'clin' });
    return { s: s + n.svg, h: Math.max(y, ny + n.h) };
  }
  VIZ.kl03a_hedefler = (el) => {
    const durumlar = ['ht', 'ikh', 'md', 'my', 'ad', 'ay', 'sant', 'fallot', 'nakil'].map((h) => ({ h }));
    return SEKIL.sahne(el, {
      baslik: 'Hastalığa göre hemodinamik hedefler', vb: vbOto(640, 360, durumlar, hedefCz),
      secenek: sec('h', 'Durum', [['ht', 'Hipertansiyon'], ['ikh', 'İskemik kalp hastalığı'], ['md', 'Mitral darlık'], ['my', 'Mitral yetersizlik'], ['ad', 'Aort darlığı'], ['ay', 'Aort yetersizliği'], ['sant', 'Şantlı doğumsal'], ['fallot', 'Fallot tetralojisi'], ['nakil', 'Kalp nakli']]),
      ciz: (S, t, p) => hedefCz(S, p).s, metin: (p) => HM[p.h]
    });
  };

  /* ========== 2. Dolaşıma bindirilen yükler ========== */
  const YK = [['stres', 'Nöroendokrin stres yanıtı', 'Cerrahi uyarıya nöroendokrin yanıt dolaşıma ek yük bindirir. [[K7 s. 704]]'],
    ['ajan', 'Anestezik ajanlar', 'Anesteziklerin çoğu kalbi baskılar, damarları genişletir ya da ikisini birden yapar. [[K7 s. 704]]'],
    ['entub', 'Entübasyon', 'Entübasyon zaten zayıflamış kardiyovasküler sisteme ek yük bindirir. [[K7 s. 704]]'],
    ['pbv', 'Pozitif basınçlı ventilasyon', 'Pozitif basınçlı ventilasyon zaten zayıflamış kardiyovasküler sisteme ek yük bindirir. [[K7 s. 704]]'],
    ['kan', 'Kan kaybı', 'Kan kaybı zaten zayıflamış kardiyovasküler sisteme ek yük bindirir. [[K7 s. 704]]'],
    ['sivi', 'Sıvı kaymaları', 'Sıvı kaymaları zaten zayıflamış kardiyovasküler sisteme ek yük bindirir. [[K7 s. 704]]'],
    ['sic', 'Vücut sıcaklığı değişimi', 'Vücut sıcaklığı değişimi zaten zayıflamış kardiyovasküler sisteme ek yük bindirir. [[K7 s. 704]]']];
  const YM = { sempatik: 'Kalp yetersizliği ya da akut kan kaybında artmış sempatik etkinliğe bağımlı hastada doğrudan dolaşım etkisi olmayan ajan bile depresyon yapabilir; sempatik etkinliğin azalması akut kollapsa yol açabilir. [[K7 s. 704]]' };
  YK.forEach((k) => { YM[k[0]] = k[2]; });
  function kalp(S, cx, cy) {
    return S.cizgi([[cx + 8, cy - 18], [cx + 8, cy - 40], [cx + 36, cy - 40], [cx + 36, cy - 22]], { renk: 'crit', w: 6 }) +
      S.daire(cx - 16, cy, 26, { dolgu: 'crit-soft', renk: 'crit' }) + S.daire(cx + 18, cy, 26, { dolgu: 'crit-soft', renk: 'crit' });
  }
  function yukCz(S, p) {
    const semp = p.y === 'sempatik', dar = S.dar;
    const sel = (id) => p.y === id, kutuO = (id) => ({ dolgu: sel(id) ? 'accent-soft' : 'basic-soft', renk: sel(id) ? 'accent' : 'basic', w: sel(id) ? 3 : 1.6, soluk: semp || !sel(id) });
    const px = dar ? 0 : 214, pw = dar ? S.w : 212, cx = px + pw / 2;
    let chain = '', ch = 0;
    const cy = 64, ly = cy + 56;
    let s = '', panelH = 138;
    if (semp) {
      const cw = pw - 20, b1 = kt(S, px + 10, 134, cw, 'Kalp yetersizliği / akut kan kaybı: sempatik tonus ↑', { dolgu: 'warn-soft', renk: 'warn' });
      const ay = 134 + b1.h, b2 = kt(S, px + 10, ay + 30, cw, 'Akut dolaşım kollapsı', { dolgu: 'crit-soft', renk: 'crit', w: 2.4 });
      chain = b1.svg + S.ok([[cx - 40, ay + 2], [cx - 40, ay + 28]], { renk: 'crit', w: 3 }) + S.t(cx - 28, ay + 20, 'anestezi: tonus ↓', { c: 'k' }) + b2.svg;
      panelH = ay + 30 + b2.h + 10;
    }
    if (dar) {
      const bx = 26, bw = S.w - 26, pyy = 0;
      s += S.kutu(px, pyy, pw, panelH, { dolgu: 'clin-soft', renk: 'clin' }) + kalp(S, cx, cy) + S.t(cx, ly, 'Zayıflamış dolaşım', { a: 'middle', c: 'b' }) + chain;
      let y = panelH + 14, yc0 = [], bs = '';
      YK.forEach(([id, ad]) => { const b = kt(S, bx, y, bw, ad, { ...kutuO(id), min: 32 }); bs += b.svg; yc0.push([id, y + b.h / 2]); y += b.h + 6; });
      const last = yc0[yc0.length - 1][1];
      s += S.ok([[10, last], [10, panelH + 2]], { renk: 'line', w: 2, soluk: true });
      yc0.forEach(([id, yy]) => { const on = sel(id); if (on) s += S.ok([[10, yy], [10, panelH + 2]], { renk: 'accent', w: 3.4 }); s += S.cizgi([[10, yy], [bx, yy]], { renk: on ? 'accent' : 'line', w: on ? 3.4 : 1.6, soluk: !on }); });
      return { s: s + bs, h: y };
    }
    s += S.kutu(px, 0, pw, panelH, { dolgu: 'clin-soft', renk: 'clin' }) + kalp(S, cx, cy) + S.t(cx, ly, 'Zayıflamış dolaşım', { a: 'middle', c: 'b' }) + chain;
    const sol = YK.slice(0, 4), sag = YK.slice(4);
    sol.forEach(([id, ad], i) => { const y = i * 70, on = sel(id); s += kt(S, 0, y, 200, ad, { ...kutuO(id), h: 56 }).svg + S.ok([[200, y + 28], [px, y + 28]], { renk: on ? 'accent' : 'line', w: on ? 3.4 : 1.6, soluk: !on }); });
    sag.forEach(([id, ad], i) => { const y = i * 70, on = sel(id); s += kt(S, 440, y, 200, ad, { ...kutuO(id), h: 56 }).svg + S.ok([[440, y + 28], [px + pw, y + 28]], { renk: on ? 'accent' : 'line', w: on ? 3.4 : 1.6, soluk: !on }); });
    return { s, h: Math.max(4 * 70 - 14, panelH) };
  }
  VIZ.kl03a_yuk = (el) => {
    const durumlar = YK.map((k) => ({ y: k[0] })).concat([{ y: 'sempatik' }]);
    return SEKIL.sahne(el, {
      baslik: 'Anestezi ve cerrahinin dolaşıma bindirdiği yükler', vb: vbOto(640, 360, durumlar, yukCz),
      secenek: sec('y', 'Yük', YK.map((k) => [k[0], k[1]]).concat([['sempatik', 'Sempatiğe bağımlı hasta']])),
      ciz: (S, t, p) => yukCz(S, p).s, metin: (p) => YM[p.y]
    });
  };

  /* ========== 3. MET merdiveni ========== */
  const ACT = [
    ['bakim', 'Kendi bakımı', 'Kendi bakımı (yemek, giyinme, tuvalet)', 1, 1.2], ['ev', 'Ev içi dolaşma', 'Ev içinde dolaşma', 1, 2],
    ['yuruyus', '1–2 blok yürüme', '1–2 blok yürüme (3,2–4,8 km/sa)', 1, 2.9], ['hafif', 'Hafif ev işi', 'Hafif ev işi (toz, bulaşık)', 1, 3.7],
    ['merdiven', 'Bir kat merdiven', 'Bir kat merdiven ya da yokuş', 2, 4.8], ['hizli', '6,4 km/sa yürüme', 'Düz yolda 6,4 km/sa yürüme', 2, 5.8],
    ['kos', 'Kısa koşu', 'Kısa mesafe koşma', 2, 6.8], ['agir', 'Ağır ev işi', 'Ağır ev işi (yer ovma, mobilya)', 2, 7.8],
    ['orta', 'Golf, dans, tenis (çift)', 'Golf, bowling, dans, çiftler tenisi', 2, 8.8], ['spor', 'Yüzme, tekler tenisi…', 'Yüzme, tekler tenisi, futbol, basketbol, kayak', 3, 12]];
  const BANT = {
    1: { ad: '4 MET’e kadar', c: ['warn-soft', 'warn'], sonuc: 'Kapasite <4 MET ya da bu düzeyde kalıyor → artmış riskte Adım 6', m: 'Bu işler 4 MET’e kadar olan kapasiteyi gösterir; artmış MACE riski ve <4 MET kapasitede testin kararı değiştirip değiştirmeyeceği sorulur. [[K7 s. 706]][[K7 s. 710]]' },
    2: { ad: '4–10 MET', c: ['ok-soft', 'ok'], sonuc: '≥4 MET → artmış riskte ek test olmadan cerrahi (sınıf IIb)', m: 'Bu işler 4 MET ve üstünü gösterir; riski artmış hastada >4 MET kapasite ek değerlendirmesiz cerrahiye izin verir. [[K7 s. 706]][[K7 s. 710]]' },
    3: { ad: '>10 MET', c: ['accent-soft', 'accent'], sonuc: '>10 MET (mükemmel) → ek test yok (sınıf IIa)', m: 'Yorucu sporlar 10 MET’ten fazladır; mükemmel kapasitede ek test yapılmaz. [[K7 s. 706]][[K7 s. 709–710]]' }
  };
  function metCz(S, p) {
    const a = ACT.find((z) => z[0] === p.e), B = BANT[a[3]], dar = S.dar;
    let s = '';
    if (!dar) {
      const X = (m) => 20 + (m / 14) * 600, nad = a[2], half = (nad.length * 7.4) / 2 + 4, xt = Math.min(Math.max(X(a[4]), 20 + half), 620 - half);
      s += S.t(xt, 16, nad, { a: 'middle', c: 'b k' }) + S.ok([[X(a[4]), 24], [X(a[4]), 46]], { renk: 'accent', w: 2.6 });
      [[1, 0, 4], [2, 4, 10], [3, 10, 14]].forEach(([b, m0, m1]) => {
        const sel = a[3] === b;
        s += S.kutu(X(m0), 50, X(m1) - X(m0), 48, { dolgu: BANT[b].c[0], renk: BANT[b].c[1], w: sel ? 3 : 1.6, r: 4, soluk: !sel });
        s += `<g style="opacity:${sel ? 1 : 0.4}">${S.t((X(m0) + X(m1)) / 2, 69, BANT[b].ad, { a: 'middle', c: 'b k' })}</g>`;
      });
      ACT.forEach((z) => { if (z[0] !== p.e) s += S.daire(X(z[4]), 86, 4, { dolgu: 'muted', renk: 'paper', w: 1 }); });
      s += S.daire(X(a[4]), 86, 8, { dolgu: 'accent', renk: 'paper', w: 2.5 });
      [4, 10].forEach((m) => { s += S.cizgi([[X(m), 46], [X(m), 106]], { renk: 'muted', kesik: true, w: 1.5 }) + S.t(X(m), 124, m + ' MET', { a: 'middle', c: 'b k' }); });
      s += S.t(X(4), 142, 'Adım 5–6 eşiği', { a: 'middle', c: 'k m' });
      const n = kt(S, 20, 156, 600, B.sonuc, { dolgu: B.c[0], renk: B.c[1] });
      return { s: s + n.svg, h: 156 + n.h };
    }
    const Y = (m) => 60 + m * 21.4, top = kt(S, 0, 0, S.w, a[2], { dolgu: 'accent-soft', renk: 'accent', w: 2.4 });
    s += top.svg;
    [[1, 0, 4], [2, 4, 10], [3, 10, 14]].forEach(([b, m0, m1]) => {
      const sel = a[3] === b;
      s += S.kutu(14, Y(m0), 44, Y(m1) - Y(m0), { dolgu: BANT[b].c[0], renk: BANT[b].c[1], w: sel ? 3 : 1.6, r: 4, soluk: !sel });
      s += `<g style="opacity:${sel ? 1 : 0.45}">` + et(S, 70, Y(m0), Y(m1) - Y(m0), BANT[b].ad, 100, 'b k') + '</g>';
    });
    ACT.forEach((z) => { if (z[0] !== p.e) s += S.daire(36, Y(z[4]), 4, { dolgu: 'muted', renk: 'paper', w: 1 }); });
    s += S.daire(36, Y(a[4]), 9, { dolgu: 'accent', renk: 'paper', w: 2.5 });
    s += S.cizgi([[14, Y(4)], [S.w - 6, Y(4)]], { renk: 'muted', kesik: true, w: 1.5 }) + S.cizgi([[14, Y(10)], [S.w - 6, Y(10)]], { renk: 'muted', kesik: true, w: 1.5 });
    s += S.t(S.w - 8, Y(4) - 6, '4 MET', { a: 'end', c: 'b k' }) + S.t(S.w - 8, Y(10) - 6, '10 MET', { a: 'end', c: 'b k' });
    s += S.t(S.w - 8, Y(4) + 18, ['Adım 5–6', 'eşiği'], { a: 'end', c: 'k m' });
    const yy = Y(14) + 14, n = kt(S, 0, yy, S.w, B.sonuc, { dolgu: B.c[0], renk: B.c[1] });
    return { s: s + n.svg, h: yy + n.h };
  }
  VIZ.kl03a_met = (el) => {
    const durumlar = ACT.map((z) => ({ e: z[0] }));
    return SEKIL.sahne(el, {
      baslik: 'Günlük işlerden fonksiyonel kapasiteye', vb: vbOto(640, 360, durumlar, metCz),
      secenek: sec('e', 'Etkinlik', ACT.map((z) => [z[0], z[1]])),
      ciz: (S, t, p) => metCz(S, p).s, metin: (p) => BANT[ACT.find((z) => z[0] === p.e)[3]].m
    });
  };

  /* ========== 4. Risk etkeni mi, aktif durum mu ========== */
  const RG = {
    etken: { ad: 'Risk etkenleri', c: ['warn-soft', 'warn'], sonuc: 'MACE riskini tahmin et (Adım 3)', m: 'Bu durumlar artmış perioperatif riskle ilişkilidir. [[K7 s. 706–707]]',
      it: ['İskemik kalp hastalığı (MI öyküsü, EKG kanıtı, göğüs ağrısı)', 'Konjestif kalp yetersizliği (dispne, pulmoner ödem)', 'Serebrovasküler hastalık (inme)', 'Yüksek riskli cerrahi (vasküler, torasik)', 'Diabetes mellitus', 'Kreatinin >2 mg/dL'] },
    aktif: { ad: 'Aktif kardiyak durumlar', c: ['crit-soft', 'crit'], sonuc: 'Kardiyoloji değerlendirmesi ve tedavi; yalnız acil cerrahi beklemez', m: 'Aktif durumlar acil olmayan her cerrahiden önce yoğun yönetim ve kardiyoloji değerlendirmesi ister. [[K7 s. 705]][[K7 s. 707]]',
      it: ['Kararsız koroner sendrom (yakın MI, kararsız angina)', 'Dekompanse kalp yetersizliği', 'Anlamlı aritmi', 'Ağır kapak hastalığı', 'MI ≤7 gün ya da ≤1 ay + risk altında miyokard'] },
    dusuk: { ad: 'Düşük risk', c: ['ok-soft', 'ok'], sonuc: 'Eski MI, risk altında miyokard yok: perioperatif enfarktüs riski düşük', m: 'Risk altında miyokardı olmayan eski MI, kalp dışı cerrahi sonrası enfarktüs için düşük risktir. [[K7 s. 707]]',
      it: ['Eski MI, risk altında miyokard yok'] }
  };
  function riskCz(S, p) {
    const K = ['etken', 'aktif', 'dusuk'], dar = S.dar, g = RG[p.g];
    let s = '', y;
    if (dar) {
      y = 0; K.forEach((k) => { const on = k === p.g, h = kt(S, 0, y, S.w, RG[k].ad, { dolgu: RG[k].c[0], renk: RG[k].c[1], w: on ? 3 : 1.6, soluk: !on, min: 34 }); s += h.svg; y += h.h + 6; });
      s += S.ok([ [S.w / 2, y - 2], [S.w / 2, y + 12]], { renk: g.c[1], w: 3 }); y += 16;
    } else {
      const w = 200; K.forEach((k, i) => { const on = k === p.g; s += kt(S, i * 220, 0, w, RG[k].ad, { dolgu: RG[k].c[0], renk: RG[k].c[1], w: on ? 3 : 1.6, soluk: !on, min: 36 }).svg; });
      const cx = K.indexOf(p.g) * 220 + 100; s += S.ok([[cx, 38], [cx, 54]], { renk: g.c[1], w: 3 }); y = 56;
    }
    const parts = g.it.map((t) => ['• ' + t, 'k']), pn = kt(S, 0, y, S.w, parts, { dolgu: g.c[0], renk: g.c[1], sol: true, w: 2.4 });
    s += pn.svg; y += pn.h;
    s += S.ok([ [S.w / 2, y + 2], [S.w / 2, y + 18]], { renk: g.c[1], w: 3 }); y += 22;
    const r = kt(S, 0, y, S.w, g.sonuc, { dolgu: 'paper', renk: g.c[1], w: 2.4 });
    return { s: s + r.svg, h: y + r.h };
  }
  VIZ.kl03a_risk = (el) => {
    const durumlar = ['etken', 'aktif', 'dusuk'].map((g) => ({ g }));
    return SEKIL.sahne(el, {
      baslik: 'Risk etkeni mi, aktif durum mu?', vb: vbOto(640, 360, durumlar, riskCz),
      secenek: sec('g', 'Grup', [['etken', 'Risk etkenleri'], ['aktif', 'Aktif durumlar'], ['dusuk', 'Düşük risk']]),
      ciz: (S, t, p) => riskCz(S, p).s, metin: (p) => RG[p.g].m
    });
  };

  /* ========== 5. Öneri sınıfı ve kanıt düzeyi ========== */
  const SN = [
    ['I', 'Sınıf I', 'yarar >>> risk · yeşil', ['ok-soft', 'ok', 3], 'Sınıf I: yarar riskten çok büyüktür; algoritmada yeşil. Örnek: anormal stres testinde kılavuza göre revaskülarizasyon. [[K7 s. 707]][[K7 s. 709–710]]'],
    ['IIa', 'Sınıf IIa', 'yarar >> risk · sarı', ['warn-soft', 'warn', 1.8], 'Sınıf IIa: yarar riskten belirgin büyüktür; sarı. Örnek: >10 MET’te ek test yok; farmakolojik stres testi. [[K7 s. 707]][[K7 s. 709–710]]'],
    ['IIb', 'Sınıf IIb', 'yarar ≥ risk · turuncu', ['warn', 'warn', 3.2], 'Sınıf IIb: yarar en az risk kadardır; turuncu. Örnek: 4–10 MET’te ek test yok. [[K7 s. 707]][[K7 s. 709–710]]'],
    ['III', 'Sınıf III', 'yarar yok / zarar · kırmızı', ['crit-soft', 'crit', 3], 'Sınıf III: yarar yok ya da zarar; kırmızı. Örnek: MACE <%1 hastada ek test. [[K7 s. 707]][[K7 s. 709–710]]']];
  const KD = [['A', 'Düzey A', 'Çok sayıda randomize çalışma', 'A: çok sayıda randomize çalışma. [[K7 s. 707]]'], ['B', 'Düzey B', 'Sınırlı çalışma, randomize olmayan çalışmalar', 'B: sınırlı çalışma, randomize olmayan çalışmalar. [[K7 s. 707]]'], ['C', 'Düzey C', 'Uzman uzlaşısı, olgu çalışmaları', 'C: uzman uzlaşısı, olgu çalışmaları. [[K7 s. 707]]']];
  function sinifCz(S, p) {
    const dar = S.dar; let s = '', y;
    if (dar) {
      y = 0; SN.forEach((z) => { const on = p.s === z[0], b = kt(S, 0, y, S.w, [[z[1], 'b'], [z[2], 'k']], { dolgu: z[3][0], renk: z[3][1], w: on ? z[3][2] + 1 : z[3][2], soluk: !on }); s += b.svg; y += b.h + 6; });
      y += 8; s += S.t(0, y + 14, 'Kanıt düzeyi', { c: 'b m' }); y += 24;
      KD.forEach((z) => { const on = p.s === z[0], b = kt(S, 0, y, S.w, [[z[1], 'b'], [z[2], 'k']], { dolgu: 'basic-soft', renk: 'basic', w: on ? 3.4 : 1.6, soluk: !on }); s += b.svg; y += b.h + 6; });
      return { s, h: y };
    }
    SN.forEach((z, i) => { const on = p.s === z[0]; s += kt(S, i * 164, 0, 148, [[z[1], 'b'], [z[2], 'k']], { dolgu: z[3][0], renk: z[3][1], w: on ? z[3][2] + 1 : z[3][2], soluk: !on, h: 78 }).svg; });
    s += S.t(0, 110, 'Kanıt düzeyi', { c: 'b m' });
    KD.forEach((z, i) => { const on = p.s === z[0]; s += kt(S, i * 217, 122, 206, [[z[1], 'b'], [z[2], 'k']], { dolgu: 'basic-soft', renk: 'basic', w: on ? 3.4 : 1.6, soluk: !on, h: 70 }).svg; });
    return { s, h: 192 };
  }
  VIZ.kl03a_sinif = (el) => {
    const durumlar = SN.concat(KD).map((z) => ({ s: z[0] }));
    return SEKIL.sahne(el, {
      baslik: 'Öneri sınıfı ve kanıt düzeyi', vb: vbOto(640, 360, durumlar, sinifCz),
      secenek: sec('s', 'Seç', SN.map((z) => [z[0], z[1]]).concat(KD.map((z) => [z[0], z[1]]))),
      ciz: (S, t, p) => sinifCz(S, p).s, metin: (p) => (SN.find((z) => z[0] === p.s) || KD.find((z) => z[0] === p.s))[SN.find((z) => z[0] === p.s) ? 4 : 3]
    });
  };

  /* ========== 6. Basamaklı algoritma (ana şekil) ========== */
  const NODE = {
    n1: ['Adım 1 · Acil mi?', 'd'], n2: ['Adım 2 · Akut koroner sendrom (AKS) var mı?', 'd'], n3: ['Adım 3 · MACE riski (NSQIP ya da RCRI + cerrahi riski)', 'd'],
    n5: ['Adım 5 · Artmış risk: fonksiyonel kapasite (DASI)', 'd'], n6: ['Adım 6 · Test kararı ya da bakımı değiştirir mi?', 'd'],
    n7: ['Adım 7 · GDMT ile cerrahi ya da alternatif strateji (noninvaziv tedavi, palyasyon)', 's'],
    r1: ['Klinik risk sınıflaması → cerrahi (uygun izlem)', 'n'], r2: ['Kardiyoloji · GDMT (UA/NSTEMI, STEMI kılavuzları)', 'n'],
    r4: ['Adım 4 · Düşük (<%1): ek test yok (sınıf III) → cerrahi', 'III'], r10: ['>10 MET (mükemmel): ek test yok (IIa) → cerrahi', 'IIa'],
    r410: ['4–10 MET (orta/iyi): ek test yok (IIb) → cerrahi', 'IIb'],
    rf: [[['Farmakolojik stres testi (IIa)', 'b k'], ['kapasite bilinmiyorsa egzersiz testi makul olabilir', 'k m']], 'IIa'],
    rnorm: ['Normal → GDMT ile cerrahi', 'n'], ranorm: ['Anormal → koroner revaskülarizasyon (I) → GDMT ile cerrahi ya da alternatif', 'I']
  };
  const NCOL = { d: ['basic-soft', 'basic'], s: ['paper', 'line'], n: ['paper', 'line'], I: ['ok-soft', 'ok'], IIa: ['warn-soft', 'warn'], IIb: ['warn', 'warn'], III: ['crit-soft', 'crit'] };
  const YOL = {
    acil: ['n1', 'r1'], aks: ['n1', 'n2', 'r2'], dusuk: ['n1', 'n2', 'n3', 'r4'], mukemmel: ['n1', 'n2', 'n3', 'n5', 'r10'], orta: ['n1', 'n2', 'n3', 'n5', 'r410'],
    'test-normal': ['n1', 'n2', 'n3', 'n5', 'n6', 'rf', 'rnorm'], 'test-anormal': ['n1', 'n2', 'n3', 'n5', 'n6', 'rf', 'ranorm'], degistirmez: ['n1', 'n2', 'n3', 'n5', 'n6', 'n7']
  };
  const AM = {
    acil: 'Adım 1: cerrahi acildir; yönetimi etkileyecek klinik risk etkenleri belirlenir ve uygun izlem ile cerrahiye geçilir. [[K7 s. 710]]',
    aks: 'Adım 1 hayır → Adım 2: AKS varsa hasta kardiyolojiye yönlendirilir ve UA/NSTEMI ve STEMI kılavuzlarına göre GDMT ile değerlendirilir; ardından Adım 3’e dönülür. [[K7 s. 709–710]]',
    dusuk: 'Adım 3: birleşik klinik/cerrahi risk tahmin edilir. [[K7 s. 710]]<br>Adım 4: MACE <%1 ise ek test gerekmez, hasta cerrahiye alınır. [[K7 s. 710]]<br>Örnek: birden çok risk etkenli hastada çok düşük riskli göz cerrahisi. [[K7 s. 710]]',
    mukemmel: 'Adım 5: risk artmıştır; kapasite DASI gibi nesnel bir ölçütle belirlenir. Mükemmel (>10 MET) kapasitede ek test yapılmadan cerrahiye geçilir. [[K7 s. 709–710]]',
    orta: 'Adım 5: orta ya da iyi kapasite (4–10 MET) de ek değerlendirme olmadan cerrahiye izin verir. [[K7 s. 709–710]]',
    'test-normal': 'Adım 6: kapasite <4 MET ya da bilinmiyor; test kararı (cerrahi, CABG ya da PCI kabulü) veya bakımı değiştirecekse farmakolojik stres testi uygundur. Test normalse GDMT ile cerrahiye geçilir. [[K7 s. 710]]',
    'test-anormal': 'Adım 6: test anormalse yaygınlığına göre koroner anjiyografi ve revaskülarizasyon düşünülür; ardından GDMT ile cerrahi ya da noninvaziv tedavi veya palyasyon. [[K7 s. 709–710]]',
    degistirmez: 'Adım 7: test kararı ya da bakımı değiştirmeyecekse GDMT ile cerrahiye geçilir ya da alternatif strateji (noninvaziv tedavi, palyasyon) düşünülür. [[K7 s. 710]]'
  };
  function algCz(S, p) {
    const on = new Set(YOL[p.yol]), dar = S.dar, LW = dar ? 160 : 230, RX = dar ? 200 : 278, RW = S.w - RX, G = dar ? 30 : 26, AY = 16, gc = (LW + RX) / 2;
    const rows = [['n1', 'r1'], ['n2', 'r2'], ['n3', 'r4'], ['n5', 'r10'], [null, 'r410'], ['n6', 'rf'], ['n7', 'rnorm'], [null, 'ranorm']];
    const pos = {}; let s = '', y = 0, nodes = '';
    const nd = (id, x, yy, w) => {
      const n = NODE[id], c = NCOL[n[1]], parts = typeof n[0] === 'string' ? [[n[0], n[1] === 'd' ? 'b k' : 'k']] : n[0];
      const r = kt(S, x, yy, w, parts, { dolgu: c[0], renk: c[1], w: on.has(id) ? 3.2 : 1.6, soluk: !on.has(id), min: 32 });
      pos[id] = { x, y: yy, w, h: r.h }; nodes += r.svg; return r.h;
    };
    rows.forEach(([a, b]) => {
      let h = 0;
      if (a) h = Math.max(h, nd(a, 0, y, LW));
      const bx = b === 'rnorm' || b === 'ranorm' ? RX + 26 : RX; h = Math.max(h, nd(b, bx, y, S.w - bx));
      y += h + G;
    });
    const col = (id) => (on.has(id) ? 'accent' : 'line'), wd = (id) => (on.has(id) ? 3.4 : 1.6), so = (id) => !on.has(id);
    const lab = (x, yy, t, id, al) => S.t(x, yy, t, { a: al || 'middle', c: on.has(id) ? 'k a' : 'k m' });
    [['n1', 'n2', 'Hayır'], ['n2', 'n3', 'Hayır'], ['n3', 'n5', 'Artmış'], ['n5', 'n6', null], ['n6', 'n7', 'Hayır']].forEach(([a, b, t]) => {
      const y1 = pos[a].y + pos[a].h, y2 = pos[b].y;
      s += S.ok([[34, y1], [34, y2]], { renk: col(b), w: wd(b), soluk: so(b) });
      if (t) s += lab(44, (y1 + y2) / 2 + 5, t, b, 'start');
      else sar(S, '<4 MET ya da bilinmiyor', LW - 50, true).forEach((l, i) => { s += lab(44, (y1 + y2) / 2 - 4 + i * LH(S, true), l, b, 'start'); });
    });
    [['n1', 'r1', 'Evet'], ['n2', 'r2', 'Evet'], ['n3', 'r4', '<%1'], ['n5', 'r10', '>10'], ['n6', 'rf', 'Evet']].forEach(([a, b, t]) => {
      const yy = pos[a].y + AY; s += S.ok([[LW, yy], [RX, yy]], { renk: col(b), w: wd(b), soluk: so(b) }) + lab(gc, yy - 5, t, b);
    });
    const y10 = pos.r10.y + AY, y410 = pos.r410.y + AY;
    s += S.cizgi([[gc, y10], [gc, y410]], { renk: col('r410'), w: wd('r410'), soluk: so('r410') }) + S.ok([[gc, y410], [RX, y410]], { renk: col('r410'), w: wd('r410'), soluk: so('r410') }) + lab(gc, y410 - 5, '4–10', 'r410');
    const bx = RX + 12, yf = pos.rf.y + pos.rf.h, yn = pos.rnorm.y + AY, ya = pos.ranorm.y + AY, onN = on.has('rnorm') || on.has('ranorm');
    s += S.cizgi([[bx, yf], [bx, yn]], { renk: onN ? 'accent' : 'line', w: onN ? 3.4 : 1.6, soluk: !onN }) + S.cizgi([[bx, yn], [bx, ya]], { renk: col('ranorm'), w: wd('ranorm'), soluk: so('ranorm') });
    s += S.ok([[bx, yn], [RX + 26, yn]], { renk: col('rnorm'), w: wd('rnorm'), soluk: so('rnorm') }) + S.ok([[bx, ya], [RX + 26, ya]], { renk: col('ranorm'), w: wd('ranorm'), soluk: so('ranorm') });
    return { s: s + nodes, h: y - G };
  }
  VIZ.kl03a_algoritma = (el) => {
    const durumlar = Object.keys(YOL).map((yol) => ({ yol }));
    return SEKIL.sahne(el, {
      baslik: 'Basamaklı perioperatif kardiyak değerlendirme', vb: vbOto(640, 360, durumlar, algCz),
      secenek: sec('yol', 'Hasta yolu', [['acil', 'Acil cerrahi'], ['aks', 'Elektif + AKS'], ['dusuk', 'MACE <%1'], ['mukemmel', 'Artmış risk, >10 MET'], ['orta', 'Artmış risk, 4–10 MET'], ['test-normal', '<4 MET, test normal'], ['test-anormal', '<4 MET, test anormal'], ['degistirmez', '<4 MET, test değiştirmez']]),
      ciz: (S, t, p) => algCz(S, p).s, metin: (p) => AM[p.yol]
    });
  };

  /* ========== 7. Hasta profiline göre ek test ========== */
  const TS = ['12 derivasyonlu EKG', 'LV işlevi', 'Egzersiz stres testi', 'Kardiyopulmoner egzersiz testi', 'Farmakolojik stres testi (DSE/MPI)', 'Koroner anjiyografi'];
  const TB = { u: ['ok-soft', 'ok', 'Uygun'], o: ['warn-soft', 'warn', 'Uygun olabilir'], y: ['crit-soft', 'crit', 'Yarar yok'], n: ['paper', 'line', '–'] };
  const TP = {
    dusukasem: { ad: 'Asemptomatik, düşük riskli cerrahi', r: ['y', ['y', 'Yarar yok (rutin)'], 'y', 'n', 'y', 'y'], m: 'Düşük riskli cerrahide rutin EKG ve noninvaziv stres testi yarar sağlamaz; rutin LV değerlendirmesi ve anjiyografi önerilmez. [[K7 s. 711]]' },
    kkh: { ad: 'Bilinen koroner/yapısal kalp hastalığı, düşük riskli olmayan cerrahi', r: ['u', 'n', 'n', 'n', 'n', 'y'], m: 'Bu hastada istirahat 12 derivasyonlu EKG uygundur; rutin anjiyografi önerilmez. [[K7 s. 711]]' },
    asem: { ad: 'Asemptomatik, düşük riskli olmayan cerrahi', r: ['o', 'n', 'n', 'n', 'n', 'y'], m: 'Asemptomatik hastada düşük riskli cerrahi dışında istirahat EKG’si düşünülebilir. [[K7 s. 711]]' },
    dispne: { ad: 'Nedeni bilinmeyen dispne ya da kötüleşen kalp yetersizliği', r: ['n', 'u', 'n', 'n', 'n', 'y'], m: 'Nedeni bilinmeyen dispnede ve dispnesi kötüleşen ya da kliniği değişen kalp yetersizliğinde LV işlevinin değerlendirilmesi uygundur; klinik olarak stabil hastada yeniden değerlendirme düşünülebilir. [[K7 s. 711]]' },
    mukemmel: { ad: 'Artmış risk, mükemmel kapasite', r: ['n', 'n', ['u', 'Uygun: test yapmadan cerrahi'], 'o', 'n', 'y'], m: 'Riski artmış ve kapasitesi mükemmel hastada ek egzersiz testi yapılmadan cerrahiye geçilmesi uygundur. [[K7 s. 711]]' },
    ortaiyi: { ad: 'Artmış risk, orta–iyi kapasite', r: ['n', 'n', ['o', 'Uygun olabilir: test yapmadan cerrahi'], 'o', 'n', 'y'], m: 'Orta–iyi kapasitede ek egzersiz testi yapılmadan cerrahiye geçilmesi uygun olabilir. [[K7 s. 711]]' },
    dusukkap: { ad: 'Artmış risk, düşük ya da bilinmeyen kapasite', r: ['n', 'n', ['o', 'Uygun olabilir (kapasite için ya da görüntülemeli iskemi testi)'], 'o', ['u', 'Uygun (yönetimi değiştirecekse)'], 'y'], m: 'Kapasite bilinmiyorsa yönetimi değiştirecekse egzersiz testi, düşük ya da bilinmeyen kapasitede iskemi için görüntülemeli egzersiz testi uygun olabilir; düşük kapasitede yönetimi değiştirecekse DSE ya da MPI uygundur. [[K7 s. 711]]' }
  };
  function testCz(S, p) {
    const P = TP[p.p], dar = S.dar, lw = dar ? 140 : 250, bx = lw + 8, bw = S.w - bx;
    const hd = kt(S, 0, 0, S.w, 'Profil: ' + P.ad, { dolgu: 'basic-soft', renk: 'basic' });
    let y = hd.h + 8, s = hd.svg;
    TS.forEach((ad, i) => {
      const r = P.r[i], k = Array.isArray(r) ? r[0] : r, c = TB[k], tx = Array.isArray(r) ? r[1] : c[2];
      const m = kt(S, bx, y, bw, [[tx, k === 'n' ? 'k m' : 'b k']], { min: 32 }).h, h = Math.max(m, etH(S, ad, lw - 4) + 10);
      s += et(S, 0, y, h, ad, lw - 4, 'k') + kt(S, bx, y, bw, [[tx, k === 'n' ? 'k m' : 'b k']], { dolgu: c[0], renk: c[1], h }).svg;
      y += h + 6;
    });
    return { s, h: y };
  }
  VIZ.kl03a_test = (el) => {
    const durumlar = Object.keys(TP).map((q) => ({ p: q }));
    return SEKIL.sahne(el, {
      baslik: 'Hasta profiline göre ek test', vb: vbOto(640, 360, durumlar, testCz),
      secenek: sec('p', 'Profil', [['dusukasem', 'Düşük riskli cerrahi'], ['kkh', 'Bilinen kalp hastalığı'], ['asem', 'Asemptomatik'], ['dispne', 'Dispne / KY'], ['mukemmel', 'Mükemmel kapasite'], ['ortaiyi', 'Orta–iyi kapasite'], ['dusukkap', 'Düşük kapasite']]),
      ciz: (S, t, p) => testCz(S, p).s, metin: (p) => TP[p.p].m
    });
  };

  /* ========== 8. MI'dan bu yana geçen süre ========== */
  function miCz(S, p) {
    const dar = S.dar, x0 = dar ? 14 : 20, pw = dar ? 332 : 600, X = (d) => x0 + (d * pw) / 240, g = p.gun, v = p.m === 'var';
    const aktif1 = g <= 7 || (g <= 30 && v), aktif2 = g < 60, aktif3 = g <= 180;
    const lanes = [
      ['Aktif durum', aktif1, [[0, 7, 'crit', 'crit', false], [7, 30, v ? 'crit' : 'crit-soft', 'crit', !v]]],
      ['ACC/AHA: bekle (girişimle tedavi edilmemiş MI)', aktif2, [[0, 60, 'warn', 'warn', false]]],
      ['Perioperatif mortalite ↑', aktif3, [[0, 180, 'warn-soft', 'warn', false]]]
    ];
    let s = '';
    [[7, '7 gün', 0], [30, '30 gün (1 ay)', 1], [60, '60 gün', 0], [180, '180 gün (6 ay)', 1]].forEach(([d, t, tier]) => {
      s += S.cizgi([[X(d), 2], [X(d), 158]], { renk: 'muted', kesik: true, w: 1.3 }) + S.t(X(d), 178 + tier * 19, t, { a: 'middle', c: 'k m' });
    });
    lanes.forEach(([ad, act, segs], i) => {
      const yL = 22 + i * 52;
      s += S.t(x0, yL, ad + (act ? ' · şimdi' : ''), { c: act ? 'b k' : 'k m' });
      segs.forEach(([a, b, d, r, ks]) => { s += S.kutu(X(a), yL + 8, X(b) - X(a), 24, { dolgu: d, renk: r, r: 4, soluk: !act, kesik: ks, w: act ? 2.4 : 1.4 }); });
    });
    s += S.cizgi([[X(g), 4], [X(g), 160]], { renk: 'accent', w: 3.4 }) + S.daire(X(g), 7, 6, { dolgu: 'accent', renk: 'paper', w: 2 });
    return { s, h: 200 };
  }
  function miMetin(p) {
    const g = p.gun, v = p.m === 'var', ek = '<br>İleri yaş ve kırılganlık da riski artırır. [[K7 s. 712]]';
    let t;
    if (g <= 7) t = 'MI son 7 gün içindedir: aktif kardiyak durum; acil olmayan cerrahiden önce kardiyoloji değerlendirmesi. [[K7 s. 707]]';
    else if (g <= 30) t = v ? '1 ay içindeki MI, risk altında miyokardla birlikte aktif durum sayılır. [[K7 s. 707]]' : 'Aktif durum ölçütü karşılanmıyor; ancak girişimle tedavi edilmemiş MI’da 60 gün beklenmesi önerilir. [[K7 s. 707]][[K7 s. 712]]';
    else if (g < 60) t = 'Koroner girişimle tedavi edilmemiş MI’dan sonra en az 60 gün geçmesi önerilir. [[K7 s. 712]]';
    else if (g <= 180) t = '60 gün geçmiştir; ancak son 6 ay içindeki MI artmış perioperatif mortaliteyle ilişkilidir. [[K7 s. 712]]';
    else t = v ? '6 ay geçmiştir; risk altında miyokard varlığı algoritmada MACE riskini değerlendirmeyi gerektirir. [[K7 s. 707]][[K7 s. 710]]' : 'Risk altında miyokardı olmayan eski MI, perioperatif enfarktüs için düşük risktir. [[K7 s. 707]]';
    return t + ek;
  }
  VIZ.kl03a_mi = (el) => SEKIL.sahne(el, {
    baslik: 'MI’dan bu yana geçen süre', vb: vbOto(640, 360, [{ gun: 0, m: 'yok' }], miCz),
    param: [{ id: 'gun', ad: 'MI’dan bu yana', min: 0, max: 240, adim: 1, deger: 20, birim: 'gün' }],
    secenek: { id: 'm', ad: 'Risk altında miyokard', liste: [{ d: 'yok', ad: 'Risk altında miyokard: yok' }, { d: 'var', ad: 'Risk altında miyokard: var' }] },
    ciz: (S, t, p) => miCz(S, p).s, metin: (p) => miMetin(p)
  });
})();
