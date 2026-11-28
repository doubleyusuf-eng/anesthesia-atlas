(function () {
  'use strict';
  const VIZ = window.VIZ;
  /* ---- ortak yardımcılar ---- */
  const wrap = (s, n) => { const o = []; let c = ''; s.split(' ').forEach((w) => { if ((c + ' ' + w).trim().length > n) { o.push(c); c = w; } else c = (c + ' ' + w).trim(); }); if (c) o.push(c); return o; };
  const sc = (s) => s.replace(/\s*\[\[[^\]]*\]\]/g, '');
  const ell = (cx, cy, rx, ry, n = 40) => { const p = []; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2; p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } return p; };
  const cosI = (pts, u) => { for (let i = 0; i < pts.length - 1; i++) { if (u <= pts[i + 1][0] || i === pts.length - 2) { const k = Math.max(0, Math.min(1, (u - pts[i][0]) / (pts[i + 1][0] - pts[i][0]))); const m = (1 - Math.cos(k * Math.PI)) / 2; return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * m; } } return pts[pts.length - 1][1]; };
  const virg = (v, n = 1) => (+v).toFixed(n).replace('.', ',');

  /* ============ 1. Kapak alanı ============ */
  VIZ.kl03f_asalan = (el) => SEKIL.sahne(el, {
    vb: [640, 340], vbDar: [380, 560], hareket: true, sure: 6, baslik: 'Aort kapak alanı ve sol ventrikül',
    param: [{ id: 'a', ad: 'Aort kapak alanı', min: 0.5, max: 3.5, adim: 0.1, deger: 3.0, birim: 'cm²' }],
    ciz: (S, t, p) => {
      const a = p.a, dar = S.dar, ox = dar ? 190 : 150, oy = dar ? 215 : 235;
      const th = 6 + (20 * (3.5 - a)) / 3, cx = ox + 35, yv = oy - 95, top = oy - 165;
      let s = S.cizgi(ell(ox, oy, 60 + th, 72 + th), { dolgu: 'clin', renk: 'clin', w: 2 });
      s += S.cizgi(ell(ox, oy, 60, 72), { dolgu: 'clin-soft', renk: 'clin', w: 1.5 });
      s += S.kutu(ox + 15, top, 40, oy - 62 - top, { dolgu: 'clin-soft', renk: 'clin-soft', r: 0, w: 0.2 });
      s += S.cizgi([[ox + 15, yv + 8], [ox + 15, top]], { renk: 'clin', w: 5 }) + S.cizgi([[ox + 55, yv + 8], [ox + 55, top]], { renk: 'clin', w: 5 });
      const g = 3 + (33 * (a - 0.5)) / 3, lw = a <= 1 ? 8 : 4;
      s += S.cizgi([[ox + 15, yv], [cx - g / 2, yv - 16]], { renk: 'ink', w: lw }) + S.cizgi([[ox + 55, yv], [cx + g / 2, yv - 16]], { renk: 'ink', w: lw });
      if (a <= 1) { [[ox + 19, yv - 4], [ox + 25, yv - 9], [ox + 51, yv - 4], [ox + 45, yv - 9]].forEach((q) => { s += S.daire(q[0], q[1], 3, { dolgu: 'muted', renk: 'muted', w: 1 }); }); }
      const amp = (3.5 - a) * 2.5, jet = [[cx, oy + 10], [cx, yv + 8]];
      for (let k = 0; k <= 8; k++) jet.push([cx + amp * Math.sin(k * 1.7), yv - 8 - (k * (yv - 8 - (top + 5))) / 8]);
      s += S.cizgi(jet, { renk: 'accent', w: 2 + (6 * (a - 0.5)) / 3, soluk: true });
      s += S.akis(jet, t, { renk: 'accent', n: 5, hiz: 0.25 + 0.25 * (3.5 - a), r: 2.6 + (2 * (a - 0.5)) / 3 });
      s += S.t(ox - 12, oy + 22, ['Sol ventrikül', 'LVEDV normal'], { a: 'middle', c: 'b k' });
      s += S.t(ox + 62, yv + 4, 'Aort kapağı', { c: 'b k' }) + S.t(ox + 62, top + 14, 'Aorta', { c: 'm k' });
      const bx0 = dar ? 30 : 345, bx1 = dar ? 350 : 615, by = dar ? 478 : 232, X = (v) => bx0 + ((v - 0.5) / 3) * (bx1 - bx0);
      const rx = dar ? 190 : 480, ry = dar ? 335 : 44; let ri = 0;
      const roz = (txt, o) => { s += S.rozet(rx, ry + 34 * ri, txt, o); ri++; };
      if (a >= 2.5) roz('Normal kapak', { dolgu: 'ok-soft', renk: 'ok' });
      else { roz('Duvar kalınlığı ↑', { dolgu: 'clin-soft', renk: 'clin' }); roz('Konsantrik hipertrofi', { dolgu: 'clin-soft', renk: 'clin' }); }
      if (a <= 0.7) { roz('Gradyan ≈ 50 mm Hg', { dolgu: 'crit-soft', renk: 'crit' }); roz('Efor: debi ↑ yok', { dolgu: 'crit-soft', renk: 'crit' }); }
      s += S.kutu(X(0.5), by, X(0.7) - X(0.5), 26, { dolgu: 'crit-soft', renk: 'crit', r: 2, w: 1 });
      s += S.kutu(X(0.7), by, X(2.5) - X(0.7), 26, { dolgu: 'warn-soft', renk: 'warn', r: 2, w: 1, yazi: 'Darlık', yc: 'b k' });
      s += S.kutu(X(2.5), by, X(3.5) - X(2.5), 26, { dolgu: 'ok-soft', renk: 'ok', r: 2, w: 1, yazi: 'Normal', yc: 'b k' });
      s += S.t(bx0, by + 46, 'Kritik 0,5–0,7', { c: 'k', renk: 'crit' }) + S.t(X(2.5), by + 46, '2,5', { a: 'middle', c: 'k m' }) + S.t(bx1, by + 46, '3,5 cm²', { a: 'end', c: 'k m' });
      const mx = Math.max(bx0 + 30, Math.min(bx1 - 30, X(a)));
      s += S.cizgi([[X(a) - 7, by - 9], [X(a) + 7, by - 9], [X(a), by + 1]], { dolgu: 'ink', renk: 'ink', w: 1 }) + S.t(mx, by - 16, virg(a) + ' cm²', { a: 'middle', c: 'b' });
      s += S.t(bx0, by - 40, 'Kapak alanı kategorisi', { c: 'b k m' });
      return s;
    },
    metin: (p) => p.a >= 2.5 ? 'Normal kapak alanı 2,5–3,5 cm². [[K7 s. 768]]'
      : p.a > 0.7 ? 'Darlık yavaş geliştiği için konsantrik hipertrofi gereken basınç gradyanını üretir, duvar gerimini azaltır ve atım hacmini bir süre korur. [[K7 s. 768]] Diyastol sonu basınç erken yükselir; diyastol sonu hacim geç döneme kadar normaldir. [[K7 s. 768]]'
        : 'Kritik darlık: 0,5–0,7 cm². İstirahatte normal debide gradyan ≈ 50 mm Hg; eforla debi artmaz, gradyanın artması atım hacmini anlamlı artırmaz. [[K7 s. 768]]'
  });

  /* ============ 2. Ameliyatta olay ============ */
  const AO = [
    { d: 'af', ad: 'Hızlı AF', olay: 'Hızlı ventrikül yanıtlı atriyal fibrilasyon', mek: 'Zamanında atriyal sistol kaybı + taşikardi: kompliyansı azalmış ventrikülün dolumu ciddi bozulur. [[K7 s. 768–769]]', yan: 'Hemen kardiyoversiyon. [[K7 s. 769]]', k: 1 },
    { d: 'br', ad: 'Bradikardi', olay: 'Bradikardi (< 50/dk)', mek: 'Atım hacmi sabit gibi davranır; debi kalp hızına bağımlıdır. [[K7 s. 769]]', yan: 'Kötü tolere edilir; hedef 60–90/dk. [[K7 s. 769]]', k: 1 },
    { d: 'hp', ad: 'İndüksiyon hipotansiyonu', olay: 'İndüksiyon sonrası hipotansiyon', mek: 'Genel anesteziklerin çoğu vazodilatasyon ve hipotansiyon yapar; talep–sunum dengesi pamuk ipliğinde, hafif hipotansiyon bile kötü tolere edilir. [[K7 s. 770]]', yan: 'Vazokonstriktör: vazopressin, fenilefrin, norepinefrin. Volatil konsantrasyonunu denetle. [[K7 s. 770]]', k: 1 },
    { d: 'ta', ad: 'Taşikardi / hipertansiyon', olay: 'Belirgin taşikardi ya da ağır hipertansiyon', mek: 'İskemi başlatabilir. [[K7 s. 770]]', yan: 'Hemen anesteziyi derinleştir ya da β-bloker ver. Orta hipertansiyon çoğunlukla tolere edilir. [[K7 s. 770]]', k: 1 },
    { d: 'sv', ad: 'Hemodinamik bozan SVT', olay: 'Hemodinamiyi bozan SVT', mek: 'Taşikardi dolum süresini kısaltır; normal zamanlı atriyal katkı da kaybolabilir. [[K7 s. 769]]', yan: 'Hemen senkronize kardiyoversiyon. [[K7 s. 770]]', k: 1 },
    { d: 've', ad: 'Ventriküler ektopi', olay: 'Sık ventriküler ektopi', mek: 'Çoğu zaman iskemiyi yansıtır, hemodinamik olarak kötü tolere edilir. [[K7 s. 770]]', yan: 'Tedavi et; iskemiyi ara (bazal ST–T anormallikleri EKG’yi güçleştirir, TEE yararlı). [[K7 s. 769–770]]', k: 0 },
    { d: 'sp', ad: 'Spinal / epidural plan', olay: 'Spinal ya da epidural plan (hafif–orta darlık)', mek: 'Ön yük ve/veya ard yük düşüşüyle hipotansiyon kolay gelişir. [[K7 s. 770]]', yan: 'Çok dikkatli; vazokonstriktör hazır. Epidural tek doz spinalden yeğlenebilir (yavaş başlangıç); kuramsal olarak sürekli spinal kateter. [[K7 s. 770]]', k: 0 }
  ];
  VIZ.kl03f_asolay = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 480], baslik: 'Aort darlığında ameliyatta olay, mekanizma ve yanıt',
    secenek: { id: 'olay', ad: 'Olay', liste: AO.map((o) => ({ d: o.d, ad: o.ad })) },
    ciz: (S, t, p) => {
      const o = AO.find((z) => z.d === p.olay), dar = S.dar; let s = '';
      const hed = ['Sinüs ritmi', 'KH 60–90/dk', 'SVR korunur', 'Hacim korunur'], wd = (x) => x.length * 7.6 + 16;
      s += S.t(S.w / 2, 14, 'Hedefler (aort darlığı)', { a: 'middle', c: 'b k m' });
      const rows = dar ? [hed.slice(0, 2), hed.slice(2)] : [hed];
      rows.forEach((r, ri) => { const tot = r.reduce((q, x) => q + wd(x), 0) + 10 * (r.length - 1); let x = (S.w - tot) / 2; r.forEach((h) => { s += S.rozet(x + wd(h) / 2, 38 + 32 * ri, h, { dolgu: 'ok-soft', renk: 'ok' }); x += wd(h) + 10; }); });
      const acil = o.k === 1, cn = dar ? 46 : 26, lh = 16;
      const L = [wrap(o.olay, dar ? 38 : 22), wrap(sc(o.mek), cn), wrap(sc(o.yan), cn)];
      const stl = [{ dolgu: 'basic-soft', renk: 'basic', yc: 'b k' }, { dolgu: 'clin-soft', renk: 'clin', yc: 'k' }, acil ? { dolgu: 'crit-soft', renk: 'crit', yc: 'k', w: 2.4 } : { dolgu: 'warn-soft', renk: 'warn', yc: 'k', w: 2.4 }];
      const bas = ['Olay', 'Ne bozulur?', 'Yanıt'];
      if (!dar) {
        const hh = Math.max(...L.map((l) => l.length)) * lh + 28, y0 = 96;
        [20, 227, 434].forEach((x, i) => {
          s += S.t(x + 2, y0 - 10, bas[i], { c: 'b k m' }) + S.kutu(x, y0, 185, hh, { ...stl[i], yazi: L[i], lh });
          if (i < 2) s += S.ok([[x + 188, y0 + hh / 2], [x + 221, y0 + hh / 2]], { renk: 'ink', w: 2.2 });
        });
        s += S.rozet(90, y0 + hh + 34, 'Hemen müdahale', { dolgu: 'crit-soft', renk: 'crit' }) + S.rozet(250, y0 + hh + 34, 'Dikkat / önle', { dolgu: 'warn-soft', renk: 'warn' });
      } else {
        let y = 104;
        L.forEach((l, i) => {
          const hh = l.length * lh + 24;
          s += S.t(360, y - 8, bas[i], { a: 'end', c: 'b k m' }) + S.kutu(20, y, 340, hh, { ...stl[i], yazi: l, lh });
          if (i < 2) s += S.ok([[40, y + hh + 2], [40, y + hh + 30]], { renk: 'ink', w: 2.2 });
          y += hh + 34;
        });
        s += S.rozet(95, y - 6, 'Hemen müdahale', { dolgu: 'crit-soft', renk: 'crit' }) + S.rozet(270, y - 6, 'Dikkat / önle', { dolgu: 'warn-soft', renk: 'warn' });
      }
      return s;
    },
    metin: (p) => { const o = AO.find((z) => z.d === p.olay); return `<b>${o.olay}.</b> ${o.yan}`; }
  });

  /* ============ 3. Aort yetersizliği: geri akım hacmi ============ */
  VIZ.kl03f_arhacim = (el) => SEKIL.sahne(el, {
    vb: [640, 340], vbDar: [380, 640], hareket: true, sure: 2, baslik: 'Aort yetersizliğinde kronik ve akut geri akım',
    secenek: { id: 'tip', ad: 'Tür', liste: [{ d: 'kr', ad: 'Kronik' }, { d: 'ak', ad: 'Akut' }] },
    param: [{ id: 'rf', ad: 'Regürjitan hacim (atım hacminin %’si)', min: 0, max: 80, adim: 5, deger: 30, birim: '%' }],
    ciz: (S, t, p) => {
      const kr = p.tip === 'kr', rf = p.rf, dar = S.dar, ox = dar ? 130 : 150, oy = dar ? 215 : 205;
      const u = t >= 2 ? 0.7 : (t / 2) % 1, sis = u < 0.4, k = sis ? 0.9 : 1;
      const rx = kr ? 52 + 0.45 * rf : 52, ry = kr ? 62 + 0.4 * rf : 62, yv = oy - ry - 8, cx = ox + 35;
      let s = S.cizgi(ell(ox, oy, (rx + 14) * 1, ry + 14), { dolgu: 'clin', renk: 'clin', w: 2 });
      s += S.cizgi(ell(ox, oy, rx * k, ry * k), { dolgu: 'clin-soft', renk: 'clin', w: 1.5 });
      s += S.kutu(ox + 15, yv - 62, 40, oy - ry * 0.5 - (yv - 62), { dolgu: 'clin-soft', renk: 'clin-soft', r: 0, w: 0.2 });
      s += S.cizgi([[ox + 15, yv + 6], [ox + 15, yv - 62]], { renk: 'clin', w: 5 }) + S.cizgi([[ox + 55, yv + 6], [ox + 55, yv - 62]], { renk: 'clin', w: 5 });
      const g = sis ? 32 : 3 + 0.15 * rf;
      s += S.cizgi([[ox + 15, yv], [cx - g / 2, yv - 14]], { renk: 'ink', w: 4 }) + S.cizgi([[ox + 55, yv], [cx + g / 2, yv - 14]], { renk: 'ink', w: 4 });
      if (sis) s += S.ok([[cx, yv + 28], [cx, yv - 48]], { renk: 'accent', w: 5 });
      else if (rf > 0) s += S.ok([[cx, yv - 48], [cx, oy + 8]], { renk: 'crit', w: 2 + rf * 0.12 });
      if (!kr && !sis && rf > 0) s += S.ok([[ox - 30, oy - 30], [Math.max(36, ox - 85), oy - 80]], { renk: 'crit', w: 2 + rf * 0.06 });
      if (!kr) s += S.t(Math.max(6, ox - 130), oy - 92, ['Pulmoner', 'venöz konjesyon'], { c: 'b k', renk: 'crit' });
      s += S.t(ox - 8, oy + 8, ['Sol ventrikül', kr ? 'büyük boşluk' : 'normal boyut'], { a: 'middle', c: 'b k' });
      s += S.t(ox + 62, yv - 40, 'Aorta', { c: 'm k' });
      s += S.rozet(dar ? 300 : 70, 24, sis ? 'Sistol' : 'Diyastol', { dolgu: sis ? 'accent-soft' : 'crit-soft', renk: sis ? 'accent' : 'crit' });
      const px = dar ? 20 : 335, W = dar ? 340 : 290, P = dar ? 345 : 22, rcx = px + W / 2;
      s += S.t(px, P, 'Total atım hacmi içindeki pay', { c: 'b k' });
      const we = (W * (100 - rf)) / 100, wr = (W * rf) / 100;
      s += S.kutu(px, P + 10, we, 30, { dolgu: 'ok-soft', renk: 'ok', r: 3, yazi: we > 40 ? (100 - rf) + '%' : '', yc: 'b k' });
      if (rf > 0) s += S.kutu(px + we, P + 10, wr, 30, { dolgu: 'crit-soft', renk: 'crit', r: 3, yazi: wr > 30 ? rf + '%' : '', yc: 'b k' });
      s += S.kutu(px, P + 52, 12, 12, { dolgu: 'ok-soft', renk: 'ok', r: 2 }) + S.t(px + 19, P + 63, 'Efektif ileri atım', { c: 'k' });
      s += S.kutu(px, P + 72, 12, 12, { dolgu: 'crit-soft', renk: 'crit', r: 2 }) + S.t(px + 19, P + 83, 'Regürjitan hacim', { c: 'k' });
      if (kr) {
        s += S.rozet(rcx, P + 118, 'LVEDP normal / hafif ↑', { dolgu: 'ok-soft', renk: 'ok' });
        s += S.t(px, P + 160, 'Belirtiler (kronik)', { c: 'b k' });
        const q = (v) => px + (v / 80) * W;
        s += S.kutu(q(0), P + 176, q(40) - q(0), 26, { dolgu: 'ok-soft', renk: 'ok', r: 2, w: 1, yazi: 'Yok / az', yc: 'b k' });
        s += S.kutu(q(40), P + 176, q(60) - q(40), 26, { dolgu: 'warn-soft', renk: 'warn', r: 2, w: 1, yazi: 'Ara', yc: 'b k' });
        s += S.kutu(q(60), P + 176, q(80) - q(60), 26, { dolgu: 'crit-soft', renk: 'crit', r: 2, w: 1, yazi: 'Ağır', yc: 'b k' });
        s += S.cizgi([[q(rf) - 7, P + 165], [q(rf) + 7, P + 165], [q(rf), P + 175]], { dolgu: 'ink', renk: 'ink', w: 1 });
        s += S.t(q(40), P + 218, '%40', { a: 'middle', c: 'k m' }) + S.t(q(60), P + 218, '%60', { a: 'middle', c: 'k m' });
      } else {
        s += S.rozet(rcx, P + 118, 'LVEDP ani ↑', { dolgu: 'crit-soft', renk: 'crit' });
        s += S.rozet(rcx, P + 150, 'Pulmoner venöz konjesyon', { dolgu: 'crit-soft', renk: 'crit' });
        s += S.rozet(rcx, P + 182, 'Ani pulmoner ödem + hipotansiyon', { dolgu: 'crit-soft', renk: 'crit' });
      }
      s += dar ? S.t(20, 595, wrap('Bradikardi (uzun diyastol) ve diyastolik arter basıncı artışı geri akımı artırır.', 46), { c: 'k m' }) : S.t(20, 322, 'Bradikardi (uzun diyastol) ve diyastolik arter basıncı artışı geri akımı artırır.', { c: 'k m' });
      return s;
    },
    metin: (p) => p.tip === 'kr'
      ? 'Her regürjitan hacim artışını diyastol sonu hacim artışı karşılar; efektif atım hacmi korunur. Kompliyans başlangıçta arttığı için LVEDP normal ya da hafif yüksektir. [[K7 s. 771]] Regürjitan hacim atım hacminin %40’ının altındayken belirti yok/az, %60’ı aşınca ağırdır. [[K7 s. 772]]'
      : 'Normal boyuttaki ventrikül büyük regürjitan hacmi alamaz; efektif atım hacmi hızla düşer, LVEDP’nin ani yükselişi akut pulmoner venöz konjesyon yapar. Tablo: ani pulmoner ödem ve hipotansiyon. [[K7 s. 772]]'
  });

  /* ============ 4. Arter basınç dalgası ============ */
  const WV = {
    n: [[0, 0.4], [0.1, 0.7], [0.22, 0.74], [0.36, 0.6], [0.4, 0.54], [0.44, 0.58], [0.6, 0.5], [1, 0.4]],
    ay: [[0, 0.12], [0.08, 0.92], [0.16, 0.96], [0.32, 0.7], [0.4, 0.55], [0.6, 0.3], [1, 0.12]],
    bis: [[0, 0.15], [0.08, 0.85], [0.14, 0.7], [0.22, 0.88], [0.34, 0.66], [0.4, 0.5], [0.6, 0.3], [1, 0.15]]
  };
  VIZ.kl03f_arbasinc = (el) => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [380, 390], baslik: 'Arter basınç dalgası ve aortada diyastolik geri akım',
    secenek: { id: 'dalga', ad: 'Dalga', liste: [{ d: 'n', ad: 'Normal' }, { d: 'ay', ad: 'Aort yetersizliği' }, { d: 'bis', ad: 'Pulsus bisferiens' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, w = p.dalga, px0 = dar ? 40 : 60, px1 = dar ? 360 : 620, bw = (px1 - px0) / 2, Y = (v) => 185 - 150 * v;
      let s = S.ok([[px0 - 6, 185], [px1, 185]], { renk: 'muted', w: 1.5 }) + S.cizgi([[px0 - 6, 185], [px0 - 6, 28]], { renk: 'muted', w: 1.5 });
      s += S.t(dar ? 16 : 24, 108, 'Arter basıncı', { a: 'middle', c: 'k m', r: -90 }) + S.t(px1, 202, 'Zaman', { a: 'end', c: 'k m' });
      const pts = []; for (let b = 0; b < 2; b++) for (let i = 0; i <= 60; i++) { const u = i / 60; pts.push([px0 + b * bw + u * bw, Y(cosI(WV[w], u))]); }
      if (w !== 'n') s += S.cizgi([[px0, Y(0.96)], [px1, Y(0.96)]], { renk: 'muted', w: 1, kesik: true, soluk: true }) + S.cizgi([[px0, Y(0.12)], [px1, Y(0.12)]], { renk: 'muted', w: 1, kesik: true, soluk: true });
      s += S.cizgi(pts, { renk: w === 'n' ? 'accent' : 'crit', w: 3 });
      if (w === 'ay') {
        s += S.ok([[px1 - 8, Y(0.96)], [px1 - 8, Y(0.12)]], { renk: 'ink', w: 2, cift: true });
        if (!dar) s += S.t(px1 - 18, 90, 'Geniş nabız basıncı', { a: 'end', c: 'b k' }) + S.t(px0 + 4, 179, 'Düşük diyastolik basınç, düşük SVR', { c: 'k' });
        else s += S.t(20, 224, 'Geniş nabız basıncı (çift başlı ok)', { c: 'b k' }) + S.t(20, 242, 'Düşük diyastolik basınç, düşük SVR', { c: 'b k' });
      } else if (w === 'bis') {
        s += S.ok([[px1 - 8, Y(0.88)], [px1 - 8, Y(0.15)]], { renk: 'ink', w: 2, cift: true });
        if (!dar) s += S.t(px1 - 18, 56, ['Büyük atım hacminin', 'hızlı atılması'], { a: 'end', c: 'b k' });
        else s += S.t(20, 224, 'İki tepe: büyük atım hacminin hızlı atılması', { c: 'b k' });
      }
      const py = dar ? 296 : 252, x0 = dar ? 70 : 120, x1 = dar ? 365 : 615, L = x1 - x0, lx = dar ? 8 : 14, lw = dar ? 52 : 92;
      s += S.kutu(lx, py, lw, 36, { dolgu: 'clin-soft', renk: 'clin', yazi: dar ? 'LV' : 'Sol ventrikül', yc: 'b k', r: 6 });
      s += S.kutu(x0, py, L, 36, { dolgu: 'basic-soft', renk: 'basic', r: 14, w: 1.6 });
      s += S.cizgi([[x0 + 0.25 * L, py + 3], [x0 + 0.25 * L, py + 33]], { renk: 'basic', w: 1, kesik: true }) + S.cizgi([[x0 + 0.45 * L, py + 3], [x0 + 0.45 * L, py + 33]], { renk: 'basic', w: 1, kesik: true });
      s += S.cizgi([[x0, py], [x0 + 8, py + 10]], { renk: 'ink', w: 3 }) + S.cizgi([[x0, py + 36], [x0 + 8, py + 26]], { renk: 'ink', w: 3 });
      s += S.t(x0 + 0.125 * L, py - 8, 'Asendan', { a: 'middle', c: 'k m' }) + S.t(x0 + 0.35 * L, py - 8, 'Arkus', { a: 'middle', c: 'k m' }) + S.t(x0 + 0.72 * L, py - 8, 'İnen aorta', { a: 'middle', c: 'k m' });
      if (w !== 'n') {
        const R = x0 + (w === 'ay' ? 0.45 : 0.9) * L;
        s += S.ok([[R, py + 12], [x0 + 12, py + 12]], { renk: 'crit', w: 3 }) + S.ok([[R - 0.12 * L, py + 25], [x0 + 12, py + 25]], { renk: 'crit', w: 3 });
        s += dar ? S.t(20, py + 58, wrap('Ağırlaştıkça diyastolik ters akım daha distalde saptanır.', 46), { c: 'k' }) : S.t(20, py + 62, 'Ağırlaştıkça diyastolik ters akım daha distalde saptanır.', { c: 'k' });
      }
      return s;
    },
    metin: (p) => p.dalga === 'n' ? 'Karşılaştırma için normal arter dalgası.'
      : p.dalga === 'ay' ? 'Aort yetersizliğinde nabız basıncı tipik olarak çok geniştir. [[K7 s. 773]] Akut formda mitral kapağın erken kapanması nedeniyle kama basıncı LVEDP’yi olduğundan yüksek gösterebilir. [[K7 s. 773]]'
        : 'Orta–ağır yetersizlikte görülebilir; büyük atım hacminin hızlı atılmasına bağlanır. [[K7 s. 773]] Renkli akım Doppler TEE şiddeti ölçer ve tedaviyi yönlendirir. [[K7 s. 773]]'
  });

  /* ============ 5. Triküspit yetersizliği zinciri ============ */
  const CV = {
    n: [[0, 0.3], [0.1, 0.72], [0.2, 0.4], [0.27, 0.5], [0.38, 0.2], [0.58, 0.62], [0.76, 0.22], [1, 0.3]],
    ty: [[0, 0.35], [0.1, 0.5], [0.3, 0.58], [0.5, 0.92], [0.68, 0.9], [0.8, 0.3], [1, 0.35]]
  };
  const TRA = [
    ['Sol ventrikül yetersizliği', 'Kronik sol ventrikül yetersizliği pulmoner damar basınçlarını sürekli artırır. [[K7 s. 774]]'],
    ['Sağ ventrikül genişler', 'Süreğen ard yük ince duvarlı sağ ventrikülü giderek genişletir. Genişleyen sağ ventrikül küreselleşir, apekse uzanır ve septumu düzleştirir; sol kalp işlevi bozulabilir. [[K7 s. 775]]'],
    ['Anulus genişler, kapak kaçırır', 'Anulusun aşırı genişlemesi yetersizlik yapar; diyastol sonu hacim artışı efektif ileri akımı korur. [[K7 s. 775]] Diğer nedenler: infektif endokardit, romatizmal ateş, karsinoid, göğüs travması, Ebstein anomalisi. [[K7 s. 774]]'],
    ['Ani ard yük artışı', 'Pulmoner arter basıncının akut artışı geri akımı artırır ve CVP’yi yükseltir; ani ard yük artışı sağ ventrikül çıkışını ve sol ventrikül ön yükünü düşürerek hipotansiyon başlatabilir. [[K7 s. 775]] Hipoksi, asidoz, PEEP ve yüksek ortalama hava yolu basıncından kaçınılır. [[K7 s. 775–776]]'],
    ['Santral venöz basınç dalgası', 'RA ve vena kava kompliyan olduğundan ortalama basınç genellikle yalnız hafif yükselir. [[K7 s. 775]] x inişi kaybolur, belirgin cv dalgası görülür; yükselen CVP kötüleşen sağ ventrikül disfonksiyonunu gösterir. Termodilüsyon debisi yalancı yüksektir. [[K7 s. 776]]'],
    ['Karaciğer ve şant', 'Kronik venöz hipertansiyon karaciğerde pasif konjesyon ve ilerleyici disfonksiyon yapar; rejyonal teknikten önce koagülopati dışlanır. [[K7 s. 775–776]] Ağır sağ ventrikül yetersizliğinde açık foramen ovaleden sağdan sola şant belirgin hipoksemi yapabilir. [[K7 s. 775]]']
  ];
  VIZ.kl03f_trzincir = (el) => SEKIL.adim(el, {
    vb: [640, 340], vbDar: [380, 620], baslik: 'Sol kalp yetersizliğinden triküspit yetersizliğine ve santral venöz basınca',
    adimlar: TRA.map((a) => ({ ad: a[0], metin: a[1] })),
    ortak: (S, i) => {
      const st = i + 1, dar = S.dar;
      const ch = (cx, cy, rx, ry, lab, hi) => S.cizgi(ell(cx, cy, rx, ry), { dolgu: hi ? hi + '-soft' : 'paper', renk: hi || 'muted', w: 2.2 }) + S.t(cx, cy + 5, lab, { a: 'middle', c: 'b' });
      const pv = st === 1 ? 'clin' : st === 4 ? 'crit' : 'muted';
      let s = '';
      s += S.cizgi([[190, 166], [190, 45], [300, 45]], { renk: pv, w: st === 1 || st === 4 ? 6 : 4 });
      s += S.cizgi([[336, 63], [336, 98], [321, 98]], { renk: pv, w: st === 4 ? 2 : (st === 1 ? 6 : 4), kesik: st === 4 });
      s += S.kutu(300, 27, 72, 36, { yazi: 'Akciğer', yc: 'b k', dolgu: st === 1 ? 'clin-soft' : st === 4 ? 'crit-soft' : 'paper', renk: pv, r: 8 });
      s += S.t(198, 36, 'Pulmoner arter', { c: 'k m', a: 'start' });
      if (!dar) s += S.t(344, 84, 'Pulmoner venler', { c: 'k m' });
      s += S.cizgi([[150, 20], [150, 64]], { renk: 'muted', w: 4 }) + S.t(158, 24, 'Vena kava', { c: 'k m' });
      s += S.cizgi([[40, 290], [40, 100], [88, 100]], { renk: 'muted', w: 4 });
      s += S.kutu(10, 290, 100, 36, { yazi: 'Karaciğer', yc: 'b k', dolgu: st === 6 ? 'warn-soft' : 'paper', renk: st === 6 ? 'warn' : 'muted', r: 8, w: st === 6 ? 2.4 : 1.6 });
      const rv = st >= 2 ? [160, 215, 64, 62] : [160, 215, 52, 52];
      s += ch(285, 100, 36, 32, 'LA') + ch(130, 100, 42, 36, 'RA', st === 5 ? 'warn' : null);
      s += ch(rv[0], rv[1], rv[2], rv[3], 'RV', st >= 2 && st <= 4 ? 'warn' : null) + ch(282, 215, 55, 62, 'LV', st === 1 ? 'clin' : null);
      s += S.cizgi(st >= 2 ? [[224, 158], [224, 215], [224, 272]] : [[222, 158], [214, 215], [222, 272]], { renk: 'ink', w: 3 });
      const an = st >= 3 ? [98, 176] : [112, 168];
      s += S.cizgi([[an[0], 150], [an[1], 150]], { renk: st >= 3 ? 'crit' : 'ink', w: st >= 3 ? 5 : 3 }) + S.t(92, 154, 'Triküspit', { a: 'end', c: 'k m' });
      if (st === 2) s += S.t(160, 292, 'septum düzleşir', { a: 'middle', c: 'k', renk: 'warn' });
      if (st === 3) s += S.ok([[135, 196], [135, 126]], { renk: 'crit', w: 5 });
      if (st === 6) s += S.ok([[174, 112], [247, 112]], { renk: 'crit', w: 3.5 });
      const zx = dar ? 10 : 385, zy = dar ? 345 : 0, rc = dar ? 190 : 500;
      if (st === 4) {
        s += S.rozet(rc, zy + (dar ? 16 : 58), 'Hipoksi, asidoz, PEEP', { dolgu: 'crit-soft', renk: 'crit' });
        s += S.rozet(rc, zy + (dar ? 48 : 112), 'Sistemik hipotansiyon', { dolgu: 'crit-soft', renk: 'crit' });
        if (!dar) s += S.ok([[416, 58], [378, 50]], { renk: 'crit', w: 2.5 }) + S.ok([[412, 112], [330, 112]], { renk: 'crit', w: 2.5 });
      }
      if (st === 6) s += S.rozet(rc, zy + (dar ? 16 : 140), 'Sağ→sol şant · Hipoksemi', { dolgu: 'crit-soft', renk: 'crit' });
      const wx = zx, wy = dar ? zy + 70 : 175, ww = dar ? 360 : 235, wh = dar ? 200 : 160;
      s += S.kutu(wx, wy, ww, wh, { dolgu: 'paper', renk: st === 5 ? 'accent' : 'line', soluk: st !== 5, r: 8, w: st === 5 ? 2 : 1.4 });
      s += S.t(wx + 10, wy + 18, 'Santral venöz basınç' + (st === 5 ? '' : ' (5. adım)'), { c: 'b k', renk: 'ink' });
      if (st === 5) {
        const ph = dar ? 62 : 38, a1 = wy + 52, a2 = a1 + ph + 40, x0 = wx + 12, wd = ww - 24;
        const yy = (b, v) => b + ph * (1 - (v - 0.1) / 0.85), xx = (u) => x0 + u * wd;
        [[a1, CV.n, 'Normal'], [a2, CV.ty, 'Triküspit yetersizliği']].forEach(([b, pts, lab], k) => {
          s += S.t(wx + 10, b - 8, lab, { c: 'b k', renk: k ? 'crit' : 'ink' });
          const q = []; for (let j = 0; j <= 60; j++) q.push([xx(j / 60), yy(b, cosI(pts, j / 60))]);
          s += S.cizgi(q, { renk: k ? 'crit' : 'accent', w: 2.6 });
        });
        const lb = (b, u, v, tx, dy) => S.t(xx(u), yy(b, v) + dy, tx, { a: 'middle', c: 'b k' });
        s += lb(a1, 0.1, 0.72, 'a', -5) + lb(a1, 0.27, 0.5, 'c', -5) + lb(a1, 0.38, 0.2, 'x', 14) + lb(a1, 0.58, 0.62, 'v', -5) + lb(a1, 0.76, 0.22, 'y', 14);
        s += S.t(xx(0.5), yy(a2, 0.92) - 5, 'cv dalgası', { a: 'middle', c: 'b k', renk: 'crit' }) + S.t(xx(0.8), yy(a2, 0.3) + 14, 'y korunur', { a: 'middle', c: 'k' }) + S.t(xx(0.17), yy(a2, 0.5) + 14, 'x yok', { a: 'middle', c: 'k', renk: 'crit' });
      }
      return s;
    }
  });

  /* ============ 6. Endokardit profilaksisi ============ */
  const EG = ['En yüksek risk grubunda değil', 'Protez kapak ya da kalpte protez materyali', 'Endokardit öyküsü', 'Onarılmamış ya da kısmen onarılmış konjenital kalp hastalığı', 'Onarım sonrası rezidüel defekt', 'Tam onarımdan sonraki ilk 6 ay (kateter ya da cerrahi)', 'Yapısal anormal kapaklı kalp nakli'];
  VIZ.kl03f_endokarar = (el) => SEKIL.sahne(el, {
    vb: [640, 350], vbDar: [380, 440], baslik: 'Endokardit profilaksisi karar ağacı',
    secenek: { id: 'islem', ad: 'Girişim', liste: [{ d: 'di', ad: 'Diş eti manipülasyonu ya da ağız mukozası delinmesi olan diş girişimi' }, { d: 'dn', ad: 'Diş dışı girişim (TEE, özofagogastroduodenoskopi), aktif enfeksiyon yok' }, { d: 'da', ad: 'Diş dışı girişim, aktif enfeksiyon var' }] },
    param: [{ id: 'grup', ad: 'Hasta grubu (0 = en yüksek risk grubunda değil; 1–6 = risk grupları)', min: 0, max: 6, adim: 1, deger: 0 }],
    ciz: (S, t, p) => {
      const dar = S.dar, di = p.islem === 'di', g = p.grup, res = di ? (g >= 1 ? 'ev' : 'hay') : p.islem === 'dn' ? 'yok' : 'var';
      const cw = dar ? 178 : 290, cols = dar ? [8, 194] : [20, 330], bc = cols.map((c) => c + cw / 2), rc = S.w / 2;
      const r1 = dar ? 66 : 48, r2 = dar ? 98 : 64, ry1 = 168, ry2 = ry1 + r1 + 10, sel = (b) => (b === 0) === di;
      let s = '';
      const ln = (pts, on) => S.cizgi(pts, { renk: on ? 'accent' : 'muted', w: on ? 3.4 : 1.6, soluk: !on });
      s += ln([[rc, 40], [rc, 51], [bc[0], 51], [bc[0], 62]], sel(0)) + ln([[rc, 40], [rc, 51], [bc[1], 51], [bc[1], 62]], sel(1));
      s += S.kutu(rc - 85, 8, 170, 32, { yazi: 'Girişim türü?', yc: 'b', dolgu: 'basic-soft', renk: 'basic' });
      const br = [['Diş (diş eti / mukoza)', 'En yüksek risk grubu mu?'], ['Diş dışı', 'Aktif enfeksiyon?']];
      br.forEach((b, i) => {
        const on = sel(i);
        s += ln([[bc[i], 94], [bc[i], 112]], on) + S.kutu(cols[i], 62, cw, 32, { yazi: b[0], yc: 'b k', dolgu: 'basic-soft', renk: 'basic', soluk: !on }) + S.kutu(cols[i], 112, cw, 32, { yazi: b[1], yc: 'b k', dolgu: 'clin-soft', renk: 'clin', soluk: !on });
        const x = cols[i] + 12, m1 = ry1 + r1 / 2, m2 = ry2 + r2 / 2;
        s += ln([[x, 144], [x, m2]], on) + ln([[x, m1], [x + 16, m1]], res === (i ? 'yok' : 'ev')) + ln([[x, m2], [x + 16, m2]], res === (i ? 'var' : 'hay'));
      });
      const bw = cw - 28, cn = dar ? 21 : 38;
      const R = [
        ['ev', 0, ry1, r1, 'Evet: profilaksi önerilir · Sınıf IIa', 'ok-soft', 'ok'],
        ['hay', 0, ry2, r2, 'Hayır: önerilmez', 'paper', 'muted'],
        ['yok', 1, ry1, r1, 'Yok: gerekli değil · Sınıf III', 'basic-soft', 'basic'],
        ['var', 1, ry2, r2, 'Var: istisna. Aktif enfeksiyonda “gerekli değil” önerisi geçerli değil, kılavuza bak', 'warn-soft', 'warn']
      ];
      R.forEach(([k, c, y, h, tx, d, r]) => { const on = res === k; s += S.kutu(cols[c] + 28, y, bw, h, { yazi: wrap(tx, cn), yc: on ? 'b k' : 'k', dolgu: d, renk: r, w: on ? 3 : 1.4, soluk: !on, lh: 16 }); });
      const gy = ry2 + r2 + 24;
      s += S.t(dar ? 8 : 20, gy, wrap(di ? `Hasta grubu ${g}: ${EG[g]}` : 'Hasta grubu bu dalda belirleyici değildir.', dar ? 46 : 84), { c: di ? 'b k' : 'k m' });
      return s;
    },
    metin: (p) => p.islem === 'di'
      ? (p.grup >= 1 ? 'Profilaksi önerilir (sınıf IIa). Rejim: işlemden 30–60 dk önce tek doz; oral alabilen erişkinde amoksisilin 2 g. [[K7 s. 776–777]]' : 'Profilaksi önerilmez; antibiyotiğin riski çoğu zaman perioperatif endokardit olasılığından büyüktür. [[K7 s. 776]]')
      : p.islem === 'dn' ? 'Sınıf III: TEE ve özofagogastroduodenoskopi dahil diş dışı girişimlerde profilaksi gerekmez. [[K7 s. 777]]'
        : 'Sınıf III önerisi aktif enfeksiyon varlığını dışarıda bırakır; kılavuz gözden geçirilir. [[K7 s. 777–778]]'
  });

  /* ============ 7. Varfarin planı ============ */
  VIZ.kl03f_kopru = (el) => SEKIL.sahne(el, {
    vb: [640, 340], vbDar: [380, 380], baslik: 'Ameliyat öncesi varfarin ve heparin köprüsü zaman çizelgesi',
    secenek: { id: 'risk', ad: 'Risk', liste: [{ d: 'du', ad: 'Düşük tromboz riski' }, { d: 'yu', ad: 'Yüksek tromboz riski' }, { d: 'ac', ad: 'Acil cerrahi' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, r = p.risk;
      const bs = dar ? 65 : 85, be = dar ? 372 : 628;
      const X = dar ? { stop: 100, inr2: 150, h46: 215, surg: 262, kan: 310, varf: 350 } : { stop: 130, inr2: 215, h46: 320, surg: 395, kan: 480, varf: 565 };
      const yv = dar ? 92 : 78, yh = dar ? 126 : 116, ip0 = yh + 54;
      const Yh = ip0 + 8, Y2 = ip0 + 26, Y15 = ip0 + 48, Ylo = ip0 + 58, Yax = ip0 + 72;
      let s = '';
      const lab = [['stop', ['−72/−48 sa'], 0], ['inr2', ['INR &lt; 2,0'], 1], ['h46', ['−4/−6 sa'], 0], ['surg', ['Ameliyat'], 1], ['kan', ['Kanama izin', 'verince'], 0], ['varf', ['Varfarin', 'yeniden'], 1]];
      lab.forEach(([k, tx, alt]) => {
        const ly = dar ? (alt ? 50 : 16) : 22, x = X[k], cr = k === 'surg';
        s += S.t(x, ly, tx, { a: 'middle', c: 'b k', lh: 14, renk: cr ? 'ink' : 'muted' });
        s += S.cizgi([[x, ly + tx.length * 14 + (dar && !alt ? 28 : 2)], [x, Yax]], { renk: cr ? 'ink' : 'muted', w: cr ? 2.6 : 1, kesik: !cr, soluk: !cr });
      });
      s += S.t(4, yv + 18, 'Varfarin', { c: 'b k' }) + S.t(4, yh + 18, 'Heparin', { c: 'b k' });
      const vb = (a, b) => S.kutu(a, yv, b - a, 28, { dolgu: 'basic-soft', renk: 'basic', r: 4 });
      const hb = (a, b, tx) => S.kutu(a, yh, b - a, 30, { dolgu: 'clin-soft', renk: 'clin', r: 4, yazi: tx || '', yc: 'b k' });
      s += r === 'ac' ? vb(bs, X.surg) : vb(bs, X.stop);
      s += vb(X.varf, be);
      if (r === 'yu') { s += hb(X.inr2, X.h46, 'Heparin') + hb(X.kan, X.varf, dar ? '' : 'Heparin') + S.t(X.inr2, yh + 43, 'Fraksiyone olmayan ya da DMAH', { c: 'k' }); }
      s += S.cizgi([[bs, Y2], [be, Y2]], { renk: 'muted', w: 1, kesik: true }) + S.cizgi([[bs, Y15], [be, Y15]], { renk: 'muted', w: 1, kesik: true });
      s += S.t(bs + 4, Y2 + 12, 'INR 2,0', { c: 'k m' }) + S.t(bs + 4, Y15 + 12, 'INR 1,5', { c: 'k m' });
      s += S.cizgi([[bs, Yh - 12], [bs, Yax]], { renk: 'muted', w: 1.5 }) + S.ok([[bs, Yax], [be, Yax]], { renk: 'muted', w: 1.5 });
      let cv;
      if (r === 'ac') cv = [[bs, Yh], [X.surg, Yh]];
      else cv = [[bs, Yh], [X.stop, Yh], [X.inr2, Y2], [X.h46, Ylo - 6], [X.surg, Ylo], [X.kan, Ylo], [X.varf, Ylo - 2], [be - 6, Y2 + 10]];
      s += S.cizgi(cv, { renk: 'accent', w: 3.2 });
      if (r === 'ac') {
        s += S.ok([[X.surg, Yh], [X.surg + 24, Ylo - 6]], { renk: 'warn', w: 2.6, kesik: true }) + S.cizgi([[X.surg + 24, Ylo - 6], [X.varf, Ylo - 2], [be - 6, Y2 + 10]], { renk: 'accent', w: 3.2 });
        s += S.rozet(Math.min(X.surg + 70, S.w - 66), ip0 + 6, 'TDP ya da PKK', { dolgu: 'warn-soft', renk: 'warn' });
      }
      if (r === 'du') s += S.rozet((X.h46 + X.kan) / 2, ip0 + 6, 'INR &lt; 1,5', { dolgu: 'ok-soft', renk: 'ok' });
      let y = Yax + 28;
      if (r === 'du') { const ex = wrap('Aort pozisyonunda iki yapraklı mekanik kapak, AF ya da hiperkoagülabilite yok', dar ? 46 : 90); s += S.t(8, y, ex, { c: 'b k' }); y += ex.length * 17 + 6; }
      s += S.t(8, y, wrap('Aspirin: mekanik ve biyoprotez kapakta da endike. Değişiklikten önce cerrah ve antikoagülanı düzenleyen hekimle görüş.', dar ? 46 : 92), { c: 'k m' });
      return s;
    },
    metin: (p) => p.risk === 'du' ? 'Varfarin ameliyattan 48–72 saat önce kesilir; INR 1,5’in altına iner. [[K7 s. 778]]'
      : p.risk === 'yu' ? 'Varfarin kesilir; INR 2,0’ın altına inince heparin başlar, ameliyattan 4–6 saat önce durur, cerrahi kanama izin verir vermez yeniden başlar ve varfarine geçilene kadar sürer. [[K7 s. 778]]'
        : 'Varfarin etkisini kesmek için gerekirse taze donmuş plazma ya da protrombin kompleks konsantresi verilir. [[K7 s. 778]]'
  });
})();
