(function () {
  'use strict';
  const VIZ = window.VIZ;
  const O = (id) => KL03C_OKUMA[id];
  const fm = (v, n = 2) => v.toFixed(n).replace('.', ',');
  const ang = (a) => (a * Math.PI) / 180;

  // Ortak terazi çizimi: a derece, + = sol uç yukarı (sunum azalır / gereksinim artar).
  function terazi(S, o) {
    const { cx, cy, L, a, pw, ph = 30, hang = 34, sol, sag, solAd, sagAd, taban } = o;
    const dx = L * Math.cos(ang(a)), dy = L * Math.sin(ang(a));
    const lx = cx - dx, ly = cy - dy, rx = cx + dx, ry = cy + dy;
    let s = S.cizgi([ [cx, cy], [cx - 34, taban], [cx + 34, taban], [cx, cy]], { renk: 'muted', w: 2, dolgu: 'line' });
    s += S.cizgi([ [lx, ly], [rx, ry]], { renk: 'ink', w: 5 }) + S.daire(cx, cy, 7, { dolgu: 'ink', renk: 'paper' });
    [ [lx, ly, sol, solAd, 'accent'], [rx, ry, sag, sagAd, 'warn']].forEach(([x, y, em, ad, r]) => {
      s += S.cizgi([ [x, y], [x - pw / 3, y + hang], [x, y], [x + pw / 3, y + hang]], { renk: 'muted', w: 1.5 });
      s += S.kutu(x - pw / 2, y + hang, pw, ph, { yazi: ad, renk: r, dolgu: em ? r + '-soft' : 'paper', w: em ? 3 : 1.6 });
    });
    return s;
  }

  /* 1 · Denge */
  VIZ.kl03c_denge = (el) => {
    const ayar = {
      normal: { a: 0 }, ateroskleroz: { a: 12, sol: 1 }, hipo: { a: 12, sol: 1 },
      tasikardi: { a: 12, sag: 1, ek: 'Ventrikül hipertrofisi: daha kötü' }, kapak: { a: 16, sol: 1, sag: 1 }
    };
    const metin = {
      normal: 'Gereksinim sunumu aşmadıkça iskemi olmaz. [[K7 s. 724]]',
      ateroskleroz: O('denge')[0][1] + ' En sık neden açık ara aterosklerozdur. [[K7 s. 724]]',
      hipo: O('denge')[0][1], tasikardi: O('denge')[1][1],
      kapak: O('denge')[2][1] + ' İskemi gereksinim artışı, sunum azalması ya da ikisinin birleşimiyle olabilir. [[K7 s. 724]]'
    };
    return SEKIL.sahne(el, {
      baslik: 'Oksijen sunumu ve gereksinimi terazisi', vb: [640, 320], vbDar: [360, 360],
      secenek: { id: 'n', ad: 'Neden', liste: [
        { d: 'normal', ad: 'Denge' }, { d: 'ateroskleroz', ad: 'Koroner aterosklerozu / tromboz / vazospazm' },
        { d: 'hipo', ad: 'Ağır hipotansiyon, hipoksemi, anemi' }, { d: 'tasikardi', ad: 'Ağır hipertansiyon veya taşikardi' },
        { d: 'kapak', ad: 'Ağır aort darlığı / yetersizliği' }] },
      ciz: (S, t, p) => {
        const c = ayar[p.n], d = S.dar, cx = S.w / 2, L = d ? 110 : 200, cy = d ? 120 : 112;
        let s = S.rozet(cx, 22, c.a ? 'İSKEMİ' : 'Denge', c.a ? { dolgu: 'crit-soft', renk: 'crit' } : { dolgu: 'ok-soft', renk: 'ok' });
        if (c.ek) s += S.rozet(cx, d ? 56 : 54, c.ek, { dolgu: 'warn-soft', renk: 'warn' });
        s += terazi(S, { cx, cy, L, a: c.a, pw: d ? 112 : 130, sol: c.sol, sag: c.sag, taban: d ? 232 : 250,
          solAd: c.sol ? 'O₂ sunumu ↓' : 'O₂ sunumu', sagAd: c.sag ? 'O₂ gereksinimi ↑' : 'O₂ gereksinimi' });
        const hy = d ? 280 : 275;
        [cx - L, cx + L].forEach((x) => { s += S.daire(x, hy, 15, { dolgu: 'crit-soft', renk: 'crit' }) + S.t(x, hy + 36, 'Miyokart', { a: 'middle', c: 'k' }); });
        return s;
      },
      metin: (p) => metin[p.n]
    });
  };

  /* 2 · Angina tipleri */
  VIZ.kl03c_angina = (el) => SEKIL.sahne(el, {
    baslik: 'Angina tipleri', vb: [640, 260], vbDar: [360, 330],
    secenek: { id: 'a', ad: 'Tip', liste: [{ d: 'k', ad: 'Kararsız' }, { d: 's', ad: 'Kronik stabil' }, { d: 'v', ad: 'Vazospastik (Prinzmetal)' }, { d: 'z', ad: 'Sessiz' }] },
    ciz: (S, t, p) => {
      const d = S.dar; let s = '';
      if (p.a === 'k') {
        if (d) {
          const m = [ ['1 · Kreşendo: şiddet, sıklık (&gt;3/gün)', 'ya da sürede ani artış'], ['2 · İstirahat anginası'], ['3 · Yeni başlangıç: son 2 ay,', 'ağır ya da sık (&gt;3/gün)']];
          m.forEach((l, i) => { s += S.kutu(14, 10 + i * 72, 332, 52, { yazi: l, renk: 'crit', dolgu: 'crit-soft' }); if (i < 2) s += S.rozet(180, 72 + i * 72, 'VEYA', { w: 46, dolgu: 'paper', renk: 'crit' }); });
          s += S.t(180, 248, ['Kritik darlık &gt;%80 hastada', 'ST değişikliği → MI riski'], { a: 'middle', c: 'b' });
        } else {
          const m = [ ['1 · Kreşendo:', 'şiddet, sıklık', '(&gt;3/gün) ya da', 'sürede ani artış'], ['2 · İstirahat', 'anginası'], ['3 · Yeni başlangıç:', 'son 2 ay, ağır ya da', 'sık (&gt;3/gün)']];
          m.forEach((l, i) => { s += S.kutu(14 + i * 212, 24, 176, 100, { yazi: l, renk: 'crit', dolgu: 'crit-soft' }); if (i < 2) s += S.rozet(202 + i * 212, 74, 'VEYA', { w: 46, dolgu: 'paper', renk: 'crit' }); });
          s += S.t(320, 170, 'Kritik darlık &gt;%80 hastada · ST değişikliği → MI riski', { a: 'middle', c: 'b' });
        }
      } else if (p.a === 's') {
        const bx = d ? 180 : 110, by = 14;
        s += S.cizgi([ [bx + 28, by + 70], [bx + 76, by + 150]], { renk: 'line', w: 14 });
        s += S.daire(bx, by + 24, 22, { dolgu: 'paper', renk: 'ink' }) + S.kutu(bx - 42, by + 52, 84, 130, { r: 30, dolgu: 'paper', renk: 'ink' });
        s += S.daire(bx - 6, by + 98, 22, { dolgu: 'crit-soft', renk: 'crit', w: 2.5 });
        s += S.ok([ [bx - 6, by + 80], [bx - 6, by + 52]], { renk: 'crit', w: 2.5 }) + S.ok([ [bx + 8, by + 106], [bx + 70, by + 150]], { renk: 'crit', w: 2.5 });
        s += S.t(bx + 22, by + 20, 'boyun', { c: 'k m' }) + S.t(bx - 6, by + 100, 'substernal', { a: 'middle', c: 'k', renk: 'ink' });
        const tx = d ? 14 : 250, ty = d ? 226 : 40;
        s += S.t(tx, ty, ['Eforla gelir', 'İstirahat / nitrogliserinle geçer'], { c: 'b' });
        s += S.t(tx, ty + (d ? 50 : 60), ['Angina eşdeğeri: epigastrik, sırt,', 'boyun ağrısı, geçici nefes darlığı'], { c: 'k' });
      } else if (p.a === 'v') {
        const x0 = d ? 20 : 30, x1 = d ? 340 : 610, W = x1 - x0;
        const satir = (y, lab) => S.t(x0, y - 24, lab, { c: 'b' }) + S.cizgi([ [x0, y], [x1, y]], { renk: 'line', w: 8 }) + S.t(x1, y + 24, 'efor düzeyi →', { a: 'end', c: 'k m' });
        const y1 = d ? 66 : 62, y2 = d ? 156 : 140;
        s += satir(y1, d ? ['Sabit eşik (klasik efor):', 'spazm seyrek'] : 'Sabit eşik (klasik efor): spazm seyrek');
        s += S.cizgi([ [x0 + W * 0.55, y1 - 14], [x0 + W * 0.55, y1 + 14]], { renk: 'accent', w: 3 }) + S.daire(x0 + W * 0.55, y1, 9, { dolgu: 'accent', renk: 'paper', w: 2 });
        s += satir(y2, d ? ['Değişken eşik:', 'spazm sık'] : 'Değişken eşik: spazm sık');
        s += S.ok([ [x0 + W * 0.25, y2 - 18], [x0 + W * 0.8, y2 - 18]], { renk: 'clin', cift: true, w: 2 });
        [0.25, 0.5, 0.8].forEach((f) => { s += S.daire(x0 + W * f, y2, 9, { dolgu: 'clin', renk: 'paper', w: 2 }); });
        s += S.t(d ? 14 : 30, d ? 232 : 205, 'Tetikleyiciler', { c: 'k m' });
        s += S.rozet(d ? 100 : 220, d ? 264 : 230, 'Duygusal sıkıntı', { dolgu: 'clin-soft', renk: 'clin' }) + S.rozet(d ? 262 : 410, d ? 264 : 230, 'Hiperventilasyon', { dolgu: 'clin-soft', renk: 'clin' });
      } else {
        const B = d ? 100 : 180, x0 = d ? 20 : 50, base = d ? 80 : 90;
        const yi = (i) => base + 0;
        const pts = [];
        for (let i = 0; i < 3; i++) {
          const x = x0 + i * B, f = (k, y) => [x + k * B, base + y];
          pts.push(f(0, 0), f(0.08, 0), f(0.14, -6), f(0.2, 0), f(0.3, 0), f(0.33, 3), f(0.37, -32), f(0.41, 5), f(0.44, 11), f(0.62, 11), f(0.72, 7), f(0.8, 0), f(1, 0));
        }
        s += S.cizgi([ [x0 - 12, base - 50], [x0 - 12, base + 40]], { renk: 'line', w: 1, soluk: true });
        for (let g = 0; g <= 3 * B; g += 20) s += S.cizgi([ [x0 + g, base - 50], [x0 + g, base + 40]], { renk: 'line', w: 1, soluk: true });
        for (let g = -50; g <= 40; g += 18) s += S.cizgi([ [x0, base + g], [x0 + 3 * B, base + g]], { renk: 'line', w: 1, soluk: true });
        s += S.cizgi(pts, { renk: 'ink', w: 2.6 });
        const sx = x0 + B * 1.53;
        s += S.ok([ [sx, base + 58], [sx, base + 16]], { renk: 'crit', w: 2.2 }) + S.t(sx, base + 76, 'ST çökmesi', { a: 'middle', c: 'b', renk: 'crit' });
        s += S.rozet(S.w / 2, d ? 150 : 150, 'Belirti yok', { dolgu: 'clin-soft', renk: 'clin' });
        if (d) s += S.rozet(180, 196, 'Ameliyattan sonra sık', { dolgu: 'paper', renk: 'muted' }) + S.rozet(180, 232, 'Diyabette daha sık', { dolgu: 'paper', renk: 'muted' });
        else s += S.rozet(230, 200, 'Ameliyattan sonra sık', { dolgu: 'paper', renk: 'muted' }) + S.rozet(420, 200, 'Diyabette daha sık', { dolgu: 'paper', renk: 'muted' });
      }
      return s;
    },
    metin: (p) => ({
      k: O('angina')[0][1] + ' Kritik darlık hastaların %80’inden fazlasında bulunur. [[K7 s. 725]]',
      s: O('angina')[1][1], v: O('angina')[2][1], z: O('angina')[3][1]
    }[p.a])
  });

  /* 3 · Darlık ve akım */
  (function () {
    const rest = (x) => (x < 85 ? 30 : 30 * (100 - x) / 15);
    const mx = (x, k) => { const f = x <= 50 ? 100 : x <= 70 ? 100 - (x - 50) * 2.25 : 55 * (100 - x) / 30; return k === 'var' ? Math.min(100, f + 20) : f; };
    VIZ.kl03c_darlik = (el) => SEKIL.grafik(el, {
      baslik: 'Darlık yüzdesine göre istirahat ve efor akımı', vb: [640, 340], vbDar: [380, 380],
      x: { min: 0, max: 100, ad: 'Darlık (%)', adimlar: [0, 25, 50, 70, 75, 100] },
      y: { min: 0, max: 100, ad: 'Göreli koroner akım', adimlar: [0, 50, 100] },
      param: [{ id: 'd', ad: 'Darlık', min: 0, max: 95, adim: 1, deger: 40, birim: '%' }],
      secenek: { id: 'k', ad: 'Kollateral', liste: [{ d: 'yok', ad: 'Kollateral yok' }, { d: 'var', ad: 'Geniş kollateral' }] },
      egriler: [
        { f: (x) => rest(x), ad: 'İstirahat akımı', renk: 'accent', adYer: 0.2 },
        { f: (x, p) => mx(x, p.k), ad: 'Efor akımı (maks.)', renk: 'warn', adYer: 0.4 }
      ],
      yatay: () => [{ y: 30, ad: 'İstirahat gereksinimi', renk: 'muted' }, { y: 80, ad: 'Efor gereksinimi', renk: 'warn' }],
      bolgeler: () => [{ x1: 50, x2: 75, ad: 'Belirti eşiği %50–75', renk: 'warn-soft' }],
      dikey: () => [{ x: 70, ad: '%70' }],
      noktalar: (p) => [{ x: p.d, y: rest(p.d), renk: 'accent' }, { x: p.d, y: mx(p.d, p.k), renk: 'warn' }],
      ek: (S, p, X, Y) => (mx(p.d, p.k) < 80 ? S.rozet(X(20), Y(55), 'Eforda iskemi', { dolgu: 'crit-soft', renk: 'crit' }) : ''),
      okuma: (p) => (p.d < 50 ? O('darlik')[0][1] : p.d < 70 ? 'Belirtiler genellikle %50–75 tıkanmada ortaya çıkar. [[K7 s. 726]]' : O('darlik')[1][1]) +
        (p.k === 'var' ? ' ' + O('darlik')[2][1] : '') + (mx(p.d, p.k) < 80 ? ' Efor akımı efor gereksiniminin altında: eforda iskemi.' : '')
    });
  })();

  /* 4 · İlaç etkileri */
  (function () {
    const SAT = ['Kalp hızı', 'Kontraktilite', 'Ön yük', 'Ard yük', 'Koroner çap'];
    const g = (s, n, r) => ({ s, n, r });
    const A = [
      { h: [g('↓↓↓'), g('↓↓↓'), null, g('↓', 'bazen'), null], gerek: 1, sunum: 0, dikkat: 'Diğer ajanların aksine sağkalımı artırır (LV disfonksiyonu, MI sonrası)' },
      { h: [g('↓↓'), g('↓', 'verapamil ↓↓, diltiazem ↓; β-blokerle belirgin'), null, g('↓'), g('↑↑')], gerek: 1, sunum: 1, dikkat: 'β-blokerle AV blok riski' },
      { h: [g('↑', 'refleks'), g('·', 'negatif inotropi ard yükle dengelenir'), null, g('↓↓', '', 'crit'), g('↑↑↑')], gerek: 0, sunum: 1, dikkat: 'Hipotansiyon, refleks taşikardi' },
      { h: [null, null, g('↓↓', 'venodilatasyon belirgin'), g('↓'), g('↑', 'subendokard')], gerek: 1, sunum: 1, dikkat: 'Kalp yetersizliği eşlik ediyorsa mükemmel' }
    ];
    VIZ.kl03c_ilac = (el) => SEKIL.sahne(el, {
      baslik: 'Antianginal ilaç sınıflarının etkileri', vb: [640, 340], vbDar: [360, 480],
      secenek: { id: 'i', ad: 'İlaç', liste: [{ d: '0', ad: 'β-bloker' }, { d: '1', ad: 'Verapamil, diltiazem' }, { d: '2', ad: 'Nifedipin' }, { d: '3', ad: 'Nitrat' }] },
      ciz: (S, t, p) => {
        const a = A[+p.i], d = S.dar, rh = d ? 44 : 30; let s = '';
        SAT.forEach((ad, i) => {
          const y = 12 + i * rh, c = a.h[i], tarafRenk = i === 4 ? 'accent' : 'warn';
          s += S.cizgi([ [14, y + rh - 3], [S.w - 14, y + rh - 3]], { renk: 'line', w: 1, soluk: true });
          s += S.t(16, y + (d ? 17 : 19), ad, { c: 'b' });
          const rx = d ? 200 : 150;
          if (c) {
            const kr = c.r || tarafRenk;
            s += S.rozet(rx, y + (d ? 13 : 15), c.s, { w: 44, dolgu: kr + '-soft', renk: kr });
            if (c.n) s += S.t(d ? 16 : 190, y + (d ? 37 : 20), c.n, { c: 'k m' });
          } else s += S.rozet(rx, y + (d ? 13 : 15), '·', { w: 44, dolgu: 'paper', renk: 'line', yazi: 'muted' });
        });
        const cy = d ? 285 : 213, cx = d ? 180 : 320, L = d ? 78 : 92, ar = (a.gerek || a.sunum) ? (a.gerek && a.sunum ? -14 : -9) : 0;
        s += terazi(S, { cx, cy, L, a: ar, pw: d ? 112 : 112, ph: 28, hang: 24, sol: a.sunum, sag: a.gerek, taban: cy + 38, solAd: a.sunum ? 'Sunum ↑' : 'Sunum', sagAd: a.gerek ? 'Gereksinim ↓' : 'Gereksinim' });
        s += S.t(d ? 14 : 20, d ? 396 : 318, 'Dikkat: ' + a.dikkat, { c: 'b', renk: 'crit' });
        return s;
      },
      metin: (p) => O('ilac')[+p.i][1] + (p.i === '1' ? ' Birlikte kullanımda AV blok riski vardır. [[K7 s. 731]]' : '')
    });
  })();

  /* 5 · β-blokaj hedefi */
  VIZ.kl03c_bhedef = (el) => SEKIL.sahne(el, {
    baslik: 'Dinlenme kalp hızı ve efor yanıtı', vb: [640, 250], vbDar: [360, 270],
    param: [{ id: 'hr', ad: 'Dinlenme kalp hızı', min: 40, max: 100, adim: 1, deger: 72, birim: '/dk' }, { id: 'ef', ad: 'Eforla artış', min: 0, max: 50, adim: 1, deger: 30, birim: '/dk' }],
    ciz: (S, t, p) => {
      const d = S.dar, x0 = d ? 20 : 40, x1 = d ? 340 : 600, X = (v) => x0 + (v - 40) / 110 * (x1 - x0), y = 136;
      const sonuc = p.hr < 50 ? ['Hedefin altında', 'clin'] : p.hr <= 60 && p.ef < 20 ? ['Optimal blokaj', 'ok'] : ['Blokaj yetersiz', 'warn'];
      let s = S.rozet(S.w / 2, 24, sonuc[0], { dolgu: sonuc[1] + '-soft', renk: sonuc[1] });
      s += S.kutu(X(50), 70, X(60) - X(50), y - 70, { dolgu: 'ok-soft', renk: 'ok', r: 3, w: 1.2 });
      s += S.t(Math.max(14, X(50)), d ? 46 : 62, d ? ['Hedef dinlenme', '50–60/dk'] : 'Hedef dinlenme 50–60/dk', { c: 'b', renk: 'ok' });
      s += S.cizgi([ [x0, y], [x1, y]], { renk: 'ink', w: 3 });
      for (let v = 40; v <= 140; v += 20) s += S.cizgi([ [X(v), y - 6], [X(v), y + 6]], { renk: 'ink', w: 2 }) + S.t(X(v), y + 24, String(v), { a: 'middle', c: 'k m' });
      s += S.t(x1, y + 44, '/dk', { a: 'end', c: 'k m' });
      const xr = X(p.hr), xe = X(p.hr + p.ef);
      if (p.ef > 0) s += S.ok([ [xr, y - 20], [xe, y - 20]], { renk: sonuc[1], w: 3 });
      s += S.cizgi([ [X(p.hr + 20), y - 38], [X(p.hr + 20), y + 6]], { renk: 'muted', w: 1.5, kesik: true }) + S.t(X(p.hr + 20), y - 44, 'Eşik +20/dk', { a: 'middle', c: 'k m' });
      s += S.daire(xr, y, 9, { dolgu: sonuc[1], renk: 'paper', w: 2 });
      s += S.t(14, y + 82, 'Dinlenme ' + p.hr + '/dk  →  efor ' + (p.hr + p.ef) + '/dk', { c: 'b' });
      return s;
    },
    metin: (p) => O('bhedef')[0][1] + ' ' + (p.hr < 50 ? 'Dinlenme hızı hedefin altında; kitabın hedef bandı 50–60/dk’dır. [[K7 s. 727]]' : p.hr <= 60 && p.ef < 20 ? 'Bu değerlerde blokaj optimaldir.' : 'Dinlenme hızı 60/dk’nın üstünde ya da eforla artış 20/dk ve üstünde: blokaj yetersizdir.') + ' Uzun süreli kullanım perioperatif kesilmez. [[K7 s. 728]]'
  });

  /* 6 · Kalsiyum kanal blokerleri */
  (function () {
    const elips = (cx, cy, rx, ry) => Array.from({ length: 25 }, (_, k) => [cx + rx * Math.cos(k / 24 * 6.2832), cy + ry * Math.sin(k / 24 * 6.2832)]);
    const A = {
      v: { kalp: 1, ad: 'Verapamil, diltiazem', kn: 'volatil: kontraktilite ve AV baskısı ↑' },
      n: { damar: 2, ad: 'Nifedipin', kn: 'vazodilatasyon ↑ (volatil + IV)' },
      c: { damar: 1, saat: 1, ad: 'Nikardipin', kn: '' },
      m: { beyin: 1, kn: '' },
      a: { kn: '' }
    };
    VIZ.kl03c_kkb = (el) => SEKIL.sahne(el, {
      baslik: 'Kalsiyum kanal blokerlerinin etki yerleri', vb: [640, 330], vbDar: [360, 540],
      secenek: { id: 'a', ad: 'Ajan', liste: [{ d: 'v', ad: 'Verapamil, diltiazem' }, { d: 'n', ad: 'Nifedipin ve benzerleri' }, { d: 'c', ad: 'Nikardipin, klevidipin' }, { d: 'm', ad: 'Nimodipin' }, { d: 'a', ad: 'Amlodipin, felodipin (uzun etkili)' }] },
      ciz: (S, t, p) => {
        const d = S.dar, a = A[p.a], w = d ? 332 : 196, h = d ? 152 : 252;
        const kol = (i) => ({ x: d ? 14 : 10 + i * 212, y: d ? 8 + i * 160 : 8 });
        let s = '';
        const cz = (i, baslik, em) => { const k = kol(i); s += S.kutu(k.x, k.y, w, h, { renk: em ? 'crit' : 'line', dolgu: em ? 'crit-soft' : 'paper', w: em ? 2.6 : 1.4 }) + S.t(k.x + 14, k.y + 24, baslik, { c: 'b' }); return { cx: k.x + w / 2, cy: k.y + (d ? 76 : 100), ty: k.y + (d ? 128 : 160) }; };
        // Kalp
        const kEm = p.a === 'v', K = cz(0, 'Kalp', kEm);
        s += S.cizgi([ [K.cx - 48, K.cy], [K.cx + 48, K.cy]], { renk: kEm ? 'crit' : 'ink', w: 3, kesik: kEm }) + S.daire(K.cx - 48, K.cy, 18, { dolgu: 'paper', renk: 'ink' }) + S.daire(K.cx + 48, K.cy, 18, { dolgu: 'paper', renk: 'ink' }) + S.t(K.cx - 48, K.cy + 5, 'SA', { a: 'middle', c: 'k b' }) + S.t(K.cx + 48, K.cy + 5, 'AV', { a: 'middle', c: 'k b' });
        if (kEm) s += S.t(K.cx, K.ty - (d ? 4 : 0), d ? 'AV ileti ↓ · Kalp hızı ↓' : ['AV ileti ↓', 'Kalp hızı ↓'], { a: 'middle', c: 'b', renk: 'crit' });
        // Damar / beyin
        const dEm = p.a === 'n' || p.a === 'c', V = cz(1, p.a === 'm' ? 'Beyin' : 'Damar', dEm || p.a === 'm');
        if (p.a === 'm') {
          s += S.cizgi(elips(V.cx, V.cy, 50, 36), { renk: 'ink', w: 2.5, dolgu: 'paper' }) + S.cizgi([ [V.cx - 30, V.cy + 4], [V.cx - 10, V.cy - 14], [V.cx + 8, V.cy + 8], [V.cx + 30, V.cy - 8]], { renk: 'muted', w: 2 });
          s += S.t(V.cx, V.ty, d ? 'SAK sonrası serebral vazospazm' : ['SAK sonrası', 'serebral vazospazm'], { a: 'middle', c: 'b', renk: 'crit' });
        } else {
          const R = a.damar === 2 ? (d ? 26 : 30) : a.damar === 1 ? (d ? 22 : 25) : 13;
          s += S.daire(V.cx, V.cy, (d ? 38 : 40), { dolgu: 'basic-soft', renk: 'basic', soluk: false }) + S.daire(V.cx, V.cy, R, { dolgu: dEm ? 'crit-soft' : 'paper', renk: dEm ? 'crit' : 'ink', w: 2.4 });
          if (a.damar === 2) s += S.t(V.cx, V.ty, d ? 'Basınç ↓↓ · refleks taşikardi' : ['Sistemik basınç ↓↓', 'Refleks taşikardi'], { a: 'middle', c: 'b', renk: 'crit' });
          if (a.saat) { s += S.daire(V.cx + (d ? 92 : 62), V.cy - (d ? 34 : 56), 13, { dolgu: 'paper', renk: 'ink' }) + S.cizgi([ [V.cx + (d ? 92 : 62), V.cy - (d ? 34 : 56)], [V.cx + (d ? 92 : 62), V.cy - (d ? 42 : 64)]], { w: 2 }) + S.cizgi([ [V.cx + (d ? 92 : 62), V.cy - (d ? 34 : 56)], [V.cx + (d ? 98 : 68), V.cy - (d ? 32 : 54)]], { w: 2 }); s += S.t(V.cx, V.ty - 8, 'kısa etkili', { a: 'middle', c: 'b', renk: 'crit' }); s += S.rozet(V.cx, V.ty + 14, 'klevidipin: infüzyon', { dolgu: 'clin-soft', renk: 'clin' }); }
        }
        // Anestezi
        const Z = cz(2, 'Anestezi', false);
        s += S.rozet(Z.cx, Z.cy - (d ? 28 : 36), 'Kas gevşetici', { dolgu: 'clin-soft', renk: 'clin' }) + S.rozet(Z.cx, Z.cy + (d ? 2 : 4), 'Volatil ajan', { dolgu: 'clin-soft', renk: 'clin' });
        s += S.t(Z.cx, Z.ty - (d ? 16 : 22), 'tüm KKB’ler potansiyalize eder', { a: 'middle', c: 'k m' });
        if (a.kn) s += S.t(Z.cx, Z.ty + (d ? 4 : 4), d ? a.kn : a.kn.split(': ').length > 1 ? a.kn.replace(': ', ':|').split('|') : a.kn.replace(' (', '|(').split('|'), { a: 'middle', c: 'k', renk: 'crit' });
        if (p.a === 'a') s += S.rozet(S.w / 2, d ? 520 : 296, 'Tercih edilen: uzun etkili ajanlar', { dolgu: 'ok-soft', renk: 'ok' });
        return s;
      },
      metin: (p) => ({
        v: O('kkb')[0][1], n: O('kkb')[1][1] + ' Hipotansiyon, refleks taşikardi ya da ikisi birden olabilir. [[K7 s. 729]]',
        c: O('kkb')[2][1], m: O('kkb')[3][1], a: 'Uzun etkili verapamil, diltiazem, amlodipin veya felodipin tercih edilir. [[K7 s. 729]]'
      }[p.a])
    });
  })();

  /* 7 · Nitrat: r⁴ */
  VIZ.kl03c_nitrat = (el) => SEKIL.grafik(el, {
    baslik: 'Darlıktaki yarıçap artışı ve akım', vb: [640, 340], vbDar: [380, 400],
    x: { min: 0, max: 50, ad: 'Darlıktaki yarıçap artışı (%)', adimlar: [0, 10, 20, 30, 40, 50] },
    y: { min: 100, max: 520, ad: 'Akım (başlangıç = 100)', adimlar: [100, 200, 300, 400, 500] },
    param: [{ id: 'r', ad: 'Yarıçap artışı', min: 0, max: 50, adim: 1, deger: 10, birim: '%' }],
    egriler: [
      { f: (x) => 100 * Math.pow(1 + x / 100, 4), ad: 'Akım ∝ r⁴', renk: 'accent', adYer: 0.72 },
      { f: (x) => 100 * Math.pow(1 + x / 100, 2), ad: 'r² olsaydı', renk: 'muted', kesik: true, w: 2, adYer: 0.8 }
    ],
    noktalar: (p) => [{ x: p.r, y: 100 * Math.pow(1 + p.r / 100, 4), renk: 'accent' }],
    ek: (S, p, X, Y) => {
      const d = S.dar, v = Math.pow(1 + p.r / 100, 4);
      const ox = X(1) + 6, oy = Y(515) + 8;
      let s = S.t(X(p.r) - 10, Y(v * 100) - 14, '×' + fm(v), { a: 'end', c: 'b', renk: 'accent' });
      // halka: önce (kesik) ve sonra (dolu)
      const hx = ox + 34, hy = oy + 42, r1 = 10, r2 = 10 * (1 + p.r / 100);
      s += S.daire(hx, hy, 24, { dolgu: 'basic-soft', renk: 'basic' }) + S.daire(hx, hy, r2, { dolgu: 'accent-soft', renk: 'accent', w: 2.4 }) + S.cizgi([ [hx - r1, hy], [hx + r1, hy]], { renk: 'muted', kesik: true, w: 1 });
      s += S.t(hx, hy + 44, ['damar', 'kesiti'], { a: 'middle', c: 'k m', lh: 14 });
      // miyokart dilimi
      const mx0 = hx + 52, mw = d ? 84 : 118, my = oy + 4;
      s += S.kutu(mx0, my, mw, 26, { dolgu: 'basic-soft', renk: 'basic', r: 3, yazi: 'epikard', yc: 'k m' }) + S.kutu(mx0, my + 26, mw, 40, { dolgu: 'crit-soft', renk: 'crit', r: 3, yazi: 'subendokard', yc: 'k m' });
      s += S.ok([ [mx0 + mw / 2, my - 2], [mx0 + mw / 2, my + 44]], { renk: 'accent', w: 2.4 });
      s += S.t(mx0 + mw / 2, my + 84, d ? ['İskemik subendokard ↑', '(kollaterale bağlı olabilir)'] : ['İskemik subendokard ↑ (kollaterale', 'bağlı olabilir)'], { a: d ? 'start' : 'middle', c: 'k', lh: 15 });
      return s;
    },
    okuma: (p) => O('nitrat')[0][1] + ' Bu örnekte akım ×' + fm(Math.pow(1 + p.r / 100, 4)) + ' olur. ' + O('nitrat')[1][1]
  });

  /* 8 · PCI sonrası zamanlama */
  (function () {
    const Z = {
      balon: [ [0, 14, 'crit', '0–14 gün: ertele', ['Aspirin kesilecekse elektif', 'cerrahi zararlı']], [14, 400, 'ok', '14 gün sonrası: elektif cerrahi yapılabilir', []]],
      bms: [ [0, 30, 'crit', '0–30 gün: ertele', ['DAPT kesilecekse', 'elektif cerrahi yapılmaz']], [30, 400, 'ok', '30 gün sonrası: elektif cerrahi yapılabilir', []]],
      des: [ [0, 180, 'crit', '0–180 gün: ertele', []], [180, 365, 'clin', '180–365 gün: düşünülebilir', ['DAPT kesilecekse 12 ay', 'dolmadan yapılmaz']], [365, 400, 'ok', '365 gün sonrası: ideal bekleme doldu', []]]
    };
    const IND = { balon: 0, bms: 1, des: 2 };
    const KARAR = { crit: ['Ertele', 'Bu aşamada elektif kalp dışı cerrahi ertelenir.'], clin: ['Düşünülebilir', 'Cerrahi düşünülebilir; ancak DAPT kesilecekse 12 ay dolmadan yapılmaz.'], ok: ['Uygun', 'Bekleme süresi doldu; elektif cerrahi yapılabilir.'] };
    const bul = (g, gun) => Z[g].find((z) => gun >= z[0] && gun < z[1]) || Z[g][Z[g].length - 1];
    const ISARET = { balon: [0, 14, 400], bms: [0, 30, 400], des: [0, 180, 365, 400] };
    VIZ.kl03c_pci = (el) => SEKIL.sahne(el, {
      baslik: 'Girişimden sonra elektif cerrahi zamanlaması', vb: [640, 360], vbDar: [360, 400],
      secenek: { id: 'g', ad: 'Girişim', liste: [{ d: 'balon', ad: 'Balon anjiyoplasti' }, { d: 'bms', ad: 'Çıplak metal stent' }, { d: 'des', ad: 'İlaç salınımlı stent' }] },
      param: [{ id: 'gun', ad: 'Girişimden bu yana', min: 0, max: 400, adim: 1, deger: 60, birim: 'gün' }],
      ciz: (S, t, p) => {
        const d = S.dar, x0 = d ? 24 : 30, x1 = d ? 336 : 610, X = (v) => x0 + v / 400 * (x1 - x0), by = 86, z = bul(p.g, p.gun);
        let s = '';
        Z[p.g].forEach((q) => { s += S.kutu(X(q[0]), by, X(q[1]) - X(q[0]), 30, { dolgu: q[2] + '-soft', renk: q[2], r: 2, w: 1.5 }); });
        ISARET[p.g].filter((v) => !(v === 0 && p.g === 'balon')).forEach((v) => { s += S.cizgi([ [X(v), by + 30], [X(v), by + 38]], { renk: 'ink', w: 1.5 }) + S.t(X(v), by + 54, String(v), { a: 'middle', c: 'k m' }); });
        s += S.t(x1, by + 74, 'gün', { a: 'end', c: 'k m' });
        const cx = X(p.gun);
        s += S.cizgi([ [cx, by - 10], [cx, by + 30]], { renk: 'ink', w: 2.5 }) + S.daire(cx, by + 15, 6, { dolgu: 'ink', renk: 'paper' });
        s += S.rozet(Math.min(Math.max(cx, 70), S.w - 70), 40, KARAR[z[2]][0], { dolgu: z[2] + '-soft', renk: z[2] });
        let y = by + 100;
        Z[p.g].forEach((q) => {
          s += S.kutu(x0, y - 11, 14, 14, { dolgu: q[2] + '-soft', renk: q[2], r: 2, w: 1.5 }) + S.t(x0 + 24, y, q[3], { c: 'b' });
          q[4].forEach((l, k) => { s += S.t(x0 + 24, y + 18 + k * 16, l, { c: 'k' }); });
          y += 30 + q[4].length * 16;
        });
        return s;
      },
      metin: (p) => O('pci')[IND[p.g]][1] + ' ' + KARAR[bul(p.g, p.gun)[2]][1] + ' Antitrombosit tedavinin kesilme ya da sürdürülme riski ekip uzlaşısıyla kararlaştırılabilir. [[K7 s. 733]]'
    });
  })();

  /* 9 · EKG */
  (function () {
    function beat(x, b, B, o) {
      o = Object.assign({ pa: 6, q: 3, r: 34, s: 6, st: 0, ta: 11, pre: 0, qw: 0.1, stl: 0.08, tw: 0.2 }, o);
      const P = (f, y) => [x + f * B, b + y], qs = 0.26 + o.pre, qe = qs + o.qw, ts = qe + o.stl, te = ts + o.tw;
      return { qs, qe, ts, te, pts: [P(0, 0), P(0.06, 0), P(0.12, -o.pa), P(0.18, 0), P(qs, 0), P(qs + o.qw * 0.15, o.q), P(qs + o.qw * 0.5, -o.r), P(qs + o.qw * 0.8, o.s), P(qe, -o.st), P(ts, -o.st), P(ts + o.tw / 2, -o.st - o.ta), P(te, 0), P(1, 0)] };
    }
    const NOT = ['Neden: iskemi · ilaç (sınıf Ia, antidepresan,', 'fenotiyazin) · K⁺/Mg²⁺ düşük · otonom · MVP · doğuştan'];
    VIZ.kl03c_ekg = (el) => SEKIL.sahne(el, {
      baslik: 'Preoperatif EKG bulguları (şematik)', vb: [640, 310], vbDar: [360, 340],
      secenek: { id: 'e', ad: 'Bulgu', liste: [{ d: 'n', ad: 'Normal' }, { d: 's', ad: 'Nonspesifik ST–T' }, { d: 'q', ad: 'Q dalgası / R kaybı' }, { d: 'i', ad: 'İleti' }, { d: 'y', ad: 'Süren ST yüksekliği' }, { d: 'u', ad: 'Uzun QTc' }] },
      ciz: (S, t, p) => {
        const d = S.dar, e = p.e, B = e === 'u' ? (d ? 64 : 112) : (d ? 96 : 128), x0 = d ? 18 : 30, base = d ? 100 : 106, W = S.w;
        const op = { n: [{}, {}, {}], s: [{ st: -2, ta: 3 }, { st: -2, ta: 3 }, { st: -2, ta: 3 }], q: [{ q: 18, r: 10 }, { q: 18, r: 10 }, { q: 18, r: 10 }], i: [{ pre: 0.16 }, {}, { qw: 0.2 }], y: [{ st: 14 }, { st: 14 }, { st: 14 }], u: [{ stl: 0.22, tw: 0.26 }, { stl: 0.22, tw: 0.26 }, { stl: 0.22, tw: 0.26 }] }[e];
        let s = '';
        for (let g = 0; g <= 3 * B + 20; g += 16) s += S.cizgi([ [x0 - 10 + g, base - 56], [x0 - 10 + g, base + 38]], { renk: 'line', w: 1, soluk: true });
        for (let g = -56; g <= 38; g += 19) s += S.cizgi([ [x0 - 10, base + g], [x0 + 3 * B + 10, base + g]], { renk: 'line', w: 1, soluk: true });
        const bs = op.map((o, i) => beat(x0 + i * B, base, B, o));
        s += S.cizgi([].concat(...bs.map((b) => b.pts)), { renk: 'ink', w: 2.6 });
        const ann = (px, py, lines) => { const tx = Math.min(Math.max(px, 74), W - 74); return S.ok([ [px, base + 42], [px, py + 6]], { renk: 'crit', w: 2.2 }) + S.t(tx, base + 62, lines, { a: 'middle', c: 'b', renk: 'crit' }); };
        let not = null;
        const b1 = bs[1], X1 = (f) => x0 + B + f * B;
        if (e === 'n') not = d ? ['%25–50 KAH’lı (MI’siz) hastada', 'bazal EKG normal'] : '%25–50 KAH’lı (MI’siz) hastada bazal EKG normal';
        if (e === 's') s += ann(X1(b1.qe + 0.06), base + 2, ['ST ve T dalgası', 'düzleşmesi']);
        if (e === 'q') s += ann(X1(b1.qs + 0.04), base + 8, ['Derin Q,', 'küçük R']);
        if (e === 'i') s += ann(x0 + 0.22 * B, base, ['PR uzun', '(1. derece AV blok)']) + ann(x0 + 2 * B + (bs[2].qs + 0.1) * B, base + 2, ['Geniş QRS', '(dal bloğu)']);
        if (e === 'y') { s += ann(X1(b1.qe + 0.08), base - 14, ['Süren ST', 'yüksekliği']); not = 'Sol ventrikül anevrizması?'; }
        if (e === 'u') {
          s += S.ok([ [X1(b1.qs), base + 24], [X1(b1.te), base + 24]], { renk: 'crit', cift: true, w: 2.2 }) + S.t((X1(b1.qs) + X1(b1.te)) / 2, base + 48, 'QTc &gt;0,44 s', { a: 'middle', c: 'b', renk: 'crit' });
          const sx = x0 + 3 * B + 6, ex = x0 + 3 * B + (d ? 128 : 196), pts = [];
          for (let k = 0; k <= 70; k++) { const u = k / 70, env = Math.sin(Math.PI * u); pts.push([sx + (ex - sx) * u, base - env * 40 * Math.sin(u * 22)]); }
          s += S.cizgi(pts, { renk: 'crit', w: 2.4 }) + S.t((sx + ex) / 2, base - 62, 'torsades benzeri', { a: 'middle', c: 'k', renk: 'crit' });
        }
        const ny = d ? 176 : 164;
        if (not) s += S.kutu(14, ny + 20, W - 28, d ? 52 : 40, { yazi: not, dolgu: 'clin-soft', renk: 'clin' });
        if (e === 'u') {
          const nl = d ? ['Neden: iskemi · ilaç', '(sınıf Ia, antidepresan, fenotiyazin)', 'K⁺/Mg²⁺ düşük · otonom · MVP · doğuştan'] : NOT;
          s += S.kutu(14, ny + 14, W - 28, d ? 70 : 52, { yazi: nl, dolgu: 'clin-soft', renk: 'clin', yc: 'k' }) + S.kutu(14, ny + (d ? 92 : 74), W - 28, 32, { yazi: 'Tedavi: pacing ya da magnezyum', dolgu: 'ok-soft', renk: 'ok' });
        }
        return s;
      },
      metin: (p) => ({ n: 0, s: 1, q: 2, i: 3, y: 4, u: 5 }[p.e] === 5 ? O('ekg')[5][1] + ' Uzun QT’li polimorf taşiaritmi en iyi pacing ya da magnezyuma yanıt verir. [[K7 s. 735]]' : O('ekg')[{ n: 0, s: 1, q: 2, i: 3, y: 4 }[p.e]][1])
    });
  })();

  /* 10 · Test seçimi karar ağacı */
  (function () {
    const YAP = {
      a: { ad: ['Egzersiz', 'EKG'], det: ['Duyarlılık %65 · özgüllük %90', 'Üç damar/sol ana: duyarlılık %85', 'Hedef: maksimum kalp hızının &gt;%85’i'] },
      b: { ad: ['Egzersizli', 'perfüzyon', 'sintigrafisi'], det: ['Talyum-201 / teknesyum-99m', 'Sol dal bloğunda dobutamin eko', 'güvenilmeyebilir'] },
      c: { ad: ['Farmakolojik', 'perfüzyon'], det: ['Dipiridamol / adenozin · NPV ≈ %99', 'İki–üç damar hastalığında en iyi'] },
      e: { ad: ['Dobutamin', 'stres eko'], det: ['Yeni/kötüleşen duvar hareket', 'bozukluğu = anlamlı iskemi', 'EF &lt;%50 → daha ağır hastalık'] }
    };
    const YOL = { '0': [], ee: ['r', 'q', 'a'], eh: ['r', 'q', 'b'], h: ['r', 'c', 'e'], ho: ['hol'], an: ['ang'] };
    const METIN = {
      '0': 'Önce hastanın egzersiz yapıp yapamadığını seçin.',
      ee: O('test')[1][1] + ' Sirkumfleks hastalığı kaçabilir; düşük eforda iskemi yüksek risk demektir. [[K7 s. 736]]',
      eh: O('test')[2][1] + ' Sol dal bloğunda dobutamin eko güvenilir olmayabilir. [[K7 s. 737]]',
      h: O('test')[2][1] + ' ' + O('test')[3][1],
      ho: O('test')[0][1], an: O('test')[4][1]
    };
    VIZ.kl03c_test = (el) => SEKIL.sahne(el, {
      baslik: 'Özel test seçimi karar ağacı', vb: [640, 330], vbDar: [360, 520],
      secenek: { id: 'y', ad: 'Yol', liste: [{ d: '0', ad: 'Baştan' }, { d: 'ee', ad: 'Egzersiz evet → EKG yorumlanır' }, { d: 'eh', ad: 'Egzersiz evet → EKG yorumlanamaz' }, { d: 'h', ad: 'Egzersiz hayır' }, { d: 'ho', ad: 'Holter' }, { d: 'an', ad: 'Koroner anjiyografi' }] },
      ciz: (S, t, p) => {
        const d = S.dar, yol = YOL[p.y], on = (k) => yol.includes(k), pr = (k) => (on(k) ? { renk: 'accent', dolgu: 'accent-soft', w: 3 } : { soluk: !yol.length ? false : true, renk: yol.length ? 'line' : 'accent', dolgu: 'paper' });
        const yaprak = (k, x, y, w, h) => { let s = S.kutu(x, y, w, h, Object.assign({ yazi: YAP[k].ad }, pr(k))); return s; };
        let s = '';
        const detay = (k, x, y) => (on(k) ? S.t(x, y, YAP[k].det, { c: 'k' }) : '');
        if (!d) {
          s += S.kutu(95, 8, 270, 40, Object.assign({ yazi: 'Hasta egzersiz yapabiliyor mu?' }, pr('r')));
          s += S.ok([ [170, 48], [115, 90]], { renk: on('r') && p.y !== 'h' ? 'accent' : 'line', w: 2 }) + S.t(110, 72, 'Evet', { a: 'end', c: 'b' });
          s += S.ok([ [290, 48], [350, 90]], { renk: p.y === 'h' ? 'accent' : 'line', w: 2 }) + S.t(358, 72, 'Hayır', { c: 'b' });
          s += S.kutu(10, 92, 220, 44, Object.assign({ yazi: 'Bazal EKG yorumlanabilir mi?' }, pr('q'), { soluk: !(p.y === 'ee' || p.y === 'eh') && yol.length > 0 }));
          s += S.ok([ [70, 136], [60, 178]], { renk: p.y === 'ee' ? 'accent' : 'line', w: 2 }) + S.t(40, 160, 'Evet', { a: 'end', c: 'k' });
          s += S.ok([ [170, 136], [180, 178]], { renk: p.y === 'eh' ? 'accent' : 'line', w: 2 }) + S.t(188, 160, 'Hayır', { c: 'k' });
          s += S.cizgi([ [350, 90], [350, 120]], { renk: p.y === 'h' ? 'accent' : 'line', w: 2 });
          s += S.ok([ [350, 120], [300, 178]], { renk: p.y === 'h' ? 'accent' : 'line', w: 2 }) + S.ok([ [350, 120], [410, 178]], { renk: p.y === 'h' ? 'accent' : 'line', w: 2 });
          s += yaprak('a', 10, 180, 100, 56) + yaprak('b', 126, 180, 100, 56) + yaprak('c', 244, 180, 112, 56) + yaprak('e', 366, 180, 100, 56);
          s += detay('a', 14, 262) + detay('b', 14, 262) + (p.y === 'h' ? S.t(14, 262, ['Farmakolojik: dipiridamol / adenozin · NPV ≈ %99', 'İki–üç damar hastalığında en iyi'], { c: 'k' }) + S.t(14, 296, ['Dobutamin eko: yeni/kötüleşen duvar hareket bozukluğu', '= anlamlı iskemi · EF &lt;%50 → daha ağır hastalık'], { c: 'k' }) : '');
          s += S.kutu(486, 8, 144, 74, Object.assign({ yazi: ['Holter', 'aritmi, iskemi', 'epizodu', 'kaydı'], yc: 'k' }, p.y === 'ho' ? { renk: 'accent', dolgu: 'accent-soft', w: 3 } : { renk: 'basic', dolgu: 'basic-soft' }));
          s += S.kutu(486, 96, 144, 134, Object.assign({ yazi: ['Koroner', 'anjiyografi', 'kesin yöntem', 'komplikasyon', '&lt;%1', 'anlamlı darlık', '&gt;%50–75'], yc: 'k' }, p.y === 'an' ? { renk: 'accent', dolgu: 'accent-soft', w: 3 } : { renk: 'basic', dolgu: 'basic-soft' }));
        } else {
          const w = 332; let y = 8;
          s += S.kutu(14, y, w, 40, Object.assign({ yazi: 'Hasta egzersiz yapabiliyor mu?' }, pr('r'))); y += 40;
          const evet = p.y === 'ee' || p.y === 'eh', hayir = p.y === 'h';
          if (evet || hayir) {
            s += S.ok([ [180, y + 2], [180, y + 28]], { renk: 'accent', w: 2 }) + S.t(194, y + 20, evet ? 'Evet' : 'Hayır', { c: 'b' }); y += 32;
          } else s += S.t(180, y + 22, 'Evet / Hayır seçin', { a: 'middle', c: 'k m' });
          if (evet) {
            s += S.kutu(14, y, w, 40, Object.assign({ yazi: 'Bazal EKG yorumlanabilir mi?' }, pr('q'))); y += 40;
            s += S.ok([ [180, y + 2], [180, y + 28]], { renk: 'accent', w: 2 }) + S.t(194, y + 20, p.y === 'ee' ? 'Evet' : 'Hayır', { c: 'b' }); y += 32;
            const k = p.y === 'ee' ? 'a' : 'b';
            s += S.kutu(14, y, w, YAP[k].ad.length * 17 + 16, Object.assign({ yazi: YAP[k].ad }, pr(k))); y += YAP[k].ad.length * 17 + 24;
            s += S.t(14, y + 8, YAP[k].det, { c: 'k' });
          }
          if (hayir) {
            ['c', 'e'].forEach((k) => { s += S.kutu(14, y, w, 40, Object.assign({ yazi: YAP[k].ad.join(' ') }, pr(k))); y += 48; });
            s += S.t(14, y + 8, ['Farmakolojik: dipiridamol / adenozin,', 'NPV ≈ %99, iki–üç damar hastalığında en iyi'], { c: 'k' }); y += 48;
            s += S.t(14, y + 8, ['Dobutamin eko: yeni/kötüleşen duvar', 'hareket bozukluğu = anlamlı iskemi;', 'EF &lt;%50 → daha ağır hastalık'], { c: 'k' });
          }
          const yy = y + 34;
          s += S.kutu(14, yy, 160, 62, Object.assign({ yazi: ['Holter', 'aritmi, iskemi', 'epizodu kaydı'], yc: 'k' }, p.y === 'ho' ? { renk: 'accent', dolgu: 'accent-soft', w: 3 } : { renk: 'basic', dolgu: 'basic-soft' }));
          s += S.kutu(186, yy, 160, 140, Object.assign({ yazi: ['Koroner', 'anjiyografi', 'kesin yöntem', 'komplikasyon &lt;%1', 'anlamlı darlık', '&gt;%50–75'], yc: 'k' }, p.y === 'an' ? { renk: 'accent', dolgu: 'accent-soft', w: 3 } : { renk: 'basic', dolgu: 'basic-soft' }));
        }
        return s;
      },
      metin: (p) => METIN[p.y]
    });
  })();

  /* 11 · Ameliyat sabahı ilaç kararı */
  VIZ.kl03c_devam = (el) => SEKIL.sahne(el, {
    baslik: 'Ameliyat sabahı ilaç kararı', vb: [640, 300], vbDar: [360, 360],
    secenek: { id: 'i', ad: 'İlaç', liste: [{ d: 'b', ad: 'β-bloker' }, { d: 's', ad: 'Statin' }, { d: 'n', ad: 'Profilaktik nitrat (IV/transdermal)' }, { d: 'm', ad: 'Midazolam premedikasyonu' }] },
    ciz: (S, t, p) => {
      const d = S.dar, xa = d ? 36 : 60, xb = d ? 180 : 320, xc = d ? 324 : 570, ty = 36;
      let s = S.cizgi([ [xa - 14, ty + 20], [xc + 14, ty + 20]], { renk: 'line', w: 2 });
      [ [xa, 'Önceki gün'], [xb, 'Ameliyat sabahı'], [xc, 'İndüksiyon']].forEach(([x, ad]) => { s += S.daire(x, ty + 20, 6, { dolgu: 'ink', renk: 'paper' }) + S.t(x, ty, ad, { a: 'middle', c: 'b' }); });
      const band = (x1, x2, y, r, yz) => S.kutu(x1, y, x2 - x1, 28, { dolgu: r + '-soft', renk: r, r: 4, yazi: yz, yc: 'k b' });
      if (p.i === 'b') {
        s += band(xa, xc, 84, 'ok', 'Sürdür: ameliyat sabahına ve sonrasına dek');
        s += S.t(xa, 146, 'Kesilirse', { c: 'b', renk: 'crit' });
        s += band(xa, xb - 10, 154, 'ok', '') + band(xb + 10, xc, 154, 'ok', '') + S.t(xb, 173, '✕', { a: 'middle', c: 'b', renk: 'crit' });
        s += S.rozet(d ? 180 : 440, d ? 214 : 176, 'Rebound iskemi', { dolgu: 'crit-soft', renk: 'crit' });
        s += S.t(d ? 14 : 20, d ? 262 : 232, 'Ameliyat günü yeni başlanmaz', { c: 'b', renk: 'crit' });
      } else if (p.i === 's') {
        s += band(xa, xc, 84, 'ok', 'Sürdür');
        s += S.t(d ? 14 : 20, 152, 'Akut perioperatif kesilme kötü sonuçlarla ilişkilidir', { c: 'k' });
      } else if (p.i === 'n') {
        s += S.kutu(xa, 84, xb - xa, 28, { dolgu: 'paper', renk: 'line', r: 4, yazi: 'Uzun süreli kullanım yok', yc: 'k' });
        s += S.kutu(xb, 84, xc - xb, 28, { dolgu: 'crit-soft', renk: 'crit', r: 4, yazi: 'Başlama', yc: 'k b' });
        s += S.cizgi([ [xb + 14, 90], [xc - 14, 106]], { renk: 'crit', w: 2.5 }) + S.cizgi([ [xb + 14, 106], [xc - 14, 90]], { renk: 'crit', w: 2.5 });
        s += S.rozet(d ? 180 : 440, d ? 160 : 150, 'Transdermal emilim düzensiz', { dolgu: 'clin-soft', renk: 'clin' });
        s += S.t(d ? 14 : 20, d ? 214 : 200, ['Uzun süreli nitrat kullanmayan ve süren iskemi kanıtı', 'olmayan hastaya yarar sağlamaz'], { c: 'k' });
      } else {
        s += band(xc - (d ? 90 : 150), xc, 84, 'clin', d ? 'Az doz, hemen önce' : 'Az doz, hemen önce');
        s += S.rozet(d ? 100 : 170, d ? 158 : 150, 'Az: sempatik aktivasyon', { dolgu: 'clin-soft', renk: 'clin' });
        s += S.rozet(d ? 180 : 440, d ? 200 : 196, 'Fazla: hipoksemi, asidoz', { dolgu: 'crit-soft', renk: 'crit' });
        s += S.t(d ? 14 : 20, d ? 246 : 240, ['Fazla premedikasyon: hipoksemi,', 'respiratuvar asidoz ya da hipotansiyon'], { c: 'k' });
      }
      return s;
    },
    metin: (p) => ({
      b: O('devam')[0][1] + ' Ameliyat günü yeni başlanmaz. [[K7 s. 733]]', s: O('devam')[1][1],
      n: O('devam')[2][1] + ' Perioperatif transdermal emilim düzensiz olabilir. [[K7 s. 738]]',
      m: O('devam')[3][1] + ' Aşırı premedikasyon hipoksemi, respiratuvar asidoz ya da hipotansiyona yol açabilir. [[K7 s. 738]]'
    }[p.i])
  });
})();
