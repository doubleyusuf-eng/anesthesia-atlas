(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const n1 = (v) => (Math.round(v * 10) / 10).toString();
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'ink')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  const E = (S, cx, cy, rx, ry, o = {}) => `<ellipse cx="${n1(cx)}" cy="${n1(cy)}" rx="${n1(rx)}" ry="${n1(ry)}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'ink')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1}${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  const R = (S, x, y, w, h, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" rx="${o.r ?? 3}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w ?? 1.2};opacity:${o.op ?? 1}${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  const G = (tr, ic) => `<g transform="${tr}">${ic}</g>`;
  const KEMIK = { f: 'warn-soft', s: 'muted', w: 1.4 };
  const METAL = { f: 'line', s: 'ink', w: 1.3 };
  const POLI = { f: 'paper', s: 'muted', w: 1.2 };
  /* noktayı (cx,cy) çevresinde SVG yönünde (saat yönü +) a derece döndür */
  const rp = (x, y, a, cx, cy) => {
    const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
    return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c];
  };
  /* yarım küre kabuk (asetabuler kap / kep): açıklık 'yon' derece yönüne bakar */
  const kubbe = (cx, cy, r1, r2, yon) => {
    const dis = [], ic = [];
    for (let i = 0; i <= 24; i++) {
      const f = ((yon + 90 + (180 * i) / 24) * Math.PI) / 180;
      dis.push([cx + r1 * Math.cos(f), cy + r1 * Math.sin(f)]);
      ic.unshift([cx + r2 * Math.cos(f), cy + r2 * Math.sin(f)]);
    }
    return 'M' + dis.concat(ic).map((q) => n1(q[0]) + ' ' + n1(q[1])).join('L') + 'Z';
  };
  /* serum torbası (alt ucunda port) */
  const torba = (x, y, w, h) => `M${x + 6} ${y}L${x + w - 6} ${y}Q${x + w} ${y} ${x + w} ${y + 6}L${x + w} ${y + h - 14}Q${x + w} ${y + h} ${x + w / 2 + 6} ${y + h}L${x + w / 2 + 3} ${y + h + 9}L${x + w / 2 - 3} ${y + h + 9}L${x + w / 2 - 6} ${y + h}Q${x} ${y + h} ${x} ${y + h - 14}L${x} ${y + 6}Q${x} ${y} ${x + 6} ${y}Z`;

  /* =====================================================================
     1) Ağır RA: lateral servikal kesit (C1–C2) + glottis üstten görünüm
     ===================================================================== */
  function omurga(S, p, t) {
    const ra = p.d === 'ra', a = -p.f * 10;
    const dx = ra ? -(6 + Math.max(0, p.f) * 34) : 0, dy = ra ? 12 : 0;
    const T = (x, y) => rp(x + dx, y + dy, a, 165, 150);
    let s = '';
    /* sabit omurlar: C2 (dens ile), C3, C4 */
    s += P(S, 'M186 168L232 172L232 190L186 196Z', { f: 'warn-soft', s: 'muted', w: 1, op: 0.35 });
    s += P(S, 'M138 214L138 160C138 151 142 147 148 145L148 110C148 99 152 93 158 93C164 93 168 99 168 110L168 146C176 148 184 152 186 160L186 214C170 219 152 219 138 214Z', KEMIK);
    s += P(S, 'M232 166C254 160 282 166 298 180C304 190 298 200 286 201C266 203 246 197 232 190Z', KEMIK);
    s += P(S, 'M139 217C155 221 172 221 187 217L188 226C172 230 155 230 140 226Z', { f: 'basic-soft', s: 'basic', w: 1 });
    s += P(S, 'M188 236L234 236L234 252L188 256Z', { f: 'warn-soft', s: 'muted', w: 1, op: 0.35 });
    s += P(S, 'M140 228C156 232 172 232 188 228L189 266C173 270 156 270 141 266Z', KEMIK);
    s += P(S, 'M234 230C256 226 280 234 292 246C296 256 288 262 276 260C258 258 244 254 234 250Z', KEMIK);
    s += P(S, 'M141 269C157 273 173 273 189 269L190 278C174 282 157 282 142 278Z', { f: 'basic-soft', s: 'basic', w: 1 });
    s += P(S, 'M142 280C158 284 174 284 190 280L191 318L143 318Z', KEMIK);
    s += P(S, 'M236 284C258 280 280 288 292 300L292 318L236 318Z', KEMIK);
    /* omurilik / beyin sapı: C1 arka arkı kanala girerse posterior kenar daralır */
    const Ae = T(224, 130);
    const on = [], arka = [];
    let bas = 0;
    for (let y = 0; y <= 318; y += 6) {
      const ax = y < 60 ? 166 + (y / 60) * 6 : y <= 150 ? 172 : y < 176 ? 172 + ((y - 150) / 26) * 24 : 196;
      const nom = y < 60 ? 48 - (y / 60) * 16 : 32;
      let px = ax + nom;
      const uz = Math.abs(y - Ae[1]);
      if (uz < 24) {
        const lim = Ae[0] - 3 + Math.pow(uz / 24, 2) * 40;
        if (lim < px) { bas = Math.max(bas, px - lim); px = Math.max(ax + 8, lim); }
      }
      on.push([ax, y]); arka.unshift([px, y]);
    }
    const sikis = bas > 3;
    s += P(S, S.d(on.concat(arka)) + 'Z', { f: sikis ? 'crit-soft' : 'clin-soft', s: sikis ? 'crit' : 'clin', w: 1.4 });
    /* kafa tabanı + C1 (birlikte hareket eder) */
    s += G(`rotate(${n1(a)} 165 150) translate(${n1(dx)} ${n1(dy)})`,
      P(S, 'M70 6L104 4L160 86L148 96Z', KEMIK)
      + P(S, 'M214 98C232 90 252 70 266 42C276 22 288 10 302 6L316 18C304 30 292 52 280 80C266 106 246 116 220 114Z', KEMIK)
      + P(S, 'M140 116L226 118L226 142L140 142Z', { f: 'warn-soft', s: 'muted', w: 1, op: 0.3 })
      + E(S, 128, 128, 12, 15, KEMIK)
      + E(S, 250, 130, 26, 11, KEMIK)
      + P(S, 'M150 95L214 100', { s: 'accent', w: 1.4, k: '4 4' }));
    /* vertebral arter (lateral düzlem, kesik çizgi) */
    const va = [ [204, 318], [205, 200], [208, 168], T(214, 150), T(240, 146), T(262, 138), T(258, 122), T(232, 116), T(204, 104), T(190, 70), T(186, 20)];
    const kotu = ra && p.f > 0.3;
    s += P(S, S.d(va), { s: 'crit', w: 2, k: '5 4', op: 0.75 });
    s += S.akis(va, t, { renk: 'crit', n: kotu ? 2 : 5, hiz: kotu ? 0.08 : 0.35, r: 3.2, ters: true });
    /* ADI */
    const c1 = T(140, 128);
    if (148 - c1[0] > 5) s += S.ok([ [c1[0], c1[1]], [148, c1[1]]], { renk: 'accent', w: 1.5, cift: true });
    const etk = (x, y, m, o = {}) => S.t(x, y, m, { c: 'k', ...o });
    const c1o = T(116, 130), c1a = T(272, 162), fm = T(144, 84), vaL = T(270, 136);
    s += etk(c1o[0], c1o[1], 'C1 ön ark', { a: 'end' });
    s += etk((c1[0] + 148) / 2, c1[1] + 34, 'ADI', { a: 'middle', c: 'k b', renk: 'accent' });
    s += etk(c1a[0], c1a[1], 'C1 arka ark', { a: 'middle' });
    s += etk(fm[0], fm[1], 'Foramen magnum', { a: 'end', renk: 'accent' });
    s += etk(162, 196, 'C2', { a: 'middle', c: 'k b' }) + etk(164, 252, 'C3', { a: 'middle', c: 'k b' }) + etk(166, 304, 'C4', { a: 'middle', c: 'k b' });
    s += etk(157, 132, 'Dens', { a: 'middle', c: 'k b', r: -90 });
    s += etk(vaL[0], vaL[1] - 20, 'Vertebral a.', { renk: 'crit' });
    s += etk(213, 300, 'Omurilik', { a: 'end', r: -90, renk: sikis ? 'crit' : 'clin' });
    s += S.rozet(64, 236, sikis ? 'Omurilik basısı' : 'Kanal açık', { dolgu: sikis ? 'crit-soft' : 'ok-soft', renk: sikis ? 'crit' : 'ok' });
    return s;
  }
  function glottis(S, p, t) {
    const ra = p.d === 'ra', cx = 130;
    const b = (Math.sin((2 * Math.PI * t) / 3) + 1) / 2;
    const w = ra ? 10 + 3 * b : 18 + 30 * b;
    let s = S.t(cx, 10, 'Glottis, üstten (ön: üst)', { a: 'middle', c: 'k m' });
    s += P(S, 'M70 50C40 94 40 200 70 250C100 286 160 286 190 250C220 200 220 94 190 50', { f: 'crit-soft', s: 'crit', w: 1.2, op: 0.55 });
    s += P(S, 'M66 50C88 20 172 20 194 50C178 42 82 42 66 50Z', KEMIK);
    s += P(S, `M${cx} 66L${n1(cx - w)} 226L${n1(cx + w)} 226Z`, { f: 'basic-soft', s: 'basic', w: 1 });
    s += P(S, `M${cx - 2} 64L${n1(cx - w)} 228L${n1(cx - w - 20)} 222L${cx - 12} 62Z`, POLI);
    s += P(S, `M${cx + 2} 64L${n1(cx + w)} 228L${n1(cx + w + 20)} 222L${cx + 12} 62Z`, POLI);
    const ar = ra ? { f: 'crit-soft', s: 'crit', w: 2 } : { f: 'warn-soft', s: 'muted', w: 1.4 };
    s += E(S, cx - w - 8, 240, 15, 13, ar) + E(S, cx + w + 8, 240, 15, 13, ar);
    s += S.akis([ [cx, 30], [cx, 140], [cx, 236]], t, { renk: 'basic', n: ra ? 2 : 5, hiz: ra ? 0.2 : 0.55, r: 3.5 });
    s += S.t(cx + 70, 38, 'Epiglot', { c: 'k' });
    s += S.t(n1(cx - w - 24), 150, 'Ses teli', { a: 'end', c: 'k' });
    s += S.t(cx, 276, ra ? 'Aritenoidler sabit' : 'Aritenoidler', { a: 'middle', c: 'k', renk: ra ? 'crit' : 'ink' });
    s += S.rozet(cx, 304, ra ? 'Dar glottis · stridor' : 'İnspiryumda açılır', { dolgu: ra ? 'crit-soft' : 'ok-soft', renk: ra ? 'crit' : 'ok' });
    return s;
  }
  VIZ.kl17b_ra = (el) => SEKIL.sahne(el, {
    baslik: 'Ağır romatoid artrit: C1–C2 instabilitesi ve krikoaritenoid artrit',
    vb: [640, 350], vbDar: [360, 690], hareket: true, sure: 6,
    secenek: { id: 'd', ad: 'Hasta', liste: [{ d: 'n', ad: 'Normal' }, { d: 'ra', ad: 'Ağır RA' }] },
    param: [{ id: 'f', ad: 'Boyun (− ekstansiyon · + fleksiyon)', min: -1, max: 1, adim: 0.1, deger: 0 }],
    ciz: (S, t, p) => S.dar
      ? G('translate(14 12)', omurga(S, p, t)) + G('translate(50 362)', glottis(S, p, t))
      : G('translate(14 18)', omurga(S, p, t)) + G('translate(372 16)', glottis(S, p, t)),
    metin: (p) => {
      if (p.d === 'n') return 'Şemada normal omurgada C1 dens ile hizalıdır (ön ark–dens aralığı, ADI, dar), omurilik ve vertebral arter rahattır; glottis inspiryumda açık gösterilir (şematik). Kitap yalnız instabilitede dens çıkıntısının foramen magnuma girip vertebral akımı bozduğunu ve omuriliği/beyin sapını sıkıştırabildiğini bildirir. <b>Ağır RA</b>’yı seçip boynu fleksiyona getirin. [[K7 s. 1511–1512]]';
      const fl = p.f > 0.3;
      return (fl
        ? '<b>Ağır RA, fleksiyon:</b> atlantoaksiyel subluksasyonda C1 dens üzerinde öne kayar, ADI açılır; dens foramen magnuma doğru ilerler, C1 arka arkıyla arasında omurilik/beyin sapı sıkışır ve vertebral akım bozulur. '
        : '<b>Ağır RA:</b> subluksasyon dinlenimde gizli kalabilir; boynu fleksiyona getirdikçe C1 öne kayar ve kanal daralır. ')
        + 'İnstabilite asemptomatik olabileceğinden steroid ya da metotreksat gerektiren RA’da fleksiyon–ekstansiyon lateral servikal grafi alınır; instabilitede eksen içi stabilizasyonla video ya da fiberoptik laringoskopi kullanılır. Sağda krikoaritenoid artrit: aritenoidler hareketsiz, glottis dar; ses kısıklığı ya da inspiratuvar stridor uyarıdır ve küçük tüple bile ekstübasyon sonrası tıkanıklık olabilir. [[K7 s. 1511–1512]]';
    }
  });

  /* =====================================================================
     2) THA: protez parçaları, çıkık mekanizması, yüzey yenileme
     ===================================================================== */
  function kalca(S, p, t) {
    const tip = p.tip, x = p.x;
    const esik = tip === 'rev' ? 55 : 85;
    const cikik = tip !== 'yuzey' && x > esik;
    const u = cikik ? (x - esik) / (100 - esik) : 0;
    const zorlu = tip !== 'yuzey' && x > esik - 15;
    let s = '';
    /* hemipelvis + obturator foramen */
    s += P(S, 'M18 30C70 4 160 8 214 34C236 50 232 84 214 106C200 120 188 124 184 128C190 150 186 172 176 186C160 206 140 226 112 234C84 240 58 232 46 214C36 198 42 178 54 166C40 140 26 100 18 30Z', KEMIK);
    s += E(S, 100, 196, 22, 15, { f: 'paper', s: 'muted', w: 1.2 });
    /* asetabuler kap */
    if (tip === 'yuzey') s += P(S, kubbe(150, 150, 36, 30, 45), METAL);
    else {
      s += P(S, kubbe(150, 150, 38, 33, 45), { ...METAL, s: zorlu ? 'crit' : 'ink', w: zorlu ? 2.4 : 1.3 });
      s += P(S, kubbe(150, 150, 33, 28, 45), POLI);
    }
    /* femur + implant grubu: addüksiyon yönünde döner, eşik aşılınca baş kaptan kalkar */
    const ang = x * 0.22;
    let fem = P(S, 'M200 222C206 206 220 196 234 188C244 172 266 166 280 178C290 190 284 212 268 226C266 252 264 282 264 320L216 320C216 290 214 262 210 244C207 234 203 228 200 222Z', KEMIK);
    if (tip === 'yuzey') {
      fem += P(S, 'M140 170C160 186 186 210 206 228L234 190C212 176 184 150 164 134Z', KEMIK);
      fem += E(S, 150, 150, 25, 25, KEMIK);
      fem += P(S, kubbe(150, 150, 29, 25, 45), METAL);
      fem += P(S, 'M152 152L176 176', { s: 'ink', w: 4 });
      fem += P(S, 'M178 200L204 172', { s: 'crit', w: 1.8, k: '4 3' });
    } else {
      if (tip === 'primer') fem += P(S, 'M216 200L256 192L252 316L228 318Z', { f: 'clin-soft', s: 'clin', w: 1 });
      fem += P(S, tip === 'rev' ? 'M222 198L250 194L246 318L234 318Z' : 'M222 198L250 194L246 306L234 308Z', METAL);
      fem += P(S, 'M150 150L230 204', { s: 'ink', w: 16 }) + P(S, 'M150 150L230 204', { s: 'line', w: 12 });
      fem += E(S, 150, 150, 26, 26, METAL);
    }
    s += G(`translate(${n1(46 * u)} ${n1(36 * u)}) rotate(${n1(ang)} 150 150)`, fem);
    /* hareket: yüzey yenilemede metal artık, revizyonda kanama damlaları */
    if (tip === 'yuzey') {
      for (let i = 0; i < 9; i++) {
        const fz = t * 1.6 + i * 0.7;
        s += `<circle cx="${n1(176 + 10 * Math.cos(fz) + (i % 3) * 8)}" cy="${n1(176 + 9 * Math.sin(fz * 1.3) + Math.floor(i / 3) * 7)}" r="2" style="fill:${S.renk('ink')};opacity:.65"/>`;
      }
      s += E(S, 212, 140, 22, 15, { f: 'crit-soft', s: 'crit', w: 1.2, k: '4 3', op: 0.8 });
      s += S.t(238, 128, 'Psödotümör', { c: 'k', renk: 'crit' });
      s += S.t(150, 222, 'Boyun kırığı', { a: 'middle', c: 'k', renk: 'crit' });
    }
    if (tip === 'rev') s += S.akis([ [206, 210], [204, 260], [200, 318]], t, { renk: 'crit', n: 5, hiz: 0.5, r: 4 });
    if (tip === 'primer') s += S.t(272, 262, 'Çimento', { c: 'k', renk: 'clin' });
    s += S.t(150, 98, tip === 'yuzey' ? 'Metal kap' : 'Kap + polietilen', { a: 'middle', c: 'k' });
    if (tip !== 'yuzey') s += S.t(110, 274, tip === 'rev' ? 'Uzun femoral gövde' : 'Femoral baş + gövde', { a: 'middle', c: 'k' });
    else s += S.t(110, 274, 'Femur başı korunur + kep', { a: 'middle', c: 'k' });
    if (cikik) s += S.rozet(250, 56, 'ÇIKIK', { dolgu: 'crit-soft', renk: 'crit' });
    return s;
  }
  function kalcaPanel(S, p) {
    const x0 = 372, Wb = 210, sc = Wb / 25;
    const bar = (y, ad, v, deg, sec) => S.t(x0, y, ad, { c: 'k' })
      + R(S, x0, y + 6, Wb, 20, { f: 'paper', s: 'line' })
      + R(S, x0, y + 6, v * sc, 20, { f: sec ? 'crit' : 'muted', op: sec ? 0.85 : 0.45 })
      + S.t(x0 + v * sc + 8, y + 21, deg, { c: 'k b', renk: sec ? 'crit' : 'muted' });
    let s = S.t(x0, 24, 'Protez kalça çıkığı insidansı', { c: 'b' });
    s += bar(48, 'Primer THA sonrası', 3, '%3', p.tip === 'primer');
    s += bar(96, 'Revizyon sonrası', 20, '%20', p.tip === 'rev');
    s += S.t(x0, 158, 'Revizyon olasılığı (göreli)', { c: 'b' });
    const bar2 = (y, ad, v, deg, sec) => S.t(x0, y, ad, { c: 'k' })
      + R(S, x0, y + 6, v * 90, 20, { f: sec ? 'accent' : 'muted', op: sec ? 0.85 : 0.45 })
      + S.t(x0 + v * 90 + 8, y + 21, deg, { c: 'k b', renk: sec ? 'accent' : 'muted' });
    s += bar2(182, 'Geleneksel THA', 1, '1×', p.tip !== 'yuzey') + bar2(230, 'Yüzey yenileme', 2, '≈2×', p.tip === 'yuzey');
    s += S.t(x0, 292, 'Çıkığı artıran uç hareketler', { c: 'b' });
    const zorlu = p.tip !== 'yuzey' && p.x > (p.tip === 'rev' ? 40 : 70);
    ['Fleksiyon', 'İç rotasyon', 'Addüksiyon'].forEach((m, i) => {
      s += S.rozet(S.dar ? x0 + 52 + i * 108 : x0 + 38 + i * 82, 316, m, { dolgu: zorlu ? 'crit-soft' : 'paper', renk: zorlu ? 'crit' : 'line', w: S.dar ? 102 : 78 });
    });
    return s;
  }
  VIZ.kl17b_tha = (el) => SEKIL.sahne(el, {
    baslik: 'Kalça protezi: parçalar, çıkık mekanizması ve yüzey yenileme',
    vb: [640, 340], vbDar: [360, 690], hareket: true, sure: 8,
    secenek: { id: 'tip', ad: 'Girişim', liste: [{ d: 'primer', ad: 'Primer THA' }, { d: 'rev', ad: 'Revizyon THA' }, { d: 'yuzey', ad: 'Yüzey yenileme' }] },
    param: [{ id: 'x', ad: 'Kalça fleksiyon + iç rotasyon + addüksiyon', min: 0, max: 100, adim: 5, deger: 20, birim: '%' }],
    ciz: (S, t, p) => S.dar
      ? G('translate(14 4)', kalca(S, p, t)) + G('translate(-358 342)', kalcaPanel(S, p))
      : G('translate(10 10)', kalca(S, p, t)) + kalcaPanel(S, p),
    metin: (p) => {
      const esik = p.tip === 'rev' ? 55 : 85;
      const cik = p.tip !== 'yuzey' && p.x > esik
        ? ' <b>Çıkık:</b> protez kalça daha az kuvvetle çıkar; kapalı redüksiyon çoğu zaman ameliyathane dışında, ASA temel monitörizasyonu ve hava yolu donanımıyla kısa IV genel anestezi altında yapılır, kaslar çok kasılıysa geçici süksinilkolin verilebilir, sonuç grafiyle doğrulanır. [[K7 s. 1516]]'
        : ' Kaydırıcıyı artırın: aşırı fleksiyon, iç rotasyon ve addüksiyon çıkık riskini artırır; sonraki ameliyatlarda pozisyon buna göre verilir. [[K7 s. 1516]]';
      if (p.tip === 'primer') return '<b>Standart THA:</b> çoğunlukla lateral dekübitte femur başı çıkarılır, asetabulum oyulup kap (çimentolu ya da çimentosuz) yerleştirilir, femur kanalına baş–gövde konur. Üç yaşamı tehdit eden komplikasyon: kemik çimentosu implantasyon sendromu, intra/postoperatif kanama ve venöz tromboembolizm. Primer THA sonrası çıkık %3. [[K7 s. 1512–1513, 1516]]' + cik;
      if (p.tip === 'rev') return '<b>Revizyon THA:</b> kan kaybı ilk ameliyattan çok daha fazladır; nöroaksiyel anestezi (benzer OAB’de bile), normotermi, preoperatif otolog bağış ve intraoperatif kan kurtarma, B12–K vitamini–demir ya da eritropoietin transfüzyonu azaltabilir. Revizyon sonrası çıkık %20. [[K7 s. 1514–1516]]' + cik;
      return '<b>Yüzey yenileme:</b> femur başı yerinde kalır ve metal kep ile kaplanır (metal–metal hibrit implant); baş çıkarılıp yerleştirilirken kanlanması kuramsal olarak bozulabilir. Revizyon olasılığı geleneksel THA’nın yaklaşık 2 katı: aseptik gevşeme ve özellikle kadınlarda femur boynu kırığı. Metal aşınma artıkları sıvı birikimi ve psödotümör yapabilir; serum kobalt ve krom izlemi önerilir. [[K7 s. 1513–1514]]';
    }
  });

  /* =====================================================================
     3) Diz: artroskopi, total ve parsiyel artroplasti, turnike açılması
     ===================================================================== */
  function diz(S, p, t) {
    const tip = p.tip, acik = p.tur >= 1;
    let s = '';
    /* femoral arter ve ven (şematik, medialde) */
    const art = [ [56, 0], [58, 150], [62, 320]], ven = [ [74, 320], [72, 150], [70, 0]];
    const alt = (y) => !acik && y > 58;
    s += P(S, 'M56 0L58 58', { s: 'crit', w: 6 }) + P(S, 'M58 58L58 150L62 320', { s: 'crit', w: 6, op: acik ? 1 : 0.25 });
    s += P(S, 'M70 0L70.4 58', { s: 'basic', w: 7 }) + P(S, 'M70.4 58L72 150L74 320', { s: 'basic', w: 7, op: acik ? 1 : 0.25 });
    s += S.akis(art, t, { renk: 'paper', n: 6, hiz: 0.35, r: 2 }).split('<circle').filter(Boolean).map((c) => '<circle' + c).filter((c) => { const m = /cy="([\d.]+)"/.exec(c); return !(m && alt(+m[1])); }).join('');
    s += S.akis(ven, t, { renk: 'paper', n: 6, hiz: 0.35, r: 2 }).split('<circle').filter(Boolean).map((c) => '<circle' + c).filter((c) => { const m = /cy="([\d.]+)"/.exec(c); return !(m && alt(+m[1])); }).join('');
    /* kemikler */
    s += P(S, 'M100 0L160 0C162 50 168 90 186 118C198 136 200 160 190 176C182 186 168 188 158 182C148 176 142 164 130 164C118 164 112 176 102 182C92 188 80 176 84 160C86 140 92 128 100 116C104 96 98 50 100 0Z', KEMIK);
    s += P(S, 'M84 198C110 194 150 194 194 198C198 212 190 228 176 238C166 246 162 270 162 320L106 320C106 270 102 246 92 238C80 228 78 212 84 198Z', KEMIK);
    s += P(S, 'M188 240C196 238 202 242 202 250L198 320L186 320L184 252C183 246 184 242 188 240Z', KEMIK);
    const kikM = 'M86 170C88 182 96 188 104 186C112 184 118 176 124 170', kikL = 'M136 170C142 178 152 188 162 188C176 188 188 178 190 168';
    const tibM = 'M86 196C100 194 112 194 126 195', tibL = 'M134 195C152 194 172 194 192 196';
    const kik = { s: 'accent', w: 4, op: 0.7 };
    if (tip === 'art') {
      s += P(S, kikM, kik) + P(S, kikL, kik) + P(S, tibM, kik) + P(S, tibL, kik);
      s += P(S, 'M82 190L104 192L84 200Z', { f: 'basic-soft', s: 'basic', w: 1 }) + P(S, 'M196 190L174 192L194 200Z', { f: 'basic-soft', s: 'basic', w: 1 });
      s += P(S, 'M262 132L166 186', { s: 'ink', w: 7 }) + P(S, 'M262 132L166 186', { s: 'line', w: 4 }) + E(S, 268, 129, 9, 7, METAL);
      for (let i = 0; i < 7; i++) {
        const u = ((t * 0.25 + i / 7) % 1);
        s += `<circle cx="${n1(130 + (i - 3) * 14 * u * 1.4)}" cy="${n1(190 + Math.sin(i * 2.1) * 4 * u)}" r="${n1(2 + 2 * u)}" style="fill:${S.renk('ok')};opacity:${n1(1 - u * 0.7)}"/>`;
      }
      s += S.t(232, 112, 'Artroskop', { c: 'k' }) + S.t(130, 220, 'İntraartiküler LA', { a: 'middle', c: 'k', renk: 'ok' });
    } else if (tip === 'tka') {
      s += P(S, 'M84 150C80 172 90 190 104 192C118 192 124 178 130 174C138 178 146 194 160 192C176 190 194 178 194 150L184 150C184 170 172 182 160 182C150 182 142 170 130 164C118 170 112 182 102 182C94 182 92 168 94 150Z', METAL);
      s += P(S, 'M84 194C110 197 150 197 194 194L195 205L83 205Z', POLI);
      s += R(S, 82, 205, 114, 8, { f: 'line', s: 'ink', w: 1.3, r: 2 }) + P(S, 'M128 213L140 213L138 262L130 262Z', METAL);
      s += S.t(214, 160, 'Femoral bileşen', { c: 'k' }) + S.t(214, 204, S.dar ? ['Polietilen +', 'tibial plato'] : 'Polietilen + tibial plato', { c: 'k', lh: 18 });
    } else {
      s += P(S, kikL, kik) + P(S, tibL, kik);
      s += P(S, 'M196 190L174 192L194 200Z', { f: 'basic-soft', s: 'basic', w: 1 });
      s += P(S, 'M84 150C80 172 90 190 104 192C118 192 126 182 128 172L120 170C118 176 112 182 104 182C96 182 92 168 94 150Z', METAL);
      s += P(S, 'M84 194L128 196L128 205L83 205Z', POLI) + R(S, 82, 205, 47, 8, { f: 'line', s: 'ink', w: 1.3, r: 2 });
      s += S.t(222, 160, 'Yalnız medial', { c: 'k' }) + S.t(222, 178, 'kompartman', { c: 'k' });
    }
    /* turnike */
    s += R(S, 36, 30, 186, 28, { f: acik ? 'paper' : 'warn-soft', s: 'warn', w: 1.8, r: 8, k: acik ? '5 4' : '' });
    s += S.t(129, 49, acik ? 'Turnike indirildi' : 'Pnömatik turnike şişik', { a: 'middle', c: 'k b', renk: 'warn' });
    if (acik && tip !== 'art') {
      s += S.akis([ [72, 240], [71, 120], [70, 0]], t, { renk: 'ink', n: 4, hiz: 0.45, r: 4 });
      s += S.rozet(130, 14, 'Emboli → sistemik hipotansiyon', { dolgu: 'crit-soft', renk: 'crit' });
    }
    s += S.t(52, 300, 'A', { a: 'end', c: 'k b', renk: 'crit' }) + S.t(84, 300, 'V', { c: 'k b', renk: 'basic' });
    s += S.t(130, 100, 'Femur', { a: 'middle', c: 'k m' }) + S.t(134, 290, 'Tibia', { a: 'middle', c: 'k m' });
    return s;
  }
  function dizPanel(S, p) {
    const x0 = 372;
    let s = S.t(x0, 24, 'Renk anahtarı', { c: 'b' });
    [ ['Kemik', 'warn-soft', 'muted'], ['Kıkırdak / menisküs', 'accent-soft', 'accent'], ['Metal bileşen', 'line', 'ink'], ['Polietilen ara parça', 'paper', 'muted']].forEach(([ad, f, k], i) => {
      s += R(S, x0, 38 + i * 26, 18, 16, { f, s: k, w: 1.2 }) + S.t(x0 + 28, 51 + i * 26, ad, { c: 'k' });
    });
    const roz = {
      art: [ ['Günübirlik', 'basic'], ['Turnike isteğe bağlı', 'warn'], ['Nöroaksiyel: taburculuk uzayabilir', 'warn'], ['İntraartiküler LA + adjuvan', 'ok']],
      tka: [ ['Supin', 'basic'], ['Nöroaksiyel önerilir', 'ok'], ['Kesi öncesi TXA', 'ok'], ['BCIS olası (THA’dan az)', 'crit']],
      par: [ ['Kas koruyucu yaklaşım', 'basic'], ['Erken hareket', 'ok'], ['Seçilmişte aynı gün taburculuk', 'ok'], ['Sürekli PNB kateteri', 'accent']]
    }[p.tip];
    s += S.t(x0, 172, 'Bu girişimde', { c: 'b' });
    roz.forEach(([m, r], i) => { s += S.rozet(x0 + 125, 196 + i * 34, m, { dolgu: r + '-soft', renk: r, w: 250 }); });
    return s;
  }
  VIZ.kl17b_diz = (el) => SEKIL.sahne(el, {
    baslik: 'Diz: artroskopi, total ve parsiyel artroplasti, turnike açılması',
    vb: [640, 336], vbDar: [360, 690], hareket: true, sure: 12,
    secenek: { id: 'tip', ad: 'Girişim', liste: [{ d: 'art', ad: 'Artroskopi' }, { d: 'tka', ad: 'Total diz (TKA)' }, { d: 'par', ad: 'Parsiyel diz' }] },
    param: [{ id: 'tur', ad: 'Turnike (0 şişik · 1 indirildi)', min: 0, max: 1, adim: 1, deger: 0 }],
    ciz: (S, t, p) => S.dar
      ? G('translate(36 10)', diz(S, p, t)) + G('translate(-356 350)', dizPanel(S, p))
      : G('translate(40 8)', diz(S, p, t)) + dizPanel(S, p),
    metin: (p) => {
      const tur = p.tur >= 1;
      if (p.tip === 'art') return '<b>Diz artroskopisi</b> çoğunlukla günübirliktir; kansız alan için pnömatik turnike kullanılabilir ama zorunlu değildir. GA, nöroaksiyel, periferik blok ya da sedasyonla intraartiküler/periartiküler LA seçilebilir; nöroaksiyel sonrası taburculuk uzayabilir. İntraartiküler bupivakain ya da ropivakain birkaç saat analjezi sağlar; opioid, klonidin, ketorolak, adrenalin ve neostigmin süreyi uzatır. [[K7 s. 1517–1518]]' + (tur ? ' Turnike indirildi: dolaşım geri döner.' : '');
      if (p.tip === 'tka') return '<b>Total diz artroplastisi</b> supin yapılır; turnike kan kaybını sınırlar, kesi öncesi traneksamik asit önerilir. Nöroaksiyel teknik GA’ya göre enfeksiyon, ABH, pulmoner–tromboembolik olay ve düşmeleri azaltır. Femoral protezde BCIS THA’dan az olasıdır. ' + (tur ? '<b>Turnike indirilince</b> dolaşıma salınan emboliler sistemik hipotansiyona katkıda bulunabilir. ' : 'Turnikeyi indirerek emboli salınımını görün. ') + 'TKA ağrısı THA’dan şiddetli ve uzundur. [[K7 s. 1518–1519]]';
      return '<b>Parsiyel (tek kompartman) diz</b> ve kas koruyucu minimal invaziv yaklaşımlar kuadriseps hasarını azaltır; uygun hastada kısa yatış ya da aynı gün taburculuk olasıdır. Tek ya da sürekli periferik sinir blokları erken rehabilitasyonu kolaylaştırır; sürekli kateter infüzyonu taburculuk ölçütlerine ulaşmayı hızlandırır, 24/7/365 ekip bakımı ister. [[K7 s. 1520]]' + (tur ? ' Turnike indirilince emboli animasyonu TKA için kitapta anlatılan mekanizmanın şematik uzantısıdır (tek kompartman için kitapta ayrıca belirtilmez). [[K7 s. 1519]]' : '');
    }
  });

  /* ---------- 4) Şezlong (beach-chair) pozisyonu (SEKIL.cizim) ---------- */
  VIZ.kl17b_beachchair = (el) => SEKIL.cizim(el, {
    baslik: 'Omuz cerrahisinde şezlong (beach-chair) pozisyonu',
    giris: 'Şematik çizim. Numaralı noktalara veya listeye dokunarak şezlong pozisyonu, kan basıncı düzeyi ve omuz analjezisi kurallarını inceleyin. [[K7 s. 1521–1522]]',
    gorunumler: [
      {
        ad: 'Yandan görünüm',
        resim: 'img/klinik/17b-beachchair.webp',
        en: 1024,
        boy: 765,
        noktalar: [
          { x: 315, y: 140, ad: 'Baş ve boyun sabitleme', metin: 'Omuz ameliyatları oturur (şezlong) veya daha seyrek lateral dekübit pozisyonda yapılır; şezlong pozisyonu serebral perfüzyonda azalmaya yol açabilir. [[K7 s. 1521]]' },
          { x: 374, y: 148, ad: 'Dış kulak yolu ağzı (beyin düzeyi)', metin: 'Şezlong pozisyonunda körlük, inme ve hatta beyin ölümü bildirilmiştir; kan basıncı mutlaka beyin düzeyinde doğru değerlendirilmelidir. [[K7 s. 1521]]' },
          { x: 479, y: 148, ad: 'Arteriyel transdüser (beyin sapı hizası)', metin: 'Cerrah kontrollü hipotansiyon isterse intraarteriyel kan basıncı monitörizasyonu kullanılmalı ve transdüser beyin sapı düzeyine (dış kulak yolu ağzı) yerleştirilmelidir. [[K7 s. 1521]]' },
          { x: 376, y: 266, ad: 'Omuz cerrahi alanı ve blok/kateter', metin: 'İnterskalen blok (kateterli/katetersiz) idealdir; üst trunkus, supraklaviküler veya supraskapular–aksiller omuz bloğu seçeneklerdir. Doğrudan glenohumeral eklem içi bupivakain infüzyonu kondroliz nedeniyle önerilmez; subakromiyal ya da perinöral kateter 48–72 saat analjezi sağlar. [[K7 s. 1521–1522]]' },
          { x: 428, y: 292, ad: 'Üst kol NIBP manşonu (tercih edilen)', metin: 'Noninvaziv kan basıncı monitörizasyonunda manşon üst kola uygulanmalıdır. [[K7 s. 1521]]' },
          { x: 348, y: 368, ad: 'Gövde yükseltmesi (oturur pozisyon)', metin: 'Oturur (şezlong) pozisyon serebral perfüzyonu azaltabilir; genel anestezi uygulansa bile periferik sinir/brakiyal pleksus bloğu kas gevşemesi ve etkili intraoperatif–postoperatif analjezi sağlar. [[K7 s. 1521–1522]]' },
          { x: 736, y: 492, ad: 'Baldır NIBP uyarısı (+40 mmHg fark)', metin: 'Aynı hastada baldırdan ölçülen sistolik kan basıncı brakiyal ölçümden 40 mmHg daha yüksek olabileceğinden şezlong pozisyonunda manşon baldıra takılmamalıdır. [[K7 s. 1521]]' }
        ]
      }
    ]
  });

  /* =====================================================================
     5) Yehova şahidi: kesintisiz ANH devresi ve ağır aneminin fizyolojisi
     ===================================================================== */
  function anh(S, p, t) {
    const k = p.k, D = S.dar;
    const L = D
      ? { cx: 180, cy: 132, rx: 118, ry: 78, kr: [14, 8, 46, 64], bx: [28, 108, 188, 268], by: 300, bw: 56, bh: 84, man: 420, st: [150, 468] }
      : { cx: 150, cy: 176, rx: 112, ry: 92, kr: [18, 18, 52, 66], bx: [320, 386, 452, 518], by: 64, bw: 54, bh: 92, man: 200, st: [580, 250] };
    let s = '';
    /* dolaşım halkası */
    const halka = [];
    for (let i = 0; i <= 48; i++) { const f = (i / 48) * 2 * Math.PI; halka.push([L.cx + L.rx * Math.cos(f), L.cy + L.ry * Math.sin(f)]); }
    s += P(S, S.d(halka), { s: 'crit', w: 26, op: 0.9 - k * 0.12 }) + P(S, S.d(halka), { s: 'crit-soft', w: 19 });
    s += S.akis(halka, t, { renk: 'crit', n: 12 - 2 * k, hiz: 0.08, r: 4.5 });
    if (k > 0) s += S.akis(halka, t + 0.37, { renk: 'basic', n: 2 * k, hiz: 0.08, r: 4 });
    s += S.t(L.cx, L.cy - 6, 'Hastanın dolaşımı', { a: 'middle', c: 'b' });
    s += S.t(L.cx, L.cy + 16, k === 0 ? 'Preop Hct %47' : 'Normovolemik seyrelme', { a: 'middle', c: 'k', renk: k === 0 ? 'ink' : 'basic' });
    /* kristalloid / kolloid torbası */
    const [kx, ky, kw, kh] = L.kr;
    s += P(S, torba(kx, ky, kw, kh), { f: 'basic-soft', s: 'basic', w: 1.4 });
    const kHat = D ? [ [kx + kw / 2, ky + kh + 9], [kx + kw / 2, 84], [L.cx - L.rx * 0.72, L.cy - L.ry * 0.7]] : [ [kx + kw / 2, ky + kh + 9], [kx + kw / 2, 104], [L.cx - L.rx * 0.72, L.cy - L.ry * 0.7]];
    s += P(S, S.d(kHat), { s: 'basic', w: 2.4 });
    if (k > 0) s += S.akis(kHat, t, { renk: 'basic', n: 3, hiz: 0.5, r: 3 });
    s += S.t(D ? kx + kw + 8 : kx + kw + 8, ky + 16, ['Kristalloid /', 'kolloid'], { c: 'k', renk: 'basic', lh: 15 });
    /* kesintisiz hat ve ANH torbaları */
    const cik = D ? [L.cx, L.cy + L.ry] : [L.cx + L.rx, L.cy];
    const hat = D ? [cik, [L.cx, L.man]] : [cik, [L.bx[0] - 20, L.cy], [L.bx[0] - 20, L.man + 30]];
    const yat = D ? [ [L.bx[0] + L.bw / 2, L.man], [L.bx[3] + L.bw / 2, L.man]] : [ [L.bx[0] - 20, L.man + 30], [L.bx[3] + L.bw / 2, L.man + 30]];
    s += P(S, S.d(hat), { s: 'muted', w: 3 }) + P(S, S.d(yat), { s: 'muted', w: 3 });
    L.bx.forEach((bx, i) => {
      const dolu = i < k, by = L.by, alt = by + L.bh + 9;
      const yHat = D ? L.man : L.man + 30;
      s += P(S, `M${bx + L.bw / 2} ${alt}L${bx + L.bw / 2} ${yHat}`, { s: 'muted', w: 3 });
      s += P(S, torba(bx, by, L.bw, L.bh), dolu ? { f: 'crit', s: 'crit', w: 1.4, op: 0.85 } : { f: 'paper', s: 'muted', w: 1.4, k: '4 3' });
      s += S.t(bx + L.bw / 2, by - 8, `${i + 1}`, { a: 'middle', c: 'k b' });
    });
    if (k > 0) {
      const hedef = L.bx[k - 1] + L.bw / 2;
      const yol = D ? [cik, [L.cx, L.man], [hedef, L.man], [hedef, L.by + L.bh + 9]] : [cik, [L.bx[0] - 20, L.cy], [L.bx[0] - 20, L.man + 30], [hedef, L.man + 30], [hedef, L.by + L.bh + 9]];
      s += S.akis(yol, t, { renk: 'crit', n: 4, hiz: 0.35, r: 3.5 });
    }
    s += D ? S.t(170, L.by - 44, ['ANH torbaları', '(en çok 4 ünite)'], { a: 'end', c: 'k b', lh: 17 })
      : S.t(L.bx[0], L.by - 30, 'Antikoagülanlı torbalar (en çok 4 ünite)', { c: 'k b' });
    s += D ? S.rozet(180, L.man + 24, 'Dolaşımla kesintisiz bağlantı', { dolgu: 'ok-soft', renk: 'ok' })
      : S.rozet(420, L.man + 56, 'Dolaşımla kesintisiz bağlantı', { dolgu: 'ok-soft', renk: 'ok' });
    /* reddedilen: depolanmış otolog kan */
    const [sx, sy] = L.st;
    s += P(S, torba(sx, sy, 44, 64), { f: 'crit-soft', s: 'muted', w: 1.4 });
    s += P(S, `M${sx - 6} ${sy - 4}L${sx + 50} ${sy + 72}M${sx + 50} ${sy - 4}L${sx - 6} ${sy + 72}`, { s: 'crit', w: 3.5 });
    s += D ? S.t(sx + 60, sy + 26, ['Depolanmış', 'otolog kan: ret'], { c: 'k', renk: 'crit', lh: 17 })
      : S.t(sx - 8, sy + 46, ['Depolanmış', 'otolog kan: ret'], { a: 'end', c: 'k', renk: 'crit', lh: 15 });
    return s;
  }
  function anemi(S, p, t) {
    const k = p.k, D = S.dar, u = k / 4;
    let s = '';
    const vx0 = D ? 16 : 24, vx1 = D ? 344 : 330, vy = D ? 96 : 150, r = 26 + 10 * u;
    s += S.t(vx0, D ? 22 : 40, 'Arteriyol (boyuna kesit)', { c: 'k m' });
    s += R(S, vx0, vy - r, vx1 - vx0, 2 * r, { f: 'crit-soft', r: 0, op: 0.9 - 0.4 * u });
    s += P(S, `M${vx0} ${n1(vy - r)}L${vx1} ${n1(vy - r)}M${vx0} ${n1(vy + r)}L${vx1} ${n1(vy + r)}`, { s: 'crit', w: 4 });
    const nh = 16 - 3 * k;
    for (let i = 0; i < nh; i++) {
      const yy = vy + (((i * 37) % 9) - 4) * (r / 6);
      s += S.akis([ [vx0, yy], [vx1, yy]], t + i * 0.53, { renk: 'crit', n: 1, hiz: 0.15 + 0.1 * u, r: 6 });
    }
    s += S.ok([ [vx0 + 10, vy + r + 22], [vx1 - 10, vy + r + 22]], { renk: 'muted', w: 1.4 + 2.6 * u });
    s += S.t((vx0 + vx1) / 2, vy + r + 44, k === 0 ? 'Normal viskozite ve tonus' : 'Viskozite ↓ · vazodilatasyon → SVR ↓, akım ↑', { a: 'middle', c: 'k', renk: k ? 'accent' : 'muted' });
    if (k === 4) s += S.rozet((vx0 + vx1) / 2, vy - r - 22, 'Hb < 5 g/dL (kitaptaki eşik)', { dolgu: 'crit-soft', renk: 'crit' });
    /* yanıt göstergeleri: merkezden sola (↓) ya da sağa (↑) dolan çubuklar */
    const gx = D ? 16 : 372, gy = D ? 238 : 36, tx = D ? 206 : 516, tw = D ? 136 : 112, sat = D ? 38 : 33;
    s += S.t(gx, gy - 8, 'Normovolemide yanıt (↓ sol · ↑ sağ)', { c: 'k b' });
    const sat_ = [ ['Viskozite', -1], ['SVR', -1], ['Atım hacmi', 1], ['Kalp debisi', 1], ['KB ve KH', 0], ['Koroner/serebral akım', 1], ['SvO₂', -1], ['Yara sızıntısı', k === 4 ? 1 : 0]];
    sat_.forEach(([ad, yon], i) => {
      const y = gy + 18 + i * sat, cxm = tx + tw / 2;
      s += S.t(gx, y + 5, ad, { c: 'k' });
      s += R(S, tx, y - 7, tw, 14, { f: 'paper', s: 'line', r: 7 }) + P(S, `M${cxm} ${y - 10}L${cxm} ${y + 10}`, { s: 'muted', w: 1 });
      const L = (tw / 2 - 2) * (ad === 'Yara sızıntısı' ? (k === 4 ? 1 : 0) : u);
      if (yon > 0) s += R(S, cxm, y - 5, L, 10, { f: 'ok', r: 5, op: 0.85 });
      else if (yon < 0) s += R(S, cxm - L, y - 5, L, 10, { f: ad === 'SvO₂' ? 'warn' : 'basic', r: 5, op: 0.85 });
      else s += R(S, cxm - 6, y - 5, 12, 10, { f: 'muted', r: 5, op: 0.6 });
    });
    return s;
  }
  VIZ.kl17b_yehova = (el) => SEKIL.sahne(el, {
    baslik: 'Yehova şahidi: kesintisiz hemodilüsyon devresi ve ağır anemi fizyolojisi',
    vb: [640, 330], vbDar: [360, 560], hareket: true, sure: 20,
    secenek: { id: 'v', ad: 'Görünüm', liste: [{ d: 'anh', ad: 'Kesintisiz ANH devresi' }, { d: 'anemi', ad: 'Ağır anemi fizyolojisi' }] },
    param: [{ id: 'k', ad: 'Seyrelme kademesi (ANH’de alınan ünite · şematik ölçek)', min: 0, max: 4, adim: 1, deger: 2 }],
    ciz: (S, t, p) => (p.v === 'anh' ? anh(S, p, t) : anemi(S, p, t)),
    metin: (p) => p.v === 'anh'
      ? `<b>Akut normovolemik hemodilüsyon (ANH):</b> bazı Yehova şahitleri, kan dolaşımla her an bağlantılı kalmak koşuluyla kabul eder. Ameliyattan hemen önce en çok 4 ünite kan, hastaya sürekli bağlı antikoagülanlı torbalara alınır; yerine kabul edilen kolloid ya da kristalloid verilir ve kan gerektikçe geri verilir (şu an ${p.k} ünite). İntraoperatif kan kurtarma da aynı koşulla kabul edilebilir; ayrılıp saklanan preoperatif otolog kan ise kabul edilmez. [[K7 s. 1523–1524]]`
      : `<b>Ağır anemi${p.k === 4 ? ' (Hb &lt;5 g/dL)' : ''}:</b> normovolemi korunur ve önceden ciddi organ bozukluğu yoksa ağır anemi şaşırtıcı ölçüde iyi tolere edilir. Viskozite düşer, vazodilatasyonla SVR azalır ve akım artar; atım hacmi artışıyla kalp debisi yükselir, KB ve KH görece değişmez. KAH ya da karotis darlığı yoksa koroner ve serebral akım artar; SvO₂ düşüşü doku O₂ ekstraksiyonunun arttığını gösterir. Aşırı anemide dilüsyonel koagülopatiyle yara sızıntısı olabilir. Hb &lt;5 g/dL’de kalp debisi, O₂ sunumu ve tüketimi optimize edilir. [[K7 s. 1524–1525]]`
  });
})();
