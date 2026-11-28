(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const wrap = (s, n) => {
    const out = []; let cur = '';
    String(s).split(' ').forEach((w) => {
      if (cur && (cur + ' ' + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
    });
    if (cur) out.push(cur);
    return out;
  };
  const LH = (S) => (S.dar ? 20 : 18);
  const NCH = (S, w) => Math.max(6, Math.floor((w - 16) / (S.dar ? 9.1 : 8.1)));
  /* metin kutusu: {s, h}; o {baslik, renk, dolgu, soluk, kesik, orta, hmin, c} */
  function kw(S, x, y, w, text, o = {}) {
    const lh = LH(S), lines = wrap(text, NCH(S, w));
    const h = Math.max(o.hmin || 0, 14 + (lines.length + (o.baslik ? 1 : 0)) * lh + (o.baslik ? 2 : 0));
    let s = S.kutu(x, y, w, h, { renk: o.renk, dolgu: o.dolgu, kesik: o.kesik, w: o.w });
    const tx = o.orta ? x + w / 2 : x + 8, a = o.orta ? 'middle' : undefined;
    let yy = y + 7 + lh - 5;
    if (o.baslik) { s += S.t(tx, yy, o.baslik, { a, c: 'b', renk: o.renk, lh }); yy += lh + 2; }
    s += S.t(tx, yy, lines, { a, lh, c: o.c });
    return { s: o.soluk ? `<g style="opacity:.4">${s}</g>` : s, h };
  }
  /* rozet sırası (satır sarar): {s, h} */
  function rs(S, y, items, x0 = 8, W = S.w - 16) {
    let x = x0, row = 0, s = '';
    items.forEach(([t, c]) => {
      const w = String(t).length * (S.dar ? 8.6 : 7.7) + 22;
      if (x > x0 && x + w > x0 + W) { x = x0; row++; }
      s += S.rozet(x + w / 2, y + row * 32, t, { w, dolgu: c + '-soft', renk: c });
      x += w + 8;
    });
    return { s, h: (row + 1) * 32 };
  }
  /* yüksekliği içeriğe göre ölç: ciz() S.hy'ye son y'yi yazar; n seçeneğin en büyüğü alınır */
  const ol = (cfg, id, n) => {
    cfg.vb = (dar) => {
      const S = SEKIL.yardim(dar); S.w = dar ? 360 : 640; let m = 0;
      for (let k = 0; k < n; k++) { S.hy = 0; cfg.ciz(S, 0, { [id]: String(k) }); m = Math.max(m, S.hy); }
      return [S.w, Math.ceil(m) + 10];
    };
    return cfg;
  };
  const sektor = (S, cx, cy, r1, r2, a0, a1, fill, stroke) => {
    const P = (r, a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
    const A = P(r2, a0), B = P(r2, a1), C = P(r1, a1), D = P(r1, a0);
    return `<path d="M${S.f(A[0])} ${S.f(A[1])}A${r2} ${r2} 0 0 1 ${S.f(B[0])} ${S.f(B[1])}L${S.f(C[0])} ${S.f(C[1])}A${r1} ${r1} 0 0 0 ${S.f(D[0])} ${S.f(D[1])}Z" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:1.6"/>`;
  };

  /* EKG kompleksi: yukarı yön pozitif, piksel olarak; o {dep (J çökmesi), ste (ST sonu çökmesi), ta (T genliği), t1, t2, qw (QRS genişliği)} */
  function ekgY(u, o) {
    const qw = o.qw || 1, sh = 0.11 * (qw - 1), q = (a) => 0.3 + (a - 0.3) * qw;
    const dep = o.dep || 0, ste = o.ste == null ? dep : o.ste, ta = o.ta == null ? 22 : o.ta;
    const sn = (a, b, v) => Math.sin((Math.PI * (v - a)) / (b - a));
    if (u >= 0.08 && u < 0.2) return 8 * sn(0.08, 0.2, u);
    if (u >= q(0.29) && u < q(0.32)) return -6 * sn(q(0.29), q(0.32), u);
    if (u >= q(0.32) && u < q(0.37)) return 75 * sn(q(0.32), q(0.37), u);
    if (u >= q(0.37) && u < q(0.41)) { const v = (u - q(0.37)) / (q(0.41) - q(0.37)); return -14 * Math.sin(Math.PI * v) * (1 - v) - dep * v; }
    const t1 = (o.t1 || 0.55) + sh, t2 = (o.t2 || 0.8) + sh;
    if (u >= q(0.41) && u < t1) return -(dep + (ste - dep) * ((u - q(0.41)) / (t1 - q(0.41))));
    if (u >= t1 && u < t2) { const v = (u - t1) / (t2 - t1); return -ste * (1 - v) + ta * Math.sin(Math.PI * v); }
    return 0;
  }
  function ekgYol(x0, w, y0, o) {
    const pts = []; const n = Math.max(60, Math.round(w / 2));
    for (let k = 0; k <= n; k++) pts.push([x0 + (w * k) / n, y0 - ekgY(k / n, o)]);
    return pts;
  }
  const jNokta = (x0, w, y0, o) => { const qw = o.qw || 1, u = 0.3 + 0.11 * qw; return [x0 + w * u, y0 + (o.dep || 0)]; };

  /* ---------- 1. Arz–talep terazisi ---------- */
  const DENGE = [
    { ad: 'Denge', th: 0, r: [['Denge', 'ok']], m: 'Öncelik arz–talep dengesini olumlu tutmaktır; sempatik aktivasyon bu dengeyi bozmada başlıca rolü oynar. [[K7 s. 738–739]]' },
    { ad: 'Taşikardi', th: 14, r: [['Talep ↑', 'crit'], ['Arz ↓', 'warn']], m: 'Taşikardi hem talebi artırır hem arzı azaltır. Önlem: daha derin anestezi, adrenerjik blokaj. [[K7 s. 739]]' },
    { ad: 'Hipertansiyon / kontraktilite ↑', th: 13, r: [['Talep ↑', 'crit']], m: 'Hipertansiyon ve artmış kontraktilite talebi artırır. Önlem: daha derin anestezi, adrenerjik blokaj, vazodilatör ya da birlikte. [[K7 s. 739]]' },
    { ad: 'Sıvı yüklenmesi (LVEDP ↑)', th: 9, r: [['Duvar gerimi ↑', 'crit'], ['Subendokardiyal perfüzyon ↓', 'warn']], m: 'Aşırı LVEDP artışı duvar gerimini (ardyük) yükseltir ve subendokardiyal perfüzyonu azaltabilir. [[K7 s. 739]]' },
    { ad: 'Hipotansiyon (perfüzyon basıncı ↓)', th: 8, r: [['Arz ↓', 'warn']], m: 'Koroner perfüzyon basıncında aşırı düşüşten kaçınılır; yüksek dereceli darlıkta daha yüksek diyastolik basınç yeğlenebilir. [[K7 s. 739]]' },
    { ad: 'Anemi', th: 10, r: [['O₂ içeriği ↓', 'warn'], ['Taşikardi', 'crit']], m: 'Belirli bir transfüzyon eşiği yoktur, ama çoğu klinisyen Hb’nin 7 g/dL altına düşmesini istemez; anemi taşikardiyle dengeyi bozar. [[K7 s. 739]]' }
  ];
  VIZ.kl03d_denge = (el) => SEKIL.sahne(el, ol({
    baslik: 'Arz–talep terazisi',
    secenek: { id: 'olay', ad: 'Bozulma', liste: DENGE.map((o, i) => ({ d: String(i), ad: o.ad })) },
    ciz: (S, t, p) => {
      const o = DENGE[+p.olay], dar = S.dar, cx = S.w / 2, py = dar ? 62 : 72, L = dar ? 105 : 190, a = (o.th * Math.PI) / 180;
      const rx = cx + L * Math.cos(a), ry = py + L * Math.sin(a), lx = cx - L * Math.cos(a), ly = py - L * Math.sin(a), pw = dar ? 140 : 170;
      let s = S.cizgi([[cx, py - 38], [cx, py]], { renk: 'muted', w: 4 }) + S.cizgi([[lx, ly], [rx, ry]], { renk: 'ink', w: 6 });
      [[lx, ly, 'Arz', 'ok'], [rx, ry, 'Talep', 'crit']].forEach(([x, y, ad, c]) => {
        s += S.cizgi([[x, y], [x - pw / 2 + 10, y + 38]], { renk: 'muted', w: 1.5 }) + S.cizgi([[x, y], [x + pw / 2 - 10, y + 38]], { renk: 'muted', w: 1.5 }) +
          S.kutu(x - pw / 2, y + 38, pw, 34, { yazi: ad, renk: c, dolgu: c + '-soft' });
      });
      s += S.daire(cx, py, 7, { dolgu: 'paper' }) + S.daire(cx, py - 38, 4, { dolgu: 'muted', renk: 'muted' });
      const n = dar ? 15 : 28, lh = LH(S), y0 = py + L * 0.25 + 38 + 34 + 24;
      const arz = ['koroner perfüzyon basıncı', 'arteriyel O₂ içeriği', 'diyastol süresi'].flatMap((z) => wrap(z, n));
      const tal = ['kalp hızı', 'kan basıncı', 'kontraktilite', 'duvar gerimi'].flatMap((z) => wrap(z, n));
      s += S.t(cx - L, y0, arz, { a: 'middle', c: 'k m', lh }) + S.t(cx + L, y0, tal, { a: 'middle', c: 'k m', lh });
      const rz = rs(S, y0 + Math.max(arz.length, tal.length) * lh + 24, o.r);
      S.hy = y0 + Math.max(arz.length, tal.length) * lh + 24 + rz.h - 6;
      return s + rz.s;
    },
    metin: (p) => DENGE[+p.olay].m
  }, 'olay', 6));

  /* ---------- 2. İzlem katmanları ---------- */
  const IZLEM = [
    { ad: 'Ağır KAH, en küçük girişim', n: 1, m: 'En küçük girişimler intraarteriyel izlem kapsamı dışında kalır. [[K7 s. 740]]' },
    { ad: 'Ağır KAH + majör/çok risk etkeni, orta–büyük girişim', n: 2, m: 'Bu hastada en küçük girişimler dışında intraarteriyel basınç izlemi uygundur. [[K7 s. 740]]' },
    { ad: 'Uzun/karmaşık girişim, büyük sıvı değişimi ya da kan kaybı', n: 3, m: 'Santral venöz, nadiren de pulmoner arter basıncı izlenebilir; rutin pulmoner arter kateteri yarar sağlamaz. [[K7 s. 740]]' },
    { ad: 'Hemodinamik instabilite', n: 4, m: 'Uzmanlık kolayca erişilebiliyorsa acil perioperatif TEE uygundur; rutin intraoperatif TEE yarar sağlamaz. TEE ve TTE kontraktilite ve önyük hakkında bilgi verir. [[K7 s. 740]]' }
  ];
  VIZ.kl03d_izlem = (el) => SEKIL.sahne(el, {
    vb: [640, 270], vbDar: [360, 330], baslik: 'İzlem katmanları',
    secenek: { id: 'durum', ad: 'Hasta ve girişim', liste: IZLEM.map((o, i) => ({ d: String(i), ad: o.ad })) },
    ciz: (S, t, p) => {
      const o = IZLEM[+p.durum], w = S.dar ? S.w - 16 : 520, x = (S.w - w) / 2;
      const kat = ['Standart izlem + EKG (II ve V5)', 'İntraarteriyel basınç', 'Santral venöz basınç (nadiren pulmoner arter)', 'TEE / TTE'];
      let y = 8, s = '';
      kat.forEach((ad, i) => {
        const on = i < o.n, r = kw(S, x, y, w, ad, { orta: true, renk: on ? 'accent' : 'line', dolgu: on ? 'accent-soft' : 'paper', soluk: !on, w: on ? 2.6 : 1.6 });
        s += r.s; y += r.h + 10;
      });
      s += S.t(S.w / 2, y + 12, wrap('invaziv olmayan debi ve hacim yöntemleri önerilir', S.dar ? 36 : 70), { a: 'middle', c: 'k m', lh: LH(S) });
      if (o.n === 4) s += S.rozet(S.w / 2, y + 12 + LH(S) * (S.dar ? 2 : 1) + 22, 'acil TEE', { dolgu: 'crit-soft', renk: 'crit' });
      return s;
    },
    metin: (p) => IZLEM[+p.durum].m
  });

  /* ---------- 3. EKG biçimleri ---------- */
  const EKG = [
    { ad: 'Normal', o: {}, m: 'Karşılaştırma için normal ST ve T. [[K7 s. 741]]' },
    { ad: 'T ters dönmesi', o: { ta: -22 }, m: 'İlk iskemik değişiklikler silik T değişiklikleridir: ters dönme. [[K7 s. 741]]' },
    { ad: 'T sivrileşmesi', o: { ta: 40, t1: 0.6, t2: 0.76 }, m: 'Sivrileşme ya da ters dönme ile birlikte görülebilir. [[K7 s. 741]]' },
    { ad: 'Yukarı eğimli ST çökmesi', o: { dep: 14, ste: 0, t1: 0.58 }, oz: 0.2, m: 'Yukarı eğimli çökme iskemi için daha az özgüldür. [[K7 s. 741]]' },
    { ad: 'Horizontal ST çökmesi', o: { dep: 14, ste: 14, ta: 8 }, oz: 0.85, m: 'Horizontal çökme daha özgüldür; belirgin iskemide ilerleyici ST çökmesi görülür. [[K7 s. 741]]' },
    { ad: 'Aşağı eğimli ST çökmesi', o: { dep: 4, ste: 22, ta: 6 }, oz: 0.85, m: 'Aşağı eğimli çökme yukarı eğimliden daha özgüldür. [[K7 s. 741]]' },
    { ad: 'Yeni ST yükselmesi', o: { dep: -18, ste: -18, ta: 8 }, crit: 1, m: 'Kalp dışı cerrahide nadirdir; ağır iskemi, vazospazm ya da infarktüsü gösterir. Gençlerde V3–V4’te tek başına hafif yükselme normal varyant olabilir. [[K7 s. 741]]' }
  ];
  VIZ.kl03d_ekg = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [360, 322], baslik: 'EKG dalga biçimleri',
    secenek: { id: 'bicim', ad: 'Dalga biçimi', liste: EKG.map((o, i) => ({ d: String(i), ad: o.ad })) },
    ciz: (S, t, p) => {
      const e = EKG[+p.bicim], dar = S.dar, x0 = dar ? 14 : 30, w = S.w - 2 * x0, y0 = dar ? 110 : 120, ch = dar ? 150 : 170;
      let s = S.kutu(x0 - 8, 8, w + 16, ch, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.cizgi([[x0, y0], [x0 + w, y0]], { renk: 'line', w: 1.4, kesik: true }) + S.t(x0 + 2, y0 + 20, 'izoelektrik çizgi', { c: 'k m' });
      s += S.cizgi(ekgYol(x0, w, y0, e.o), { renk: e.crit ? 'crit' : 'ink', w: 3 });
      const j = jNokta(x0, w, y0, e.o); s += S.daire(j[0], j[1], 5, { dolgu: 'accent', renk: 'paper' });
      s += S.t(j[0] - 6, 26, 'J', { a: 'end', c: 'b a' }) + S.cizgi([[j[0] - 3, 30], [j[0], j[1] - 8]], { renk: 'accent', w: 1.4 });
      let y = 8 + ch + 24;
      s += S.t(x0, y, 'İskemi için özgüllük', { c: 'b' });
      const bw = w - (dar ? 0 : 200), by = y + 12;
      s += S.kutu(x0, by, bw, 14, { dolgu: 'paper', renk: 'line', r: 7 });
      s += `<rect x="${S.f(x0)}" y="${by}" width="${S.f(bw)}" height="14" rx="7" style="fill:${S.renk('accent-soft')};opacity:${e.oz ? 0.9 : 0.35}"/>`;
      s += S.t(x0, by + 34, 'düşük', { c: 'k m' }) + S.t(x0 + bw, by + 34, 'yüksek', { a: 'end', c: 'k m' });
      if (e.oz) s += S.daire(x0 + bw * e.oz, by + 7, 10, { dolgu: 'accent', renk: 'paper', w: 2.5 });
      else s += S.t(x0 + bw / 2, by + 34, 'bu biçim için kıyas yok', { a: 'middle', c: 'k m' });
      const ny = by + 56, nw = dar ? w : 360;
      s += kw(S, x0, ny, nw, 'Derivasyon duyarlılığı: V5 > V4 > II > V2 > V3', { dolgu: 'basic-soft', renk: 'basic' }).s;
      return s;
    },
    metin: (p) => EKG[+p.bicim].m
  });

  /* ---------- 4. Stent ve cerrahi zamanı ---------- */
  const SINIF = { c: ['crit', 'Sınıf III: Zarar · cerrahiyi ertele'], w: ['warn', 'Sınıf IIb · DAPT kesilecekse ve gecikme riski stent trombozu riskinden büyükse cerrahi düşünülebilir'], o: ['ok', 'Sınıf I · cerrahiyi yap'], o2: ['ok', 'Sınıf I · DAPT kesilecek olsa da cerrahiyi yap'] };
  const stentKonum = (ay) => { const A = [0, 1, 3, 6, 12]; for (let i = 0; i < 4; i++) if (ay <= A[i + 1]) return i + (ay - A[i]) / (A[i + 1] - A[i]); return 4; };
  VIZ.kl03d_stent = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [360, 450], baslik: 'Stent türü ve cerrahi zamanı',
    secenek: { id: 'tur', ad: 'Stent türü', liste: [{ d: 'bms', ad: 'BMS + DAPT' }, { d: 'des', ad: 'DES + DAPT' }] },
    param: [{ id: 'ay', ad: 'PCI’dan beri geçen süre', min: 0, max: 12, adim: 0.5, deger: 2, birim: 'ay' }],
    ciz: (S, t, p) => {
      const dar = S.dar, x0 = dar ? 34 : 50, W = S.w - 2 * x0, by = 52, bh = 38, des = p.tur === 'des';
      const kon = (u) => x0 + (W * u) / 4;
      const bantlar = des ? [[0, 2, 'c', 'Sınıf III'], [2, 3, 'w', 'Sınıf IIb'], [3, 4, 'o', 'Sınıf I']] : [[0, 1, 'c', 'III'], [1, 4, 'o', 'Sınıf I']];
      let s = '';
      bantlar.forEach(([a, b, k, ad]) => {
        const c = SINIF[k][0];
        s += `<rect x="${S.f(kon(a))}" y="${by}" width="${S.f(kon(b) - kon(a))}" height="${bh}" style="fill:${S.renk(c + '-soft')};stroke:${S.renk(c)};stroke-width:1.6"/>` + S.t((kon(a) + kon(b)) / 2, by + 24, ad, { a: 'middle', c: 'b k', renk: c });
      });
      ['0 gün', '30 gün', '3 ay', '6 ay', '12 ay'].forEach((z, i) => { s += S.cizgi([[kon(i), by + bh], [kon(i), by + bh + 7]], { renk: 'muted', w: 1.5 }) + S.t(kon(i), by + bh + 26, z, { a: 'middle', c: 'k' }); });
      s += S.t(S.w / 2, by + bh + 50, 'Zaman ekseni ölçeksizdir', { a: 'middle', c: 'k m' });
      const mx = kon(stentKonum(p.ay));
      s += S.cizgi([[mx, by - 8], [mx, by + bh + 8]], { renk: 'ink', w: 3 }) + S.t(mx, by - 16, S.f(p.ay).replace('.', ',') + ' ay', { a: 'middle', c: 'b' });
      const kar = stentKarar(p), kx = 10, kwid = S.w - 20;
      const r = kw(S, kx, by + bh + 70, kwid, kar[1], { baslik: (des ? 'DES + DAPT' : 'BMS + DAPT') + ' · ' + S.f(p.ay).replace('.', ',') + ' ay', renk: kar[0], dolgu: kar[0] + '-soft', w: 2.4 });
      s += r.s;
      const y2 = by + bh + 70 + r.h + 12;
      const r2 = kw(S, kx, y2, kwid, 'Antiplatelet ilacı hasta ve kardiyoloğuyla konuşmadan kesilmez.', { baslik: 'Cerrahi dışı neden (ör. spinal anestezi)', renk: 'warn', kesik: true });
      s += r2.s + S.t(kx, y2 + r2.h + 20, 'ACC/AHA 2016 odaklı güncelleme algoritması', { c: 'k m' });
      return s;
    },
    metin: (p) => `<b>${p.tur === 'des' ? 'DES' : 'BMS'} + DAPT, ${String(p.ay).replace('.', ',')} ay:</b> ${stentKarar(p)[1]}. [[K7 s. 743]]<br>Antiplatelet ilacı cerrahi dışı bir nedenle (ör. spinal anestezi) hasta ve kardiyoloğuyla konuşmadan kesmeyin. [[K7 s. 742]]`
  });
  function stentKarar(p) {
    if (p.tur === 'des') return p.ay < 3 ? SINIF.c : p.ay < 6 ? SINIF.w : SINIF.o2;
    return p.ay < 1 ? SINIF.c : SINIF.o;
  }

  /* ---------- 5. İskemi basamakları (TEE) ---------- */
  const TEE = [
    { ad: 'Tetik', seg: [], ekg: 0, b: [['KH ↑', 'warn'], ['KB ↑', 'warn'], ['PCWP', 0]], m: 'En sık hemodinamik bozukluklar hipertansiyon ve taşikardidir; hemen her zaman iskeminin nedenidir. [[K7 s. 743]]' },
    { ad: 'Duvar hareketi', seg: [2], ekg: 0, b: [['KH ↑', 'warn'], ['KB ↑', 'warn'], ['PCWP', 0]], m: 'Yeni bölgesel duvar hareket bozukluğu iskeminin EKG’den daha duyarlı ve erken göstergesidir; sistolik kalınlaşmanın azalması daha güvenilir olabilir. [[K7 s. 744]]' },
    { ad: 'EKG', seg: [2], ekg: 1, b: [['KH ↑', 'warn'], ['KB ↑', 'warn'], ['PCWP', 0]], m: 'Hayvan çalışmalarında akım azaltıldıkça duvar hareket bozukluğu EKG değişikliklerinden önce gelişir. [[K7 s. 744]]' },
    { ad: 'PCWP', seg: [2], ekg: 1, b: [['KH ↑', 'warn'], ['KB ↑', 'warn'], ['PCWP ↑', 'warn', 1]], m: 'İskemiye sıklıkla ani PCWP artışı eşlik eder; genel anestezide ölçümü artık nadirdir. [[K7 s. 743–744]]' },
    { ad: 'Geç: hipotansiyon', seg: [1, 2, 3], ekg: 1, b: [['KH ↑', 'warn'], ['KB ↓', 'crit'], ['PCWP ↑', 'warn']], m: 'Hipotansiyon ilerleyen ventrikül işlev bozukluğunun geç ve kötü bulgusudur. [[K7 s. 743]]' }
  ];
  VIZ.kl03d_tee = (el) => SEKIL.adim(el, {
    vb: [640, 340], vbDar: [360, 470], baslik: 'İskemide bulguların sırası', oto: false,
    adimlar: TEE.map((a, i) => ({
      ad: a.ad, metin: a.m,
      ciz: (S) => {
        const dar = S.dar, cx = dar ? 82 : 100, cy = dar ? 78 : 96, r2 = dar ? 52 : 60, r1 = r2 * 0.52;
        let s = S.t(cx, cy - r2 - 10, 'Sol ventrikül, kısa eksen', { a: 'middle', c: 'b k' });
        for (let k = 0; k < 6; k++) {
          const bz = a.seg.includes(k), a0 = -90 + 60 * k + 1.5, a1 = a0 + 57;
          s += sektor(S, cx, cy, bz ? r2 * 0.78 : r1, r2, a0, a1, bz ? 'crit-soft' : 'ok-soft', bz ? 'crit' : 'ok');
        }
        const lx = dar ? 160 : 190;
        s += S.kutu(lx, cy - 38, 14, 14, { dolgu: 'ok-soft', renk: 'ok', r: 3 }) + S.t(lx + 22, cy - 26, 'kalınlaşır', { c: 'k' });
        s += S.kutu(lx, cy - 12, 14, 14, { dolgu: 'crit-soft', renk: 'crit', r: 3 }) + S.t(lx + 22, cy, dar ? 'kalınlaşmaz' : 'kalınlaşmıyor', { c: 'k' });
        const ex = dar ? 14 : 300, ew = dar ? S.w - 28 : 320, ey = dar ? 232 : 118;
        s += S.t(ex, ey - 94, 'EKG', { c: 'b k' });
        s += S.cizgi(ekgYol(ex, ew, ey, a.ekg ? { dep: 14, ste: 14, ta: 8 } : {}), { renk: a.ekg ? 'crit' : 'ink', w: 2.6 });
        if (a.ekg) s += S.t(ex + ew * 0.7, ey + 34, 'ST çökmesi', { a: 'middle', c: 'k', renk: 'crit' });
        const by = dar ? 290 : 220, bw = dar ? 104 : 124, bg = dar ? 8 : 14, bx = dar ? 8 : 20;
        a.b.forEach(([ad, c, kes], k) => {
          s += S.kutu(bx + k * (bw + bg) + (dar ? 0 : 0), by, bw, 36, { yazi: ad, renk: c || 'line', dolgu: c ? c + '-soft' : 'paper', soluk: !c, kesik: !!kes, w: c === 'crit' ? 2.6 : 1.8 });
        });
        if (a.b[2][2]) s += S.t(bx + 2 * (bw + bg) + bw / 2, by + 56, dar ? ['sık, ama', 'her zaman değil'] : 'sık, ama her zaman değil', { a: 'middle', c: 'k', lh: LH(S) });
        const wy = by + (a.b[2][2] ? (dar ? 98 : 78) : 56);
        s += kw(S, 8, wy, S.w - 16, 'Duvar hareket bozukluğu hız, iletim, önyük, ardyük ya da ilaçla değişen kontraktiliteden de olabilir.', { renk: 'warn', kesik: true }).s;
        return s;
      }
    }))
  });

  /* ---------- 6. SVT karar yolu ---------- */
  const SVT = [
    { ad: 'Çöküş var', yol: ['k', 'q1', 'A'], m: 'Hemodinamik çöküşte senkronize kardiyoversiyon uygulanır. [[K7 s. 744]]' },
    { ad: 'Stabil · geniş QRS', yol: ['k', 'q1', 'q2', 'B'], m: 'Geniş QRS’li taşikardi aksi kanıtlanana dek VT gibi tedavi edilir. [[K7 s. 745]]' },
    { ad: 'Stabil · dar QRS · WPW yok', yol: ['k', 'q1', 'q2', 'q3', 'C'], m: 'β-bloker ve kalsiyum kanal blokerleri kullanılır; adenozin AV düğümü yavaşlatıp reentri halkasını kırabilir. [[K7 s. 744–745]]' },
    { ad: 'Stabil · dar QRS · WPW var', yol: ['k', 'q1', 'q2', 'q3', 'D', 'X'], m: 'Bilinen WPW’de prokainamid ya da ibutilid kullanılır. İV amiodaron, adenozin, digoksin ve dihidropiridin olmayan kalsiyum kanal blokerleri sınıf III (zararlı) öneridir; ventrikül yanıtını artırabilir. [[K7 s. 745]]' }
  ];
  VIZ.kl03d_svt = (el) => SEKIL.sahne(el, ol({
    baslik: 'SVT karar ağacı',
    secenek: { id: 'yol', ad: 'Klinik durum', liste: SVT.map((o, i) => ({ d: String(i), ad: o.ad })) },
    ciz: (S, t, p) => {
      const o = SVT[+p.yol], dar = S.dar, on = (k) => o.yol.includes(k), lh = LH(S);
      const qx = 8, qw = dar ? 134 : 250, lx = dar ? 192 : 330, lw = S.w - lx - 8;
      let y = 8, s = '';
      const q = (k, tx) => kw(S, qx, y, qw, tx, { renk: 'accent', dolgu: on(k) ? 'accent-soft' : 'paper', soluk: !on(k), w: on(k) ? 2.6 : 1.6 });
      const yaprak = (k, c, tx, yy, hm) => kw(S, lx, yy, lw, tx, { renk: c, dolgu: c + '-soft', soluk: !on(k), w: on(k) ? 2.8 : 1.6, hmin: hm });
      const kok = kw(S, qx, y, S.w - 16, 'Hızlı ventrikül yanıtı, P dalgası yok → SVT', { orta: true, renk: 'basic', dolgu: 'basic-soft', w: 2.4 });
      s += kok.s; y += kok.h + 10;
      /* reentri halkası */
      const rcx = 38, rcy = y + 38, pts = [];
      for (let k = 0; k <= 22; k++) { const a = -2.2 + (k / 22) * 5.2; pts.push([rcx + 26 * Math.cos(a), rcy + 26 * Math.sin(a)]); }
      s += S.ok(pts, { renk: 'accent', w: 2.6 }) + S.t(rcx, rcy + 5, 'AV', { a: 'middle', c: 'b k' });
      s += S.t(rcx + 44, y + 22, wrap('reentri: dokular farklı hızda de/repolarize olur', dar ? 26 : 56), { c: 'k m', lh });
      y += 84;
      const a1 = q('q1', 'Hemodinamik çöküş var mı?'); s += a1.s;
      const lA = yaprak('A', 'crit', 'Senkronize kardiyoversiyon', y, a1.h);
      s += lA.s + S.ok([[qx + qw, y + a1.h / 2], [lx, y + a1.h / 2]], { renk: on('A') ? 'crit' : 'muted', soluk: !on('A') }) + S.t(qx + qw + 3, y + a1.h / 2 - 6, 'Evet', { c: 'k' });
      const yq2 = y + Math.max(a1.h, lA.h) + 22;
      s += S.ok([[qx + qw / 2, y + a1.h], [qx + qw / 2, yq2]], { renk: on('q2') ? 'accent' : 'muted', soluk: !on('q2') }) + S.t(qx + qw / 2 + 8, yq2 - 6, 'Hayır', { c: 'k' });
      y = yq2;
      const a2 = q('q2', 'QRS geniş mi?'); s += a2.s;
      const lB = yaprak('B', 'warn', 'Aksi kanıtlanana dek VT gibi tedavi et', y, a2.h);
      s += lB.s + S.ok([[qx + qw, y + a2.h / 2], [lx, y + a2.h / 2]], { renk: on('B') ? 'warn' : 'muted', soluk: !on('B') }) + S.t(qx + qw + 3, y + a2.h / 2 - 6, 'Evet', { c: 'k' });
      const yq3 = y + Math.max(a2.h, lB.h) + 22;
      s += S.ok([[qx + qw / 2, y + a2.h], [qx + qw / 2, yq3]], { renk: on('q3') ? 'accent' : 'muted', soluk: !on('q3') }) + S.t(qx + qw / 2 + 8, yq3 - 6, 'Hayır', { c: 'k' });
      y = yq3;
      const a3 = q('q3', 'Bilinen WPW / aksesuar yol?'); s += a3.s;
      const lC = yaprak('C', 'ok', 'β-bloker, kalsiyum kanal blokeri; adenozin AV düğümü yavaşlatıp halkayı kırabilir', y, a3.h);
      s += lC.s + S.ok([[qx + qw, y + a3.h / 2], [lx, y + a3.h / 2]], { renk: on('C') ? 'ok' : 'muted', soluk: !on('C') }) + S.t(qx + qw + 2, y + a3.h / 2 - 6, 'Hayır', { c: 'k' });
      y += Math.max(a3.h, lC.h) + 12;
      const lD = yaprak('D', 'ok', 'Prokainamid ya da ibutilid', y, 0);
      s += lD.s + S.ok([[qx + qw / 2, y - 12 - Math.max(a3.h, lC.h) + a3.h], [qx + qw / 2, y + lD.h / 2], [lx, y + lD.h / 2]], { renk: on('D') ? 'ok' : 'muted', soluk: !on('D') }) + S.t(qx + qw / 2 + 8, y + lD.h / 2 - 8, 'Evet', { c: 'k' });
      y += lD.h + 12;
      const kx = kw(S, qx, y, S.w - 16, 'Sınıf III (zararlı): İV amiodaron, adenozin, digoksin, dihidropiridin olmayan KKB — ventrikül yanıtını artırabilir', { baslik: '✕ WPW’de kaçınılacaklar', renk: 'crit', dolgu: 'crit-soft', soluk: !on('X'), w: on('X') ? 2.8 : 1.6 });
      s += kx.s; S.hy = y + kx.h;
      return s;
    },
    metin: (p) => SVT[+p.yol].m
  }, 'yol', 1));

  /* ---------- 7. AF mekanizmaları ---------- */
  const AF = [
    { ad: 'Odaksal tetikleyici', m: 'Tetikleyici odak çoğu kez pulmoner venlerdedir; doğan dalgacıklar fibrilatuvar iletimi sürdürür. [[K7 s. 745–746]]' },
    { ad: 'Çoklu dalgacık reentrisi', m: 'Atriyal kas kaybı ve fibrozis de/repolarizasyonu homojen olmaktan çıkarır; dalgacıklar rastgele yeniden girer. [[K7 s. 745–746]]' },
    { ad: 'Aksesuar yol + AF', m: 'AV düğüm blokerleri aksesuar yolu yavaşlatmaz, çöküş olabilir; preeksitasyonda β-blokerle de dikkat. [[K7 s. 746]]' }
  ];
  VIZ.kl03d_af = (el) => SEKIL.sahne(el, {
    vb: [640, 395], vbDar: [360, 395], baslik: 'Atriyal fibrilasyon mekanizmaları', hareket: true, sure: 6,
    secenek: { id: 'mek', ad: 'Mekanizma', liste: AF.map((o, i) => ({ d: String(i), ad: o.ad })) },
    ciz: (S, t, p) => {
      const m = +p.mek, ox = (S.w - 360) / 2, lh = LH(S);
      const kutuIc = (x, y, w, h, c, d) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" style="fill:${S.renk(d)};stroke:${S.renk(c)};stroke-width:1.8"/>`;
      let s = `<g transform="translate(${S.f(ox)} 0)">`;
      s += S.cizgi([[205, 70], [195, 26]], { renk: 'basic', w: 7 }) + S.cizgi([[262, 70], [272, 26]], { renk: 'basic', w: 7 }) +
        S.cizgi([[326, 100], [352, 84]], { renk: 'basic', w: 7 }) + S.cizgi([[326, 148], [352, 164]], { renk: 'basic', w: 7 }) +
        S.cizgi([[78, 70], [78, 22]], { renk: 'basic', w: 8 }) + S.cizgi([[50, 182], [50, 226]], { renk: 'basic', w: 8 });
      s += kutuIc(20, 70, 120, 112, 'line', 'basic-soft') + kutuIc(196, 70, 130, 112, 'line', 'basic-soft');
      s += S.t(80, 132, 'Sağ A', { a: 'middle', c: 'b' }) + S.t(262, 150, 'Sol A', { a: 'middle', c: 'b' });
      s += S.t(228, 20, 'PV', { a: 'middle', c: 'k m' }) + S.t(344, 74, 'PV', { c: 'k m', a: 'end' }) + S.t(344, 188, 'PV', { c: 'k m', a: 'end' });
      s += S.t(98, 36, 'SVC', { c: 'k m' }) + S.t(70, 218, 'IVC', { c: 'k m' });
      const vent = m === 2 ? 'crit' : 'line';
      s += S.kutu(80, 252, 230, 50, { dolgu: m === 2 ? 'crit-soft' : 'paper', renk: vent, yazi: m === 2 ? 'Ventrikül · çok hızlı yanıt' : 'Ventrikül', w: m === 2 ? 2.6 : 1.6 });
      s += S.daire(165, 200, 9, { dolgu: 'paper', renk: m === 2 ? 'crit' : 'ink' }) + S.t(148, 206, 'AV düğüm', { a: 'end', c: 'k' });
      if (m === 0) {
        const cl = '<clipPath id="kl03d-af-la"><rect x="196" y="70" width="130" height="112" rx="26"/></clipPath>';
        s += cl + '<g clip-path="url(#kl03d-af-la)">';
        for (let k = 0; k < 3; k++) { const u = ((t * 0.5) + k / 3) % 1; s += `<circle cx="262" cy="72" r="${S.f(8 + u * 90)}" style="fill:none;stroke:${S.renk('accent')};stroke-width:2.2;opacity:${S.f((1 - u) * 0.8)}"/>`; }
        s += '</g>' + `<circle cx="262" cy="72" r="${S.f(7 + 2 * Math.sin(t * 7))}" style="fill:${S.renk('crit')};stroke:${S.renk('paper')};stroke-width:1.5"/>`;
        s += S.akis([[250, 130], [175, 170], [165, 200], [165, 252]], t, { n: 3, hiz: 1.1, renk: 'accent' });
        s += S.t(8, 322, 'kırmızı nokta: tetikleyici odak', { c: 'k', renk: 'crit' });
      } else if (m === 1) {
        const c = Math.floor(t / 1.5) % 4, sw = [0, 1.7, 3.1, 4.4][c];
        s += `<ellipse cx="228" cy="104" rx="16" ry="11" style="fill:${S.renk('muted')};opacity:.45"/><ellipse cx="296" cy="150" rx="14" ry="10" style="fill:${S.renk('muted')};opacity:.45"/><ellipse cx="62" cy="100" rx="13" ry="10" style="fill:${S.renk('muted')};opacity:.45"/>`;
        s += S.t(228, 128, 'fibrozis', { a: 'middle', c: 'k m' });
        const halka = (cx, cy, r, ph) => { const pp = []; for (let k = 0; k <= 24; k++) { const a = ph + (k / 24) * Math.PI * 2; pp.push([cx + r * Math.cos(a), cy + r * 0.8 * Math.sin(a)]); } return pp; };
        [[250, 118, 34, 0.4], [275, 142, 22, 1.2], [80, 126, 30, 0.9], [105, 150, 18, 2.4]].forEach(([cx, cy, r, ph], k) => {
          const pp = halka(cx + 5 * Math.sin(sw + k), cy + 4 * Math.cos(sw * 1.3 + k), r, ph + sw);
          s += S.cizgi(pp, { renk: 'accent', w: 1.6, kesik: true, soluk: true }) + S.akis(pp, t + k * 0.3, { n: 1, hiz: 0.45 + 0.1 * k, r: 5 });
        });
        s += S.akis([[250, 150], [175, 175], [165, 200], [165, 252]], t, { n: 2, hiz: 0.8, renk: 'accent' });
      } else {
        s += S.cizgi([[158, 190], [172, 210]], { renk: 'crit', w: 4 }) + S.cizgi([[172, 190], [158, 210]], { renk: 'crit', w: 4 });
        s += S.cizgi([[222, 182], [222, 252]], { renk: 'crit', w: 6 }) + S.t(232, 226, 'aksesuar yol', { c: 'k', renk: 'crit' });
        s += S.akis([[222, 182], [222, 252]], t, { n: 6, hiz: 1.6, renk: 'crit', r: 4 });
        s += S.akis([[240, 118], [222, 182]], t, { n: 3, hiz: 1.0, renk: 'crit', r: 4 });
        s += S.t(8, 322, wrap('AV düğüm blokajı: verapamil · diltiazem · dijital', 40), { c: 'k', renk: 'crit', lh });
      }
      s += S.t(8, 380, 'Kalp cerrahisi sonrası %35’e varan sıklık', { c: 'k m' });
      return s + '</g>';
    },
    metin: (p) => AF[+p.mek].m + '<br>Kalp cerrahisi sonrası %35’e varan sıklık. [[K7 s. 745]]'
  });

  /* ---------- 8. Ventriküler ritimler ---------- */
  const g = (d, w) => Math.exp(-Math.pow(d / w, 2));
  const dar = (tt, c) => { const d = tt - c; return 38 * g(d, 0.012) - 8 * g(d - 0.03, 0.012) + 5 * g(d + 0.17, 0.04) + 7 * g(d - 0.27, 0.05); };
  const genis = (tt, c, a, w = 0.055) => { const d = tt - c; return a * (g(d, w) - 0.6 * g(d - 1.5 * w, 1.1 * w)); };
  const lbbb = (tt, c) => { const d = tt - c; return -38 * g(d, 0.06) + 9 * g(d - 0.14, 0.06); };
  const topla = (tt, arr) => arr.reduce((a, f) => a + f(tt), 0);
  const VT_TEDAVI_VARSAYILAN = 'Altta yatan nedeni ara ve düzelt; hemodinamik bozulmada kardiyoversiyon. [[K7 s. 748–749]]';
  const VT = [
    { ad: 'Süreksiz VT (monomorfik)', f: (x) => topla(x, [0.2, 0.7, 2.7].map((c) => (u) => dar(u, c)).concat([1.05, 1.35, 1.65, 1.95, 2.25].map((c) => (u) => genis(u, c, 38)))), an: 'sinüs · 5 özdeş geniş QRS · sinüs',
      o: 'Üç ya da daha fazla ardışık ventriküler kompleks, hız >100/dk (siklus <600 ms); 30 s’den kısa sürer ve kendiliğinden sonlanır; tek QRS biçimi. [[K7 s. 747–748]]', t: 'Ameliyattan önce araştırılır; perioperatif Mİ/ölüm riski artmamış olabilir; nedeni düzelt. [[K7 s. 748]]' },
    { ad: 'Süreksiz VT (polimorfik)', f: (x) => topla(x, [0.2, 0.7, 2.8].map((c) => (u) => dar(u, c)).concat([[1.1, 34], [1.38, -28], [1.66, 40], [1.92, -22], [2.2, 30], [2.5, -36]].map(([c, a], i) => (u) => genis(u, c, a, 0.04 + 0.012 * (i % 3))))), an: 'sinüs · QRS biçimi değişen kısa koşu · sinüs',
      o: 'Siklus 600–180 ms, QRS biçimi değişken; 30 s’den kısa sürer. [[K7 s. 747]]', t: VT_TEDAVI_VARSAYILAN },
    { ad: 'Sürekli VT', f: (x) => topla(x, Array.from({ length: 9 }, (_, i) => (u) => genis(u, 0.2 + i * 0.33, 36))), an: 'şerit boyunca süren özdeş geniş QRS', rz: '> 30 s',
      o: '30 s’den uzun süren ya da hemodinamik bozulma nedeniyle 30 s’den önce sonlandırılması gereken VT; mono- ya da polimorfik olabilir. [[K7 s. 747–748]]', t: 'Hemodinamik bozulmada kardiyoversiyon; yoksa amiodaron ya da prokainamid; iskemide β-bloker. [[K7 s. 748–749]]' },
    { ad: 'Dal reentran taşikardisi', f: (x) => topla(x, Array.from({ length: 7 }, (_, i) => (u) => lbbb(u, 0.3 + i * 0.4))), an: 'LBBB biçimli geniş QRS',
      o: 'His–Purkinje reentrisi, genellikle LBBB biçimi, çoğunlukla kardiyomiyopatide. [[K7 s. 747]]', t: VT_TEDAVI_VARSAYILAN },
    { ad: 'Çift yönlü VT', f: (x) => topla(x, Array.from({ length: 8 }, (_, i) => (u) => genis(u, 0.25 + i * 0.36, i % 2 ? -36 : 36, 0.05))), an: 'QRS bir yukarı, bir aşağı',
      o: 'Frontal QRS ekseni atımdan atıma değişir; sıklıkla dijital toksisitesi. [[K7 s. 747]]', t: VT_TEDAVI_VARSAYILAN },
    { ad: 'Torsades de pointes', f: (x) => topla(x, [(u) => dar(u, 0.12), (u) => genis(u, 0.42, 30), (u) => dar(u, 0.98), (u) => (u > 1.2 ? 40 * Math.pow(Math.abs(Math.sin(Math.PI * (u - 1.2) / 0.9)), 0.8) * Math.sin(2 * Math.PI * (u - 1.2) / 0.19) * (u < 2.9 ? 1 : 0) : 0)]), an: 'kısa–uzun–kısa aralık, sonra dönen iğsi dalga',
      o: 'Uzun QT/QTc; tipik biçim kısa–uzun–kısa, kısa eşleşmeli biçim normal–kısa aralıkla başlar. [[K7 s. 747–748]]', t: 'Duraklamaya bağlıysa pacing ya da izoproterenol; uzun QT’de magnezyum sülfat. [[K7 s. 749]]' },
    { ad: 'Ventriküler flutter', f: (x) => 38 * Math.sin((2 * Math.PI * x) / 0.2), an: 'düzenli sinüs benzeri dalga, aralarda izoelektrik çizgi yok',
      o: 'Yaklaşık 300/dk (siklus 200 ms), düzenli (değişkenlik 30 ms ve altı). [[K7 s. 747]]', t: VT_TEDAVI_VARSAYILAN },
    { ad: 'VF', f: (x) => 20 * (Math.sin(2 * Math.PI * 5.7 * x) + 0.7 * Math.sin(2 * Math.PI * 8.3 * x + 1) + 0.6 * Math.sin(2 * Math.PI * 3.1 * x + 2)) * (0.6 + 0.4 * Math.sin(2 * Math.PI * 0.7 * x + 0.5)), an: 'düzensiz biçim ve genlik',
      o: '>300/dk (siklus 180 ms ve altı); siklus, biçim ve genlik belirgin değişkendir. [[K7 s. 748]]', t: 'Hemen defibrilasyon ve resüsitasyon algoritmaları; sonra ritmi amiodaronla stabilize et. [[K7 s. 748–749]]' }
  ];
  const kaynakSil = (z) => z.replace(/\s*\[\[[^\]]*\]\]/g, '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  VIZ.kl03d_vt = (el) => SEKIL.sahne(el, ol({
    baslik: 'Ventriküler ritim şeritleri',
    secenek: { id: 'ritim', ad: 'Ritim', liste: VT.map((o, i) => ({ d: String(i), ad: o.ad })) },
    ciz: (S, t, p) => {
      const r = VT[+p.ritim], x0 = 14, w = S.w - 28, y0 = 54, hh = 100;
      let s = S.kutu(x0 - 6, 6, w + 12, hh, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.cizgi([[x0, y0], [x0 + w, y0]], { renk: 'line', w: 1.2, kesik: true });
      const n = Math.round(w / 2), pts = [];
      for (let k = 0; k <= n; k++) { const tt = (3 * k) / n; pts.push([x0 + (w * k) / n, y0 - Math.max(-46, Math.min(46, r.f(tt)))]); }
      s += S.cizgi(pts, { renk: 'ink', w: 2.4 });
      if (r.rz) s += S.rozet(x0 + w - 44, 24, r.rz, { dolgu: 'warn-soft', renk: 'warn' });
      s += S.t(S.w / 2, hh + 26, wrap(r.an, S.dar ? 36 : 80), { a: 'middle', c: 'k m', lh: LH(S) });
      const by = hh + 26 + LH(S) * (S.dar ? 2 : 1) + 12, gap = 12;
      const bw = S.dar ? S.w - 16 : (S.w - 16 - gap) / 2;
      const ole = kw(S, 8, by, bw, kaynakSil(r.o), { baslik: 'Ölçüt', renk: 'basic', dolgu: 'basic-soft' });
      const te = kw(S, S.dar ? 8 : 8 + bw + gap, S.dar ? by + ole.h + 10 : by, bw, kaynakSil(r.t), { baslik: 'Tedavi', renk: 'clin', dolgu: 'clin-soft' });
      const h = Math.max(ole.h, te.h);
      S.hy = S.dar ? by + ole.h + 10 + te.h : by + h;
      return s + (S.dar ? ole.s + te.s : kw(S, 8, by, bw, kaynakSil(r.o), { baslik: 'Ölçüt', renk: 'basic', dolgu: 'basic-soft', hmin: h }).s + kw(S, 8 + bw + gap, by, bw, kaynakSil(r.t), { baslik: 'Tedavi', renk: 'clin', dolgu: 'clin-soft', hmin: h }).s);
    },
    metin: (p) => `<b>${VT[+p.ritim].ad}.</b> ${VT[+p.ritim].o} ${VT[+p.ritim].t}`
  }, 'ritim', 8));

  /* ---------- 9. Geniş QRS ve CRT ---------- */
  VIZ.kl03d_crt = (el) => SEKIL.sahne(el, {
    vb: [640, 376], vbDar: [360, 376], baslik: 'Geniş QRS ve CRT', hareket: true, sure: 2,
    secenek: { id: 'mod', ad: 'Mod', liste: [{ d: 'g', ad: 'Geniş QRS (>120 ms)' }, { d: 'c', ad: 'CRT (biventriküler pacing)' }] },
    ciz: (S, t, p) => {
      const crt = p.mod === 'c', ph = (t % 2) / 2, ox = (S.w - 300) / 2;
      const bump = (st) => Math.sin(Math.PI * S.clamp((ph - st) / 0.3, 0, 1));
      const ds = 34 * bump(crt ? 0.38 : 0.36), dl = 34 * bump(crt ? 0.38 : 0.6);
      const duv = (bx, sgn, d) => { const pp = []; for (let k = 0; k <= 8; k++) { const yy = 24 + (k / 8) * 150; pp.push([bx + sgn * d * Math.sin(Math.PI * (0.15 + 0.7 * k / 8)) + sgn * 0, yy]); } return pp; };
      const sol = duv(54, 1, ds), sag = duv(246, -1, dl);
      let s = `<g transform="translate(${S.f(ox)} 0)">`;
      s += `<path d="${S.d(sol.concat(sag.slice().reverse()))}Z" style="fill:${S.renk('crit-soft')};opacity:.45"/>`;
      s += S.cizgi(sol, { renk: 'basic', w: 14 }) + S.cizgi(sag, { renk: 'clin', w: 14 });
      s += S.t(54, 206, 'Septum', { a: 'middle', c: 'b', renk: 'basic' }) + S.t(246, 206, 'Lateral duvar', { a: 'middle', c: 'b', renk: 'clin' });
      s += S.t(150, 112, 'Sol ventrikül', { a: 'middle', c: 'k m' });
      if (crt) {
        s += S.cizgi([[150, 4], [90, 30], [64, 86]], { renk: 'basic', w: 3 }) + S.daire(64, 86, 6, { dolgu: 'basic', renk: 'paper' }) + S.t(100, 50, 'RV', { c: 'b k', renk: 'basic' });
        s += S.cizgi([[150, 4], [214, 30], [236, 100]], { renk: 'clin', w: 3 }) + S.daire(236, 100, 6, { dolgu: 'clin', renk: 'paper' }) + S.t(224, 56, 'KS', { c: 'b k', renk: 'clin', a: 'end' });
      }
      s += '</g>';
      const sv = crt ? ['atım hacmi ↑', 'ok'] : ['atım hacmi ↓', 'crit'];
      s += S.rozet(S.w / 2, 226, sv[0], { dolgu: sv[1] + '-soft', renk: sv[1] });
      const ex = 16, ew = S.w - 32, ey = 334;
      const qw = crt ? 0.9 : 1.55, o = { qw, ta: 18 };
      s += S.cizgi(ekgYol(ex, ew, ey, o), { renk: crt ? 'ok' : 'crit', w: 2.6 });
      s += S.cizgi([[ex + ew * ph, ey - 52], [ex + ew * ph, ey + 22]], { renk: 'accent', w: 2, kesik: true });
      s += S.t(ex + ew, 262, 'EKG: ' + (crt ? 'QRS daha dar' : 'geniş QRS'), { a: 'end', c: 'b k' });
      if (crt) s += S.t(S.w / 2, 366, S.dar ? 'RV: sağ ventrikül · KS: koroner sinüs' : 'RV: sağ ventrikül elektrotu · KS: koroner sinüs (lateral) elektrotu', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => p.mod === 'c' ? 'Resenkronizasyon kasılmayı etkinleştirir ve işlevsel durumu iyileştirir. [[K7 s. 749]]' : 'İletim gecikmesinde lateral ve septal duvarlar etkin kasılmaz, sistol verimsizleşir. [[K7 s. 749]]'
  });

  /* ---------- 10. ICD yönetimi ---------- */
  const ICD = [
    { ad: 'Ameliyat öncesi', l: ['Cihaz türü · antibradikardi işlevi kullanılıyor mu?', 'Kardiyoloğa danış: işlev ve kullanım öyküsü', 'Hasta kartı: model ve üretici', 'Üreticiyi ara: yeniden programlama mı mıknatıs mı?'], m: 'Cihazın türü ve antibradikardi işlevi için kullanılıp kullanılmadığı belirlenir; işlevi ve kullanım öyküsü kardiyoloğa danışılır. Çoğu hasta model ve üreticiyi gösteren bir kart taşır; üreticiyi aramak yeniden programlama ya da mıknatıs seçimi hakkında bilgi verir. [[K7 s. 750]]' },
    { ad: 'Ameliyat sırası', l: ['Olası elektromanyetik girişim', 'Mümkünse bipolar koter', 'Geçici pacing + defibrilatör hazır, pedler', 'Pacemaker bağımlıysa asenkron mod', 'Mıknatıs: antitaşikardi kapanır, asenkron pacing YOK'], koter: 1, plak: 1, m: 'Olası elektromanyetik girişim belirlenir, mümkünse bipolar koter önerilir; geçici pacing ve defibrilasyon donanımı hazırlanır, gerekirse pedler yapıştırılır. Pacemaker bağımlı hasta asenkron moda programlanabilir. Mıknatıs çoğu ICD’de antitaşikardi işlevini askıya alır, ama asenkron pacemaker’a çevirmez. [[K7 s. 750]]' },
    { ad: 'Kaçak akım riski yüksek', l: ['Defibrilatör işlevi hemen önce kapalı, hemen sonra açık', 'Dış pedler bağlı', 'Nabız oksimetre / arteriyel dalga ile perfüzyon izlemi'], koter: 1, plak: 1, ped: 1, m: 'Defibrilatör işlevi ameliyattan hemen önce kapatılır, hemen sonra açılır; dış defibrilasyon pedleri yapışık ve defibrilatöre bağlı kalır. Koter artefaktı sırasında pacemaker’ın baskılanmadığı ve perfüzyonun sürdüğü nabız oksimetresi ya da arteriyel dalgayla izlenir. [[K7 s. 751]]' },
    { ad: 'Ameliyat sonrası', l: ['Cihazı sorgula: tedavi işlevleri geri geldi mi?', 'Antitaşikardi işlevi doğrulanana dek sürekli monitör'], m: 'Cihaz sorgulanarak tedavi işlevlerinin geri geldiği doğrulanır; antitaşikardi işlevi geri gelip doğrulanana kadar hasta sürekli izlenir. [[K7 s. 750]]' }
  ];
  VIZ.kl03d_icd = (el) => {
  const adimlar = ICD.map((a, i) => ({
      ad: a.ad, metin: a.m,
      ciz: (S) => {
        const dr = S.dar, bx = dr ? 70 : 110, lh = LH(S);
        let s = S.daire(bx, 30, 15, { dolgu: 'paper', renk: 'ink' }) + S.kutu(bx - 46, 50, 92, 104, { dolgu: 'basic-soft', renk: 'basic', r: 24 }) +
          S.kutu(bx - 34, 154, 30, 62, { dolgu: 'basic-soft', renk: 'basic', r: 10 }) + S.kutu(bx + 4, 154, 30, 62, { dolgu: 'basic-soft', renk: 'basic', r: 10 });
        s += S.kutu(bx - 40, 60, 34, 22, { yazi: 'ICD', dolgu: 'accent-soft', renk: 'accent', r: 6, yc: 'b k' });
        if (a.koter) s += S.cizgi([[bx + 24, 118], [bx + 66, 100]], { renk: 'warn', w: 5 }) + S.t(bx + 52, 92, 'koter', { c: 'k', renk: 'warn' });
        if (a.plak) {
          s += S.kutu(bx + 6, 176, 28, 22, { dolgu: 'ok-soft', renk: 'ok', r: 4 }) + S.t(bx + 40, 192, 'plak', { c: 'k', renk: 'ok' });
          s += S.ok([[bx - 18, 84], [bx + 4, 172]], { renk: 'muted', kesik: true, w: 1.6 }) + S.t(bx - 20, 130, 'uzak', { a: 'end', c: 'k m' });
        }
        if (a.ped) s += S.daire(bx + 14, 70, 11, { dolgu: 'crit-soft', renk: 'crit' }) + S.daire(bx + 14, 118, 11, { dolgu: 'crit-soft', renk: 'crit' }) + S.t(bx + 30, 74, 'ped', { c: 'k', renk: 'crit' });
        const lx = dr ? 150 : 250, lw = S.w - lx - 8;
        for (let k = 0; k < 4; k++) s += S.daire(lx + 11 + k * 30, 20, 10, { dolgu: k <= i ? 'accent' : 'paper', renk: k <= i ? 'accent' : 'line' }) + S.t(lx + 11 + k * 30, 25, String(k + 1), { a: 'middle', c: 'k b', renk: k <= i ? 'paper' : 'muted' });
        let y = 44;
        a.l.forEach((z) => {
          const r = kw(S, lx + 26, y, lw - 26, z, { renk: 'line', dolgu: 'paper' });
          s += r.s + S.t(lx + 4, y + r.h / 2 + 6, '✓', { c: 'b', renk: 'ok' }) ; y += r.h + 8;
        });
        let yb = Math.max(y, 232) + 10;
        if (a.koter) {
          s += S.t(8, yb + 14, 'Koterin 4 etkisi', { c: 'b k' });
          s += rs(S, yb + 40, [['VF sanır', 'warn'], ['pacing’i baskılar', 'warn'], ['sensörle hız ↑', 'warn'], ['yedek/sıfırlama modu', 'warn']]).s;
        }
        S.hy = Math.max(yb + (a.koter ? 72 : 0), 232);
        return s;
      }
    }));
  return SEKIL.adim(el, { baslik: 'ICD’li hastada adımlar', oto: false, adimlar,
    vb: (dar) => { const S = SEKIL.yardim(dar); S.w = dar ? 360 : 640; let m = 0; adimlar.forEach((a) => { S.hy = 0; a.ciz(S); m = Math.max(m, S.hy); }); return [S.w, Math.ceil(m) + 8]; } });
  };

  /* ---------- 11. KY evreleri ---------- */
  const EVRE = [
    { ad: 'Evre A', s: 0, c: 'ok', ornek: 'HT, aterosklerotik hastalık, DM, obezite, metabolik sendrom; kardiyotoksin kullanımı, ailede kardiyomiyopati.', hedef: 'Sağlıklı yaşam tarzı; vasküler/koroner hastalık ve LV yapı bozukluğunu önleme.', tedavi: 'Uygun hastada vasküler hastalık/DM için ACEI veya ARB; statin.' },
    { ad: 'Evre B', s: 1, c: 'basic', ornek: 'Geçirilmiş Mİ; LVH ve düşük EF dahil yeniden şekillenme; asemptomatik kapak hastalığı.', hedef: 'Semptomları ve yeniden şekillenmenin ilerlemesini önleme.', tedavi: 'ACEI veya ARB, β-bloker; seçilmişte ICD, revaskülarizasyon ya da kapak cerrahisi.' },
    { ad: 'Evre C · HFpEF', s: 2, c: 'warn', ornek: 'Yapısal kalp hastalığı ve KY semptomları; EF korunmuş.', hedef: 'Semptom kontrolü, yaşam kalitesi, yatış ve ölümü önleme; eşlik eden hastalıkları belirle.', tedavi: 'Konjesyona diüretik; HT, AF, KAH, DM’de kılavuz.' },
    { ad: 'Evre C · HFrEF', s: 2, c: 'warn', ornek: 'Yapısal kalp hastalığı ve KY semptomları; EF düşük.', hedef: 'HFpEF hedeflerine hasta eğitimi eklenir.', tedavi: 'Rutin diüretik, ACEI veya ARB, β-bloker, aldosteron antagonisti; seçilmişte hidralazin/izosorbid dinitrat, dijital, CRT, ICD, revaskülarizasyon ya da kapak cerrahisi.' },
    { ad: 'Evre D', s: 3, c: 'crit', ornek: 'İstirahatte belirgin semptom, GDMT’ye karşın tekrarlayan yatış.', hedef: 'Semptom kontrolü, yaşam kalitesi, yeniden yatışı azaltma, yaşam sonu hedefleri.', tedavi: 'İleri bakım önlemleri, kalp nakli, kronik inotrop, geçici/kalıcı mekanik dolaşım desteği, deneysel cerrahi ya da ilaç, palyatif bakım ve hospis, ICD’nin devre dışı bırakılması.' }
  ];
  const EVRE_M = [
    '<b>Evre A.</b> Örnek: HT, aterosklerotik hastalık, DM, obezite, metabolik sendrom; kardiyotoksin kullanımı, ailede kardiyomiyopati. Hedef: sağlıklı yaşam tarzı; vasküler/koroner hastalık ve LV yapı bozukluğunu önleme. Tedavi: uygun hastada vasküler hastalık/DM için ACEI veya ARB; statin. [[K7 s. 752]]',
    '<b>Evre B.</b> Örnek: geçirilmiş Mİ; LVH ve düşük EF dahil yeniden şekillenme; asemptomatik kapak hastalığı. Hedef: semptomları ve yeniden şekillenmenin ilerlemesini önleme. Tedavi: ACEI veya ARB, β-bloker; seçilmişte ICD, revaskülarizasyon ya da kapak cerrahisi. [[K7 s. 752]]',
    '<b>Evre C · HFpEF.</b> Hedef: semptom kontrolü, yaşam kalitesi, yatış ve ölümü önleme; eşlik eden hastalıkları belirle. Tedavi: konjesyona diüretik; HT, AF, KAH, DM’de kılavuz. [[K7 s. 752]]',
    '<b>Evre C · HFrEF.</b> Hedeflere hasta eğitimi eklenir. Tedavi: rutin diüretik, ACEI veya ARB, β-bloker, aldosteron antagonisti; seçilmişte hidralazin/izosorbid dinitrat, dijital, CRT, ICD, revaskülarizasyon ya da kapak cerrahisi. [[K7 s. 752]]',
    '<b>Evre D.</b> Örnek: istirahatte belirgin semptom, GDMT’ye karşın tekrarlayan yatış. Hedef: semptom kontrolü, yaşam kalitesi, yeniden yatışı azaltma, yaşam sonu hedefleri. Seçenekler: ileri bakım önlemleri, kalp nakli, kronik inotrop, mekanik dolaşım desteği, palyatif bakım ve hospis, ICD’nin devre dışı bırakılması. [[K7 s. 752]]'
  ];
  const evreCiz = (S, k) => {
    const e = EVRE[k], dr = S.dar, ad = ['A', 'B', 'C', 'D'], cl = ['ok', 'basic', 'warn', 'crit'];
    const bw = dr ? 76 : 130, gap = dr ? 18 : 30, x0 = (S.w - (4 * bw + 3 * gap)) / 2, lh = LH(S);
    let s = '';
    const gx = (i) => x0 + i * (bw + gap);
    s += S.cizgi([[gx(0), 30], [gx(1) + bw, 30]], { renk: 'muted', w: 2 }) + S.t((gx(0) + gx(1) + bw) / 2, 20, 'KY riski altında', { a: 'middle', c: 'b k' });
    s += S.cizgi([[gx(2), 30], [gx(3) + bw, 30]], { renk: 'muted', w: 2 }) + S.t((gx(2) + gx(3) + bw) / 2, 20, 'Kalp yetersizliği', { a: 'middle', c: 'b k' });
    ad.forEach((z, i) => {
      const on = i === e.s;
      s += S.kutu(gx(i), 42, bw, 46, { yazi: 'Evre ' + z, renk: cl[i], dolgu: on ? cl[i] + '-soft' : 'paper', w: on ? 3.4 : 1.6, soluk: false });
      if (i < 3) s += S.ok([[gx(i) + bw + 3, 65], [gx(i + 1) - 3, 65]], { renk: 'muted' });
    });
    if (e.s === 2) s += S.rozet(gx(2) + bw / 2, 106, e.ad.slice(-5), { dolgu: 'warn-soft', renk: 'warn' });
    const tr = ['A→B: yapısal kalp hastalığı', 'B→C: KY semptomlarının gelişmesi', 'C→D: istirahatte dirençli semptomlar (GDMT’ye karşın)'];
    let y = e.s === 2 ? 130 : 112;
    s += S.t(8, y + 6, tr.flatMap((z) => wrap(z, dr ? 38 : 100)), { c: 'k m', lh });
    y += tr.flatMap((z) => wrap(z, dr ? 38 : 100)).length * lh + 18;
    const kolon = [['Örnek hasta', e.ornek], ['Hedefler', e.hedef], ['Tedavi', e.tedavi]].filter((z) => z[1]);
    if (dr) kolon.forEach(([b, tx]) => { const r = kw(S, 8, y, S.w - 16, tx, { baslik: b, renk: cl[e.s], dolgu: 'paper' }); s += r.s; y += r.h + 10; });
    else {
      const cw = (S.w - 16 - 2 * 10) / 3, hs = kolon.map(([b, tx], i) => kw(S, 8 + i * (cw + 10), y, cw, tx, { baslik: b }).h), h = Math.max(...hs);
      kolon.forEach(([b, tx], i) => { s += kw(S, 8 + i * (cw + 10), y, cw, tx, { baslik: b, renk: cl[e.s], dolgu: 'paper', hmin: h }).s; });
      y += h;
    }
    return { s, h: y + 10 };
  };
  VIZ.kl03d_evre = (el) => SEKIL.sahne(el, {
    vb: (dar) => { const S = SEKIL.yardim(dar); S.w = dar ? 360 : 640; return [S.w, Math.max(...EVRE.map((e, k) => evreCiz(S, k).h))]; },
    baslik: 'Kalp yetersizliği evreleri',
    secenek: { id: 'evre', ad: 'Evre', liste: EVRE.map((o, i) => ({ d: String(i), ad: o.ad })) },
    ciz: (S, t, p) => evreCiz(S, +p.evre).s,
    metin: (p) => EVRE_M[+p.evre]
  });

  /* ---------- 12. Diyastolik işlev ---------- */
  const dN = (x) => 5 + 0.002 * x * x, dB = (x) => 8 + 0.009 * x * x;
  VIZ.kl03d_diyastol = (el) => SEKIL.grafik(el, {
    vb: [640, 340], vbDar: [380, 400], baslik: 'Diyastolik dolum ve LVEDP',
    x: { min: 0, max: 100, ad: 'Diyastol sonu hacim (göreli)', adimlar: [0, 50, 100] }, y: { min: 0, max: 100, ad: 'LVEDP (göreli)', adimlar: [0, 50, 100] },
    param: [{ id: 'v', ad: 'Dolum hacmi', min: 20, max: 100, adim: 5, deger: 60, birim: '%' }],
    egriler: [{ f: dN, renk: 'ok', ad: 'Normal gevşeme', adYer: 0.4 }, { f: dB, renk: 'crit', ad: 'Diyastolik işlev bozukluğu', adYer: 0.42 }],
    noktalar: (p) => [{ x: p.v, y: dN(p.v), renk: 'ok' }, { x: p.v, y: dB(p.v), renk: 'crit' }],
    dikey: (p) => [{ x: p.v }],
    ek: (S, p, X, Y) => (p.v >= 80 ? S.rozet(Math.min(X(p.v), S.dar ? 300 : 560), Y(dB(p.v)) + 34, 'Konjesyon', { dolgu: 'crit-soft', renk: 'crit' }) : ''),
    okuma: (p) => `Dolum %${p.v}: normal gevşemede göreli LVEDP ≈ ${Math.round(dN(p.v))}, bozulmuş gevşemede ≈ ${Math.round(dB(p.v))}. Normal kalpte basınç az artar; kötü gevşeyen kalpte aynı hacim LVEDP’yi belirgin yükseltir, basınç sol atriyuma ve pulmoner damarlara iletilir, konjesyon oluşur. [[K7 s. 753]]`
  });

  /* ---------- 13. HKM: SAM ve LVOT ---------- */
  const HKM_AD = { h: ['yeterli', 'azalmış'], d: ['korunmuş', 'vazodilatasyon'], k: ['β-blokerle azaltılmış', 'artmış'] };
  VIZ.kl03d_hkm = (el) => {
    const temizle = SEKIL.sahne(el, {
      vb: [640, 330], vbDar: [360, 330], baslik: 'HKM: SAM ve LVOT', hareket: true, sure: 1.6,
      param: [
        { id: 'h', ad: 'Damar içi hacim', min: 0, max: 1, adim: 1, deger: 0 },
        { id: 'd', ad: 'Damar tonusu', min: 0, max: 1, adim: 1, deger: 0 },
        { id: 'k', ad: 'Kontraktilite', min: 0, max: 1, adim: 1, deger: 0 }
      ],
      ciz: (S, t, p) => {
        const pu = p.h + p.d + p.k, ph = (t % 1.6) / 1.6, ox = (S.w - 360) / 2;
        const dias = 100, norm = 75, sam = [75, 50, 24, 24][pu];
        let ang;
        if (ph < 0.15) ang = S.lerp(dias, norm, ph / 0.15);
        else if (ph < 0.45) ang = S.lerp(norm, sam, (ph - 0.15) / 0.3);
        else if (ph < 0.6) ang = S.lerp(sam, dias, (ph - 0.45) / 0.15);
        else ang = dias;
        const sis = ph < 0.6;
        const bx = 150, by = 104, len = 80, a = (ang * Math.PI) / 180, tx = bx + len * Math.cos(a), ty = by + len * Math.sin(a);
        const sy = (x) => (x < 225 ? 128 + ((x - 165) / 60) * 10 : 138 - ((x - 225) / 95) * 10);
        const gap = Math.max(0, ty - sy(tx));
        const c = !sis || pu === 0 ? 'ok' : pu === 1 ? 'warn' : 'crit';
        let s = `<g transform="translate(${S.f(ox)} 0)">`;
        s += S.kutu(40, 12, 150, 68, { dolgu: 'basic-soft', renk: 'line', r: 28 }) + S.t(115, 52, 'Sol atriyum', { a: 'middle', c: 'b k' });
        s += `<path d="M40 112 L40 205 Q60 262 130 266 Q215 262 250 200 L320 140 L165 128Z" style="fill:${S.renk('clin-soft')};opacity:.35;stroke:${S.renk('line')};stroke-width:1.5"/>`;
        s += S.t(112, 250, 'Sol ventrikül', { a: 'middle', c: 'b k' });
        s += S.cizgi([[165, 92], [320, 94], [320, 128], [225, 138], [165, 128]], { dolgu: 'basic-soft', renk: 'basic', w: 2.4 });
        s += S.t(238, 112, 'septum', { a: 'middle', c: 'b k', renk: 'basic' });
        s += S.cizgi([[110, 104], [92, 150]], { renk: 'clin', w: 4 });
        s += S.cizgi([[bx, by], [tx, ty]], { renk: 'accent', w: 6 }) + S.daire(bx, by, 5, { dolgu: 'accent' });
        s += S.t(30, 100, 'Mitral', { c: 'k m' });
        s += S.kutu(324, 96, 34, 32, { yazi: 'Ao', dolgu: 'paper', renk: 'basic', r: 6, yc: 'b k' });
        if (sis && gap > 0) s += S.ok([[tx + 18, sy(tx + 18) + 2], [tx + 18, Math.max(ty, sy(tx + 18) + 8)]], { renk: c, cift: true, w: 2.2 });
        s += S.t(300, 180, 'LVOT ' + (!sis ? '' : pu === 0 ? 'açık' : pu === 1 ? 'kısmen dar' : 'dar'), { a: 'middle', c: 'b', renk: c });
        s += S.t(200, 14, sis ? 'Sistol' : 'Diyastol', { c: 'b k', renk: 'muted' });
        if (pu >= 2 && sis) s += S.rozet(272, 52, 'geç sistolik üfürüm', { dolgu: 'crit-soft', renk: 'crit' });
        const gw = 120; s += S.kutu(230, 214, gw, 12, { dolgu: 'paper', renk: 'line', r: 6 }) + `<rect x="230" y="214" width="${S.f(gw * S.clamp(gap / 46, 0, 1))}" height="12" rx="6" style="fill:${S.renk(c)}"/>` + S.t(230, 244, 'LVOT açıklığı', { c: 'k m' });
        return s + '</g>';
      },
      metin: (p) => (p.h + p.d + p.k === 0
        ? 'Yeterli hacim, vazodilatasyondan kaçınma ve β-blokerle azaltılmış kontraktilite obstrüksiyonu en aza indirir. [[K7 s. 754]]'
        : 'Seçtiğiniz değişiklik ön yaprakçığın çıkış yoluna çekilmesini (SAM) artırır; obstrüksiyon ve geç sistolik üfürüm oluşur. [[K7 s. 753–754]]')
    });
    const adlar = () => ['h', 'd', 'k'].forEach((k) => {
      const inp = el.querySelector(`input[data-k="${k}"]`), b = el.querySelector(`[data-o="${k}"]`);
      if (inp && b) b.textContent = HKM_AD[k][+inp.value];
    });
    adlar();
    el.addEventListener('input', adlar);
    return temizle;
  };
})();
