/* Ders 36e: Pediatrik gövde, baş–boyun blokları ve IVRA — şekiller (K8 C2 s. 844–856). Tarifler: docs/tasarim/kl36e.md
   Doku renkleri (kas, kemik, yağ, sinir, damar) iki temada aynıdır; yazı ve işaretler tema değişkenlerini kullanır. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K = (s) => `[[K8 C2 s. ${s}]]`;
  const mlTr = (v) => String(Math.round(v * 1000) / 1000);
  const n1 = (v) => (Math.round(v * 10) / 10).toFixed(1);
  const f = (v) => Math.round(v * 10) / 10;
  const R_ = { ilac: '#58BDEB', sinir: '#F3C431', arter: '#C92A2A', ven: '#3A62B8', fasya: '#F4EFE6', kemikK: '#A98C58' };

  /* ---------- ortak doku ve alet çizimleri ---------- */
  const defs = (k) => {
    const i = `kl36e-${k}-`;
    const lif = (ad, r) => `<pattern id="${i}${ad}" width="34" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(${r})"><path d="M0 2.5q8.5-2 17 0t17 0M0 8q8.5 2 17 0t17 0" fill="none" stroke="#7C221F" stroke-width="1" opacity=".5"/><path d="M3 5.2q8 1.4 16 0t13 0" fill="none" stroke="#F0A096" stroke-width=".9" opacity=".6"/></pattern>`;
    return `<defs><linearGradient id="${i}kas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CF5B52"/><stop offset=".5" stop-color="#B8433C"/><stop offset="1" stop-color="#98312D"/></linearGradient>
<linearGradient id="${i}deri" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3C9A9"/><stop offset="1" stop-color="#DE9F7E"/></linearGradient>
<linearGradient id="${i}kemik" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6EBCD"/><stop offset="1" stop-color="#D3BA85"/></linearGradient>
<linearGradient id="${i}celik" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3F6F8"/><stop offset="1" stop-color="#9AA6AF"/></linearGradient>
<pattern id="${i}yag" width="26" height="20" patternUnits="userSpaceOnUse"><rect width="26" height="20" fill="#F3CC72"/><path d="M2 7q5-7 11 0q-4 7-11 0zM14 4q6-5 11 2q-5 6-11-2zM8 16q6-6 12 0q-6 6-12 0z" fill="#F9DE9B" stroke="#DCA645" stroke-width=".8"/></pattern>
<pattern id="${i}spon" width="13" height="12" patternUnits="userSpaceOnUse"><rect width="13" height="12" fill="#E3CB96"/><ellipse cx="3.5" cy="3.5" rx="2" ry="1.4" fill="#AD8748"/><ellipse cx="9.6" cy="5" rx="1.5" ry="1.9" fill="#BB9656"/><ellipse cx="5.4" cy="9.2" rx="1.7" ry="1.3" fill="#AD8748"/></pattern>
<pattern id="${i}akc" width="15" height="13" patternUnits="userSpaceOnUse"><rect width="15" height="13" fill="#E7A2A8"/><circle cx="4" cy="4" r="3" fill="#F2C0C2" stroke="#CF7F89" stroke-width=".7"/><circle cx="11" cy="8.6" r="3.2" fill="#EFB6BA" stroke="#CF7F89" stroke-width=".7"/></pattern>
<pattern id="${i}nokta" width="9" height="8" patternUnits="userSpaceOnUse"><circle cx="2.4" cy="2.4" r="1.7" fill="none" stroke="#7C221F" stroke-width=".7" opacity=".55"/><circle cx="6.8" cy="6" r="1.6" fill="none" stroke="#F0A096" stroke-width=".7" opacity=".6"/></pattern>
${lif('lif', 0)}${lif('lif1', 24)}${lif('lif2', -24)}${lif('lif3', 68)}</defs>`;
  };
  const u = (k, n) => `url(#kl36e-${k}-${n})`;
  const yol = (d, fill, stroke, w, ek) => `<path d="${d}" fill="${fill || 'none'}"${stroke ? ` stroke="${stroke}" stroke-width="${w || 1.5}" stroke-linecap="round" stroke-linejoin="round"` : ''} ${ek || ''}/>`;
  const kas = (k, d, p) => yol(d, u(k, 'muscle'), '#7C221F', 1) + yol(d, u(k, p || 'lif'));
  const kemik = (k, d, ic) => yol(d, ic ? u(k, 'spon') : u(k, 'bone'), R_.kemikK, ic ? 3.2 : 1.6) + (ic ? yol(d, 'none', '#F3E6C4', 1.6) : '');
  /* iki eğri arasındaki bant */
  const bant = (a, b, x0, x1) => { const n = 44, p = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; p.push(f(x) + ' ' + f(a(x))); } for (let i = n; i >= 0; i--) { const x = x0 + (x1 - x0) * i / n; p.push(f(x) + ' ' + f(b(x))); } return 'M' + p.join('L') + 'Z'; };
  const egri = (a, x0, x1) => { const n = 44, p = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; p.push(f(x) + ' ' + f(a(x))); } return 'M' + p.join('L'); };
  const kirpik = (k, n, x, y, w, h, ic) => `<clipPath id="kl36e-${k}-${n}"><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="10"/></clipPath><g clip-path="url(#kl36e-${k}-${n})">${ic}</g><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="10" fill="none" stroke="var(--line)" stroke-width="1.4"/>`;
  const grup = (x, y, s, ic) => `<g transform="translate(${f(x)} ${f(y)}) scale(${Math.round(s * 1000) / 1000})">${ic}</g>`;
  /* iğne: göbek (hub) + çelik gövde + eğik uç */
  const igne = (a, b, o = {}) => {
    const g = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, L = Math.hypot(b[0] - a[0], b[1] - a[1]), w = o.w || 3.4;
    return `<g transform="translate(${f(a[0])} ${f(a[1])}) rotate(${f(g)})"><path d="M0 ${-w / 2}H${f(L - w * 1.8)}L${f(L)} ${w / 2}H0Z" fill="#D7DFE5" stroke="#3E4A53" stroke-width="1"/>${o.hubsuz ? '' : `<path d="M-19 -6.5H-7L2 -2.6V2.6L-7 6.5H-19Z" fill="#E8F2F7" stroke="#3E4A53" stroke-width="1.1"/><path d="M-15 -6.5V6.5" stroke="#3E4A53" stroke-width="1"/>`}</g>`;
  };
  /* lineer prob: kablo, gövde, yüz */
  const prob = (k, x, y, w) => `<path d="M${x} ${y - 40}v-14" stroke="#4A5560" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${x - w * 0.28} ${y - 42}h${w * 0.56}q5 0 6 6l${w * 0.16} 18v12q0 4-5 4h-${w * 0.94}q-5 0-5-4v-12l${w * 0.16}-18q1-6 6-6z" fill="${u(k, 'celik')}" stroke="#4A5560" stroke-width="1.3"/><rect x="${x - w / 2}" y="${y - 7}" width="${w}" height="7" rx="3" fill="#4A5560"/>`;
  /* etiket: kâğıt zeminli küçük yazı; o.to = gösterdiği nokta */
  const et = (S, x, y, s, o = {}) => {
    const fs = S.dar ? 13.5 : 13, w = s.length * fs * 0.56 + 13, h = fs + 8;
    let x0 = o.a === 'end' ? x - w : o.a === 'start' ? x : x - w / 2;
    x0 = S.clamp(x0, 3, S.w - w - 3);
    let g = '';
    if (o.to) { const px = S.clamp(o.to[0], x0 + 4, x0 + w - 4); const py = o.to[1] > y ? y + h / 2 : y - h / 2, yy = Math.abs(o.to[1] - y) < h / 2 ? y : py, xx = Math.abs(o.to[1] - y) < h / 2 ? (o.to[0] > x0 ? x0 + w : x0) : px; g = `<path d="M${f(xx)} ${f(yy)}L${f(o.to[0])} ${f(o.to[1])}" stroke="var(--paper)" stroke-width="3.4"/><path d="M${f(xx)} ${f(yy)}L${f(o.to[0])} ${f(o.to[1])}" stroke="var(--ink)" stroke-width="1.3"/><circle cx="${f(o.to[0])}" cy="${f(o.to[1])}" r="2.8" fill="var(--ink)" stroke="var(--paper)" stroke-width="1"/>`; }
    return g + `<rect x="${f(x0)}" y="${f(y - h / 2)}" width="${f(w)}" height="${f(h)}" rx="6" fill="var(--paper)" stroke="${o.renk ? S.renk(o.renk) : 'var(--line)'}" stroke-width="${o.renk ? 1.8 : 1.1}"/><text x="${f(x0 + w / 2)}" y="${f(y + fs * 0.36)}" text-anchor="middle" class="sk-t kl36e-et" style="font-size:${fs}px">${s}</text>`;
  };
  /* resim penceresi: kirp = resimdeki alan; ic = resim koordinatında çizilen ekler; p() resim noktasını sahneye çevirir */
  const pencere = (ad, en, boy, kirp, x, y, w, ic) => {
    const s = w / kirp[2], h = kirp[3] * s;
    return { h, s, p: (a, b) => [x + (a - kirp[0]) * s, y + (b - kirp[1]) * s],
      svg: `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="10" fill="#FFFFFF"/><svg x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" viewBox="${kirp.join(' ')}"><image href="../img/${ad}.webp" x="0" y="0" width="${en}" height="${boy}"/>${ic || ''}</svg><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="10" fill="none" stroke="var(--line)" stroke-width="1.4"/>` };
  };
  const damla = (x, y, rx, ry, op) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(Math.max(0, rx))}" ry="${f(Math.max(0, ry))}" fill="${R_.ilac}" stroke="#E9F8FF" stroke-width="1.6" opacity="${op || 0.85}"/>`;
  /* şırınga: dik, ucu altta; oran 0–1 */
  const siringa = (x, y, w, h, oran, renk) => {
    const dol = h * oran; let s = `<path d="M${x - 3} ${y + h}h6l-1 10h-4z" fill="#DCE6EC" stroke="#51606B"/><path d="M${x - w * 0.14} ${y - 26}h${w * 0.28}v${f(26 + h - dol)}h-${w * 0.28}z" fill="#C3CED6" stroke="#51606B"/><rect x="${x - w * 0.42}" y="${y - 31}" width="${w * 0.84}" height="6" rx="3" fill="#8D9AA5"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="4" fill="#F4FAFD" fill-opacity=".55" stroke="#51606B" stroke-width="1.5"/><rect x="${x - w / 2 + 2}" y="${f(y + h - dol)}" width="${w - 4}" height="${f(dol)}" rx="2" fill="${renk || R_.ilac}" opacity=".88"/><rect x="${x - w / 2 + 1}" y="${f(y + h - dol - 8)}" width="${w - 2}" height="8" rx="2" fill="#3A444C"/><path d="M${x - w * 0.75} ${y}h${w * 1.5}" stroke="#51606B" stroke-width="4" stroke-linecap="round"/>`;
    for (let i = 1; i < 6; i++) s += `<path d="M${x + w / 2} ${f(y + h * i / 6)}h-${w * 0.28}" stroke="#51606B" stroke-width="1"/>`;
    return s;
  };
  /* bağırsak ansları (periton boşluğu) */
  const anslar = (x0, x1, y, h) => { let s = ''; const r = h * 0.42; for (let x = x0 + r, i = 0; x < x1 + r; x += r * 2.1, i++) s += `<ellipse cx="${f(x)}" cy="${f(y + h * (i % 2 ? 0.64 : 0.5))}" rx="${f(r * 1.05)}" ry="${f(r * 0.85)}" fill="#E9B1A6" stroke="#B9756C" stroke-width="1.4"/><ellipse cx="${f(x - r * 0.2)}" cy="${f(y + h * (i % 2 ? 0.56 : 0.42))}" rx="${f(r * 0.5)}" ry="${f(r * 0.22)}" fill="#F7D3CA"/>`; return s; };

  /* ---------- 1 ameliyat haritası ---------- */
  const HAR = {
    kasik: { z: [185, 270, 140, 140], ad: 'Ilioinguinal–iliohypogastric', alan: 'M207 302C222 298 240 326 250 352C254 366 246 376 236 368C220 354 202 330 202 314C202 308 204 303 207 302Z', kesi: 'M214 340L236 356', ig: [[216, 308]], m: `<b>Groin (hernia, hydrocele).</b> Ilioinguinal–iliohypogastric block; TAP block is an alternative. For orchidopexy, add a genitofemoral block or scrotal infiltration. ${K('845–847')}` },
    gobek: { z: [185, 208, 140, 140], ad: 'Rectus sheath, bilateral', alan: 'M215 276C215 252 235 246 255 246C275 246 295 252 295 276C295 302 275 308 255 308C235 308 215 302 215 276Z', kesi: 'M255 252V296', ig: [[226, 277], [284, 277]], m: `<b>Umbilicus and midline (umbilical hernia, pyloromyotomy, laparoscopy).</b> Rectus sheath; two entries, one on each side of the umbilicus. ${K('845')}` },
    penis: { z: [185, 310, 140, 140], ad: 'Penile or pudendal', alan: 'M241 372C241 358 269 358 269 372C269 396 262 404 255 404C248 404 241 396 241 372Z', kesi: '', ig: [[248, 356], [262, 356]], m: `<b>Penis (circumcision, phimosis).</b> Adrenaline is contraindicated in penile block. Pudendal block is also an option. ${K('847–848')}` },
    torak: { z: [698, 140, 140, 140], ad: 'Paravertebral T5–T6', alan: 'M768 186C790 188 808 192 820 200L819 236C806 228 788 224 768 222Z', kesi: 'M788 204Q806 210 818 228', ig: [[778, 205]], m: `<b>Thoracotomy.</b> Paravertebral T5–T6; intercostal and ESP blocks have also been reported. ${K('848–850')}` },
    subk: { z: [185, 180, 140, 140], ad: 'Paravertebral T9–T10', alan: 'M256 216C276 216 296 222 309 232L307 262C292 254 274 250 256 250Z', kesi: 'M264 224Q284 232 301 250', ig: [], arka: [759, 240], m: `<b>Unilateral subcostal incision (kidney, cholecystectomy, splenectomy).</b> Paravertebral T9–T10; the needle enters from the back. ${K('849')}` },
    dudak: { yuz: 1, ad: 'Infraorbital ± external nasal', alan: '', kesi: '', ig: [], m: `<b>Cleft lip.</b> Infraorbital block; very effective together with the external nasal block. ${K(851)} ${K(854)}` }
  };
  VIZ.kl36e_harita = (el) => SEKIL.sahne(el, { vb: [640, 290], vbDar: [380, 572], baslik: 'Block area by operation',
    secenek: { id: 'a', ad: 'Operation', liste: [{ d: 'kasik', ad: 'Groin' }, { d: 'gobek', ad: 'Umbilicus' }, { d: 'penis', ad: 'Penis' }, { d: 'torak', ad: 'Thoracotomy' }, { d: 'subk', ad: 'Subcostal' }, { d: 'dudak', ad: 'Cleft lip' }] },
    ciz: (S, t, p) => {
      const h = HAR[p.a];
      const ig = (q, r) => `<circle cx="${q[0]}" cy="${q[1]}" r="${r}" fill="var(--c-clin)" stroke="#fff" stroke-width="${r * 0.4}"/><circle cx="${q[0]}" cy="${q[1]}" r="${r * 0.3}" fill="#fff"/>`;
      const ek = (r) => (h.alan ? yol(h.alan, R_.ilac, '#1D7FAF', 1.2, 'fill-opacity=".5"') : '') + (h.kesi ? yol(h.kesi, 'none', '#C4161C', 2.6) : '') + h.ig.map((q) => ig(q, r)).join('');
      const cer = h.yuz ? [226, 40, 58, 66] : h.z;
      const A = pencere('klinik/36a-cocuk-blok', 1024, 683, [0, 0, 1024, 683], 2, S.dar ? 4 : 20, S.dar ? 376 : 372, ek(7) + (h.arka ? ig(h.arka, 8) : '') + `<rect x="${cer[0]}" y="${cer[1]}" width="${cer[2]}" height="${cer[3]}" rx="6" fill="none" stroke="var(--accent)" stroke-width="4"/>`);
      const w = S.dar ? 272 : 250, x = S.dar ? 54 : 386, y = S.dar ? 270 : 6;
      const B = h.yuz
        ? pencere('anatomi/06b-yuz', 1024, 1024, [330, 400, 380, 380], x, y, w, yol('M506 640C560 628 615 645 655 700L625 722C585 702 545 704 506 712Z', R_.ilac, '#1D7FAF', 3, 'fill-opacity=".6"') + yol('M535 718L548 619', 'none', '#C4161C', 7) + ig([668, 553], 13) + ig([547, 523], 13))
        : pencere('klinik/36a-cocuk-blok', 1024, 683, h.z, x, y, w, ek(4.2));
      return A.svg + B.svg + et(S, x + w / 2, y + w + (S.dar ? 15 : 15), h.ad, { renk: 'accent' });
    },
    metin: (p) => HAR[p.a].m + ' <span>Blue: area to be numbed; red: incision; dot: needle.</span>' });

  /* ---------- 2 + 3 rektus kılıfı kesiti ---------- */
  function rektus(k, W, v, uc) {
    const s = W / 640, X = (x) => x * s, cx = X(290), hw = X(50 + 105 * Math.sqrt(v));
    const m = (x) => Math.pow(Math.max(0, Math.sin(Math.PI * S01((x - X(70)) / X(440)))), 0.55);
    const g = (x) => Math.max(0, 1 - Math.pow((x - cx) / hw, 2));
    const ust = (x) => 126 - 30 * m(x) - 9 * v * g(x);
    const alt = (x) => 134 + 30 * m(x) - 24 * v * g(x);
    const arka = (x) => 137 + 31 * m(x) + 7 * v * g(x);
    const per = (x) => arka(x) + 9;
    const x0 = X(70), x1 = X(510);
    let s1 = `<rect x="0" y="0" width="${W}" height="250" fill="#F5E4DF"/>` + anslar(0, W, 182, 62);
    s1 += yol(bant(() => 60, per, 0, W), '#F1D9CF');
    s1 += yol(bant(() => 62, (x) => ust(x) - 3, 0, W), u(k, 'yag')) + `<rect x="0" y="48" width="${W}" height="15" fill="${u(k, 'deri')}"/><path d="M0 63H${W}" stroke="#C98565" stroke-width="1.4"/>`;
    /* yan kaslar: semilunar hattın dışında üç tabaka */
    [[112, 126, 'lif1'], [128, 141, 'lif2'], [143, 155, 'lif']].forEach((q) => { s1 += kas(k, `M${X(528)} ${133 + (q[0] - 133) * 0.35}C${X(560)} ${q[0]} ${X(600)} ${q[0] - 4} ${W} ${q[0] - 6}V${q[1] - 4}C${X(600)} ${q[1] - 2} ${X(560)} ${q[1]} ${X(528)} ${133 + (q[1] - 133) * 0.35}Z`, q[2]); });
    s1 += kas(k, bant(ust, alt, x0, x1), 'lif');
    if (uc !== 'peri' && uc !== 'yuzey' && v > 0.01) s1 += yol(bant(alt, arka, Math.max(x0, cx - hw), Math.min(x1, cx + hw)), R_.ilac, '#E9F8FF', 1.4);
    s1 += yol(`M0 ${ust(x0) - 2}L${x0} ${ust(x0) - 2}`, 'none', R_.fasya, 12) + yol(egri(ust, x0, x1), 'none', '#B9AE9C', 5) + yol(egri(ust, x0, x1) + `L${X(530)} 131`, 'none', R_.fasya, 3.4);
    s1 += yol(egri(arka, x0, x1), 'none', '#B9AE9C', 5) + yol(egri(arka, x0, x1) + `L${X(530)} 133`, 'none', R_.fasya, 3.4) + yol(egri(per, 0, W), 'none', '#B5577A', 2.6);
    return { svg: s1, ust, alt, arka, per, X, cx };
  }
  const S01 = (v) => Math.max(0, Math.min(1, v));
  VIZ.kl36e_rektus = (el) => SEKIL.sahne(el, { vb: [640, 312], vbDar: [380, 330], baslik: 'Rectus sheath block, transverse section',
    param: [{ id: 'v', ad: 'Volume given', min: 0, max: 0.1, adim: 0.01, deger: 0.06, birim: 'mL/kg' }],
    ciz: (S, t, p) => {
      const v = p.v / 0.1, W = S.w, q = rektus('rektus', W, v), o = S.dar ? 46 : 22, X = q.X;
      const uc = [q.cx + X(34), q.arka(q.cx + X(34)) - 3.5], gir = [uc[0] + uc[1] - 22, 22];
      let s = defs('rektus') + `<g transform="translate(0 ${o})">` + kirpik('rektus', 'c', 1, 48, W - 2, 200, q.svg) + prob('rektus', X(250), 48, X(220)) + igne(gir, uc) + '</g>';
      const y = (n) => n + o;
      s += et(S, X(60), y(88), 'Anterior sheath', { a: 'start', to: [X(170), y(q.ust(X(170)))] });
      s += et(S, X(290), y(q.ust(q.cx) + 24), 'Rectus muscle');
      s += et(S, X(20), y(196), 'Posterior sheath', { a: 'start', to: [X(140), y(q.arka(X(140)))] });
      s += et(S, X(S.dar ? 330 : 260), y(228), 'Peritoneum', { to: [X(S.dar ? 250 : 220), y(q.per(X(S.dar ? 250 : 220)))] });
      s += et(S, X(636), y(S.dar ? 210 : 196), 'Linea semilunaris', { a: 'end', to: [X(528), y(133)] });
      s += et(S, X(52), o + 26, 'Medial') + et(S, X(S.dar ? 590 : 610), S.dar ? 14 : o + 62, 'Lateral', { a: 'end' });
      return s;
    },
    metin: (p) => p.v < 0.005 ? `The tip is just in front of the posterior sheath; the space is still closed. ${K(845)}` : p.v < 0.095 ? `<b>${String(p.v.toFixed(2))} mL/kg.</b> Hydrodissection opens the space: the muscle rises. ${K(845)}` : `<b>0.1 mL/kg.</b> Biconvex shadow: the drug is in the right place; the second side is done separately. ${K(845)}` });

  const KON = { dogru: ['Correct site', 'ok', 88, 44, `Ultrasound increases the rate of correct needle placement from 44% to 88%. ${K(845)}`], peri: ['Intraperitoneal', 'crit', 11.5, 34.5, `The tip has passed the peritoneum: 11.5% with ultrasound, 34.5% with the fascial click. ${K(845)}`], yuzey: ['Too superficial', 'warn', 0, 20.9, `The tip has not reached the posterior sheath: 0% with ultrasound, 20.9% with the fascial click. ${K(845)}`] };
  VIZ.kl36e_konum = (el) => {
    const bit = SEKIL.sahne(el, { vb: [640, 392], vbDar: [380, 420], baslik: 'Needle tip position: ultrasound and fascial click',
      secenek: { id: 'd', ad: 'Needle tip', liste: [{ d: 'dogru', ad: 'Correct site' }, { d: 'peri', ad: 'Intraperitoneal' }, { d: 'yuzey', ad: 'Too superficial' }] },
      ciz: (S, t, p) => {
        const W = S.w, x0 = S.dar ? 8 : 112, bw = W - x0 - 10, X = (v) => x0 + bw * v / 100;
        let s = defs('konum');
        [['Ultrasound', 2], ['Fascial click', 3]].forEach((r, i) => {
          const y = S.dar ? 24 + i * 62 : 12 + i * 46, h = 32; let a = 0;
          s += S.dar ? S.t(x0, y - 7, r[0], { c: 'b' }) : S.t(x0 - 10, y + 21, r[0], { a: 'end', c: 'b' });
          s += `<rect x="${x0}" y="${y}" width="${bw}" height="${h}" fill="none" stroke="var(--line)"/>`;
          Object.keys(KON).forEach((d) => {
            const v = KON[d][r[1]]; if (!v) return; const on = d === p.d;
            s += `<g class="kl36e-tik" data-d="${d}"><rect x="${f(X(a)) + 1}" y="${on ? y - 3 : y}" width="${f(bw * v / 100) - 2}" height="${on ? h + 6 : h}" rx="3" fill="var(--${KON[d][1]})" opacity="${on ? 1 : 0.38}"/><text x="${f(X(a + v / 2))}" y="${y + 21}" text-anchor="middle" class="sk-t" style="font-size:14px;font-weight:700;fill:${on ? 'var(--paper)' : 'var(--ink)'}">${String(v)}</text></g>`; a += v;
          });
        });
        const ya = S.dar ? 130 : 100;
        [0, 25, 50, 75, 100].forEach((v) => { s += `<path d="M${f(X(v))} ${ya - 5}v5" stroke="var(--muted)"/>` + S.t(X(v), ya + 14, v + (v === 100 ? ' %' : ''), { a: v === 100 ? 'end' : v ? 'middle' : 'start', c: 'k m' }); });
        const o = S.dar ? 146 : 122, q = rektus('konum', W, p.d === 'dogru' ? 0.8 : 0, p.d), xt = q.cx + q.X(20);
        const yt = p.d === 'dogru' ? q.arka(xt) - 3.5 : p.d === 'peri' ? q.per(xt) + 22 : q.ust(xt) + 13;
        const su = p.d === 'peri' ? damla(xt, yt + 4, q.X(70), 11) : p.d === 'yuzey' ? damla(xt, yt, q.X(62), 9) : '';
        s += `<g transform="translate(0 ${o})">` + kirpik('konum', 'c', 1, 48, W - 2, 200, q.svg + su) + igne([q.X(570), 22], [xt, yt]) + '</g>';
        s += et(S, q.X(20), o + 92, 'Rectus muscle', { a: 'start', to: [q.X(150), o + q.ust(q.X(150)) + 14] }) + et(S, q.X(20), o + 204, 'Posterior sheath', { a: 'start', to: [q.X(120), o + q.arka(q.X(120))] }) + et(S, q.X(600), o + 222, 'Peritoneum', { a: 'end', to: [q.X(440), o + q.per(q.X(440))] });
        s += et(S, q.X(S.dar ? 210 : 300), o + 22, 'Tip: ' + KON[p.d][0].toLocaleLowerCase('en'), { renk: KON[p.d][1] });
        return s;
      },
      metin: (p) => KON[p.d][4] });
    const tik = (e) => { const g = e.target.closest('[data-d]'); if (g) { const b = el.querySelector(`button[data-s="${g.dataset.d}"]`); if (b) b.click(); } };
    el.addEventListener('click', tik);
    return () => { el.removeEventListener('click', tik); bit(); };
  };

  /* ---------- 4 + 5 yan karın duvarı kesiti ---------- */
  function karin(k, W, v, xl, ap) {
    const hw = W * (0.1 + 0.3 * Math.sqrt(v)), g = (x) => Math.max(0, 1 - Math.pow((x - xl) / hw, 2)), d = (x) => 2.5 * Math.sin(x / W * 5);
    const L = { deri: (x) => d(x), yag: (x) => 14 + d(x), eo: (x) => 42 + d(x), io: (x) => (ap ? 50 : 84) + d(x), tapU: (x) => 126 + d(x) - 5 * v * g(x), tapA: (x) => 129 + d(x) + 25 * v * g(x), taA: (x) => 162 + d(x) + 19 * v * g(x), per: (x) => 169 + d(x) + 18 * v * g(x) };
    let s = `<rect width="${W}" height="236" fill="#F5E4DF"/>` + anslar(0, W, 186, 50);
    s += yol(bant(L.taA, L.per, 0, W), u(k, 'yag')) + yol(bant(L.yag, L.eo, 0, W), u(k, 'yag')) + yol(bant(L.deri, L.yag, 0, W), u(k, 'deri'), '#C98565', 1);
    s += ap ? yol(bant(L.eo, L.io, 0, W), '#E4D9C6') : kas(k, bant(L.eo, L.io, 0, W), 'lif1');
    s += kas(k, bant(L.io, L.tapU, 0, W), 'lif2');
    s += yol(bant(L.tapU, L.tapA, 0, W), '#EBDCC4');
    if (v > 0.01) s += yol(bant(L.tapU, L.tapA, Math.max(0, xl - hw), Math.min(W, xl + hw)), R_.ilac, '#E9F8FF', 1.4);
    s += kas(k, bant(L.tapA, L.taA, 0, W), 'lif');
    [L.eo, L.io, L.tapU, L.tapA, L.taA].forEach((q) => { s += yol(egri(q, 0, W), 'none', R_.fasya, 2.6); });
    s += yol(egri(L.per, 0, W), 'none', '#B5577A', 2.6);
    return { svg: s, L };
  }
  const sinirKesit = (x, y, r) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${r * 1.45}" ry="${r}" fill="${R_.sinir}" stroke="#8A6508" stroke-width="1.4"/><circle cx="${f(x - r * 0.5)}" cy="${f(y)}" r="${r * 0.35}" fill="#B98A12"/><circle cx="${f(x + r * 0.5)}" cy="${f(y)}" r="${r * 0.35}" fill="#B98A12"/>`;

  VIZ.kl36e_ilio = (el) => SEKIL.sahne(el, { vb: [640, 360], vbDar: [380, 600], baslik: 'Ilioinguinal block: surface landmark, cross-section and volume',
    secenek: { id: 'g', ad: 'View', liste: [{ d: 'y', ad: 'Surface landmarks' }, { d: 'u', ad: 'Ultrasound cross-section' }] },
    param: [{ id: 'kg', ad: 'Body weight', min: 3, max: 40, adim: 1, deger: 15, birim: 'kg' }],
    ciz: (S, t, p) => {
      const W = S.dar ? 376 : 400; let s = defs('ilio');
      if (p.g === 'y') {
        const a = [512, 786], b = [222, 862], n = (q) => [b[0] + (a[0] - b[0]) * q, b[1] + (a[1] - b[1]) * q], g = n(0.25);
        const ic = `<rect x="150" y="640" width="430" height="460" fill="#F0C3A2" opacity=".42"/>`
          + yol(`M${b}L470 1046`, 'none', R_.fasya, 9) + yol(`M${b}L470 1046`, 'none', '#9B8F7C', 1.5)
          + yol('M330 905C385 945 430 1000 486 1052', 'none', R_.sinir, 5, 'stroke-dasharray="12 9"')
          + `<ellipse cx="512" cy="786" rx="12" ry="15" fill="#C98763" stroke="#8E5436" stroke-width="3"/><path d="M505 783q7 7 14 0" stroke="#7A4327" stroke-width="3" fill="none"/>`
          + yol(`M${a}L${b}`, 'none', '#14506E', 4) + [0.25, 0.5, 0.75].map((q) => { const c = n(q); return yol(`M${f(c[0] - 3)} ${f(c[1] - 11)}L${f(c[0] + 3)} ${f(c[1] + 11)}`, 'none', '#14506E', 4); }).join('')
          + `<circle cx="${b[0]}" cy="${b[1]}" r="9" fill="#14506E"/><circle cx="${f(g[0])}" cy="${f(g[1])}" r="13" fill="var(--c-clin)" stroke="#fff" stroke-width="4"/><circle cx="${f(g[0])}" cy="${f(g[1])}" r="4" fill="#fff"/>`;
        const P = pencere('anatomi/07c-yuzey', 1024, 1121, [160, 690, 416, 374], 2, 2, W, ic), q = P.p;
        s += P.svg + et(S, q(512, 735)[0], q(512, 735)[1], 'Umbilicus', { to: q(512, 772) }) + et(S, q(170, 920)[0], q(0, 930)[1], 'ASIS', { a: 'start', to: q(...b) }) + et(S, q(285, 755)[0], q(0, 755)[1], 'Entry: 1/4 point', { renk: 'clin', to: q(...g) });
        s += et(S, q(290, 0)[0], q(0, 1010)[1], 'Inguinal ligament', { to: q(372, 973) }) + et(S, W - 2, q(0, 900)[1], 'Genitofemoral, genital branch', { a: 'end', to: q(400, 963) });
      } else {
        const H = 236, o = 64, q = karin('ilio', W, 0.25 + 0.5 * p.kg / 40, W * 0.56, true);
        const kem = `M0 48C30 40 62 52 74 84C82 108 72 130 58 150L0 160Z`;
        const ic = q.svg + `<path d="M0 60L74 84L104 236H0Z" fill="#2A2320" opacity=".55"/>` + kemik('ilio', kem, true);
        s += `<g transform="translate(2 ${o})">` + kirpik('ilio', 'c', 0, 0, W, H, ic) + prob('ilio', W * 0.46, 3, W * 0.56);
        s += sinirKesit(W * 0.43, 128, 6) + sinirKesit(W * 0.62, 129, 6) + igne([W * 0.93, -44], [W * 0.52, 127]) + '</g>';
        s += et(S, 8, o + 74, 'ASIS', { a: 'start' }) + et(S, W - 4, o + 92, 'Internal oblique', { a: 'end' }) + et(S, W - 4, o + 162, 'Transversus abdominis', { a: 'end' }) + et(S, W - 4, o + 204, 'Peritoneum', { a: 'end', to: [W * 0.7, o + q.L.per(W * 0.7)] });
        s += et(S, W * 0.3, o + 212, 'Two nerves', { to: [W * 0.43, o + 130] }) + et(S, W * 0.2, o + 28, 'Ext. oblique aponeurosis', { to: [W * 0.36, o + 47] });
      }
      const V = [['Fascial click', 0.3], ['US', 0.19], ['Lowest', 0.075]], x0 = S.dar ? 68 : 450, dx = S.dar ? 122 : 74, y0 = S.dar ? 440 : 92, h = S.dar ? 92 : 190;
      V.forEach((v, i) => { const x = x0 + i * dx, ml = v[1] * p.kg; s += siringa(x, y0, 34, h, S01(ml / 12), i ? R_.ilac : '#E59A4B'); s += S.t(x, y0 + h + 30, mlTr(ml) + ' mL', { a: 'middle', c: 'b' }); s += S.t(x, y0 - 42, v[0], { a: 'middle', c: 'k' }); s += S.t(x, y0 + h + 47, String(v[1]), { a: 'middle', c: 'k m' }); });
      s += S.t(x0 + dx, y0 + h + 64, 'mL/kg', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => `<b>${p.kg} kg:</b> fascial click ${n1(0.3 * p.kg)} mL, ultrasound mean ${mlTr(0.19 * p.kg)} mL, lowest volume in the study ${mlTr(0.075 * p.kg)} mL (0.25% levobupivacaine). For the ultrasound-guided technique, the book specifies 0.1 mL/kg. ${K(846)} ` + (p.g === 'y' ? `The book reports 85% failure with the blind technique. ${K(846)}` : `The needle is advanced alongside the two nerves between the internal oblique and transversus abdominis muscles. ${K(846)}`) });

  VIZ.kl36e_tap = (el) => SEKIL.sahne(el, { vb: [640, 322], vbDar: [380, 534], baslik: 'TAP block: muscle layers', hareket: true, sure: 9,
    secenek: { id: 'y', ad: 'Technique', liste: [{ d: 'k', ad: 'Blind, two pops' }, { d: 'u', ad: 'Ultrasound' }] },
    ciz: (S, t, p) => {
      const kor = p.y === 'k', W = S.dar ? 376 : 440, o = 72, xl = W * 0.5, v = S01((t - 4.6) / 3), q = karin('tap', W, v, xl, false), ad = (a, b) => S01((t - a) / (b - a));
      let uc, gir;
      if (kor) { const y = -26 + 36 * ad(0.2, 1) + 34 * ad(1, 1.9) + 44 * ad(2.2, 3.1) + 40 * ad(3.4, 4.2); uc = [xl, Math.min(127, y)]; gir = [xl, uc[1] - 150]; } else { const a = [W * 0.99, -40], r = ad(0.2, 4); uc = [S.lerp(a[0] - 30, xl + 6, r), S.lerp(-24, 127, r)]; const q0 = Math.min(0.98, (a[0] - uc[0]) / (a[0] - xl - 6), (uc[1] + 56) / 167); gir = [uc[0] + (a[0] - xl - 6) * q0, uc[1] - 167 * q0]; }
      let s = defs('tap') + `<g transform="translate(2 ${o})">` + kirpik('tap', 'c', 0, 0, W, 236, q.svg) + (kor ? '' : prob('tap', W * 0.4, 3, W * 0.5));
      s += sinirKesit(W * 0.22, q.L.tapU(W * 0.22) + 1.5, 5) + sinirKesit(W * 0.4, q.L.tapU(W * 0.4) + 1, 5) + sinirKesit(W * 0.8, q.L.tapU(W * 0.8) + 1.5, 5);
      if (kor) gir[1] = Math.max(gir[1], -52);
      s += igne(gir, uc);
      const dal = (z, y) => { const a = S01((t - z) / 0.9); return t > z && a < 1 ? [0, 0.35].map((d) => `<ellipse cx="${xl}" cy="${y}" rx="${f(10 + 46 * (a + d))}" ry="${f(4 + 12 * (a + d))}" fill="none" stroke="var(--c-clin)" stroke-width="3" opacity="${f(Math.max(0, 1 - a - d))}"/>`).join('') : ''; };
      if (kor) s += dal(1.9, 44) + dal(4.2, 127);
      s += '</g>';
      const L = (y, a) => et(S, 6, o + y, a, { a: 'start' });
      s += L(64, 'External oblique') + L(106, 'Internal oblique') + L(148, 'Transversus abdominis') + et(S, W - 2, o + 196, 'Peritoneum', { a: 'end', to: [W * 0.78, o + q.L.per(W * 0.78)] });
      s += et(S, W - 2, o + 148, 'TAP plane', { a: 'end', renk: 'accent', to: [2 + xl, o + (q.L.tapU(xl) + q.L.tapA(xl)) / 2] });
      if (kor && t >= 1.9) s += et(S, xl + 22, o + 36, '1. pop', { a: 'start', renk: 'clin' }); if (kor && t >= 4.2) s += et(S, xl + 22, o + 106, '2. pop', { a: 'start', renk: 'clin' });
      /* Petit üçgeni: yandan kas haritası */
      const px = S.dar ? 90 : 452, py = S.dar ? 344 : 92, k = 'tap';
      const harita = `<rect width="186" height="186" fill="#F1D9CF"/>` + kas(k, 'M0 0H186V186H0Z', 'lif2')
        + kas(k, 'M0 0H108C106 50 88 96 65 152L60 186H0Z', 'lif3') + yol('M108 0C106 50 88 96 65 152', 'none', R_.fasya, 3.5)
        + kas(k, 'M186 0H108C110 50 125 100 148 152L186 186Z', 'lif1') + yol('M108 0C110 50 125 100 148 152', 'none', R_.fasya, 3.5)
        + kemik(k, 'M0 186V176C40 146 80 138 112 144C146 150 170 164 186 180V186Z')
        + yol('M108 42Q98 87 69 143Q101 139 146 152Q120 100 108 42Z', 'var(--accent)', 'var(--accent)', 2.5, 'fill-opacity=".35"')
        + `<circle cx="102" cy="108" r="8" fill="var(--c-clin)" stroke="#fff" stroke-width="2.5"/><circle cx="102" cy="108" r="2.5" fill="#fff"/>`;
      s += `<g transform="translate(${px} ${py})">` + kirpik('tap', 'p', 0, 0, 186, 186, harita) + '</g>';
      s += et(S, px + 93, py - 15, 'Triangle of Petit, from the side', { renk: 'accent' }) + et(S, px + 4, py + 30, 'Lat. dorsi', { a: 'start' }) + et(S, px + 182, py + 30, 'Ext. oblique', { a: 'end' }) + et(S, px + 93, py + 172, 'Iliac crest');
      return s;
    },
    metin: (p) => (p.y === 'k' ? `The needle enters through the triangle of Petit: the first pop is at the external oblique fascia, the second when the internal oblique is passed. ${K(846)}` : `The needle advances in plane under the probe; as the drug is given, the transversus abdominis muscle is pushed deeper. The nerve need not be seen. ${K(847)}`) + ` Target: T9–T12, ilioinguinal, iliohypogastric. ${K(846)}` });

  /* ---------- 6 penil blok: şematik sagittal kesit ---------- */
  VIZ.kl36e_penil = (el) => SEKIL.sahne(el, { vb: [640, 360], vbDar: [380, 356], baslik: 'Penile block: subpubic space, schematic sagittal section',
    secenek: { id: 'c', ad: 'Traction on the penis', liste: [{ d: 'v', ad: 'With traction' }, { d: 'y', ad: 'No traction' }] },
    param: [{ id: 'd', ad: 'Needle path', min: 0, max: 100, adim: 5, deger: 65, birim: '%' }],
    ciz: (S, t, p) => {
      const k = 'penil', tr = p.c === 'v', s0 = S.dar ? 0.76 : 1, ox = S.dar ? -42 : 40, oy = S.dar ? 46 : 8, M = (x, y) => [ox + x * s0, oy + y * s0];
      const sk = tr ? 'M196 0C188 60 172 112 136 148C112 168 66 176 0 182' : 'M196 0C196 62 190 118 152 152C120 182 70 168 0 190';
      const a = [58, 72], b = [290, 236], n = p.d / 100, uc = [a[0] + (b[0] - a[0]) * (0.28 + 0.72 * n), a[1] + (b[1] - a[1]) * (0.28 + 0.72 * n)];
      const dolu = n >= 0.5 && n <= 0.72, kav = n >= 0.9;
      let g = yol('M150 -10C146 40 134 84 110 122C88 150 50 152 -10 156V250C40 252 96 262 140 290C164 310 190 340 200 400H600V-10Z', u(k, 'yag'), '#C98565', 1.5);
      g += yol('M150 -10C146 40 134 84 110 122C88 150 50 152 -10 156', 'none', '#E2A484', 11) + yol('M-10 250C40 252 96 262 140 290C164 310 190 340 200 400', 'none', '#E2A484', 9);
      /* pelvis içi: mesane, bağ dokusu */
      g += yol('M318 -10C330 60 330 150 300 230C340 290 420 330 600 340V-10Z', '#E9BFB0') + yol('M352 34C420 6 520 30 530 104C536 160 470 190 410 178C364 168 336 130 336 92C336 66 340 44 352 34Z', '#D98E86', '#9C4D48', 2) + yol('M366 50C424 26 506 44 514 104C518 146 466 172 414 162C376 154 352 124 352 94C352 74 356 58 366 50Z', '#F6E2A0', '#B86D66', 1.6);
      g += yol('M420 178C410 214 380 250 340 262', 'none', '#9C4D48', 15) + yol('M420 178C410 214 380 250 340 262', 'none', '#E7A79E', 10);
      /* subpubik boşluk */
      g += yol('M150 152C176 118 196 96 214 120C232 150 250 176 272 196C236 204 196 196 150 178Z', '#F7E3B4', '#D9B15E', 1.2);
      if (dolu) g += yol('M156 156C178 126 198 110 212 130C228 154 244 174 262 192C232 198 196 190 156 176Z', R_.ilac, '#E9F8FF', 1.6, `opacity="${dolu ? 0.9 : 0.3}"`);
      /* pubis (simfizis kesiti) */
      g += kemik(k, 'M226 6C262 -2 296 22 304 70C310 118 300 164 274 174C250 180 224 148 212 104C202 62 202 14 226 6Z', true);
      /* korpus kavernozum + Buck fasyası + spongiyozum */
      const kk = 'M-20 208C70 206 150 212 214 224C272 236 318 262 372 320';
      g += yol(kk, 'none', '#8F3F49', 58) + yol(kk, 'none', '#F4EFE6', 54) + yol(kk, 'none', '#A94A55', 47) + yol(kk, 'none', u(k, 'akc'), 45, 'opacity=".5"');
      g += yol('M-20 240C70 240 146 246 206 260C254 272 296 290 340 330', 'none', '#E7A79E', 13) + yol('M-20 240C70 240 146 246 206 260C254 272 296 290 340 330', 'none', '#8F3F49', 2);
      g += yol('M372 238C330 222 296 212 262 209C196 196 110 184 -20 183', 'none', R_.arter, 3.2) + yol('M372 246C330 229 296 218 258 214C196 201 110 189 -20 188', 'none', '#8A6508', 5.4) + yol('M372 246C330 229 296 218 258 214C196 201 110 189 -20 188', 'none', R_.sinir, 3.6);
      g += yol(sk, 'none', '#A99B84', tr ? 6 : 5) + yol(sk, 'none', R_.fasya, tr ? 4 : 3.2);
      if (kav) g += `<ellipse cx="${f(uc[0])}" cy="${f(uc[1])}" rx="22" ry="11" fill="var(--crit)" opacity=".85"/>`;
      const kes = `<g transform="translate(${ox} ${oy}) scale(${s0})">${g}</g>`, G = M(a[0], a[1]), U = M(uc[0], uc[1]), ux = (b[0] - a[0]), uy = (b[1] - a[1]), l = Math.hypot(ux, uy), bo = S.dar ? 120 : 160;
      let s = defs(k) + kirpik(k, 'c', 1, S.dar ? 28 : 1, S.w - 2, S.dar ? 300 : 356, `<rect width="${S.w}" height="400" fill="#FBF3EC"/>` + kes) + igne([U[0] - ux / l * bo, U[1] - uy / l * bo], U, { w: 3.6 });
      const E = (x, y, ad, to, o) => { const q = M(x, y); return et(S, q[0], q[1], ad, { to: to && M(...to), ...o }); };
      s += E(264, 60, 'Pubis') + E(438, 100, 'Bladder') + E(S.dar ? 150 : 84, S.dar ? 14 : 20, 'Scarpa\'s fascia', [tr ? 191 : 196, 34]);
      s += E(400, 214, 'Subpubic space', [246, 186], { renk: 'ok' }) + E(84, 296, 'Dorsal nerve', [96, 194]) + E(S.dar ? 290 : 250, 324, 'Corpus cavernosum', [206, 226]) + E(S.dar ? 424 : 420, 272, 'Buck\'s fascia', [318, 238]);
      if (tr) s += S.ok([M(S.dar ? 92 : 40, 216), M(S.dar ? 60 : -26, 214)], { renk: '#20282E', w: 3.4 });
      if (n >= (tr ? 0.15 : 0.25) && n < 0.35) s += et(S, S.dar ? 190 : 330, S.dar ? 46 : 22, 'fascial click', { renk: 'clin' });
      return s;
    },
    metin: (p) => { const n = p.d, tr = p.c === 'v' ? `Traction stretches Scarpa's fascia; the click is easier to feel. ${K(847)}` : `Gentle traction stretches the fascia and makes the click distinct; choose “With traction” and compare. ${K(847)}`;
      return n < (p.c === 'v' ? 15 : 25) ? `The needle enters perpendicular to the skin. ${K(847)} ${tr}` : n < 50 ? `<b>The needle passes through Scarpa's fascia towards the subpubic space.</b> ${tr}` : n <= 72 ? `<b>Subpubic space.</b> 0.1 mL/kg (maximum 5 mL) into each of the two compartments beneath the pubis, without adrenaline. ${K('847–848')}` : `<b>Too deep.</b> Beyond the target, the dorsal vessels and corpus cavernosum are at risk. ${K(848)} Injection into the corpus cavernosum is equivalent to intravascular injection; the dorsal artery at the midline can also be injured. ${K(848)}`; } });

  /* ---------- 7 pudendal: perine, alttan ---------- */
  VIZ.kl36e_pudendal = (el) => SEKIL.sahne(el, { vb: [640, 372], vbDar: [380, 380], baslik: 'Pudendal block: pelvic outlet from below',
    param: [{ id: 'v', ad: 'Volume per side', min: 0.1, max: 0.4, adim: 0.05, deger: 0.1, birim: 'mL/kg' }],
    ciz: (S, t, p) => {
      const k = 'pudendal', v = p.v, e = S01((v - 0.1) / 0.2), sc = S.dar ? 0.92 : 1, ox = S.w / 2, M = (x, y) => [ox + x * sc, 6 + y * sc], tam = v > 0.295;
      const iki = (fn) => fn(1) + fn(-1);
      let g = '';
      /* gluteuslar ve uyluk adduktorları */
      g += iki((z) => kas(k, `M${20 * z} 340C${60 * z} 300 ${120 * z} 250 ${196 * z} 214C${236 * z} 250 ${226 * z} 320 ${180 * z} 420H${20 * z}Z`, z > 0 ? 'lif1' : 'lif2'));
      g += iki((z) => kas(k, `M${40 * z} 40C${90 * z} 44 ${170 * z} 70 ${226 * z} 130L${200 * z} 196C${160 * z} 150 ${100 * z} 96 ${40 * z} 64Z`, z > 0 ? 'lif1' : 'lif2'));
      /* pelvis tabanı: levator ani yelpazesi */
      g += kas(k, 'M0 178C60 178 112 190 138 206C110 262 54 300 0 322C-54 300 -110 262 -138 206C-112 190 -60 178 0 178Z', 'lif') + iki((z) => [0, 1, 2, 3].map((i) => yol(`M${30 * z} ${226 + i * 14}C${70 * z} ${220 + i * 18} ${100 * z} ${206 + i * 10} ${(128 - i * 14) * z} ${204 + i * 24}`, 'none', '#7C221F', 1.2, 'opacity=".6"')).join(''));
      g += yol('M0 66C40 84 96 132 136 188C90 176 40 176 0 178C-40 176 -90 176 -136 188C-96 132 -40 84 0 66Z', '#E7C6B6', '#B98C7A', 1.4);
      g += iki((z) => kas(k, `M${4 * z} 172C${50 * z} 168 ${100 * z} 172 ${138 * z} 190L${136 * z} 200C${96 * z} 186 ${50 * z} 184 ${4 * z} 186Z`, 'lif') + kas(k, `M${14 * z} 78C${56 * z} 106 ${100 * z} 146 ${134 * z} 190L${122 * z} 188C${88 * z} 152 ${50 * z} 118 ${12 * z} 96Z`, z > 0 ? 'lif1' : 'lif2'));
      /* uyuşan alan */
      const al = (x, y, sy) => `M0 ${178 - y}C${x * 0.6} ${178 - y * 0.9} ${x} ${178 - y * 0.35} ${x} 178C${x} ${178 + sy * 0.6} ${x * 0.5} ${178 + sy} 0 ${178 + sy}C${-x * 0.5} ${178 + sy} ${-x} ${178 + sy * 0.6} ${-x} 178C${-x} ${178 - y * 0.35} ${-x * 0.6} ${178 - y * 0.9} 0 ${178 - y}Z`;
      const ar = 52 + 78 * e, yy = 46 + 84 * e, ss = 6 + 106 * e;
      g += yol(al(ar, yy, ss), R_.ilac, '#0F6E9C', 2.6, `fill-opacity=".5"${!tam && v > 0.12 ? ' stroke-dasharray="8 6"' : ''}`);
      /* anüs ve dış sfinkter */
      g += `<ellipse cx="0" cy="240" rx="27" ry="32" fill="${u(k, 'muscle')}" stroke="#7C221F"/><ellipse cx="0" cy="240" rx="20" ry="25" fill="none" stroke="#F0A096" stroke-width="1.4"/><ellipse cx="0" cy="240" rx="8" ry="11" fill="#6B2A2A"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map((q) => `<path d="M${f(8 * Math.cos(q * Math.PI / 180))} ${f(240 + 11 * Math.sin(q * Math.PI / 180))}L${f(15 * Math.cos(q * Math.PI / 180))} ${f(240 + 20 * Math.sin(q * Math.PI / 180))}" stroke="#4E1B1B" stroke-width="1.6"/>`).join('');
      /* kemik halka */
      g += iki((z) => yol(`M${6 * z} 312L${(z > 0 ? 150 : 150) * z} 222`, 'none', '#B9AE9C', 15) + yol(`M${6 * z} 312L${150 * z} 222`, 'none', R_.fasya, 11) + yol(`M${10 * z} 308L${150 * z} 219M${10 * z} 314L${150 * z} 225`, 'none', '#CFC5B4', 1.2));
      g += iki((z) => kemik(k, `M${8 * z} 30C${30 * z} 26 ${50 * z} 34 ${62 * z} 52C${100 * z} 84 ${146 * z} 132 ${176 * z} 176C${192 * z} 204 ${180 * z} 234 ${160 * z} 236C${138 * z} 236 ${132 * z} 212 ${134 * z} 194C${110 * z} 150 ${66 * z} 108 ${26 * z} 78C${14 * z} 72 ${8 * z} 66 ${8 * z} 56Z`));
      g += `<rect x="-8" y="30" width="16" height="42" rx="5" fill="#C9D6DE" stroke="#8796A1"/>` + kemik(k, 'M-13 300C-8 294 8 294 13 300L10 318C6 324 -6 324 -10 318Z') + kemik(k, 'M-9 322H9L5 340H-5Z');
      /* pudendal sinir ve dalları */
      const sn = (d) => yol(d, 'none', '#8A6508', 5.4) + yol(d, 'none', R_.sinir, 3.6);
      g += iki((z) => sn(`M${124 * z} 262C${126 * z} 240 ${124 * z} 222 ${116 * z} 206C${104 * z} 168 ${62 * z} 124 ${18 * z} 92`) + sn(`M${116 * z} 206C${84 * z} 178 ${54 * z} 158 ${22 * z} 142`) + sn(`M${121 * z} 226C${84 * z} 234 ${54 * z} 236 ${28 * z} 238`));
      g += iki((z) => damla(117 * z, 212, 10 + 16 * e, 9 + 13 * e, 0.8) + `<circle cx="${117 * z}" cy="212" r="8" fill="var(--c-clin)" stroke="#fff" stroke-width="2.6"/><circle cx="${117 * z}" cy="212" r="2.6" fill="#fff"/>`);
      let s = defs(k) + kirpik(k, 'c', 1, 1, S.w - 2, S.h - 2, `<rect width="${S.w}" height="400" fill="#F3D6C4"/><g transform="translate(${ox} 6) scale(${sc})">${g}</g>`);
      const E = (x, y, ad, to, o) => { const q = M(x, y); return et(S, q[0], q[1], ad, { to: to && M(...to), ...o }); };
      s += E(S.dar ? 130 : 226, 22, 'Pubic symphysis', [4, 44]) + E(S.dar ? -140 : -240, S.dar ? 66 : 76, 'Dorsal branch', [-72, 140]) + E(S.dar ? -150 : -246, S.dar ? 106 : 124, 'Perineal branch', [-64, 166]);
      s += E(S.dar ? 150 : 250, S.dar ? 280 : 196, 'Ischial tuberosity', [160, 214]) + E(S.dar ? 140 : 236, S.dar ? 344 : 320, 'Coccyx', [8, 310]) + E(S.dar ? -140 : -230, S.dar ? 344 : 300, 'Anus', [-10, 244]) + E(S.dar ? -150 : -250, S.dar ? 284 : 232, 'Needle', [-117, 212], { renk: 'clin' });
      if (v < 0.125) s += E(0, 104, 'Back of the scrotum', [0, 150]);
      s += E(S.dar ? -120 : -240, 22, 'Pudendal block', null, { renk: 'crit' });
      return s;
    },
    metin: (p) => p.v < 0.125 ? `<b>0.1 mL/kg (maximum 5 mL):</b> usually only the back of the scrotum. In scrotal incisions it can complement the ilioinguinal, iliohypogastric and genitofemoral blocks. ${K(848)}` : p.v > 0.295 ? `<b>${n1(p.v * 10) === '3.0' ? '0.3' : String(p.v).slice(0, 4)} mL/kg, to each side (maximum 15 mL):</b> all branches, including the dorsal nerve of the penis. ${K(848)}` : `<b>${p.v.toFixed(2)} mL/kg:</b> intermediate value; the book gives only the two ends. The dashed border is therefore an estimate. ${K(848)}` });

  /* ---------- 8 interkostal ---------- */
  const IK = {
    a: [[-60, 560], [352, 548], `<b>1. Contact.</b> A 20–22 G short Tuohy needle enters from the midaxillary line, at an 80° angle to the skin, towards the rib. ${K('848–849')}`],
    b: [[-60, 560], [353, 733], `<b>2. Passage.</b> The needle is directed caudally and dorsally; it passes under the rib to the side of the nerve. The pleura lies immediately deep to the nerve: risk of delayed pneumothorax. ${K('848–849')}`],
    c: [[-60, 560], [353, 733], `<b>3. Injection.</b> The drug spreads around the nerve. It may also reach adjacent spaces. ${K('848–849')}`],
    d: [[-60, 560], [353, 733], `<b>Large volume.</b> It may reach distant spaces, even an intercostal space on the opposite side; it acts via the paravertebral space and may also spread to the epidural space. ${K(849)}`] };
  VIZ.kl36e_interkostal = (el) => SEKIL.sahne(el, { vb: [640, 430], vbDar: [380, 660], baslik: 'Intercostal block: needle path beneath the rib and spread of local anaesthetic',
    secenek: { id: 'a', ad: 'Stage', liste: [{ d: 'a', ad: '1 Contact' }, { d: 'b', ad: '2 Passage' }, { d: 'c', ad: '3 Injection' }, { d: 'd', ad: 'Large volume' }] },
    ciz: (S, t, p) => {
      const q = IK[p.a], bolus = p.a === 'c' || p.a === 'd', w = S.dar ? 330 : 318, x = S.dar ? 25 : 4;
      const ic = (bolus ? `<path d="M348 702Q416 680 558 592Q484 723 350 778Z" fill="${R_.ilac}" opacity=".62" stroke="#E9F8FF" stroke-width="5"/>` : '') + (p.a === 'a' ? '' : yol('M-30 615L352 548', 'none', '#3E4A53', 5, 'stroke-dasharray="16 12" opacity=".6"'));
      const A = pencere('anatomi/04d-interkostal', 1024, 1536, [-70, 60, 1080, 1330], x, 6, w, ic), P = A.p;
      const iu = P(q[1][0], q[1][1]), i0 = p.a === 'a' ? P(-30, 615) : P(-30, 570);
      let s = A.svg + igne(i0, iu, { w: 4 });
      s += et(S, P(560, 0)[0], P(0, 170)[1], 'Upper rib', { to: P(560, 350) }) + et(S, P(760, 0)[0], P(0, 1300)[1], 'Lower rib', { to: P(640, 1150) });
      const sa = P(1000, 0)[0];
      s += et(S, sa, P(0, 500)[1], 'Vein', { a: 'end', to: P(470, 592) }) + et(S, sa, P(0, 610)[1], 'Artery', { a: 'end', to: P(463, 662) }) + et(S, sa, P(0, 720)[1], 'Nerve', { a: 'end', renk: 'accent', to: P(415, 722) }) + et(S, sa, P(0, 870)[1], 'Parietal pleura', { a: 'end', to: P(831, 760) });
      /* sırt: yayılım */
      const x2 = S.dar ? 40 : 340, y2 = S.dar ? 428 : 80, w2 = S.dar ? 300 : 296;
      const band = (d, op) => yol(d, R_.ilac, '#1D7FAF', 1, `fill-opacity="${op}"`);
      const yu = p.a === 'a' ? '' : p.a === 'b' ? '' : p.a === 'c' ? band('M776 204C796 204 812 208 824 214V224C812 218 796 214 776 214Z', 0.8) + band('M780 216C798 216 812 220 824 226V234C812 230 798 226 780 225Z', 0.4) : band('M762 188C790 188 812 194 825 202V240C812 234 790 230 762 230Z', 0.75) + band('M762 196C742 196 724 202 712 208V226C724 220 742 216 762 216Z', 0.35);
      const B = pencere('klinik/36a-cocuk-blok', 1024, 683, [664, 130, 210, 150], x2, y2, w2, yol('M768 140V276', 'none', '#7A4327', 1, 'stroke-dasharray="4 3"') + yu + `<circle cx="824" cy="218" r="4.4" fill="var(--c-clin)" stroke="#fff" stroke-width="1.6"/>`);
      s += B.svg + et(S, x2 + w2 - 4, y2 + B.h - 16, 'Midaxillary entry', { a: 'end', renk: 'clin', to: B.p(824, 218) });
      if (bolus) s += et(S, x2 + 6, y2 + 16, p.a === 'd' ? 'Paravertebral space, opposite side' : 'Adjacent space', { a: 'start', to: p.a === 'd' ? B.p(764, 190) : B.p(790, 220) });
      else if (p.a === 'a') s += et(S, x2 + 6, y2 + 16, '80° to the skin', { a: 'start', renk: 'clin' }); else s += et(S, x2 + 6, y2 + 16, 'Caudal and dorsal direction', { a: 'start', renk: 'clin' });
      return s;
    },
    metin: (p) => IK[p.a][2] });

  /* ---------- 9 + 10 torasik omur enine kesiti (birim: kanal merkezi 0,0; arka yukarı) ---------- */
  function omur(k, o) {
    const iki = (fn) => fn(1) + fn(-1);
    const tp = (z) => `M${20 * z} 4L${30 * z} 2L${76 * z} -18C${86 * z} -24 ${82 * z} -37 ${72 * z} -35L${24 * z} -25L${14 * z} -30Z`;
    let s = '';
    s += iki((z) => yol(`M${30 * z} 340C${34 * z} 86 ${42 * z} 52 ${58 * z} 38C${84 * z} 22 ${128 * z} 24 ${260 * z} 100L${380 * z} 190V340Z`, u(k, 'akc'), '#B5577A', 3));
    s += iki((z) => yol(`M${24 * z} 14C${40 * z} -8 ${66 * z} -14 ${100 * z} -8C${108 * z} 4 ${106 * z} 18 ${100 * z} 23C${80 * z} 24 ${62 * z} 32 ${54 * z} 41C${46 * z} 52 ${40 * z} 68 ${37 * z} 80C${30 * z} 56 ${26 * z} 34 ${24 * z} 14Z`, '#F7E3B4', '#D9B15E', 0.8));
    s += iki((z) => kas(k, `M${96 * z} -10C${130 * z} -8 ${160 * z} 6 ${194 * z} 30L${330 * z} 130V152L${194 * z} 52C${160 * z} 34 ${130 * z} 22 ${100 * z} 22Z`, z > 0 ? 'lif1' : 'lif2'));
    s += iki((z) => kas(k, `M${6 * z} -42L${7 * z} -80C${40 * z} -90 ${104 * z} -82 ${134 * z} -50C${132 * z} -34 ${100 * z} -20 ${80 * z} -20L${74 * z} -35L${24 * z} -25Z`, 'point'));
    s += iki((z) => kas(k, `M${5 * z} -84C${50 * z} -96 ${120 * z} -88 ${194 * z} -26L${330 * z} 74V88L${194 * z} -12C${140 * z} -52 ${110 * z} -84 ${6 * z} -80Z`, 'lif') + kas(k, `M${4 * z} -96C${60 * z} -108 ${130 * z} -96 ${194 * z} -44L${330 * z} 50V62L${194 * z} -32C${130 * z} -84 ${60 * z} -94 ${4 * z} -87Z`, 'lif'));
    if (o.esp) s += yol(`M${f(50 - 30 * o.esp)} -31C${f(50 - 16 * o.esp)} ${f(-34 - 15 * o.esp)} ${f(50 + 30 * o.esp)} ${f(-40 - 13 * o.esp)} ${f(54 + 42 * o.esp)} -33C${f(50 + 26 * o.esp)} -33 ${f(50 + 6 * o.esp)} -28 ${f(50 - 30 * o.esp)} -31Z`, R_.ilac, '#E9F8FF', 1.2);
    if (o.pv) s += `<g opacity="${f(Math.min(1, o.pv * 1.5))}">` + yol('M26 14C42 -5 66 -11 98 -6C104 4 103 16 98 21C78 22 60 30 52 39C45 50 40 62 37 74C31 54 28 34 26 14Z', R_.ilac, '#E9F8FF', 1.4) + '</g>';
    /* gövde + arkus */
    s += yol('M-46 44C-48 26 -30 18 0 22C30 18 48 26 46 44C48 72 26 90 0 90C-26 90 -48 72 -46 44Z', u(k, 'spon'), R_.kemikK, 3);
    s += kemik(k, tp(-1)) + `<g opacity="${o.tp ?? 1}">${kemik(k, tp(1))}</g>`;
    s += kemik(k, 'M-36 32L-32 4L-24 -25L-7 -42L-5 -78C-4 -86 4 -86 5 -78L7 -42L24 -25L32 4L36 32C24 22 -24 22 -36 32Z');
    s += `<ellipse cx="0" cy="1" rx="18.5" ry="17" fill="#BBD6EA" stroke="${R_.kemikK}" stroke-width="1.5"/><ellipse cx="0" cy="1" rx="11.5" ry="9.5" fill="#F8EFD9" stroke="#B79E66"/><path d="M-6 -4Q-2 1 -6 6M6 -4Q2 1 6 6M-4 1H4" stroke="#B88F7C" stroke-width="2.4" fill="none"/>`;
    /* kosta (karşı taraf) */
    s += kemik(k, 'M-48 30C-62 22 -66 4 -82 -10C-96 -18 -128 -10 -160 14L-330 142L-322 154L-188 54C-160 30 -128 8 -100 4C-88 6 -78 26 -56 42Z');
    /* sinirler */
    const sn = (d, w) => yol(d, 'none', '#8A6508', w + 1.6) + yol(d, 'none', R_.sinir, w);
    s += sn('M9 4C22 10 34 12 46 10C66 6 84 4 104 8C130 12 160 24 192 42', 3) + sn('M44 10C54 4 60 -2 62 -10M64 -38C68 -52 74 -62 84 -70', 2) + yol('M62 -10L64 -38', 'none', R_.sinir, 2, 'stroke-dasharray="3 3"');
    s += yol('M48 38L46 12', 'none', R_.sinir, 1.6) + `<ellipse cx="48" cy="42" rx="5" ry="6.5" fill="#E79A2B" stroke="#8A5508" stroke-width="1.2"/>`;
    s += yol('M30 -4C56 -16 80 -16 102 -9', 'none', '#B9AE9C', 4.4) + yol('M30 -4C56 -16 80 -16 102 -9', 'none', R_.fasya, 2.8);
    return s;
  }
  VIZ.kl36e_pvb = (el) => SEKIL.sahne(el, { vb: [640, 372], vbDar: [380, 640], baslik: 'Thoracic paravertebral block: entry distance and depth by weight',
    param: [{ id: 'kg', ad: 'Body weight', min: 3, max: 50, adim: 1, deger: 10, birim: 'kg' }],
    ciz: (S, t, p) => {
      const k = 'pvb', yan = 10.2 + 0.12 * p.kg, der = 18.7 + 0.48 * p.kg, m = 4.4, W = S.dar ? 376 : 356, cx = 148, y0 = 58, s1 = der * m / 125, cy = y0 + 117 * s1, tx = cx + yan * m, ty = y0 + der * m;
      let ic = `<rect width="${W}" height="372" fill="#F1D9CF"/><rect y="${y0}" width="${W}" height="${f(21 * s1)}" fill="${u(k, 'yag')}"/>` + grup(cx, cy, s1, omur(k, { tp: 0, pv: 0.7 })) + `<rect y="${y0}" width="${W}" height="${f(7 + 3 * s1)}" fill="${u(k, 'deri')}"/><rect width="${W}" height="${y0}" fill="var(--paper)"/><path d="M0 ${y0}H${W}" stroke="#C98565" stroke-width="1.5"/>`;
      let s = defs(k) + kirpik(k, 'c', 2, 2, W, 366, ic) + igne([tx, 30], [tx, ty], { w: 3.6 });
      /* cetveller */
      const ky = (a, b) => `<path d="M${a}L${b}" stroke="var(--paper)" stroke-width="5"/><path d="M${a}L${b}" stroke="var(--ink)" stroke-width="1.8"/>`;
      s += `<path d="M${cx} 18V${y0 + 14}" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3"/>` + S.ok([[cx, 44], [tx - 3, 44]], { renk: 'accent', w: 2.2, cift: true }) + et(S, cx - 6, 26, n1(yan) + ' mm lateral', { a: 'end', renk: 'accent' });
      const rx = W - 44; s += ky([rx, y0], [rx, f(ty)]); for (let d = 0; d <= der; d += 5) s += ky([rx - (d % 10 ? 5 : 9), f(y0 + d * m)], [rx, f(y0 + d * m)]);
      s += `<path d="M${tx + 5} ${f(ty)}H${rx}" stroke="var(--ink)" stroke-width="1.3" stroke-dasharray="4 3"/>` + et(S, W - 2, ty + 18, n1(der) + ' mm deep', { a: 'end', renk: 'clin' });
      s += et(S, 8, 352, 'Lung', { a: 'start' });
      /* grafik */
      const gx = S.dar ? 44 : 408, gw = S.dar ? 316 : 218, gy = S.dar ? 396 : 22, gh = S.dar ? 190 : 290, X = (v) => gx + gw * v / 50, Y = (v) => gy + gh - gh * v / 50;
      [0, 10, 20, 30, 40, 50].forEach((v) => { s += `<path d="M${gx} ${f(Y(v))}H${gx + gw}M${f(X(v))} ${gy}V${gy + gh}" class="sk-izgara"/>` + S.t(gx - 6, Y(v) + 5, v, { a: 'end', c: 'k m' }) + S.t(X(v), gy + gh + 18, v, { a: 'middle', c: 'k m' }); });
      s += `<path d="M${gx} ${gy}V${gy + gh}H${gx + gw}" class="sk-eksen"/>` + S.t(gx + gw / 2, gy + gh + 37, 'Weight (kg)', { a: 'middle', c: 'k' }) + S.t(gx + 6, gy - 7, 'mm', { c: 'k' });
      const dogru = (a, b, r) => S.cizgi([[X(3), Y(a + b * 3)], [X(50), Y(a + b * 50)]], { renk: r, w: 3.2 });
      s += dogru(10.2, 0.12, 'accent') + dogru(18.7, 0.48, 'clin') + `<path d="M${f(X(p.kg))} ${gy}V${gy + gh}" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="5 4"/>` + S.daire(X(p.kg), Y(yan), 6.5, { dolgu: 'accent', renk: 'paper', w: 2 }) + S.daire(X(p.kg), Y(der), 6.5, { dolgu: 'clin', renk: 'paper', w: 2 });
      s += et(S, X(25), Y(44), 'Depth', { renk: 'clin' }) + et(S, X(33), Y(6.5), 'Lateral distance', { renk: 'accent' });
      return s;
    },
    metin: (p) => `<b>${p.kg} kg:</b> ${n1(10.2 + 0.12 * p.kg)} mm lateral to the midline, ${n1(18.7 + 0.48 * p.kg)} mm deep. Loading dose 0.5 mL/kg = ${n1(p.kg / 2)} mL; infusion 0.2–0.25 mL/kg/h. ${K(849)}` });

  VIZ.kl36e_esp = (el) => SEKIL.sahne(el, { vb: [640, 350], vbDar: [380, 622], baslik: 'Paravertebral and erector spinae plane blocks', hareket: true, sure: 8,
    secenek: { id: 'b', ad: 'Block', liste: [{ d: 'p', ad: 'Paravertebral' }, { d: 'e', ad: 'ESP' }] },
    ciz: (S, t, p) => {
      const k = 'esp', pv = p.b === 'p', a = S01(t / 1.8), v = S01((t - 1.9) / 4), W = S.dar ? 376 : 328, H = 290, s1 = W / 360, ox = W * 0.46, oy = 178, M = (x, y) => [2 + ox + x * s1, 44 + oy + y * s1];
      const on = `<rect width="${W}" height="${H}" fill="#E9BFB0"/><rect width="${W}" height="${f(oy - 84 * s1)}" fill="${u(k, 'yag')}"/><rect width="${W}" height="${f(oy - 126 * s1)}" fill="var(--paper)"/><rect y="${f(oy - 126 * s1)}" width="${W}" height="11" fill="${u(k, 'deri')}"/>` + grup(ox, oy, s1, omur(k, { tp: pv ? 0 : 1, pv: pv ? v : 0, esp: pv ? 0 : v }));
      const he = pv ? M(66, 1) : M(50, -31), ba = [he[0] + (pv ? 0 : 34), he[1] - 150], uc = [S.lerp(ba[0], he[0], 0.3 + 0.7 * a), S.lerp(ba[1], he[1], 0.3 + 0.7 * a)], g0 = [uc[0] - (he[0] - ba[0]) * 0.72, uc[1] - 108];
      let s = defs(k) + `<g transform="translate(2 44)">` + kirpik(k, 'c', 0, 0, W, H, on) + '</g>' + igne(g0, uc);
      if (!pv && v > 0.5) s += S.ok([M(88, -36), M(92, 2)], { renk: 'ink', w: 2.2, kesik: true });
      s += et(S, M(0, 64)[0], M(0, 60)[1], 'Vertebral body') + et(S, 6, M(0, S.dar ? 94 : 108)[1], 'Lung', { a: 'start' }) + et(S, 6, 60, 'Rib', { a: 'start', to: M(-120, -4) }) + et(S, W - 2, M(0, 96)[1], 'Sympathetic chain', { a: 'end', to: M(48, 43) });
      s += et(S, W - 2, M(0, S.dar ? 60 : 64)[1], 'Spinal nerve', { a: 'end', to: M(110, 10) }) + et(S, M(-64, 0)[0], M(0, -58)[1], 'Erector spinae');
      /* boyuna kesit */
      const bx = S.dar ? 2 : 340, by = S.dar ? 384 : 104, BW = S.dar ? 376 : 298, TX = [0.14, 0.38, 0.62, 0.86].map((q) => q * BW);
      let b = `<rect width="${BW}" height="230" fill="${u(k, 'yag')}"/><rect width="${BW}" height="12" fill="${u(k, 'deri')}"/>` + kas(k, `M0 24H${BW}V40H0Z`, 'lif1') + kas(k, `M0 43H${BW}V100H0Z`, 'lif');
      b += yol(`M0 102H${BW}V152H0Z`, '#F7E3B4') + `<rect y="152" width="${BW}" height="80" fill="${u(k, 'akc')}"/>` + yol(`M0 152H${BW}`, 'none', '#B5577A', 3.4);
      const xi = pv ? (TX[1] + TX[2]) / 2 : TX[1], yay = BW * (pv ? 0.34 : 0.52) * v;
      if (v > 0) b += pv ? yol(`M${f(xi - yay)} 138C${f(xi - yay * 0.6)} 128 ${f(xi + yay * 0.6)} 128 ${f(xi + yay)} 138C${f(xi + yay * 0.6)} 152 ${f(xi - yay * 0.6)} 152 ${f(xi - yay)} 138Z`, R_.ilac, '#E9F8FF', 1.4) : `<rect x="${f(xi - yay)}" y="94" width="${f(2 * yay)}" height="9" rx="4.5" fill="${R_.ilac}" stroke="#E9F8FF" stroke-width="1.4"/>`;
      b += yol(`M0 121H${BW}`, 'none', '#B9AE9C', 5) + yol(`M0 121H${BW}`, 'none', R_.fasya, 3.4) + TX.map((x) => kemik(k, `M${x - 19} 115C${x - 19} 100 ${x + 19} 100 ${x + 19} 115C${x + 19} 130 ${x - 19} 130 ${x - 19} 115Z`, true)).join('') + [0.02, 0.26, 0.5, 0.74, 0.98].map((q) => sinirKesit(q * BW, 140, 4)).join('');
      s += `<g transform="translate(${bx} ${by})">` + kirpik(k, 'b', 0, 0, BW, 230, b) + igne([xi + (pv ? 0 : -34), -34], [xi - (pv ? 0 : 5), S.lerp(8, pv ? 133 : 102, a)]) + '</g>';
      s += et(S, bx + BW - 4, by - 18, 'Longitudinal section', { a: 'end' }) + et(S, bx + BW - 4, by + 68, 'Erector spinae', { a: 'end' }) + et(S, bx + 6, by + 184, 'Transverse process', { a: 'start', to: [bx + TX[0], by + 116] }) + et(S, bx + BW - 4, by + 184, 'Pleura', { a: 'end', to: [bx + BW * 0.74, by + 152] });
      if (!S.dar) s += et(S, 90, 20, 'Transverse section');
      return s;
    },
    metin: (p) => p.b === 'p' ? `<b>Paravertebral.</b> The needle passes the costotransverse ligament; the drug spreads to adjacent levels on one side. In the transverse section the transverse process on the needle side is not shown. The target is next to the pleura; there is a risk of pneumothorax. ${K(849)}` : `<b>ESP.</b> The needle stops at the transverse process; the drug spreads cranially and caudally beneath the muscle. It is claimed to reach the dorsal and ventral rami (dashed arrow). Evidence is limited in this edition. ${K(850)}` });

  /* ---------- resim + seçime bağlı çizim ---------- */
  const cizimEk = (el, cfg, ek) => {
    const bit = SEKIL.cizim(el, cfg);
    const ciz = () => {
      const svg = el.querySelector('.sk-cz-svg'), im = svg && svg.querySelector('image'); if (!im) return;
      const gb = el.querySelector('[data-g][aria-pressed="true"]'), on = svg.querySelector('.sk-cz-p.on');
      svg.querySelectorAll('.kl36e-ek').forEach((z) => z.remove());
      const g = document.createElementNS(svg.namespaceURI, 'g'); g.setAttribute('class', 'kl36e-ek'); g.setAttribute('pointer-events', 'none');
      g.innerHTML = ek(gb ? +gb.dataset.g : 0, on ? +on.dataset.p : -1); im.after(g);
    };
    el.addEventListener('click', ciz); el.addEventListener('keydown', ciz); ciz();
    return () => { el.removeEventListener('click', ciz); el.removeEventListener('keydown', ciz); bit(); };
  };
  const alan = (d) => yol(d, R_.ilac, '#0F6E9C', 4, 'fill-opacity=".45"');
  const iz = (d) => yol(d, 'none', '#FFFFFF', 11) + yol(d, 'none', '#B4500F', 6, 'stroke-dasharray="20 13"');

  /* ---------- 11 yüz (var olan resim: anatomi/06b-yuz) ---------- */
  VIZ.kl36e_yuz = (el) => cizimEk(el, { baslik: 'Superficial trigeminal blocks', giris: `The three foramina are close to the vertical line descending from the pupil. The diagram shows the needle path over the bone on one side of the face and the sensory area on the other. This pairing describes a unilateral block. ${K(850)}`,
    gorunumler: [{ ad: 'From the front', resim: '../img/anatomi/06b-yuz.webp', en: 1024, boy: 1024, kirp: [120, 0, 770, 1010], noktalar: [
      { x: 354, y: 326, ad: 'Supraorbital foramen (V1)', metin: `At the junction of the medial 1/3 and lateral 2/3 of the orbital margin. The needle goes medially and upward from half a centimetre below the lower border of the eyebrow; 0.5–1 mL without entering the foramen. ${K(850)}` },
      { x: 424, y: 338, ad: 'Supratrochlear point (V1)', metin: `The apex of the triangle formed by the eyebrow and the bridge of the nose. Without withdrawing the needle, advance it about 1 cm towards the midline; an additional 0.5 mL. ${K(850)}` },
      { x: 354, y: 548, ad: 'Infraorbital foramen (V2)', metin: `The intersection of the midpupillary line and the horizontal line through the ala of the nose, just below the orbital margin. 1–3 mL without entering the foramen. ${K(851)}` },
      { x: 358, y: 844, ad: 'Mental foramen (V3)', metin: `At the level of the lower premolar. Entry 1 cm lateral to the foramen; the needle is directed from lateral to medial; 1–3 mL. ${K(851)}` },
      { x: 354, y: 660, ad: 'Midpupillary line', metin: `The foramina of the frontal, infraorbital and mental nerves are usually close to this vertical line. ${K(850)}` }] }] },
    (g, s) => yol('M354 250V900', 'none', '#FFFFFF', 8) + yol('M354 250V900', 'none', '#14506E', s === 4 ? 7 : 4, 'stroke-dasharray="18 12"')
      + (s === 0 ? alan('M568 302Q615 165 550 15Q738 48 799 219L716 307Z') + iz('M318 384L350 330') : s === 1 ? alan('M508 320V130C540 150 570 220 570 300Z') + iz('M354 326L424 338') : s === 2 ? alan('M510 640C560 620 590 560 600 480C650 470 730 450 780 430C790 540 720 640 660 700C610 690 560 690 510 700Z') + yol('M250 574H600', 'none', '#14506E', 4, 'stroke-dasharray="10 8"') + iz('M325 636L350 555') : s === 3 ? alan('M510 800C570 800 640 790 730 770C720 860 640 960 510 975Z') + iz('M262 844H352') : ''));

  /* ---------- 12 derin yüz blokları ---------- */
  const DR = {
    mk: { gir: [193, 317], z: [60, 225, 330, 260], mm: 5, ad: 'Maxillary' }, md: { gir: [262, 354], z: [60, 225, 330, 260], mm: 5, ad: 'Mandibular' }, bu: { gir: [96, 272], z: [30, 190, 330, 260], mm: 13, ad: 'Nose' }
  };
  // Derinlik (mm) ile yön değiştirme aşamasını birbirinden ayır.
  const derinlik = ({ b, d }) => b === 'bu' ? 15 * d / 100 : b === 'md' ? Math.min(30, d * 30 / 80) : d <= 40 ? d * 0.3 : 12 + (d - 40) * 0.55;
  VIZ.kl36e_derin = (el) => SEKIL.sahne(el, { vb: [640, 384], vbDar: [380, 630], baslik: 'Maxillary, mandibular and nasal blocks: depth',
    secenek: { id: 'b', ad: 'Block', liste: [{ d: 'mk', ad: 'Maxillary' }, { d: 'md', ad: 'Mandibular' }, { d: 'bu', ad: 'Nose' }] },
    param: [{ id: 'd', ad: 'Schematic progression', min: 0, max: 100, adim: 1, deger: 40, birim: '%' }],
    ciz: (S, t, p) => {
      const D = DR[p.b], k = 'derin', bu = p.b === 'bu', md = p.b === 'md', d = derinlik(p), don = !bu && p.d > (md ? 80 : 40), hedef = bu ? d >= 15 : md ? p.d === 100 : d >= 35;
      const G = D.gir, hub = `<circle cx="${G[0]}" cy="${G[1]}" r="6.5" fill="var(--c-clin)" stroke="#fff" stroke-width="2"/><circle cx="${G[0]}" cy="${G[1]}" r="2" fill="#fff"/>`;
      let ic = '';
      if (!bu && !md) ic += yol('M186 240C176 274 178 304 190 324C230 318 290 330 350 338', 'none', '#14506E', 2.6, 'stroke-dasharray="7 5"');
      if (md) ic += yol('M200 352C230 340 290 342 318 350M222 372C236 410 290 412 296 372', 'none', '#14506E', 2.6, 'stroke-dasharray="7 5"');
      if (bu) ic += yol(`M${G}L${f(G[0] + 42 * d / 15)} ${f(G[1] - 4 * d / 15)}`, 'none', '#B4500F', 3.4) + '<circle cx="140" cy="268" r="4.5" fill="#F3C431" stroke="#8A6508" stroke-width="1.4"/><circle cx="62" cy="296" r="5" fill="#3A62B8" stroke="#fff" stroke-width="1.6"/>';
      if (don) ic += yol(`M${G}L${G[0] + 22} ${G[1] + 26}`, 'none', '#FFFFFF', 6) + yol(`M${G}L${G[0] + 22} ${G[1] + 26}`, 'none', '#B4500F', 3.4) + yol(`M${G[0] + 24} ${G[1] + 28}l-9 -3l6 -5z`, '#B4500F');
      if (hedef && !bu) ic += `<ellipse cx="${G[0] + (md ? 24 : 18)}" cy="${G[1] + (md ? 30 : 34)}" rx="14" ry="10" fill="${R_.ilac}" opacity=".8"/>`;
      const w = S.dar ? 376 : 372, A = pencere('anatomi/06c-blok', 1024, 683, D.z, 2, 2, w, ic + hub), P = A.p;
      let s = defs(k) + A.svg;
      if (bu) s += et(S, P(0, 222)[0] + 130, P(0, 212)[1], '1 cm above the medial canthus', { renk: 'clin', to: P(96, 272) }) + et(S, P(150, 0)[0], P(0, 330)[1], 'Anterior ethmoidal foramen', { a: 'start', to: P(140, 268) }) + et(S, P(34, 0)[0], P(0, 360)[1], 'Nasal bone–cartilage', { a: 'start', to: P(62, 296) });
      else if (md) s += et(S, P(262, 0)[0], P(0, 300)[1], 'Zygomatic arch', { to: P(262, 336) }) + et(S, P(130, 0)[0], P(0, 420)[1], 'Coronoid', { to: P(213, 374) }) + et(S, P(330, 0)[0], P(0, 428)[1], 'Condyle', { to: P(309, 366) }) + et(S, P(262, 0)[0], P(0, 458)[1], 'Sigmoid notch', { to: P(262, 397) });
      else s += et(S, P(98, 0)[0], P(0, 244)[1], 'Posterior margin of the orbit', { to: P(170, 280) }) + et(S, P(300, 0)[0], P(0, 296)[1], 'Zygomatic arch', { to: P(270, 327) }) + et(S, P(110, 0)[0], P(0, 396)[1], 'Maxilla');
      /* derinlik kesiti */
      const x0 = S.dar ? 34 : 394, y0 = S.dar ? 328 : 40, w2 = S.dar ? 330 : 240, h2 = 250, m = (w2 - 14) / (bu ? 18 : 46), X = (v) => 8 + v * m, yi = bu ? 96 : 86;
      let q = `<rect width="${w2}" height="${h2}" fill="#EFC6B6"/>`;
      if (bu) {
        q += kemik(k, `M0 0H${w2}V64C${w2 * 0.6} 74 ${w2 * 0.3} 80 14 84L0 70Z`, true) + `<circle cx="${w2 * 0.46}" cy="196" r="74" fill="#FBFBF8" stroke="#A9B4BC" stroke-width="2"/><path d="M${w2 * 0.46 - 70} 176q-12 20 0 42" stroke="#7FA6C4" stroke-width="7" fill="none"/>` + `<rect width="9" height="${h2}" y="84" fill="${u(k, 'deri')}"/>`;
        const fx = X(15); q += `<ellipse cx="${fx + 5}" cy="84" rx="8" ry="6" fill="#4E3B23"/>` + yol(`M${w2} 112C${fx + 30} 108 ${fx + 12} 98 ${fx + 5} 86L${fx + 8} 40`, 'none', '#8A6508', 6) + yol(`M${w2} 112C${fx + 30} 108 ${fx + 12} 98 ${fx + 5} 86L${fx + 8} 40`, 'none', R_.sinir, 4);
      } else {
        q += kas(k, `M${X(3)} 0H${X(md ? 11 : 10)}C${X(13)} 60 ${X(12)} 110 ${X(9)} 150C${X(8)} 190 ${X(8)} 220 ${X(7)} 250H${X(3)}Z`, 'lif3') + `<rect width="${X(1.6)}" height="${h2}" fill="${u(k, 'deri')}"/><rect x="${X(1.6)}" width="${1.6 * m}" height="${h2}" fill="${u(k, 'yag')}"/>`;
        if (md) {
          q += kas(k, `M${X(16)} 20C${X(22)} 60 ${X(26)} 90 ${X(29)} 128L${X(26)} 190C${X(20)} 150 ${X(16)} 100 ${X(14)} 60Z`, 'lif1') + kemik(k, `M${X(30)} 0H${X(33)}C${X(33.5)} 40 ${X(33.5)} 80 ${X(33)} 108L${X(30.5)} 108C${X(30.5)} 80 ${X(30.5)} 40 ${X(30)} 0Z`) + yol(`M${X(36)} 70C${X(34)} 100 ${X(31)} 130 ${X(30)} 158C${X(29)} 190 ${X(28)} 220 ${X(28)} 250`, 'none', '#8A6508', 11) + yol(`M${X(36)} 70C${X(34)} 100 ${X(31)} 130 ${X(30)} 158C${X(29)} 190 ${X(28)} 220 ${X(28)} 250`, 'none', R_.sinir, 8.5);
        } else {
          q += kemik(k, `M${X(12)} 0H${X(20)}C${X(26)} 40 ${X(34)} 70 ${X(40)} 92L${X(34)} 100C${X(26)} 96 ${X(18)} 98 ${X(12)} 100Z`, true) + kemik(k, `M${X(22)} 250C${X(24)} 214 ${X(30)} 196 ${X(40)} 186L${X(46)} 190V250Z`, true);
          q += yol(`M${X(34)} 118C${X(38)} 106 ${X(44)} 108 ${X(45)} 128C${X(45)} 156 ${X(41)} 176 ${X(36)} 178C${X(32)} 160 ${X(32)} 136 ${X(34)} 118Z`, '#F7E3B4', hedef ? 'var(--ok)' : '#D9B15E', hedef ? 4 : 1.5) + yol(`M${X(46)} 118C${X(42)} 128 ${X(39)} 142 ${X(36)} 162`, 'none', '#8A6508', 8) + yol(`M${X(46)} 118C${X(42)} 128 ${X(39)} 142 ${X(36)} 162`, 'none', R_.sinir, 6);
        }
      }
      const uc = [X(d), bu ? 87 - 10 * d / 15 : md ? yi + 50 * S01((p.d - 80) / 20) : yi + (don ? d * 1.55 : 0)];
      const girisY = bu ? 87 : yi;
      if (hedef) q += damla(uc[0] + 3, uc[1], bu ? 16 : 22, 13, 0.75);
      s += `<g transform="translate(${x0} ${y0})">` + kirpik(k, 'c', 0, 0, w2, h2, q) + igne([-12, girisY - (uc[1] - girisY) * 20 / Math.max(1, d * m)], uc, { w: 3.6 }) + '</g>';
      /* cetvel */
      const cy = y0 + h2 + 12; for (let v = 0; v <= (bu ? 15 : 45); v += 5) s += `<path d="M${f(x0 + X(v))} ${cy - 6}v${v % 10 ? 5 : 9}" stroke="var(--ink)" stroke-width="1.4"/>` + (v % (bu ? 5 : 10) ? '' : S.t(x0 + X(v), cy + 18, v, { a: 'middle', c: 'k m' }));
      s += `<path d="M${f(x0 + X(0))} ${cy - 6}H${f(x0 + X(bu ? 15 : 45))}" stroke="var(--ink)" stroke-width="1.4"/>`;
      const bnt = bu ? [15, 15.6] : md ? [20, 40] : !don ? [10, 15] : [35, 45];
      s += `<path d="M${f(x0 + X(bnt[0]))} ${cy - 6}H${f(x0 + X(bnt[1]))}" stroke="var(--${hedef ? 'ok' : 'warn'})" stroke-width="7"/>` + S.t(x0 + w2, cy + 34, 'mm from skin', { a: 'end', c: 'k m' });
      const U = (a, b, n, to, o) => et(S, x0 + a, y0 + b, n, { to: to && [x0 + to[0], y0 + to[1]], ...o });
      if (bu) s += U(w2 * 0.4, 26, 'Roof of the orbit') + U(w2 * 0.46, 200, 'Eyeball');
      else if (md) s += U(w2 * 0.72, 22, 'Lat. pterygoid plate', [X(31.5), 52]) + U(w2 * 0.78, 226, 'Mandibular nerve', [X(29), 196]);
      else s += U(w2 * 0.6, 20, 'Greater wing of the sphenoid', [X(19), 56]) + U(w2 * 0.72, 232, 'Maxilla') + U(w2 * 0.46, 206, 'Pterygopalatine fossa', [X(36), 150], { renk: hedef ? 'ok' : null });
      s += U(w2 / 2, -16, 'Example depth ' + n1(d) + ' mm');
      return s;
    },
    metin: (p) => {
      const d = derinlik(p);
      if (p.b === 'mk') return d < 10 ? `The needle enters perpendicular to the skin at the angle between the upper border of the zygomatic arch and the posterior margin of the orbit. ${K(851)}` : p.d <= 40 ? `<b>10–15 mm:</b> contact with the greater wing of the sphenoid is expected. Now the direction changes. ${K(851)}` : d < 35 ? `The needle is directed caudally and posteriorly and is advancing. ${K(851)}` : `<b>35–45 mm, pterygopalatine fossa:</b> after negative aspiration, slowly inject 0.15 mL/kg, maximum 5 mL. ${K(851)}`;
      if (p.b === 'md') return d < 20 ? `The entry is at the very top of the gap between the zygomatic arch and the mandibular notch; this reduces the risk of arterial puncture. ${K(852)}` : p.d <= 80 ? `<b>20–40 mm:</b> advance towards the lateral pterygoid plate. ${K('852–853')}` : `<b>At the same depth, posteriorly and downward:</b> the mandible twitches upward (≈0.5 mA). After negative aspiration, slowly inject 0.1 mL/kg, maximum 5 mL. ${K(853)}`;
      return d < 15 ? `From 1 cm above the medial canthus, the needle advances posteriorly and medially in contact with the orbital roof. ${K('853–854')}` : `<b>15 mm, near the anterior ethmoidal foramen:</b> after negative aspiration, slowly inject at most 2 mL. The external nasal branch is blocked by infiltration at the junction of the nasal bone and cartilage (blue dot). ${K(854)}`;
    } });

  /* ---------- 13 kulak (istek 1) ---------- */
  VIZ.kl36e_kulak = (el) => cizimEk(el, { baslik: 'Nerve blocks of the external ear', giris: `Touch a nerve: its area is drawn in blue, the needle path dashed. ${K('854–855')}`,
    gorunumler: [{ ad: 'From the side', resim: '../img/klinik/36e-kulak.webp', en: 1024, boy: 1024, noktalar: [
      { x: 301, y: 394, ad: 'Auriculotemporal nerve', metin: `Upper two thirds of the anterior surface of the auricle. The needle goes from the anterosuperior side of the tragus, behind the superficial temporal artery. ${K(854)}` },
      { x: 411, y: 817, ad: 'Great auricular nerve', metin: `Lower posterior part of the auricle and the earlobe. The needle goes from behind the earlobe, upward along the posterior groove. ${K(854)}` },
      { x: 716, y: 270, ad: 'Lesser occipital nerve', metin: `Posterior upper part of the auricle and the lateral side of the occipital region. It is blocked along the same posterior groove route as the great auricular nerve. ${K(854)}` },
      { x: 469, y: 495, ad: 'Auricular branch of the vagus (Arnold)', metin: `The concha and the posterior wall of the external auditory canal. The tragus is everted; 0.2 mL with a 30 G needle. ${K(854)}` },
      { x: 410, y: 167, ad: 'Ring block', metin: `Infiltration around the ear from lower and upper entries. Field block does not cover the territory of the vagus; the concha remains unshaded. ${K('854–855')}` }] }] },
    (g, s) => {
      const kon = 'M405 332C469 300 573 369 592 452Q616 567 525 572C448 566 430 655 372 637Q344 623 369 578C426 517 364 466 383 413Z';
      const ust = 'M315 409C343 190 439 69 560 74C690 81 772 222 739 384Q714 535 663 607L536 590C675 549 593 290 400 316L362 422Q427 543 344 565Z';
      const mem = 'M332 586Q310 705 311 813C318 919 439 973 530 824L659 614L529 595C447 591 435 698 360 650Z';
      const oluk = 'M466 925C585 837 744 534 756 301';
      return s === 0 ? alan(ust) + iz('M301 394L310 287') : s === 1 ? alan(mem) + iz(oluk) : s === 2 ? alan('M382 264C444 103 532 53 623 88Q744 131 745 318Q701 268 675 313Q604 63 382 264Z') + iz(oluk) : s === 3 ? alan(kon) + iz('M305 518L373 516') : s === 4 ? alan(ust) + alan(mem) + iz('M283 586Q280 831 413 950Q634 880 732 580M295 369Q326 119 518 46Q750 58 775 383') : '';
    });

  /* ---------- 14 skalp (istek 2: tek dosyada yan ve arka görünüm) ---------- */
  VIZ.kl36e_skalp = (el) => cizimEk(el, { baslik: 'Scalp block: seven nerves and the ring line', giris: `Touch a nerve: its area is coloured. From the side the dashed line shows the scalp ring; from behind the red line shows the artery and the yellow line the nerve. ${K(855)}`,
    gorunumler: [{ ad: 'From the side', resim: '../img/klinik/36e-skalp.webp', en: 1024, boy: 683, kirp: [0, 0, 512, 683], noktalar: [
      { x: 139, y: 144, ad: 'Supraorbital nerve', metin: `From the frontal branch of V1. Together with the supratrochlear nerve it innervates the skin from the forehead to the lambdoid suture. ${K(855)}` },
      { x: 62, y: 244, ad: 'Supratrochlear nerve', metin: `From the frontal branch of V1. Together with the supraorbital nerve it innervates the skin from the forehead to the lambdoid suture. ${K(855)}` },
      { x: 159, y: 276, ad: 'Zygomaticotemporal nerve', metin: `From the zygomatic branch of V2. A small part of the forehead and temple. ${K(855)}` },
      { x: 229, y: 235, ad: 'Auriculotemporal nerve', metin: `From V3. The skin of the posterior part of the temple. ${K(855)}` },
      { x: 367, y: 337, ad: 'Lesser occipital nerve', metin: `From C2–C3. The skin behind the ear. ${K(855)}` },
      { x: 227, y: 430, ad: 'Great auricular nerve', metin: `From C2–C3. The earlobe, the lower posterior part of the auricle and the skin at the angle of the mandible. ${K('854–855')}` },
      { x: 434, y: 235, ad: 'Greater occipital nerve', metin: `The posterior scalp from the occipital protuberance to the vertex. Switch to the “From behind” view for the entry point. ${K('854–855')}` },
      { x: 294, y: 282, ad: 'Full ring', metin: `Infiltration along the line from the occipital protuberance, passing the upper border of the ear, to the eyebrows. ${K(855)} The book gives an example of about 30 mL with 1:200 000 adrenaline. ${K(855)} The weight-based dose limit is checked separately. ${K(820)}` }] },
    { ad: 'From behind', resim: '../img/klinik/36e-skalp.webp', en: 1024, boy: 683, kirp: [512, 0, 512, 683], noktalar: [
      { x: 765, y: 363, ad: 'External occipital protuberance', metin: `The medial end of the guide line and the posterior end of the ring line. ${K(855)}` },
      { x: 891, y: 417, ad: 'Mastoid', metin: `The lateral end of the guide line: the centre of the mastoid. ${K(855)}` },
      { x: 833, y: 326, ad: 'Occipital artery', metin: `Its pulse is easily felt at the superior nuchal line; the nerve is usually just medial to it. ${K('854–855')}` },
      { x: 807, y: 381, ad: 'Greater occipital nerve block site', metin: `About two thirds along the line drawn from the mastoid to the occipital protuberance, just medial to the artery. The needle is at 90° to the occiput; after negative aspiration 1–3 mL, then pressure. ${K('854–855')}` },
      { x: 916, y: 345, ad: 'Lesser occipital nerve', metin: `It innervates the skin behind the ear. ${K(855)}` }] }] },
    (g, s) => {
      if (g === 0) {
        const A = [
          'M69 227Q87 60 242 23Q367 14 441 126Q300 89 175 213Z',
          'M46 249Q39 124 152 58Q90 141 75 252Z',
          'M126 240Q170 211 199 246L183 307Q139 325 126 240Z',
          'M183 204Q253 126 332 201L312 278Q258 270 238 338Q193 308 183 204Z',
          'M338 275Q397 270 402 339Q399 402 313 405Q357 353 338 275Z',
          'M244 384Q286 415 319 382L302 443Q256 472 202 450Z',
          'M278 20Q481 24 495 223Q497 316 449 378Q392 342 375 219Q369 98 278 20Z'
        ];
        const h = 'M58 243C148 246 212 279 294 282Q393 299 449 378';
        return (s >= 0 && s < 7 ? alan(A[s]) : '') + (s === 7 ? yol(h, 'none', R_.ilac, 22, 'opacity=".6"') : '') + iz(h);
      }
      const l = 'M891 417L765 363', arter = 'M847 478Q810 401 833 326T884 208', sinir = 'M798 471Q807 414 807 381Q801 226 789 124';
      return (s === 3 ? alan('M765 363Q887 308 864 152Q851 61 765 26Z') : s === 4 ? alan('M883 283Q949 266 924 376L892 402Q872 373 883 283Z') : '')
        + yol(l, 'none', '#FFFFFF', 6) + yol(l, 'none', '#14506E', 3) + [1, 2].map((q) => yol(`M${891 - 42*q + 4} ${417 - 18*q - 10}l-8 20`, 'none', '#14506E', 3)).join('')
        + yol(arter, 'none', '#FFFFFF', 9) + yol(arter, 'none', R_.arter, 6) + yol(sinir, 'none', '#8A6508', 8) + yol(sinir, 'none', R_.sinir, 5);
    });

  /* ---------- 15 boyun ---------- */
  const BY = {
    l: ['A 27 G needle enters near the tip of the hyoid horn. ' + K(856), '<b>Touch.</b> Contact the tip. ' + K(856), `<b>Withdraw slightly and inject.</b> On both sides, subcutaneous 1% lidocaine, 0.1–0.2 mL/kg, maximum 8 mL. ${K(856)} The book does not state that the volume is per side. ${K(856)}`],
    s: [`Longus colli is located with ultrasound. ${K(856)}`, `The needle tip is on longus colli. This is a rather hazardous procedure. ${K(856)}`, `<b>Injection.</b> The drug spreads over longus colli; Horner's syndrome indicates a successful block. The left side is recommended in ventricular tachyarrhythmia due to congenital long QT. ${K(856)}`],
    y: [`The lateral border of sternocleidomastoid is located. ${K(855)}`, `The needle advances subcutaneously along the border. ${K(855)}`, `<b>Subcutaneous infiltration:</b> only the superficial branches are blocked. ${K(855)}`] };
  VIZ.kl36e_boyun = (el) => SEKIL.sahne(el, { vb: [640, 420], vbDar: [380, 442], baslik: 'Neck blocks: larynx, stellate, superficial plexus',
    secenek: { id: 'b', ad: 'Block', liste: [{ d: 'l', ad: 'Larynx' }, { d: 's', ad: 'Stellate ganglion' }, { d: 'y', ad: 'Superficial plexus' }] },
    param: [{ id: 'a', ad: 'Stage (entry, target, drug)', min: 1, max: 3, adim: 1, deger: 3 }],
    ciz: (S, t, p) => {
      const a = p.a; let s = defs('boyun');
      if (p.b === 'l') {
        const w = S.dar ? 376 : 560, x = S.dar ? 2 : 40, boy = S.dar ? 900 : 660;
        const sn = (z) => { const X = (v) => 508 + z * v, d = `M${X(330)} -60C${X(322)} 20 ${X(300)} 90 ${X(264)} 130C${X(240)} 160 ${X(200)} 190 ${X(150)} 205M${X(264)} 130C${X(262)} 220 ${X(280)} 330 ${X(290)} 420C${X(286)} 520 ${X(220)} 590 ${X(170)} 610`; return yol(d, 'none', '#8A6508', 13) + yol(d, 'none', R_.sinir, 9); };
        const ilac = a === 3 ? [1, -1].map((z) => damla(508 + z * 278, 27, 37, 26, 0.72)).join('') : '';
        const A = pencere('anatomi/01c-on', 1024, 1024, [60, -90, 900, boy], x, 2, w, sn(1) + sn(-1) + ilac), P = A.p;
        s += A.svg;
        [1, -1].forEach((z) => { const u1 = a === 1 ? [508 + z * 330, 10] : a === 2 ? [508 + z * 246, 26] : [508 + z * 278, 24], u0 = [u1[0] + z * 140, u1[1] - 30]; s += igne(P(...u0), P(...u1), { w: 3.4 }); });
        s += et(S, P(508, 0)[0], P(0, 60)[1], 'Hyoid bone', { to: P(508, 150) }) + et(S, P(508, 0)[0], P(0, S.dar ? 480 : 480)[1], 'Thyroid cartilage') + et(S, P(508, 0)[0], P(0, 245)[1], 'Thyrohyoid membrane') + et(S, x + 6, P(0, 300)[1], S.dar ? 'Superior laryngeal' : 'Superior laryngeal nerve', { a: 'start', renk: 'accent', to: P(508 - 264, 180) }) + et(S, x + w - 6, P(0, S.dar ? 160 : 150)[1], 'Tip of the horn', { a: 'end', to: P(751, 26) });
        return s;
      }
      if (p.b === 's') {
        const w = S.dar ? 376 : 450, x = 2, ic = a === 3 ? yol('M185 503Q310 475 431 502Q555 516 664 489Q552 533 431 519Q305 490 185 512Z', R_.ilac, '#E9F8FF', 4, 'opacity=".85"') : '';
        const oy = 52, A = pencere('anatomi/06e-boyun', 1024, 683, [0, 0, 1024, 670], x, oy, w, ic), P = A.p, u1 = a === 1 ? [893, 412] : [430, 500];
        s += A.svg + prob('boyun', P(470, 0)[0], oy + 4 + (S.dar ? 4 : 8), w * 0.5) + igne(P(965, a === 1 ? 396 : 435), P(...u1), { w: 3.6 });
        s += et(S, P(340, 0)[0], P(0, 310)[1], 'Carotid') + et(S, P(650, 0)[0], P(0, 290)[1], 'Jugular') + et(S, P(300, 0)[0], P(0, 600)[1], 'Longus colli') + et(S, P(860, 0)[0], P(0, 600)[1], 'Sympathetic ganglion', { renk: 'accent', to: P(505, 483) });
        if (a === 3) { const w3 = S.dar ? 200 : 176, B = pencere('anatomi/04a-horner', 1024, 478, [60, 60, 904, 330], S.dar ? 90 : 460, S.dar ? 340 : 186, w3, '<circle cx="735" cy="235" r="120" fill="none" stroke="var(--c-clin)" stroke-width="14"/>'); s += B.svg + et(S, S.dar ? 190 : 548, S.dar ? 426 : 270, 'Horner\'s syndrome', { renk: 'clin' }); }
        return s;
      }
      const w = S.dar ? 340 : 400, x = S.dar ? 20 : 120, k = 'M646 231C614 317 577 423 560 560Q522 717 405 855', n = a === 1 ? 0 : a === 2 ? 0.5 : 1;
      const A = pencere('anatomi/04a-deri', 1024, 1072, [0, 0, 1024, 1060], x, 2, w, n ? yol(k, 'none', R_.ilac, 40, `pathLength="1" stroke-dasharray="${n} 2" opacity=".72"`) + iz(k) : iz(k)), P = A.p;
      s += A.svg + igne(P(820, 470), P(566, 520), { w: 3.6 });
      s += et(S, P(500, 0)[0], P(0, 690)[1], 'SCM muscle', { to: P(440, 640) }) + et(S, P(1000, 0)[0], P(0, 250)[1], 'Lesser occipital', { a: 'end', to: P(602, 356) }) + et(S, P(20, 0)[0], P(0, 430)[1], 'Great auricular', { a: 'start', to: P(507, 369) }) + et(S, P(1000, 0)[0], P(0, 780)[1], 'Supraclavicular', { a: 'end', to: P(515, 750) }) + et(S, P(20, 0)[0], P(0, 640)[1], 'Transverse cervical', { a: 'start', to: P(330, 548) });
      return s;
    },
    metin: (p) => BY[p.b][p.a - 1] });

  /* ---------- 16 IVRA (var olan resim: klinik/23c-bier) ---------- */
  VIZ.kl36e_ivra = (el) => SEKIL.sahne(el, { vb: [640, 440], vbDar: [380, 340], baslik: 'Paediatric IVRA: tourniquet pressure and lidocaine dose',
    param: [{ id: 'kg', ad: 'Body weight', min: 5, max: 60, adim: 1, deger: 20, birim: 'kg' }, { id: 'sb', ad: 'Systolic pressure', min: 70, max: 140, adim: 5, deger: 100, birim: 'mmHg' }],
    ciz: (S, t, p) => {
      const W = S.w - 4, vn = ['M812 214C740 190 640 178 560 188C500 194 430 176 372 186', 'M812 214C730 236 640 250 560 240C490 232 430 256 372 250', 'M640 180C610 200 590 222 560 240', 'M812 214C850 190 900 196 950 182M812 214C860 220 910 232 960 234'];
      const ic = vn.map((d, i) => yol(d, 'none', '#2B7FA8', i ? 8 : 9, 'opacity=".55"') + yol(d, 'none', R_.ilac, i ? 4.5 : 5.5) + `<path d="${d}" fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="6 30" stroke-linecap="round" class="kl36e-ak"/>`).join('');
      const A = pencere('klinik/23c-bier', 1024, 410, [40, 30, 984, 320], 2, 4, W, ic), P = A.p; let s = defs('ivra') + A.svg;
      s += et(S, P(230, 0)[0], P(0, 314)[1], S.dar ? 'Cuff' : 'Inflated cuff', { to: P(229, 264) }) + et(S, P(800, 0)[0], P(0, 67)[1], 'Venous cannula', { to: P(828, 206) }) + et(S, P(620, 0)[0], P(0, 314)[1], S.dar ? 'Drug in the veins' : 'Drug in the emptied veins', { to: P(580, 242) });
      /* manometre */
      const y = A.h + 8, r = S.dar ? 72 : 88, cx = S.dar ? 86 : 150, cy = y + r + 14, an = (v) => (-225 + 270 * v / 450) * Math.PI / 180, N = (v, q) => [cx + q * Math.cos(an(v)), cy + q * Math.sin(an(v))];
      const yay = (a, b, q, c, w) => { const A1 = N(a, q), B1 = N(b, q); return `<path d="M${f(A1[0])} ${f(A1[1])}A${q} ${q} 0 ${b - a > 300 ? 1 : 0} 1 ${f(B1[0])} ${f(B1[1])}" fill="none" stroke="${c}" stroke-width="${w}"/>`; };
      const a = 2 * p.sb, b = 3 * p.sb, ib = N(a, r * 0.66);
      s += `<path d="M${cx} ${f(cy + r)}v14" stroke="#4A5560" stroke-width="9"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${u('ivra', 'celik')}" stroke="#4A5560" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r - 7}" fill="#FDFDFB" stroke="#8896A0"/>` + yay(a, b, r - 15, '#D99032', 11);
      for (let v = 0; v <= 450; v += 50) { const q1 = N(v, r - 9), q2 = N(v, r - (v % 100 ? 16 : 21)); s += `<path d="M${f(q1[0])} ${f(q1[1])}L${f(q2[0])} ${f(q2[1])}" stroke="#20282E" stroke-width="1.6"/>`; if (v % 100 === 0) { const q3 = N(v, r - 33); s += `<text x="${f(q3[0])}" y="${f(q3[1] + 4.5)}" text-anchor="middle" class="sk-t" style="font-size:13px;font-weight:600;fill:#20282E">${v}</text>`; } }
      const d1 = an(a) + Math.PI / 2; s += `<path d="M${f(cx + 4 * Math.cos(d1))} ${f(cy + 4 * Math.sin(d1))}L${f(ib[0])} ${f(ib[1])}L${f(cx - 4 * Math.cos(d1))} ${f(cy - 4 * Math.sin(d1))}Z" fill="#C92A2A"/><circle cx="${cx}" cy="${cy}" r="7" fill="#20282E"/>`;
      s += et(S, cx, cy + r + 14, `${a}–${b} mmHg`, { renk: 'warn' });
      /* şırınga: yatay; tam dolum = 1 mL/kg */
      const x0 = S.dar ? 184 : 330, w = S.dar ? 166 : 250, yy = cy - 6, h = S.dar ? 36 : 44, X = (v) => x0 + w * v;
      s += `<path d="M${x0} ${yy - 5}h-12l-8 3v4l8 3h12z" fill="#DCE6EC" stroke="#51606B"/><rect x="${f(X(0.6))}" y="${yy - 7}" width="${f(w * 0.4 + (S.dar ? 20 : 36))}" height="14" fill="#C3CED6" stroke="#51606B"/><rect x="${f(x0 + w + (S.dar ? 18 : 34))}" y="${yy - 16}" width="7" height="32" rx="3" fill="#8D9AA5"/><rect x="${x0}" y="${yy - h / 2}" width="${w}" height="${h}" rx="5" fill="#F4FAFD" fill-opacity=".4" stroke="#51606B" stroke-width="1.8"/><rect x="${x0 + 2}" y="${yy - h / 2 + 2}" width="${f(w * 0.6 - 2)}" height="${h - 4}" fill="${R_.ilac}" opacity=".88"/><rect x="${f(X(0.6))}" y="${yy - h / 2 + 1}" width="10" height="${h - 2}" rx="2" fill="#3A444C"/><rect x="${f(X(0.6)) + 10}" y="${yy - h / 2 + 2}" width="${f(w * 0.4 - 12)}" height="${h - 4}" fill="var(--crit)" opacity=".16"/>`;
      for (let v = 0.1; v < 0.99; v += 0.1) s += `<path d="M${f(X(v))} ${yy - h / 2}v9" stroke="#51606B" stroke-width="1.2"/>`;
      s += `<path d="M${f(X(0.6))} ${yy + h / 2}v12" stroke="var(--ok)" stroke-width="3"/><path d="M${f(X(1))} ${yy - h / 2}v-12" stroke="var(--crit)" stroke-width="3"/>`;
      s += et(S, X(S.dar ? 0.45 : 0.6), yy + h / 2 + 24, `K8 limit ${n1(0.6 * p.kg)} mL = ${3 * p.kg} mg`, { renk: 'ok' }) + et(S, X(S.dar ? 1.1 : 1), yy - h / 2 - 24, `1 mL/kg: ${p.kg} mL = ${5 * p.kg} mg`, { a: S.dar ? 'end' : 'middle', renk: 'crit' });
      s += S.t(X(0.5), yy + h / 2 + 54, '0.5% lidocaine = 5 mg/mL', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => `<b>${p.kg} kg:</b> at most ${3 * p.kg} mg = ${n1(0.6 * p.kg)} mL of 0.5% lidocaine (3 mg/kg). The book's 2–3-fold calculation gives ${2 * p.sb}–${3 * p.sb} mmHg. The gauge illustrates the calculation only. It does not indicate a recommended clinical tourniquet pressure. ${K(856)}` });
})();
