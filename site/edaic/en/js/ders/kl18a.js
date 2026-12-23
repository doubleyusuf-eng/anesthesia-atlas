(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = {a:'middle', c:'b'};
  const kucuk = {a:'middle', c:'k'};
  const secenek = (ad, adlar) => ({id:'kip', ad, liste:adlar.map((ad,i)=>({ad,d:String(i)}))});
  const P = (S, d, dolgu, cizgi, w = 1.6, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(cizgi || 'none')};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const ss = (u, a, d) => { const k = Math.max(0, Math.min(1, (u - a) / d)); return k * k * (3 - 2 * k); };
  /* Catmull-Rom eğrisini çokgen noktalara çevirir: sinir çizgisi ve akan noktalar aynı yolu izler */
  function egri(pts, n = 12) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, pts.length - 1)];
      for (let k = 0; k < n; k++) {
        const u = k / n, u2 = u * u, u3 = u2 * u;
        out.push([0, 1].map(j => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3)));
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }
  /* Kısmi yol: u (0–1) kadarını döndürür (kateter ilerlemesi) */
  function kismi(S, pts, u) {
    if (u <= 0) return [];
    const out = [pts[0]];
    for (let k = 1; k <= 30; k++) out.push(S.boyunca(pts, u * k / 30));
    return out;
  }
  /* Uterus, serviks, vajina ve perine (yerel koordinat: fundus tepesi 0,0) */
  function uterus(S, c, acik, gerilme) {
    const w = 24 + 8 * c, a = acik / 2, cw = 62 - w;
    const dis = 'M0 0 C62 0 86 36 84 76 C82 114 52 140 34 152 L27 186 L-27 186 L-34 152 C-52 140 -82 114 -84 76 C-86 36 -62 0 0 0 Z';
    const ic = `M${-cw} ${w + 6} Q0 ${w} ${cw} ${w + 6} Q${cw - 10} 96 ${a + 2} 146 L${-a - 2} 146 Q${-cw + 10} 96 ${-cw} ${w + 6} Z`;
    return P(S, 'M-24 184 C-27 210 -29 232 -32 252 L32 252 C29 232 27 210 24 184 Z', 'clin-soft', 'clin', 1.4)
      + P(S, `M${-a * 0.45 - 3} 186 L${-a * 0.6 - 5} 250 L${a * 0.6 + 5} 250 L${a * 0.45 + 3} 186 Z`, 'paper', 'none')
      + P(S, `M-78 256 Q0 ${264 + gerilme} 78 256`, 'none', 'warn', 9) + P(S, `M-78 256 Q0 ${264 + gerilme} 78 256`, 'none', 'warn-soft', 5)
      + P(S, dis, 'clin-soft', 'clin', 2.2) + P(S, ic, 'paper', 'clin', 1.2)
      + P(S, `M${-a} 146 L${-a * 0.8 - 1} 187 L${a * 0.8 + 1} 187 L${a} 146 Z`, 'paper', 'none');
  }

  /* ---------- 1) Risk ölçütleri tek ölçekte (log nokta grafiği) ---------- */
  const RISK = [
    {g:'1', ad:'Severe obstetric morbidity', alt:'United Kingdom', v:1200, orj:'12 / 1000 births', renk:'warn'},
    {g:'0', ad:'Maternal death', alt:'World average · 2017', v:211, orj:'211 / 100,000', renk:'crit'},
    {g:'0', ad:'Maternal death', alt:'USA · 2018', v:17.4, orj:'17.4 / 100,000', renk:'crit'},
    {g:'2', ad:'Anaesthesia-related death', alt:'General anaesthesia · 1985–1990', v:3.2, orj:'32 / 1,000,000', renk:'clin'},
    {g:'2', ad:'Anaesthesia-related death', alt:'Regional anaesthesia · 1985–1990', v:0.19, orj:'1.9 / 1,000,000', renk:'basic'}
  ];
  const RISK_NOT = {'0':[1,'Down ≈100-fold since 1900'], '1':[0,'≈100 times more common than death'], '2':[3,'Share due to anaesthesia: 0.9% → 0.4%']};
  VIZ.kl18a_risk = el => SEKIL.sahne(el, {vb:[640,346], vbDar:[380,540], baslik:'Obstetric outcome measures per 100,000 births',
    secenek:secenek('Select a measure', ['Maternal death','Severe morbidity','Anaesthesia-related death']),
    ciz(S, t, p) {
      const d = S.dar, x0 = d ? 24 : 236, x1 = S.w - 20;
      const X = v => x0 + (Math.log10(v) + 1) / 5 * (x1 - x0);
      const satir = i => d ? 34 + i * 96 : 34 + i * 52;
      const ust = 12, eks = d ? 480 : 292;
      let s = '';
      [[0.1,'0.1'],[1,'1'],[10,'10'],[100,'100'],[1000,'1000'],[10000,'10,000']].forEach(([v, ad]) => {
        s += `<line x1="${S.f(X(v))}" x2="${S.f(X(v))}" y1="${ust}" y2="${eks}" class="sk-izgara"/>` + S.t(X(v), eks + 20, ad, {a:'middle', c:'k m'});
      });
      s += P(S, `M${x0} ${eks}H${x1}`, null, 'ink', 1.6) + S.t((x0 + x1) / 2, eks + 42, 'Events / 100,000 births (log scale)', kucuk);
      RISK.forEach((r, i) => {
        const y = satir(i), by = d ? y + 40 : y, xe = X(r.v), sag = xe < x1 - 130;
        let g = d ? S.t(x0, y, r.ad, {c:'b'}) + S.t(x0, y + 19, r.alt, {c:'k m'}) : S.t(12, y - 4, r.ad, {c:'b'}) + S.t(12, y + 14, r.alt, {c:'k m'});
        g += `<rect x="${x0}" y="${by - 8}" width="${S.f(xe - x0)}" height="16" rx="8" style="fill:${S.renk(r.renk + '-soft')};stroke:${S.renk(r.renk)};stroke-width:1.2"/>`
          + S.daire(xe, by, 8, {dolgu:r.renk, renk:'paper', w:2}) + S.t(sag ? xe + 14 : xe - 14, by + 5, r.orj, {a:sag ? 'start' : 'end', c:'b k'});
        s += `<g style="opacity:${r.g === p.kip ? 1 : 0.26}">${g}</g>`;
      });
      const [ri, not] = RISK_NOT[p.kip], w = not.length * 7.6 + 16;
      const ry = d ? satir(ri) + 66 : satir(ri) + (ri === 0 ? 24 : -24);
      return s + S.rozet(d ? x1 - w / 2 : x0 + w / 2 + 6, ry, not, {dolgu:'accent-soft', renk:'accent'});
    },
    metin:p => KL18A_OKUMA.risk[p.kip]
  });

  /* ---------- 2) Kama: GPT Image resmi ---------- */
  function resim(el, ad, dosya, baslik, yerler) {
    const bilgiler = KL18A_OKUMA[ad];
    return SEKIL.cizim(el, {baslik, giris:bilgiler[0], gorunumler:[{
      ad:baslik, resim:dosya, en:1024, boy:683,
      noktalar:yerler.map(([x, y, ad], i) => ({x, y, ad, metin:bilgiler[i + 1]}))
    }]});
  }
  VIZ.kl18a_kama = el => resim(el, 'kama', '../img/klinik/18a-kama.webp', 'Wedge under the right hip', [
    [265,415,'Right hip'], [186,545,'Wedge'], [570,248,'Position of the gravid uterus']
  ]);

  /* ---------- 3) Doğum ağrısının yolları: uterus → pleksuslar → T10–L1; perine → pudendal → S2–S4 ---------- */
  const SEG = ['T10','T11','T12','L1','L2','L3','L4','L5','S1','S2','S3','S4','S5'];
  const EVRE = [
    {kok:['T11','T12'], acik:4, ger:0, blok:'Block area: T11–T12'},
    {kok:['T10','T11','T12','L1'], acik:13, ger:0, blok:'Block area: T10–L1'},
    {kok:['T10','T11','T12','L1','S2','S3','S4'], acik:24, ger:14, blok:'Block area: T10–S4'}
  ];
  VIZ.kl18a_agri = el => SEKIL.sahne(el, {vb:[640,340], vbDar:[380,450], hareket:true, sure:12, baslik:'Nerve pathways of labour pain and spinal cord segments',
    secenek:secenek('Stage of labour', ['Latent phase','Active phase','Second stage']),
    ciz(S, t, p) {
      const d = S.dar, E = EVRE[+p.kip], c = 0.5 - 0.5 * Math.cos(2 * Math.PI * t / 4);
      const T = d ? {x:100, y:62, k:0.8} : {x:150, y:30, k:1.05};
      const G = (lx, ly) => [T.x + lx * T.k, T.y + ly * T.k];
      const sp = d ? {x:340, y0:48, h:29} : {x:566, y0:30, h:22};
      const sy = i => sp.y0 + i * sp.h + sp.h / 2;
      const L = d
        ? {uv:[178,212], ih:[236,168], hv:[292,104], hp:[292,354], pud:[[100,268],[150,318],[240,350]], uvY:252, ihY:200, pY:404, eti:[[100,114],[70,198],[70,296]]}
        : {uv:[272,208], ih:[420,175], hv:[505,92], hp:[505,262], pud:[[150,300],[260,322],[430,300]], uvY:238, ihY:218, pY:292, eti:[[150,96],[112,210],[110,330]]};
      const visBas = [egri([G(70, 90), d ? [170,175] : [255,160], L.uv]), egri([G(26, 176), d ? [150,214] : [230,222], L.uv])];
      const visYol = egri([L.uv, d ? [205,186] : [340,200], L.ih, d ? [262,130] : [470,124], L.hv]);
      const pudYol = egri([G(0, 258), ...L.pud.slice(1), L.hp]);
      const pudOn = +p.kip === 2;
      let s = '';
      /* omurilik ve kökler */
      SEG.forEach((ad, i) => {
        const on = E.kok.includes(ad), y = sy(i);
        if (on) s += `<rect x="${sp.x - 36}" y="${S.f(y - sp.h / 2 + 1.5)}" width="${d ? 72 : 82}" height="${sp.h - 3}" rx="6" style="fill:var(--${i > 7 ? 'accent' : 'c-clin'}-soft)"/>`;
      });
      s += P(S, `M${sp.x - 8} ${sp.y0 - 6} Q${sp.x - 8} ${sp.y0 - 14} ${sp.x} ${sp.y0 - 14} Q${sp.x + 8} ${sp.y0 - 14} ${sp.x + 8} ${sp.y0 - 6} L${sp.x + 6} ${sy(12) + 6} L${sp.x} ${sy(12) + 16} L${sp.x - 6} ${sy(12) + 6} Z`, 'basic-soft', 'basic', 1.6);
      SEG.forEach((ad, i) => {
        const on = E.kok.includes(ad), y = sy(i), r = i > 7 ? 'accent' : 'clin';
        s += S.cizgi([ [sp.x - 7, y], [sp.x - 30, y + 3] ], {renk:on ? r : 'muted', w:on ? 3 : 1.4, soluk:!on})
          + S.t(sp.x + 14, y + 5, ad, {c:on ? 'b k' : 'k m', renk:on ? r : undefined});
      });
      s += S.t(sp.x + (d ? 0 : 4), d ? 22 : 13, d ? 'Segment' : 'Spinal cord segment', kucuk);
      /* organ */
      s += `<g transform="translate(${T.x} ${T.y}) scale(${T.k})">${uterus(S, c, E.acik, E.ger)}</g>`;
      /* sinirler */
      const sinir = (yol, on, renk) => S.cizgi(yol, {renk:on ? renk : 'muted', w:on ? 3 : 1.6, soluk:!on});
      const visOn = k => E.kok.includes(k);
      visBas.forEach(y => { s += sinir(y, true, 'clin'); });
      s += sinir(visYol, true, 'clin');
      ['T10','T11','T12','L1'].forEach(k => { s += sinir(egri([L.hv, [sp.x - 30, sy(SEG.indexOf(k)) + 3]], 4), visOn(k), 'clin'); });
      s += sinir(pudYol, pudOn, 'accent');
      ['S2','S3','S4'].forEach(k => { s += sinir(egri([L.hp, [sp.x - 30, sy(SEG.indexOf(k)) + 3]], 4), pudOn, 'accent'); });
      /* pleksuslar */
      const pleksus = ([x, y], r) => [[0,0],[-r,-r * 0.5],[r,-r * 0.4],[-r * 0.6,r * 0.7],[r * 0.7,r * 0.6]].map(([a, b]) =>
        S.cizgi([ [x, y], [x + a, y + b] ], {renk:'clin', w:1.2})).join('') + [[0,0],[-r,-r * 0.5],[r,-r * 0.4],[-r * 0.6,r * 0.7],[r * 0.7,r * 0.6]].map(([a, b], k) =>
        `<ellipse cx="${S.f(x + a)}" cy="${S.f(y + b)}" rx="${k ? 4 : 6.5}" ry="${k ? 3 : 4.5}" style="fill:var(--c-clin-soft);stroke:var(--c-clin);stroke-width:1.4"/>`).join('');
      s += pleksus(L.uv, 9) + pleksus(L.ih, 12);
      /* akan uyarılar */
      s += visBas.map(y => S.akis(y, t, {renk:'clin', n:2, hiz:0.35})).join('') + S.akis(visYol, t, {renk:'clin', n:3, hiz:0.3});
      if (pudOn) s += S.akis(pudYol, t, {renk:'accent', n:3, hiz:0.3});
      /* etiketler */
      s += S.t(L.eti[0][0], L.eti[0][1], 'Uterus', orta) + S.t(L.eti[1][0], L.eti[1][1], 'Cervix', {a:'end', c:'k'})
        + S.t(L.eti[2][0], L.eti[2][1], 'Perineum', kucuk)
        + S.t(L.uv[0], L.uvY, ['Uterovaginal','plexus'], kucuk)
        + S.t(L.ih[0] + (d ? 26 : 0), L.ihY, d ? ['Inferior','hipogastrik','plexus'] : ['Inferior hypogastric','plexus'], kucuk)
        + S.t(d ? 190 : 340, L.pY, 'Pudendal nerve (S2–S4)', {a:'middle', c:pudOn ? 'b k' : 'k m', renk:pudOn ? 'accent' : undefined});
      return s + S.rozet(d ? 82 : 80, d ? 22 : 18, E.blok, {dolgu:'clin-soft', renk:'clin'});
    },
    metin:p => KL18A_OKUMA.agri[p.kip]
  });

  /* ---------- 4) Lamaze: kasılma ile solunum izinin zaman ilişkisi ---------- */
  const kasilma = u => (u > 0.2 && u < 0.85) ? Math.pow(Math.sin(Math.PI * (u - 0.2) / 0.65), 2) : 0;
  const soluk = u => u < 0.18 ? 0.35 * Math.pow(Math.sin(Math.PI * u / 0.06), 2)
    : u < 0.28 ? Math.pow(Math.sin(Math.PI * (u - 0.18) / 0.10), 2)
    : u < 0.82 ? 0.14 * Math.pow(Math.sin(Math.PI * (u - 0.28) / 0.018), 2)
    : 0.35 * Math.pow(Math.sin(Math.PI * (u - 0.82) / 0.06), 2);
  const LAM = [{a:0.18, b:0.28, ad:'Deep breath', sure:3}, {a:0.28, b:0.82, ad:'Rapid, shallow breathing', sure:7}, {a:0.28, b:0.82, ad:'Attention on the focal object', sure:7}];
  VIZ.kl18a_lamaze = el => SEKIL.adim(el, {vb:[640,310], vbDar:[380,440], hareket:true, oto:false, baslik:'Contraction and breathing trace in the Lamaze method',
    ortak(S, i, t) {
      const d = S.dar, F = LAM[i];
      const x0 = d ? 20 : 180, x1 = S.w - 18, X = u => x0 + u * (x1 - x0);
      const k1 = d ? {t:152, y:236, h:70} : {t:44, y:130, h:78};
      const k2 = d ? {t:262, y:398, h:112} : {t:160, y:262, h:84};
      const uc = F.a + (F.b - F.a) * ((t / F.sure) % 1);
      const c = kasilma(uc);
      const n = 220, alan = [], nefes = [];
      for (let k = 0; k <= n; k++) { const u = k / n; alan.push([X(u), k1.y - k1.h * kasilma(u)]); nefes.push([X(u), k2.y - k2.h * soluk(u)]); }
      let s = `<rect x="${S.f(X(F.a))}" y="${k1.t + 8}" width="${S.f(X(F.b) - X(F.a))}" height="${k2.y - k1.t - 4}" rx="6" style="fill:var(--accent-soft);opacity:.65"/>`;
      s += S.t(x0, k1.t, 'Uterine contraction', {c:'b k'}) + S.t(x0, k2.t, 'Respiration (volume)', {c:'b k'});
      s += P(S, S.d([ [X(0), k1.y], ...alan, [X(1), k1.y] ]) + 'Z', 'clin-soft', 'clin', 2);
      s += P(S, `M${x0} ${k1.y}H${x1}M${x0} ${k2.y}H${x1}`, null, 'line', 1.2);
      s += S.cizgi(nefes, {renk:'basic', w:2.4});
      s += S.t(x1, k2.y + 22, 'Time →', {a:'end', c:'k m'});
      s += S.cizgi([ [X(uc), k1.t + 8], [X(uc), k2.y + 4] ], {renk:'accent', w:1.6, kesik:true})
        + S.daire(X(uc), k1.y - k1.h * c, 6, {dolgu:'clin', renk:'paper', w:2}) + S.daire(X(uc), k2.y - k2.h * soluk(uc), 6, {dolgu:'basic', renk:'paper', w:2});
      /* faz etiketi */
      s += d ? S.rozet(190, 128, F.ad, {dolgu:'accent-soft', renk:'accent'}) : S.rozet(Math.min(Math.max(X((F.a + F.b) / 2), x0 + 200), x1 - 80), 16, F.ad, {dolgu:'accent-soft', renk:'accent'});
      /* uterus simgesi (kasılmayla duvarı kalınlaşır) ve odak nesnesi */
      const ux = d ? 80 : 78, uy = d ? 14 : 18, k = d ? 0.36 : 0.4;
      s += `<g transform="translate(${ux} ${uy}) scale(${k * (1 - 0.06 * c)} ${k})">${uterus(S, c, 4, 0)}</g>`;
      const ox = d ? 290 : 78, oy = d ? 58 : 218, on = i === 2;
      s += `<g style="opacity:${on ? 1 : 0.35}">` + [30, 20, 10].map((r, j) => S.daire(ox, oy, r * (on ? 1 + 0.06 * Math.sin(t * 3) : 1), {dolgu:j === 2 ? 'accent' : 'paper', renk:'accent', w:2})).join('')
        + S.t(ox, oy + 50, 'Focal object', kucuk) + '</g>';
      return s;
    },
    adimlar:['Onset','While the contraction lasts','Direct attention'].map((ad, i) => ({ad, metin:KL18A_OKUMA.lamaze[i]}))
  });

  /* ---------- 5) Sistemik opioid: etki–zaman eğrisi (log zaman) ---------- */
  const sig = z => 1 / (1 + Math.exp(-z));
  const dk = x => Math.pow(10, x);
  const ETKI = {
    mivSol:m => 100 * (m / 15) * Math.exp(1 - m / 15),
    mimSol:m => 100 * Math.pow(m / 120, 2) * Math.exp(2 * (1 - m / 120)),
    fAnal:m => 100 * sig((m - 6) / 1.2) * sig((60 - m) / 7),
    fSol:m => 72 * sig((m - 7) / 1.6) * sig((105 - m) / 12)
  };
  const PENCERE = {'0':[10,20,'peak 10–20 min'], '1':[60,180,'peak 1–3 h'], '2':[3,10,'onset 3–10 min']};
  VIZ.kl18a_ilac = el => SEKIL.grafik(el, {vb:[640,330], vbDar:[380,360], baslik:'Effect–time relationship after a parenteral opioid',
    x:{min:0, max:Math.log10(300), ad:'Time after the dose (min, log scale)', adimlar:[]},
    y:{min:0, max:118, ad:'Relative effect (%)', adimlar:[0,50,100]},
    secenek:secenek('Select the drug and route', ['Pethidine IV','Pethidine IM','Fentanyl IV']),
    param:[{id:'dogum', ad:'Time from dose to delivery', min:10, max:300, adim:10, deger:150, birim:'min'}],
    egriler:[
      {f:x => ETKI.mivSol(dk(x)), renk:'crit', ad:'Respiratory depression', adYer:0.7, goster:p => p.kip === '0'},
      {f:x => ETKI.mimSol(dk(x)), renk:'crit', ad:'Respiratory depression', adYer:0.62, goster:p => p.kip === '1'},
      {f:x => ETKI.fAnal(dk(x)), renk:'basic', ad:'Analgesia', adYer:0.42, goster:p => p.kip === '2'},
      {f:x => ETKI.fSol(dk(x)), renk:'crit', kesik:true, ad:'Maternal respiratory depression', adYer:0.72, goster:p => p.kip === '2'}
    ],
    bolgeler:p => { const [a, b, ad] = PENCERE[p.kip]; return [{x1:Math.log10(a), x2:Math.log10(b), renk:p.kip === '2' ? 'basic-soft' : 'crit-soft', ad}]; },
    dikey:p => [{x:Math.log10(p.dogum), ad:'Delivery', renk:'accent'}],
    ek:(S, p, X, Y) => [1,3,10,20,60,120,240].map(m =>
      `<line x1="${S.f(X(Math.log10(m)))}" x2="${S.f(X(Math.log10(m)))}" y1="${S.f(Y(100))}" y2="${S.f(Y(0))}" class="sk-izgara"/>` + S.t(X(Math.log10(m)), Y(0) + 18, String(m), {a:'middle', c:'k m'})).join('')
      + (p.kip !== '2' ? S.cizgi([ [X(Math.log10(240)), Y(118)], [X(Math.log10(240)), Y(0)] ], {renk:'muted', w:1.5, kesik:true}) + S.t(X(Math.log10(240)) - 5, Y(60), '4 h', {a:'end', c:'k m'}) : ''),
    okuma:p => {
      const m = p.dogum, k = p.kip;
      let ek;
      if (k === '2') ek = m <= 60
        ? `If delivery occurs ${m} min after the dose, the first dose is still providing analgesia, which lasts about 60 minutes. [[K7 s. 1608]]`
        : `If delivery occurs ${m} min after the dose, the analgesia from the first dose may have worn off, but maternal respiratory depression outlasts the analgesia. [[K7 s. 1608]]`;
      else {
        const [a, b] = PENCERE[k];
        ek = m >= a && m <= b
          ? `If delivery occurs ${m} min after the dose, it coincides with the window in which respiratory depression of the mother and fetus is most pronounced. [[K7 s. 1607]]`
          : m < 240
            ? `With ${m} min left until delivery, the interval of at least 4 hours that the book requires for pethidine has not been met. [[K7 s. 1607–1608]]`
            : `With ${m} min left until delivery, the interval of at least 4 hours required for pethidine given in early labour is met. [[K7 s. 1607–1608]]`;
      }
      return KL18A_OKUMA.ilac[k] + ' ' + ek;
    }
  });

  /* ---------- 6) Pudendal blok: GPT Image resmi ---------- */
  VIZ.kl18a_pudendal = el => {
    const bilgiler = KL18A_OKUMA.pudendal;
    return SEKIL.cizim(el, {
      baslik: 'Transvaginal approach for pudendal block',
      giris: bilgiler[0],
      gorunumler: [
        {
          ad: 'Close-up (ischial spine and ligament)', resim: '../img/klinik/18a-pudendal.webp', en: 1024, boy: 683,
          noktalar: [
            { x: 598, y: 311, ad: 'Ischial spine', metin: bilgiler[1] },
            { x: 278, y: 322, ad: 'Sacrospinous ligament', metin: bilgiler[2] },
            { x: 369, y: 566, ad: 'Needle guide', metin: bilgiler[3] },
            { x: 506, y: 412, ad: 'Needle', metin: bilgiler[4] }
          ]
        },
        {
          ad: 'Relationship of the pelvis and vagina', resim: '../img/klinik/18a-pudendal-pelvis.webp', en: 1024, boy: 687, kirp: [148, 36, 762, 573],
          noktalar: [
            { x: 600, y: 336, ad: 'Ischial spine', metin: 'In the transvaginal approach, the needle is placed just below the ischial spine on each side. [[K7 s. 1609]]' },
            { x: 696, y: 295, ad: 'Sacrospinous ligament', metin: 'The needle is passed through the vaginal mucosa and advanced 1–1.5 cm through the sacrospinous ligament. [[K7 s. 1609]]' },
            { x: 634, y: 411, ad: 'Pudendal nerve (S2–S4)', metin: 'The pudendal nerves (S2–S4) carry perineal sensation; the block provides perineal anaesthesia in the second stage. [[K7 s. 1606]] [[K7 s. 1609]]' },
            { x: 675, y: 392, ad: 'Internal pudendal vessels', metin: 'The injection is made after negative needle aspiration; possible complications include intravascular injection. [[K7 s. 1609]]' },
            { x: 430, y: 414, ad: 'Needle guide (Iowa trumpet)', metin: 'The guide limits the depth of injection. [[K7 s. 1609]]' },
            { x: 637, y: 356, ad: 'Needle tip projecting from the guide (1–1.5 cm)', metin: 'With the needle projecting only 1–1.5 cm beyond the guide tip, 10 mL of 1% lidocaine or 2% chloroprocaine can be given. [[K7 s. 1609]]' },
            { x: 467, y: 365, ad: 'Vaginal wall and fetal head', metin: 'The guide protects the fetus and the vagina from the needle. [[K7 s. 1609]]' }
          ]
        }
      ]
    });
  };

  /* ---------- 7) Nöroaksiyel seçenekler: lomber sagittal kesit + blok–zaman eğrisi ---------- */
  const SEV = [{y0:36, y1:98}, {y0:114, y1:178}, {y0:194, y1:258}, {y0:274, y1:300}];
  function kesit(S) {
    let s = P(S, 'M252 30 H332 V300 H252 Z', 'line', 'none', 0, ';opacity:.35');
    s += P(S, 'M334 30 H360 V300 H334 Z', 'warn-soft', 'none', 0, ';opacity:.6') + P(S, 'M360 30 V300', null, 'clin', 3) + P(S, 'M333 30 V300', null, 'muted', 2);
    s += P(S, 'M194 30 H212 V300 H194 Z', 'warn-soft', 'none', 0, ';opacity:.55') + P(S, 'M112 30 H122 V300 H112 Z', 'warn-soft', 'none', 0, ';opacity:.55');
    s += P(S, 'M122 30 H194 V300 H122 Z', 'basic-soft', 'none', 0, ';opacity:.7') + P(S, 'M122 30 V300 M194 30 V300', null, 'basic', 2);
    [134, 146, 158, 170, 182].forEach((x, k) => {
      const pts = []; for (let y = 30; y <= 300; y += 10) pts.push([x + 2.5 * Math.sin(y / 22 + k), y]);
      s += S.cizgi(pts, {renk:'basic', w:1.3});
    });
    SEV.forEach(({y0, y1}, i) => {
      const m = (y0 + y1) / 2, son = i === 3;
      s += P(S, `M24 ${y0 + 5} Q24 ${y0} 30 ${y0} L106 ${y0} Q112 ${y0} 112 ${y0 + 5} Q108 ${m} 112 ${y1 - 5} ${son ? `L112 ${y1} L24 ${y1}` : `Q112 ${y1} 106 ${y1} L30 ${y1} Q24 ${y1} 24 ${y1 - 5}`} Q28 ${m} 24 ${y0 + 5} Z`, 'warn-soft', 'warn', 1.6);
      if (!son) s += P(S, `M28 ${y1 + 2} L108 ${y1 + 2} Q110 ${y1 + 8} 108 ${y1 + 14} L28 ${y1 + 14} Q26 ${y1 + 8} 28 ${y1 + 2} Z`, 'basic-soft', 'basic', 1.2);
      s += P(S, `M212 ${y0 + 6} L252 ${y0 + 10} L252 ${Math.min(y1 + 2, 300)} L212 ${Math.min(y1 + 4, 300)} Z`, 'warn-soft', 'warn', 1.6);
      if (!son) s += P(S, `M252 ${y0 + 12} L318 ${y0 + 22} Q332 ${y0 + 26} 330 ${y0 + 40} L328 ${y0 + 52} Q324 ${y0 + 62} 312 ${y0 + 60} L252 ${y1 + 2} Z`, 'warn-soft', 'warn', 1.6);
      if (i < 3) s += P(S, `M212 ${y1 + 4} L224 ${y1 + 4} L224 ${SEV[i + 1].y0 + 6} L212 ${SEV[i + 1].y0 + 6} Z`, 'warn', 'warn', 1);
    });
    return s;
  }
  const tuohy = (S, x) => P(S, `M380 192 L${x + 6} 192`, null, 'muted', 5) + P(S, `M${x + 7} 189.5 Q${x} 190 ${x - 1} 185 L${x + 7} 194.5 Z`, 'muted', 'muted', 1)
    + `<rect x="364" y="183" width="16" height="18" rx="3" style="fill:var(--line);stroke:var(--muted);stroke-width:1.2"/>`;
  const spinalIgne = (S, x) => P(S, `M380 192 L${x} 192`, null, 'ink', 1.6) + `<rect x="372" y="187" width="8" height="10" rx="2" style="fill:var(--c-clin-soft);stroke:var(--c-clin);stroke-width:1"/>`;
  const KATETER = [[372,192],[206,192],[203,180],[202,150],[203,126]];
  const epiYayilim = (S, v) => { if (v <= 0.01) return ''; const h = 16 + 120 * v, a = Math.max(32, 128 - h * 0.8), b = Math.min(298, 128 + h);
    return [[195,211],[113,121]].map(([x1, x2]) => `<rect x="${x1}" y="${S.f(a)}" width="${x2 - x1}" height="${S.f(b - a)}" rx="5" style="fill:var(--accent);opacity:.55"/>`).join(''); };
  const itYayilim = (S, v) => { if (v <= 0.01) return ''; const h = 24 + 140 * v, a = Math.max(32, 192 - h), b = Math.min(298, 192 + h * 0.5);
    return `<rect x="124" y="${S.f(a)}" width="68" height="${S.f(b - a)}" rx="12" style="fill:var(--c-clin);opacity:.32"/>`; };
  const SECIM = [
    {cizgi:[{f:u => 0.25 * (ss(u, 0.3, 0.06) + ss(u, 0.42, 0.06) + ss(u, 0.54, 0.06)) + 0.2 * ss(u, 0.8, 0.06), renk:'accent', ad:'Continuous epidural'}]},
    {cizgi:[{f:u => Math.max(0.7 * ss(u, 0.32, 0.04) * (1 - ss(u, 0.72, 0.2)), 0.7 * ss(u, 0.62, 0.12)), renk:'accent', ad:'CSE (total)'},
      {f:u => 0.7 * ss(u, 0.32, 0.04) * (1 - ss(u, 0.72, 0.2)), renk:'clin', kesik:true, ad:'Spinal component'}]},
    {cizgi:[{f:u => 0.9 * ss(u, 0.24, 0.05), renk:'clin', ad:'Spinal (single dose)'},
      {f:u => 0.22 * (ss(u, 0.3, 0.05) + ss(u, 0.42, 0.05) + ss(u, 0.54, 0.05) + ss(u, 0.66, 0.05)), renk:'accent', kesik:true, ad:'Epidural (5 mL increments)'}]}
  ];
  VIZ.kl18a_secim = el => SEKIL.sahne(el, {vb:[640,330], vbDar:[380,610], hareket:true, sure:12, baslik:'Lumbar cross-section showing epidural, combined spinal–epidural and spinal techniques',
    secenek:secenek('Select the situation', ['From labour to delivery','Severe early pain','Caesarean section']),
    ciz(S, t, p) {
      const d = S.dar, k = +p.kip, u = (t % 12) / 12, C = SECIM[k].cizgi;
      let s = kesit(S);
      /* uygulama aşamaları */
      if (k === 0) {
        s += epiYayilim(S, C[0].f(u));
        const kat = ss(u, 0.15, 0.09);
        if (kat > 0) s += S.cizgi(kismi(S, KATETER, kat), {renk:'accent', w:2.5});
        const geri = ss(u, 0.24, 0.05);
        if (geri < 1) s += tuohy(S, 380 - (177 * ss(u, 0, 0.15)) * (1 - geri));
      } else if (k === 1) {
        s += itYayilim(S, C[1].f(u)) + epiYayilim(S, 0.7 * ss(u, 0.62, 0.12));
        const kat = ss(u, 0.46, 0.1);
        if (kat > 0) s += S.cizgi(kismi(S, KATETER, kat), {renk:'accent', w:2.5});
        const sp = ss(u, 0.16, 0.1) * (1 - ss(u, 0.4, 0.04));
        if (sp > 0) s += spinalIgne(S, 380 - 220 * sp);
        const geri = ss(u, 0.56, 0.04);
        if (geri < 1) s += tuohy(S, 380 - (177 * ss(u, 0, 0.14)) * (1 - geri));
      } else {
        s += itYayilim(S, C[0].f(u));
        const sp = ss(u, 0, 0.2) * (1 - ss(u, 0.3, 0.04));
        if (sp > 0) s += spinalIgne(S, 380 - 220 * sp);
      }
      /* kesit etiketleri */
      s += S.t(68, 20, 'Vertebral body', kucuk) + S.t(158, 20, 'CSF', kucuk) + S.t(292, 20, 'Spinous process', kucuk)
        + S.t(203, 320, 'Epidural space', kucuk) + S.cizgi([ [222, 270], [300, 304] ], {renk:'muted', w:1}) + S.t(d ? 316 : 306, 320, 'Ligamentum flavum', kucuk);
      /* blok–zaman grafiği */
      const g = d ? {x0:44, x1:362, y0:384, y1:530} : {x0:446, x1:622, y0:52, y1:248};
      const GX = v => g.x0 + v * (g.x1 - g.x0), GY = v => g.y1 - v * (g.y1 - g.y0);
      s += S.t(g.x0 - (d ? 0 : 6), g.y0 - 20, 'Extent of block', {c:'b k'})
        + P(S, `M${g.x0} ${g.y0}V${g.y1}H${g.x1}`, null, 'ink', 1.6) + S.t((g.x0 + g.x1) / 2, g.y1 + 20, 'Time (schematic)', {a:'middle', c:'k m'});
      C.forEach(e => {
        const pts = []; for (let j = 0; j <= 120; j++) pts.push([GX(j / 120), GY(e.f(j / 120))]);
        s += S.cizgi(pts, {renk:e.renk, w:2.6, kesik:e.kesik});
      });
      s += S.cizgi([ [GX(u), g.y0], [GX(u), g.y1] ], {renk:'muted', w:1.2, kesik:true}) + S.daire(GX(u), GY(C[0].f(u)), 5.5, {dolgu:C[0].renk, renk:'paper', w:2});
      if (k === 0) s += S.t(GX(0.8), GY(0.95) - 10, 'top-up dose', {a:'middle', c:'k'});
      const ly = d ? 574 : 288;
      C.forEach((e, j) => {
        const lx = g.x0 - (d ? 0 : 16), yy = ly + j * 20;
        s += S.cizgi([ [lx, yy - 5], [lx + 26, yy - 5] ], {renk:e.renk, w:2.6, kesik:e.kesik}) + S.t(lx + 34, yy, e.ad, {c:'k'});
      });
      return s;
    },
    metin:p => KL18A_OKUMA.secim[p.kip]
  });

  VIZ.kl18a_dermatom = el => SEKIL.cizim(el, {
    baslik: 'Pain dermatomes by stage of labour (T10–S4)',
    giris: 'Examine the areas of T10–L1 visceral labour pain and S2–S4 perineal pain on the anterior and posterior trunk. [[K7 s. 1600]] [[K7 s. 1606]]',
    gorunumler: [{
      ad: 'Anterior and posterior dermatome distribution', resim: '../img/klinik/18a-dermatom.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 264, y: 368, ad: 'T10 (umbilical level)', metin: 'In the active phase, visceral pain arising from the uterus spreads to the T10–L1 dermatomes; T10 is the umbilical level. [[K7 s. 1600]] [[K7 s. 1606]]' },
        { x: 204, y: 422, ad: 'T11–T12 lower abdomen (latent phase)', metin: 'In the latent phase, contractions and cervical dilatation are initially felt in the lower abdomen, mainly in the T11–T12 area. [[K7 s. 1606]]' },
        { x: 262, y: 452, ad: 'L1 groin', metin: 'As the first stage progresses, pain extends from the lower abdomen to the groins and upper buttocks via the L1 dermatome. [[K7 s. 1606]]' },
        { x: 736, y: 404, ad: 'Lumbosacral region (referred pain)', metin: 'As the cervix dilates and contractions strengthen, pain spreads to the posterior lumbosacral region and buttocks. [[K7 s. 1606]]' },
        { x: 785, y: 550, ad: 'Perineum (S2–S4)', metin: 'From the end of the first stage, the pudendal nerves (S2–S4) carry sensory signals from pelvic stretching and perineal pain. Complete analgesia requires a block covering T10–S4. [[K7 s. 1606]]' }
      ]
    }]
  });

  VIZ.kl18a_kse_res = el => {
    const kesit = {
      resim: '../img/klinik/18a-kse.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 462, y: 291, ad: 'Ligamentum flavum', metin: 'The ligamentum flavum lies behind the epidural space between the laminae; the epidural needle and catheter are placed in this space. [[K7 s. 1601]]' },
        { x: 411, y: 264, ad: 'Epidural space', metin: 'After the spinal injection, the spinal needle is withdrawn and the epidural catheter is threaded into this space. [[K7 s. 1622–1623]] Continuous lumbar epidural analgesia relieves pain in the first stage of labour; the same catheter provides analgesia/anaesthesia for a subsequent vaginal delivery or caesarean section. [[K7 s. 1601]]' },
        { x: 484, y: 349, ad: 'Epidural (Tuohy) needle', metin: 'In the combined spinal–epidural (CSE) analgesia/anaesthesia technique, the epidural needle and catheter are combined with a spinal injection. [[K7 s. 1601]]' },
        { x: 342, y: 342, ad: 'Spinal needle tip', metin: 'The fine needle tip lies in the subarachnoid space. [[K7 s. 1622–1623]] CSE can be particularly useful for patients with severe pain in early labour and for those who need analgesia/anaesthesia immediately before delivery. [[K7 s. 1601]]' },
        { x: 370, y: 296, ad: 'Dura mater', metin: 'Unintended intravascular or intrathecal placement of the epidural needle or catheter is possible even if aspiration yields no blood or CSF. [[K7 s. 1601]]' }
      ]
    };
    return SEKIL.cizim(el, {
      baslik: 'Needle positions in combined spinal–epidural anaesthesia',
      giris: 'The Tuohy needle tip remains in the epidural space. The fine spinal needle passes through the Tuohy needle and crosses the dura into the subarachnoid space. [[K7 s. 1622–1623]]',
      gorunumler: [
        { ...kesit, ad: 'Needle tips · Close-up', kirp: [273, 242, 279, 186] },
        {
          ...kesit, ad: 'Lumbar sagittal section (L2–L5)',
          // Tam kesitte büyüyen numara ince iğnenin ucunu örtmesin.
          noktalar: kesit.noktalar.map((n, i) => i === 3 ? { ...n, y: n.y + 19 } : n)
        }
      ]
    });
  };
})();
