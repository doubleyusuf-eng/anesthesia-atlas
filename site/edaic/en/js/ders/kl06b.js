(function () {
  'use strict';
  const VIZ = window.VIZ;
  const RM = window.VIZ_YARDIM.RM;
  let uid = 0;

  /* ---------- ortak çizim yardımcıları ---------- */
  const yol = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:' + o.kesik : ''}"${o.tr ? ` transform="${o.tr}"` : ''}/>`;
  const tup = (S, d, w, dis = 'muted', ic = 'paper') => yol(S, d, { renk: dis, w }) + yol(S, d, { renk: ic, w: Math.max(1, w - 4) });
  const elips = (S, cx, cy, rx, ry, o = {}) => `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(o.dolgu || 'paper')};stroke:${S.renk(o.renk || 'ink')};stroke-width:${o.w ?? 1.5};opacity:${o.op ?? 1}"${o.r ? ` transform="rotate(${o.r} ${S.f(cx)} ${S.f(cy)})"` : ''}/>`;
  const faz = (t, T, rm = 0.8) => (RM ? rm : ((((t || 0) % T) + T) % T) / T);
  const rampa = (t, T, sure) => (RM ? 1 : Math.min(1, (((t || 0) % T) / sure)));
  function kitle(S, x, y, r, o = {}) {
    const n = 26; let d = '';
    for (let k = 0; k <= n; k++) {
      const a = (k / n) * 2 * Math.PI, rr = r * (1 + 0.15 * Math.sin(5 * a + 1) + 0.08 * Math.cos(3 * a));
      d += (k ? 'L' : 'M') + S.f(x + rr * Math.cos(a)) + ' ' + S.f(y + rr * Math.sin(a));
    }
    return yol(S, d + 'Z', { dolgu: o.dolgu || 'crit', renk: o.renk || 'crit', w: 1.4, op: o.op ?? 0.9 });
  }
  const no = (S, x, y, k, renk = 'crit') => S.daire(x, y, 11, { dolgu: renk, renk: 'paper', w: 2 }) + S.t(x, y + (S.dar ? 5.5 : 4.5), String(k), { a: 'middle', c: 'b k', renk: 'paper' });
  function lejant(S, x, y, baslik, items, renk) {
    let s = '', yy = y;
    const lh = S.dar ? 19 : 17;
    if (baslik) { s += S.t(x, yy, baslik, { c: 'b', renk: renk || 'ink' }); yy += 28; }
    items.forEach((it, k) => {
      const sat = Array.isArray(it.ad) ? it.ad : [it.ad];
      s += no(S, x + 11, yy - 5, k + 1, it.renk || 'crit') + S.t(x + 30, yy, sat, { c: 'k', lh });
      yy += lh * sat.length + 10;
    });
    return s;
  }
  function kes(pts, u) {
    const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    let s = Math.max(0, Math.min(1, u)) * L; const out = [pts[0]];
    for (let i = 0; i < seg.length; i++) {
      if (s >= seg[i]) { out.push(pts[i + 1]); s -= seg[i]; } else { const k = seg[i] ? s / seg[i] : 0; out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]); break; }
    }
    return out;
  }

  /* ---------- ön-arka toraks anatomisi (yerel 340 × 280; izleyicinin solu = hastanın sağı) ---------- */
  const A = {
    R: 'M148 46 C136 28 114 24 98 36 C72 58 54 110 46 170 C42 205 40 232 38 256 C62 262 94 250 118 242 C132 238 142 240 148 244 L148 160 C144 140 146 118 148 100 Z',
    L: 'M192 46 C204 28 226 24 242 36 C268 58 286 110 294 170 C298 205 300 232 302 256 C278 262 250 252 232 246 C222 232 210 216 202 198 C197 186 194 172 192 160 Z',
    LOB: { rul: '0,0 160,0 160,136 0,136', rml: '160,136 60,136 116,290 160,290', rll: '0,136 60,136 116,290 0,290', lul: '180,0 340,0 340,124 296,124 232,290 180,290', lll: '296,124 340,124 340,290 232,290' },
    KALP: 'M154 156 C150 186 156 222 182 240 C208 256 248 252 258 234 C266 214 244 184 218 168 C198 156 174 148 154 156 Z',
    DUVAR: 'M118 16 C78 22 40 72 28 150 C22 200 22 240 26 272 M222 16 C262 22 300 72 312 150 C318 200 318 240 314 272',
    DIYR: 'M32 264 C62 270 96 258 120 250 C134 246 144 248 154 252',
    DIYL: 'M308 264 C278 270 250 260 230 254 C214 250 200 250 186 252',
    HILR: [140, 118], HILL: [200, 122]
  };
  function toraks(S, o = {}) {
    const id = 'k6b' + (++uid), lob = o.lob || {}, by = o.bronsYok || [];
    let s = `<defs><clipPath id="${id}R"><path d="${A.R}"/></clipPath><clipPath id="${id}L"><path d="${A.L}"/></clipPath></defs>`;
    s += yol(S, A.DUVAR, { renk: 'line', w: 8 });
    if (o.klavikula) s += yol(S, 'M150 22 C120 12 84 8 50 16 M190 22 C220 12 256 8 290 16', { renk: 'muted', w: 6, op: 0.55 });
    if (o.perikard) s += yol(S, A.KALP, { dolgu: 'clin-soft', renk: 'clin', w: 1.5, kesik: '4 3', tr: 'translate(206 202) scale(1.12) translate(-206 -202)' });
    const akc = (yon) => {
      const d = A[yon], h = yon === 'R' ? A.HILR : A.HILL, k = (yon === 'R' ? o.kR : o.kL) ?? 1;
      if (yon === 'R' ? o.sagYok : o.solYok) return yol(S, d, { dolgu: 'chip', renk: 'line', w: 1.4, kesik: '5 4' });
      let g = '';
      if (yon === 'R' ? o.pnxR : o.pnxL) g += yol(S, d, { dolgu: 'paper', renk: 'crit', w: 1.6, kesik: '5 4' });
      const tr = k !== 1 ? ` transform="translate(${h[0]} ${h[1]}) scale(${S.f(k)}) translate(${-h[0]} ${-h[1]})"` : '';
      g += `<g${tr}>` + yol(S, d, { dolgu: (yon === 'R' ? o.dR : o.dL) || 'basic-soft', renk: 'basic', w: 1.8 });
      g += `<g clip-path="url(#${id}${yon})">`;
      (yon === 'R' ? ['rul', 'rml', 'rll'] : ['lul', 'lll']).forEach((kk) => { if (lob[kk]) g += `<polygon points="${A.LOB[kk]}" style="fill:${S.renk(lob[kk])};opacity:0.92"/>`; });
      g += yol(S, yon === 'R' ? 'M30 136 L150 136 M60 136 L116 290' : 'M296 124 L232 290', { renk: 'basic', w: 1.2, op: 0.55 });
      g += ((yon === 'R' ? o.icR : o.icL) || '') + '</g></g>';
      return g;
    };
    s += akc('R') + akc('L');
    s += yol(S, A.DIYR, { renk: 'muted', w: 3.5, op: 0.7 });
    if (o.diyYuk) s += yol(S, A.DIYL, { renk: 'muted', w: 1.5, kesik: '4 4', op: 0.6 }) + yol(S, A.DIYL, { renk: 'muted', w: 3.5, tr: 'translate(0 -22)' });
    else s += yol(S, A.DIYL, { renk: 'muted', w: 3.5, op: 0.7 });
    if (o.esof) s += yol(S, 'M186 86 L189 150', { renk: 'warn', w: 9, op: 0.6 });
    if (!o.aortaYok) {
      const dx = o.kalp?.dx || 0;
      s += tup(S, `M${182+dx} 173 C${176+dx} 118 174 84 186 68 C196 54 214 56 218 76 L220 128`, 12, 'crit', 'crit-soft');
    }
    if (o.pa) s += tup(S, 'M200 160 L198 136 C180 128 160 124 142 124 M198 136 C198 114 212 100 236 104', 9, 'basic', 'basic-soft');
    if (o.ven) s += o.ven;
    const kl = o.kalp || {};
    s += `<g transform="translate(${S.f(kl.dx || 0)} ${S.f(kl.dy || 0)}) rotate(${S.f(kl.rot || 0)} 206 202)">` + yol(S, A.KALP, { dolgu: kl.dolgu || 'crit-soft', renk: 'crit', w: 1.8 }) + yol(S, 'M200 166 C210 196 228 224 248 238', { renk: 'crit', w: 1.2, op: 0.5 }) + (kl.ic || '') + '</g>';
    s += o.svc != null ? o.svc : tup(S, 'M152 6 L152 156', 12, 'basic', 'basic-soft');
    const tb = [ ['M170 -4 L170 86', 17] ];
    if (o.sagYok || o.bronsR === 'guduk') tb.push(['M168 84 L153 98', 12]);
    else {
      tb.push(['M168 84 L150 110 L144 124', 12]);
      if (!by.includes('rul')) tb.push(['M158 98 L132 80', 7]);
      if (!by.includes('rll')) tb.push(['M146 120 L118 168 L100 206', 7]);
      if (!by.includes('rml')) tb.push(['M131 146 L146 172', 6]);
    }
    if (o.solYok || o.bronsL === 'guduk') tb.push(['M172 84 L187 98', 11]);
    else { tb.push(['M172 84 L206 104 L222 118', 11]); tb.push(['M208 103 L226 82', 7]); tb.push(['M218 114 L238 176 L250 212', 7]); }
    s += tb.map(([d, w]) => yol(S, d, { renk: 'muted', w })).join('') + tb.map(([d, w]) => yol(S, d, { renk: 'paper', w: w - 4 })).join('');
    for (let y = 6; y < 80; y += 9) s += yol(S, `M164 ${y} L176 ${y}`, { renk: 'line', w: 2 });
    if (o.sinir) {
      s += yol(S, 'M206 4 C210 60 236 160 252 244', { renk: 'accent', w: 2.2 });
      s += yol(S, 'M200 4 L203 92 L210 150', { renk: 'accent', w: 2 });
      s += yol(S, 'M203 92 C210 106 226 100 222 84 C218 68 194 64 186 46 L184 4', { renk: 'accent', w: 2, kesik: '4 3' });
      s += yol(S, 'M144 4 L146 112', { renk: 'ok', w: 2.2, kesik: '3 4' }) + S.daire(144, 26, 4, { dolgu: 'ok', renk: 'ok' });
    }
    if (o.pleksus) for (let i = 0; i < 4; i++) { const y0 = 6 + i * 9; s += yol(S, `M162 ${y0} C132 ${y0 + 4} 96 ${y0} 34 ${2 + i * 4}`, { renk: 'accent', w: 2.2 }); }
    return s + (o.ust || '');
  }
  /* lateral dekübit (sol yan yatış): sağ akciğer üstte, sol akciğer altta, boyun sağda */
  const yanP = (ox, oy, k) => (x, y) => [ox - k * y, oy + k * x];
  const yanG = (ox, oy, k, ic) => `<g transform="translate(${ox} ${oy}) scale(${k}) rotate(90)">${ic}</g>`;
  const dltYan = (S) => tup(S, 'M170 -40 L170 80 L198 106', 10, 'muted', 'paper') + yol(S, 'M170 -40 L170 78', { renk: 'line', w: 1 }) + elips(S, 170, 62, 10, 6, { dolgu: 'paper', renk: 'muted', op: 0.8 }) + elips(S, 193, 101, 7, 4.5, { dolgu: 'basic-soft', renk: 'basic', r: 42 });

  /* ---------- 1) Tümör yerleşimi, mediastinal etkiler ve rezeksiyon ---------- */
  const pnomoniNokta = (S) => { let s = ''; for (let i = 0; i < 18; i++) s += S.daire(44 + ((i * 7919) % 43), 158 + ((i * 104729) % 92), 2.4 + (i % 3) * 0.8, { dolgu: 'warn', renk: 'warn', w: 0.5 }); return s; };
  const CER = {
    santral: {
      ad: 'Central', bas: 'Central mass', o: { lob: { rll: 'warn-soft' } }, icR: pnomoniNokta,
      ust: (S, t) => kitle(S, 137, 135, 9) + S.akis([ [170, 4], [170, 84], [150, 110], [140, 126] ], t, { renk: 'basic', n: 4, r: 3, hiz: 0.45 }),
      nok: [ { x: 108, y: 126, ad: 'Mass in bronchial lumen' }, { x: 66, y: 222, ad: ['Distal to the obstruction', 'recurrent pneumonia'], renk: 'warn' } ],
      metin: 'Bronchial adenomas (carcinoid, cylindroma, mucoepidermoid) and squamous (epidermoid) and small cell carcinomas are usually central; they obstruct the bronchial lumen and cause recurrent pneumonia in the same region, distal to the obstruction. [[K7 s. 1035–1036]]'
    },
    periferik: {
      ad: 'Peripheral', bas: 'Peripheral mass and pleura', o: {},
      ust: () => '',
      icL: (S) => kitle(S, 278, 150, 10),
      sonra: (S) => yol(S, 'M287 116 C293 140 297 162 299 188', { renk: 'warn', w: 4 }) + yol(S, 'M236 254 C256 242 280 228 302 214 C306 232 308 250 310 268 C282 272 258 268 236 260 Z', { dolgu: 'clin-soft', renk: 'clin', w: 1.6, op: 0.95 }),
      nok: [ { x: 262, y: 150, ad: 'Peripheral mass' }, { x: 300, y: 172, ad: 'Pleural involvement → pleuritic pain', renk: 'warn' }, { x: 276, y: 252, ad: 'Pleural effusion', renk: 'clin' } ],
      metin: 'Hamartomas, which make up 90% of benign tumours, and adenocarcinomas and large cell carcinomas are usually peripheral and often involve the pleura; pleuritic chest pain or pleural effusion suggests pleural spread. [[K7 s. 1035–1036]]'
    },
    mediastinal: {
      ad: 'Mediastinal', bas: 'Mediastinal spread', o: { sinir: true, esof: true, perikard: true, diyYuk: true },
      ust: (S) => kitle(S, 194, 98, 15, { op: 0.75 }) + kitle(S, 156, 48, 10, { op: 0.75 }),
      nok: [ { x: 226, y: 96, ad: 'Recurrent laryngeal nerve → hoarseness', renk: 'accent' }, { x: 132, y: 30, ad: 'Sympathetic chain → Horner syndrome', renk: 'ok' }, { x: 244, y: 176, ad: 'Phrenic nerve → raised hemidiaphragm', renk: 'accent' }, { x: 188, y: 132, ad: 'Oesophagus → dysphagia', renk: 'warn' }, { x: 152, y: 76, ad: 'SVC compression → SVC syndrome', renk: 'basic' }, { x: 196, y: 226, ad: 'Pericardial effusion → cardiac involvement', renk: 'clin' } ],
      metin: 'In mediastinal spread, compression of the recurrent laryngeal nerve causes hoarseness, involvement of the sympathetic chain causes Horner syndrome, phrenic nerve compression causes a raised hemidiaphragm, oesophageal compression causes dysphagia, and compression or invasion of the SVC causes SVC syndrome; a pericardial effusion or cardiomegaly suggests cardiac involvement. [[K7 s. 1036]]'
    },
    pancoast: {
      ad: 'Pancoast', bas: 'Apical (superior sulcus) tumour', o: { pleksus: true, klavikula: true },
      ust: (S) => kitle(S, 120, 42, 13),
      nok: [ { x: 120, y: 64, ad: 'Apical tumour' }, { x: 62, y: 8, ad: ['Brachial plexus C7–T2', 'roots → shoulder/arm pain'], renk: 'accent' } ],
      metin: 'Spread of apical (superior sulcus) tumours involves the C7–T2 roots of the brachial plexus and causes shoulder and/or arm pain (Pancoast syndrome). Distant metastases most often involve the brain, bone, liver and adrenals. [[K7 s. 1036]]'
    },
    kama: {
      ad: 'Wedge / segment', bas: 'Wedge and segmental resection', o: {},
      ust: (S) => yol(S, 'M50 98 L92 110 L60 136 C50 124 46 110 50 98 Z', { dolgu: 'crit-soft', renk: 'crit', w: 1.6 }) + yol(S, 'M50 98 L92 110 L60 136', { renk: 'accent', w: 2.4, kesik: '3 3' }),
      icL: (S) => yol(S, 'M200 34 L252 28 L268 86 L212 100 Z', { dolgu: 'crit-soft', renk: 'crit', w: 1.6, kesik: '4 3' }),
      nok: [ { x: 70, y: 116, ad: ['Wedge: small peripheral', 'lesion or initial diagnosis'] }, { x: 232, y: 62, ad: 'Segmentectomy: single segment' } ],
      metin: 'Segmental or wedge resection may be performed to establish the initial diagnosis or for definitive treatment of small peripheral lesions. [[K7 s. 1037]]'
    },
    lobektomi: {
      ad: 'Lobectomy', bas: 'Lobectomy (right upper lobe)', o: { lob: { rul: 'crit-soft' }, bronsYok: ['rul'] },
      ust: (S) => yol(S, 'M134 104 L146 98', { renk: 'accent', w: 3.4 }) + yol(S, 'M30 146 C26 166 26 190 30 210', { renk: 'accent', w: 3.4, kesik: '6 4' }),
      nok: [ { x: 100, y: 88, ad: 'Lobe removed' }, { x: 30, y: 178, ad: ['5th or 6th intercostal', 'space · often VATS'], renk: 'accent' } ],
      metin: 'Lobectomy is the procedure of choice for most lesions; it is performed by posterior thoracotomy through the 5th or 6th intercostal space or (more often) by VATS. Pulmonary complications occur in ≈ 30% of patients after thoracotomy and resection. Pulmonary dysfunction is less pronounced after VATS. [[K7 s. 1037]]'
    },
    sleeve: {
      ad: 'Sleeve', bas: 'Sleeve resection', o: { lob: { rul: 'crit-soft' }, bronsYok: ['rul'] },
      ust: (S) => yol(S, 'M160 92 L140 110', { renk: 'crit', w: 16, op: 0.6 }) + yol(S, 'M155 82 L166 96 M134 104 L145 118', { renk: 'accent', w: 2.6 }) + S.ok([ [124, 138], [144, 116], [158, 98] ], { renk: 'accent', w: 2, cift: true }),
      nok: [ { x: 152, y: 120, ad: ['Lobar bronchus + main bronchus', 'cuff is removed'] }, { x: 112, y: 150, ad: ['Distal bronchus sutured to', 'proximal bronchus or trachea'], renk: 'accent' } ],
      metin: 'As an alternative to pneumonectomy in a patient with a proximal lesion and limited pulmonary reserve, the involved lobar bronchus is removed together with part of the main bronchus and the distal bronchus is re-anastomosed to the proximal bronchus or trachea; sleeve pneumonectomy may be considered for tumours involving the trachea. [[K7 s. 1037]]'
    },
    pnomonektomi: {
      ad: 'Pneumonectomy', bas: 'Pneumonectomy (right)', o: { lob: { rul: 'crit-soft', rml: 'crit-soft', rll: 'crit-soft' }, bronsR: 'guduk' },
      ust: (S) => yol(S, 'M148 92 L158 104', { renk: 'accent', w: 3.4 }),
      nok: [ { x: 92, y: 160, ad: ['Tumour involving the main bronchus or', 'extending to the hilum'] }, { x: 148, y: 76, ad: 'Main bronchial stump', renk: 'accent' } ],
      metin: 'Pneumonectomy is needed for a lesion involving the main bronchus or extending to the hilum; its mortality is generally more than twice that of lobectomy and is higher after right than left pneumonectomy, probably because more lung is lost. [[K7 s. 1037]]'
    }
  };
  function cerCiz(S, t, p) {
    const v = CER[p.m], dar = S.dar, k = dar ? 1 : 0.9, ox = dar ? 20 : 12, oy = dar ? 12 : 12;
    const P = (x, y) => [ox + k * x, oy + k * y];
    const o = { ...v.o, icR: v.icR ? v.icR(S, t) : '', icL: v.icL ? v.icL(S, t) : '', ust: (v.sonra ? v.sonra(S, t) : '') + v.ust(S, t) };
    let s = `<g transform="translate(${ox} ${oy}) scale(${k})">${toraks(S, o)}</g>`;
    s += S.t(...P(84, 294), 'Right', { a: 'middle', c: 'k m' }) + S.t(...P(256, 294), 'Left', { a: 'middle', c: 'k m' });
    v.nok.forEach((n, j) => { s += no(S, ...P(n.x, n.y), j + 1, n.renk || 'crit'); });
    s += lejant(S, dar ? 14 : 336, dar ? 338 : 34, v.bas, v.nok);
    return s;
  }
  VIZ.kl06b_cerrahi = (el) => SEKIL.sahne(el, {
    baslik: 'Tumour location, mediastinal effects and extent of resection',
    vb: [640, 290], vbDar: [380, 540], hareket: true, sure: 6,
    secenek: { id: 'm', ad: 'View', liste: Object.keys(CER).map((d) => ({ d, ad: CER[d].ad })) },
    ciz: cerCiz,
    metin: (p) => CER[p.m].metin
  });

  /* ---------- 2) ppoFEV1 / ppoDLCO ve ACCP fizyolojik değerlendirme algoritması ---------- */
  const OPAD = { rul: 'Right upper lobe', rml: 'Middle lobe', rll: 'Right lower lobe', lul: 'Left upper lobe', lll: 'Left lower lobe', pR: 'Right pneumonectomy', pL: 'Left pneumonectomy' };
  const segment = { rul: 3, rml: 2, rll: 5, lul: 5, lll: 4 };
  const pnomonektomi = op => op === 'pR' || op === 'pL';
  function ppoHesap(p) {
    const pn = pnomonektomi(p.op);
    const y = pn ? p.q : segment[p.op], z = pn ? 100 : 19;
    const pay = pn ? (y / z).toLocaleString('en-GB') : `${y}/${z}`;
    const kalan = v => v * (z - y) / z;
    const ppoFev = kalan(p.fev), ppoDlco = kalan(p.dlco), mn = Math.min(ppoFev, ppoDlco);
    let yolu, risk = null;
    if (ppoFev > 60 && ppoDlco > 60) { yolu = 'd1'; risk = 'dusuk'; } else if (mn < 30) yolu = 'cpet30'; else if (p.sct) { yolu = 'sct'; risk = 'dusuk'; } else yolu = 'cpet';
    if (!risk) risk = p.vo2 > 20 ? 'dusuk' : p.vo2 >= 10 ? 'orta' : 'yuksek';
    return { pn, pay, ppoFev, ppoDlco, mn, yolu, risk, cpet: yolu === 'cpet30' || yolu === 'cpet' };
  }
  function ppoMetin(p) {
    const r = ppoHesap(p);
    const yontem = r.pn ? 'by perfusion scan' : 'by segment count';
    let s = `${OPAD[p.op]}, ${yontem}: ppo = preop × (1 − ${r.pay}). `;
    s += `<b>ppoFEV₁ ${r.ppoFev.toLocaleString('en-GB')}%, ppoDLCO ${r.ppoDlco.toLocaleString('en-GB')}%.</b> `;
    if (r.yolu === 'd1') return s + 'Both above 60%: low risk; expected mortality < 1%, and major anatomical resection can be performed safely. [[K7 s. 1038–1040]]';
    if (r.yolu === 'sct') return s + 'A value in the 30–60% range calls for exercise testing. An adequate SCT or SWT result indicates low risk. [[K7 s. 1038–1040]]';
    s += r.yolu === 'cpet30' ? 'At least one below 30%: CPET is required. ' : 'In the 30–60% range and performance on the simple exercise test is poor: CPET is required. ';
    s += `V̇O₂max ${p.vo2} mL/kg/min → `;
    if (r.risk === 'dusuk') return s + 'low risk (> 20 mL/kg/min). [[K7 s. 1038–1040]]';
    if (r.risk === 'orta') return s + 'moderate risk (10–20 mL/kg/min); benefits and risks are discussed in detail with the patient. [[K7 s. 1039–1040]]';
    return s + 'high risk (< 10 mL/kg/min); mortality may exceed 10% with standard major resection, and minor/minimally invasive or non-surgical options are discussed. [[K7 s. 1039–1040]]';
  }
  function gosterge(S, x, y, w, ad, val) {
    const col = val > 60 ? 'ok' : val >= 30 ? 'warn' : 'crit', X = (v) => x + (Math.max(0, Math.min(100, v)) / 100) * w;
    let s = S.t(x, y, `${ad} ${val.toLocaleString('en-GB')}%`, { c: 'b k', renk: col });
    s += S.kutu(x, y + 7, w, 12, { r: 6, dolgu: 'chip', renk: 'line' }) + S.kutu(x, y + 7, X(val) - x, 12, { r: 6, dolgu: col + '-soft', renk: col });
    return s;
  }
  function ppoCiz(S, t, p) {
    const r = ppoHesap(p), dar = S.dar, k = 0.56, ox = dar ? 2 : 6, oy = 4;
    const kesik = (kk) => (r.pn ? (p.op === 'pR' ? kk[0] === 'r' : kk[0] === 'l') : kk === p.op);
    const lob = {}; Object.keys(A.LOB).forEach((kk) => { lob[kk] = kesik(kk) ? 'crit-soft' : 'basic-soft'; });
    let s = `<g transform="translate(${ox} ${oy}) scale(${k})">${toraks(S, { lob })}</g>`;
    s += S.t(ox + k * 170, oy + k * 300, r.pn ? 'Perfusion fraction' : 'Functional segment fraction', { a: 'middle', c: 'k m' });
    // ppo göstergeleri
    const gx = dar ? 212 : 14, gw = dar ? 154 : 200, g1 = dar ? 30 : 218, g2 = dar ? 76 : 256;
    s += gosterge(S, gx, g1, gw, 'ppoFEV₁', r.ppoFev) + gosterge(S, gx, g2, gw, 'ppoDLCO', r.ppoDlco);
    [30, 60].forEach((v) => { const xx = gx + (v / 100) * gw, rk = v === 30 ? 'crit' : 'ok'; s += S.cizgi([ [xx, g1 + 4], [xx, g1 + 22] ], { renk: rk, w: 1.8 }) + S.cizgi([ [xx, g2 + 4], [xx, g2 + 22] ], { renk: rk, w: 1.8 }) + S.t(xx, g2 + 40, v + '\x25', { a: 'middle', c: 'k m', renk: rk }); });
    const fq = '(1 − ' + r.pay + ')';
    s += S.t(gx, dar ? 150 : 198, dar ? ['ppo = preop ×', fq] : 'ppo = preop × ' + fq, { c: 'k', lh: 19 });
    // algoritma
    const c1 = dar ? 98 : 340, c2 = dar ? 282 : 548, yD1 = dar ? 238 : 40, yD2 = dar ? 320 : 120, yC = dar ? 394 : 194, yO = dar ? 446 : 250;
    const oc = dar ? [66, 190, 314] : [296, 430, 564], oW = dar ? 112 : 120;
    const on = (b) => ({ renk: b ? 'accent' : 'muted', w: b ? 2.8 : 1.4 });
    const dia = (cx, cy, sat, b) => yol(S, `M${cx} ${cy - 31}L${cx + 82} ${cy}L${cx} ${cy + 31}L${cx - 82} ${cy}Z`, { dolgu: b ? 'accent-soft' : 'paper', renk: b ? 'accent' : 'line', w: b ? 2.2 : 1.5 }) + S.t(cx, cy - (dar ? 4 : 3), sat, { a: 'middle', c: 'b k', lh: dar ? 18 : 16 });
    const kutu = (cx, cy, w, yazi, renk, b) => S.kutu(cx - w / 2, cy - 18, w, 36, { yazi, yc: 'b k', dolgu: b ? renk + '-soft' : 'paper', renk: b ? renk : 'line', w: b ? 2.4 : 1.4, lh: dar ? 17 : 15 });
    const lab = (x, y, yazi, b, a) => S.t(x, y, yazi, { a: a || 'middle', c: 'k' + (b ? ' b' : ' m'), renk: b ? 'accent' : undefined });
    const d2on = r.yolu !== 'd1', d3on = r.yolu === 'sct' || r.yolu === 'cpet';
    s += S.ok([ [c1 + 82, yD1], [c2 - 62, yD1] ], on(r.yolu === 'd1')) + lab((c1 + 82 + c2 - 62) / 2, yD1 - 8, 'Yes', r.yolu === 'd1');
    s += S.ok([ [c1, yD1 + 31], [c1, yD2 - 31] ], on(d2on)) + lab(c1 + 8, (yD1 + yD2) / 2 + 5, 'No', d2on, 'start');
    s += S.ok([ [c1 + 82, yD2], [c2 - 82, yD2] ], on(d3on)) + lab((c1 + c2) / 2, yD2 - 10, 'No', d3on);
    s += S.ok([ [c2, yD2 - 31], [c2, yD1 + 18] ], on(r.yolu === 'sct')) + lab(c2 + 8, (yD1 + yD2) / 2 + 5, 'Yes', r.yolu === 'sct', 'start');
    s += S.ok([ [c1, yD2 + 31], [c1, yC - 18] ], on(r.yolu === 'cpet30')) + lab(c1 + 8, (yD2 + yC) / 2 + 5, 'Yes', r.yolu === 'cpet30', 'start');
    s += S.ok([ [c2, yD2 + 31], [c2, yC], [c1 + 72, yC] ], on(r.yolu === 'cpet')) + lab(c2 + 8, (yD2 + yC) / 2 + 5, 'No', r.yolu === 'cpet', 'start');
    s += dia(c1, yD1, ['Both', '> 60%?'], true) + dia(c1, yD2, ['Is either', '&lt; 30%?'], d2on) + dia(c2, yD2, ['SCT/SWT', 'adequate?'], d3on);
    s += kutu(c2, yD1, 124, 'Low risk', 'ok', r.yolu === 'd1' || r.yolu === 'sct');
    s += kutu(c1, yC, 144, 'V̇O₂max (CPET)', 'accent', r.cpet);
    s += S.t(c2, yC + 22, 'mL/kg/min', { a: 'middle', c: 'k m' });
    const outs = [ ['dusuk', ['> 20', 'Low risk'], 'ok'], ['orta', ['10–20', 'Moderate risk'], 'warn'], ['yuksek', ['&lt; 10', 'High risk'], 'crit'] ];
    s += S.cizgi([ [c1, yC + 18], [c1, yC + 34] ], on(r.cpet));
    outs.forEach(([id, yazi, renk], j) => {
      const b = r.cpet && r.risk === id;
      s += S.ok([ [c1, yC + 34], [oc[j], yC + 34], [oc[j], yO - 1] ], on(b));
      s += S.kutu(oc[j] - oW / 2, yO, oW, 42, { yazi, yc: 'b k', dolgu: b ? renk + '-soft' : 'paper', renk: b ? renk : 'line', w: b ? 2.4 : 1.4, lh: dar ? 17 : 15 });
    });
    return s;
  }
  VIZ.kl06b_ppo = (el) => {
    const temizle = SEKIL.sahne(el, {
    baslik: 'Predicted postoperative lung function and the ACCP physiological assessment algorithm',
    vb: [640, 300], vbDar: [380, 500],
    secenek: { id: 'op', ad: 'Planned resection', liste: Object.keys(OPAD).map((d) => ({ d, ad: OPAD[d] })) },
    param: [
      { id: 'fev', ad: 'Preop FEV₁ (post-bronchodilator)', min: 40, max: 110, adim: 2, deger: 76, birim: '%' },
      { id: 'dlco', ad: 'Preop DLCO', min: 40, max: 110, adim: 2, deger: 72, birim: '%' },
      { id: 'q', ad: 'Perfusion fraction of the lung to be resected (Q)', min: 1, max: 99, adim: 1, deger: 20, birim: '%' },
      { id: 'sct', ad: 'Adequate SCT or SWT result', min: 0, max: 1, adim: 1, deger: 0 },
      { id: 'vo2', ad: 'V̇O₂max (CPET)', min: 8, max: 26, adim: 1, deger: 16, birim: 'mL/kg/min' }
    ],
    ciz: (S, t, p) => {
      const q = el.querySelector('[data-k="q"]');
      q.disabled = !pnomonektomi(p.op);
      q.closest('label').hidden = q.disabled;
      return ppoCiz(S, t, p);
    },
    metin: ppoMetin
    });
    const test = el.querySelector('[data-k="sct"]');
    test.type = 'checkbox';
    test.checked = false;
    test.closest('label').classList.add('kl06b-test');
    const sonuc = el.querySelector('[data-o="sct"]');
    sonuc.previousSibling.textContent = 'Adequate SCT or SWT result';
    sonuc.hidden = true;
    test.addEventListener('input', () => { test.value = test.checked ? '1' : '0'; });
    return temizle;
  };

  /* ---------- 3) Hazırlık, damar yolu, indüksiyon ve lateral pozisyon ---------- */
  function cDLT(S) {
    let s = tup(S, 'M38 6 L38 34 L52 48', 9) + tup(S, 'M66 6 L66 34 L54 48', 9, 'basic', 'basic-soft');
    s += S.kutu(31, 0, 14, 10, { r: 2, dolgu: 'chip', renk: 'muted' }) + S.kutu(59, 0, 14, 10, { r: 2, dolgu: 'basic-soft', renk: 'basic' });
    const g = 'M53 48 C52 86 50 116 56 140 C60 152 66 160 78 166';
    s += tup(S, g, 13) + yol(S, 'M53 50 C52 86 50 116 55 136', { renk: 'line', w: 1.2 });
    s += elips(S, 53, 116, 11, 15, { dolgu: 'paper', renk: 'muted', op: 0.75 }) + elips(S, 71, 161, 8, 5.5, { dolgu: 'basic-soft', renk: 'basic', r: 32 });
    s += yol(S, 'M50 62 C34 70 22 76 16 90', { renk: 'muted', w: 1.4 }) + elips(S, 14, 97, 5, 7, { dolgu: 'paper', renk: 'muted' });
    s += yol(S, 'M56 66 C74 74 86 80 92 94', { renk: 'basic', w: 1.4 }) + elips(S, 94, 101, 5, 7, { dolgu: 'basic-soft', renk: 'basic' });
    return s;
  }
  function cFOB(S) {
    let s = yol(S, 'M31 66 C31 116 92 96 90 136 C88 162 50 156 52 168', { renk: 'ink', w: 4 });
    s += S.kutu(18, 16, 26, 52, { r: 10, dolgu: 'chip', renk: 'muted' }) + S.daire(31, 10, 7, { dolgu: 'paper', renk: 'muted' });
    s += yol(S, 'M18 32 L8 26', { renk: 'muted', w: 4 }) + yol(S, 'M44 36 C70 28 90 38 104 20', { renk: 'muted', w: 3 }) + S.daire(52, 169, 2.6, { dolgu: 'accent', renk: 'accent' });
    return s;
  }
  function cDegis(S) {
    let s = yol(S, 'M84 34 L84 148', { renk: 'line', w: 9, kesik: '4 4' });
    s += yol(S, 'M52 10 L52 168', { renk: 'warn', w: 5 }) + yol(S, 'M52 10 L52 168', { renk: 'warn-soft', w: 1.6 });
    for (let y = 30; y < 164; y += 16) s += yol(S, `M48 ${y} L56 ${y}`, { renk: 'ink', w: 1 });
    return s + S.kutu(45, 2, 14, 10, { r: 3, dolgu: 'chip', renk: 'muted' });
  }
  function cCPAP(S) {
    let s = yol(S, 'M8 8 C22 30 14 50 34 58', { renk: 'clin', w: 3 });
    s += S.kutu(34, 40, 34, 40, { r: 6, dolgu: 'chip', renk: 'muted' }) + S.daire(51, 34, 8, { dolgu: 'paper', renk: 'muted' }) + yol(S, 'M51 34 L56 28', { renk: 'ink', w: 1.6 });
    s += tup(S, 'M68 60 L104 60', 11) + yol(S, 'M51 80 L51 92', { renk: 'muted', w: 6 });
    return s + yol(S, 'M51 92 C76 100 82 140 70 160 C62 170 40 170 32 160 C20 140 26 100 51 92 Z', { dolgu: 'clin-soft', renk: 'clin', w: 1.6 });
  }
  function cBD(S, t) {
    let s = tup(S, 'M6 114 L104 114', 22) + tup(S, 'M55 104 L55 78', 16);
    s += S.kutu(45, 24, 20, 58, { r: 6, dolgu: 'accent-soft', renk: 'accent' }) + S.kutu(48, 16, 14, 10, { r: 3, dolgu: 'accent', renk: 'accent' });
    return s + S.akis([ [55, 100], [60, 114], [102, 114] ], t, { renk: 'accent', n: 5, r: 2.2, hiz: 0.6 });
  }
  const CIHAZ = [ [cDLT, ['Double-lumen', 'tube (DLT)']], [cFOB, ['Flexible', 'bronchoscope']], [cDegis, ['Long thin tube', 'exchanger']], [cCPAP, ['CPAP', 'system']], [cBD, ['Bronchodilator', 'adapter']] ];
  function hzEkipman(S, t) {
    const dar = S.dar, akt = Math.floor(faz(t, 10, 0) * 5);
    let s = '';
    CIHAZ.forEach(([fn, ad], i) => {
      const row = dar ? Math.floor(i / 3) : 0, col = dar ? i % 3 : i;
      const x = dar ? 10 + col * 122 + (row ? 61 : 0) : 10 + i * 126, y = dar ? 10 + row * 226 : 14;
      if (i === akt && !RM) s += S.kutu(x, y - 4, 118, dar ? 222 : 256, { r: 12, dolgu: 'accent-soft', renk: 'accent', w: 1.4 });
      s += `<g transform="translate(${x + 4} ${y + 4})">${fn(S, t)}</g>`;
      s += S.t(x + 59, y + (dar ? 194 : 208), ad, { a: 'middle', c: 'b k', lh: dar ? 18 : 16 });
    });
    return s;
  }
  function hzDamar(S, t) {
    const dar = S.dar, k = dar ? 1 : 0.84, ox = dar ? 20 : 12, oy = dar ? 8 : 16;
    const P = (x, y) => [ox + k * x, oy + k * y];
    const ust = tup(S, 'M38 26 C80 30 120 30 152 34', 7, 'basic', 'basic-soft') + tup(S, 'M302 26 C262 30 222 34 190 38 C176 40 162 40 154 40', 7, 'basic', 'basic-soft')
      + yol(S, 'M86 50 L112 34 L148 38 L152 80', { renk: 'ok', w: 2.8 }) + yol(S, 'M76 58 L84 66 L98 48', { renk: 'ok', w: 3 })
      + yol(S, 'M256 52 L230 36', { renk: 'crit', w: 2.6, kesik: '4 3' }) + yol(S, 'M262 40 L278 56 M278 40 L262 56', { renk: 'crit', w: 3 });
    let s = `<g transform="translate(${ox} ${oy}) scale(${k})">${toraks(S, { klavikula: true, pnxL: true, kL: 0.88, ust })}</g>`;
    s += S.t(...P(84, 294), 'Thoracotomy side', { a: 'middle', c: 'k m' }) + S.t(...P(256, 294), 'Ventilated side', { a: 'middle', c: 'k m' });
    const nok = [ { x: 112, y: 48, ad: ['Subclavian catheter:', 'on the thoracotomy side'], renk: 'ok' }, { x: 250, y: 86, ad: ['On the ventilated side', 'avoid pneumothorax'] } ];
    nok.forEach((n, j) => { s += no(S, ...P(n.x, n.y), j + 1, n.renk); });
    const lx = dar ? 14 : 322, ly = dar ? 324 : 36;
    s += lejant(S, lx, ly, null, nok);
    // 14–16 G kanül ve arter basıncı izi
    const kx = dar ? 50 : 360, ky = dar ? 436 : 150;
    s += yol(S, `M${kx} ${ky} L${kx + 70} ${ky}`, { renk: 'muted', w: 3 }) + yol(S, `M${kx + 70} ${ky} L${kx + 84} ${ky}`, { renk: 'ink', w: 1.4 });
    s += yol(S, `M${kx - 30} ${ky - 9} L${kx} ${ky - 6} L${kx} ${ky + 6} L${kx - 30} ${ky + 9} Z`, { dolgu: 'warn-soft', renk: 'warn', w: 1.6 }) + yol(S, `M${kx - 20} ${ky - 8} L${kx - 14} ${ky - 20} L${kx - 6} ${ky - 7}`, { dolgu: 'warn-soft', renk: 'warn', w: 1.4 });
    s += S.t(kx + 96, ky + 5, dar ? '≥ 1 IV line 14–16 G' : '≥ 1 large-bore IV line (14–16 G)', { c: 'b k' });
    if (!dar) {
      const ax = 330, aw = 290, ay = 250, u = faz(t, 4, 1);
      let d = '';
      for (let i = 0; i <= 120; i++) { const s0 = i / 120, ph = (s0 * 3) % 1; const v = ph < 0.18 ? Math.sin((ph / 0.18) * Math.PI / 2) : ph < 0.32 ? 1 - (ph - 0.18) * 2.4 : ph < 0.36 ? 0.66 + (ph - 0.32) * 1.5 : 0.72 * Math.exp(-(ph - 0.36) * 2.2); if (s0 <= u) d += (d ? 'L' : 'M') + S.f(ax + s0 * aw) + ' ' + S.f(ay - v * 46); }
      s += S.t(ax, 196, 'Arterial pressure (direct monitoring)', { c: 'k b', renk: 'crit' }) + yol(S, d, { renk: 'crit', w: 2.2 }) + S.cizgi([ [ax, ay + 4], [ax + aw, ay + 4] ], { renk: 'line', w: 1 });
    }
    return s;
  }
  const HV = { tr: [ [150, -12], [150, 158] ], R: [ [150, 158], [106, 202], [84, 232] ], L: [ [150, 158], [204, 190], [252, 214] ] };
  function hzTup(S, t) {
    const dar = S.dar, u = faz(t, 12, 0.95), ox = dar ? 30 : 230, oy = dar ? 22 : 24;
    let g = yol(S, S.d(HV.tr), { renk: 'muted', w: 40 }) + yol(S, S.d(HV.R), { renk: 'muted', w: 30 }) + yol(S, S.d(HV.L), { renk: 'muted', w: 26 });
    g += yol(S, S.d(HV.tr), { renk: 'crit-soft', w: 34 }) + yol(S, S.d(HV.R), { renk: 'crit-soft', w: 24 }) + yol(S, S.d(HV.L), { renk: 'crit-soft', w: 20 });
    for (let y = 56; y < 150; y += 11) g += yol(S, `M134 ${y} Q150 ${y + 4} 166 ${y}`, { renk: 'line', w: 2 });
    g += yol(S, 'M132 22 L146 30 L132 38 Z M168 22 L154 30 L168 38 Z', { dolgu: 'crit', renk: 'crit', w: 1, op: 0.6 });
    let ph;
    if (u < 0.3) {
      ph = 0;
      g += tup(S, 'M150 -20 L150 118', 13) + elips(S, 150, 104, 16, 8, { dolgu: 'paper', renk: 'muted', op: 0.85 });
      const f = kes([ [150, -20], [150, 150], [116, 192] ], u / 0.3);
      g += yol(S, S.d(f), { renk: 'ink', w: 3.4 }) + S.daire(f[f.length - 1][0], f[f.length - 1][1], 3.6, { dolgu: 'accent', renk: 'accent' });
    } else if (u < 0.42) {
      ph = 1;
      const tip = 118 - ((u - 0.3) / 0.12) * 170;
      g += tup(S, `M150 -20 L150 ${tip}`, 13) + elips(S, 150, tip - 14, 9, 6, { dolgu: 'paper', renk: 'muted', op: 0.85 });
    } else {
      ph = u < 0.72 ? 2 : 3;
      const pr = u < 0.72 ? (u - 0.42) / 0.3 : 1, f = kes([ [150, -20], [150, 150], [194, 184] ], pr), uc = f[f.length - 1];
      g += tup(S, S.d(f), 14) + yol(S, S.d(f.slice(0, Math.min(f.length, 2))), { renk: 'line', w: 1.1 });
      const sis = ph === 3 ? 1 : 0.55;
      if (uc[1] > 130) g += elips(S, 150, 118, 9 + 8 * sis, 6 + 2 * sis, { dolgu: 'paper', renk: 'muted', op: 0.85 });
      if (pr > 0.92) g += elips(S, 184, 176, 7 + 3 * sis, 5 + 1.5 * sis, { dolgu: 'basic-soft', renk: 'basic', r: 36 });
      if (ph === 3) g += S.akis([ [150, -30], [150, 150], [110, 196], [90, 226] ], t, { renk: 'basic', n: 3, r: 3, hiz: 0.5 }) + S.akis([ [150, -30], [150, 150], [198, 186], [244, 210] ], t, { renk: 'basic', n: 3, r: 3, hiz: 0.5 });
    }
    let s = `<g transform="translate(${ox} ${oy})">${g}</g>`;
    s += S.t(ox + 78, oy + 254, 'Right main bronchus', { a: 'middle', c: 'k m' }) + S.t(ox + 252, oy + 240, 'Left main bronchus', { a: 'middle', c: 'k m' });
    const FZ = ['Diagnostic FOB: single-lumen tube', 'Single-lumen tube removed', 'DLT advanced → left main bronchus', 'Cuffs inflated, controlled PPV'];
    const lx = dar ? 20 : 14, ly = dar ? 300 : 58;
    FZ.forEach((a, j) => {
      const b = j === ph, yy = ly + j * (dar ? 26 : 30);
      s += S.daire(lx + 8, yy - 5, 7, { dolgu: b ? 'accent' : 'paper', renk: b ? 'accent' : 'line', w: 1.6 }) + S.t(lx + 24, yy, a, { c: 'k' + (b ? ' b' : ' m'), renk: b ? 'accent' : undefined });
    });
    return s;
  }
  function hzLateral(S, t) {
    const dar = S.dar, ox = dar ? 18 : 6, oy = dar ? 6 : 20, u = rampa(t, 8, 3);
    let g = S.kutu(10, 214, 320, 20, { r: 6, dolgu: 'chip', renk: 'muted' });
    g += yol(S, 'M80 108 C80 50 120 24 170 24 C226 24 262 52 262 108 C262 162 226 188 170 188 C120 188 80 162 80 108 Z', { dolgu: 'paper', renk: 'muted', w: 2.4 });
    g += yol(S, 'M140 92 C120 80 112 58 136 44 C162 30 206 32 224 54 C234 68 230 88 222 98 C200 100 170 98 140 92 Z', { dolgu: 'chip', renk: 'basic', w: 1.6 });
    g += yol(S, 'M140 126 C120 138 112 158 136 172 C162 184 206 182 224 162 C234 148 230 130 222 120 C200 118 170 120 140 126 Z', { dolgu: 'basic-soft', renk: 'basic', w: 1.8 });
    g += yol(S, 'M98 108 C98 88 114 80 130 84 C148 88 156 100 154 112 C152 128 138 138 122 136 C106 134 98 124 98 108 Z', { dolgu: 'crit-soft', renk: 'crit', w: 1.6 });
    g += S.daire(214, 92, 7, { dolgu: 'crit-soft', renk: 'crit' }) + S.daire(238, 108, 14, { dolgu: 'chip', renk: 'muted', w: 2 }) + yol(S, 'M250 108 L266 108', { renk: 'muted', w: 6 });
    g += yol(S, 'M84 108 L96 108', { renk: 'muted', w: 6 });
    const scx = 236 - 34 * u, scy = 40 - 16 * u;
    g += yol(S, `M${scx - 22} ${scy + 10} C${scx - 8} ${scy - 4} ${scx + 12} ${scy - 6} ${scx + 24} ${scy + 2}`, { renk: 'muted', w: 6 });
    g += yol(S, 'M188 22 C202 20 218 24 230 30', { renk: 'accent', w: 3, kesik: '5 4' });
    g += S.daire(170, 200, 12, { dolgu: 'warn-soft', renk: 'warn', w: 2 });
    g += S.daire(286, 196, 15, { dolgu: 'none', renk: 'muted', w: 1.6 }) + yol(S, 'M272 204 C268 210 266 212 262 214', { renk: 'muted', w: 1.2, kesik: '3 3' });
    g += S.ok([ [30, 60], [30, 120] ], { renk: 'muted', w: 2 });
    let s = `<g transform="translate(${ox} ${oy})">${g}</g>`;
    s += S.t(ox + 30, oy + 138, 'site', { a: 'middle', c: 'k m' });
    s += S.t(ox + 94, oy + 20, 'Anterior', { a: 'middle', c: 'k m' }) + S.t(ox + 300, oy + 108, 'Posterior', { a: 'middle', c: 'k m' });
    const nok = [ { x: 170, y: 200, ad: 'Axillary (chest) roll', renk: 'warn' }, { x: 286, y: 196, ad: ['Dependent shoulder/plexus', 'protected from pressure'], renk: 'muted' }, { x: scx, y: scy - 14, ad: ['Upper arm forward: scapula', 'drawn away from the surgical field'], renk: 'accent' }, { x: 180, y: 66, ad: 'Operated lung uppermost', renk: 'basic' }, { x: 180, y: 154, ad: 'Ventilated lung dependent', renk: 'basic' } ];
    nok.forEach((n, j) => { s += no(S, ox + n.x, oy + n.y, j + 1, n.renk); });
    s += lejant(S, dar ? 14 : 350, dar ? 268 : 40, 'Left lateral decubitus, cross-section', nok);
    return s;
  }
  const HZ = [
    ['Equipment', 'Several sizes of single- and double-lumen tubes, a flexible fibreoptic bronchoscope, a thin tube exchanger long enough to carry the DLT, a CPAP system and a bronchodilator adapter should be ready; thoracic epidural analgesia is planned if coagulation allows, otherwise a paravertebral block, wound catheter and multimodal ERAS. [[K7 s. 1042]]', hzEkipman],
    ['Vascular access and monitoring', 'At least one 14–16 G line is mandatory in open thoracic surgery. Direct arterial pressure monitoring is used in patients with large tumours, limited reserve or serious cardiovascular disease; if a subclavian catheter is to be placed, it goes on the thoracotomy side to avoid pneumothorax on the side to be ventilated. [[K7 s. 1042–1043]]', hzDamar],
    ['Induction and tube', 'All patients are fully preoxygenated; adequate depth of anaesthesia prevents reflex bronchospasm and the pressor response. If the surgeon will perform diagnostic bronchoscopy, a single-lumen tube or LMA is used first and changed to a double-lumen tube when bronchoscopy is finished; controlled positive-pressure ventilation prevents atelectasis and mediastinal shift. [[K7 s. 1043]]', hzTup],
    ['Lateral position', 'In the lateral decubitus position the dependent arm is flexed and the upper arm is extended in front of the head to move the scapula away from the surgical field; pillows are placed between the arms and legs, a chest roll is placed just below the dependent axilla, and the eyes and dependent ear are protected from pressure. [[K7 s. 1043–1044]]', hzLateral]
  ];
  VIZ.kl06b_hazir = (el) => SEKIL.adim(el, {
    baslik: 'Four checks from preparation to the lateral decubitus position',
    vb: [640, 290], vbDar: [380, 470], oto: false, hareket: true,
    adimlar: HZ.map(([ad, metin, fn]) => ({ ad, metin, ciz: (S, t) => fn(S, t) }))
  });

  /* ---------- 4) Koruyucu OLV: basınç eğrisi ve alt akciğer sendromu ---------- */
  function olvHesap(p) {
    const asiri = p.sivi === 'asiri', pplat = p.plato, ppeak = p.tepe;
    const uyari = [];
    if (p.vt < 3) uyari.push(['VT < 3 mL/kg: derecruitment', 'crit']);
    if (p.vt >= 6) uyari.push(['VT ≥ 6 mL/kg: ALI risk', 'crit']);
    if (pplat >= 25) uyari.push(['Plateau ≥ 25 cmH₂O', 'crit']);
    if (ppeak >= 35) uyari.push(['Peak ≥ 35 cmH₂O', 'crit']);
    if (p.fio2 > 80) uyari.push(['FiO₂ > 80%: O₂ toxicity', 'warn']);
    if (p.fio2 < 50) uyari.push(['FiO₂ < 50%', 'warn']);
    if (asiri) uyari.push(['Lower lung syndrome: shunt ↑', 'crit']);
    const iyi = uyari.length === 0;
    const metin = iyi
      ? 'Protective OLV targets are met: VT < 6 mL/kg (without falling below 3 mL/kg), FiO₂ 50–80%, plateau < 25 and peak < 35 cmH₂O (with pressure-controlled ventilation) and goal-directed fluid. ALI occurs in 2.5% of all resections and 7.9% of pneumonectomies; if it develops, mortality or major morbidity is ≈ 40%. [[K7 s. 1045]]'
      : `Warning: ${uyari.map((x) => x[0]).join('; ')}. A VT below 3 mL/kg causes derecruitment, atelectasis and hypoxaemia; PEEP and recruitment prevent this. Excess fluid transudes by gravity into the dependent lung in the lateral decubitus position and increases shunt (lower lung syndrome). [[K7 s. 1044–1046]]`;
    return { asiri, pplat, ppeak, uyari, iyi, metin };
  }
  const nefes = (s) => { const c = ((s % 3) + 3) % 3; return c < 0.9 ? { f: 'i', c } : c < 1.2 ? { f: 'p', c } : { f: 'e', c }; };
  function olvCiz(S, t, p) {
    const dar = S.dar, r = olvHesap(p), tt = RM ? 1.05 : t % 6;
    const n = nefes(tt), vol = n.f === 'i' ? n.c / 0.9 : n.f === 'p' ? 1 : Math.exp(-(n.c - 1.2) / 0.35);
    const k = 0.78, ox = dar ? 296 : 300, oy = dar ? 0 : 4;
    const kL = 0.9 + 0.1 * vol * Math.min(1, p.vt / 6);
    let icL = '';
    if (r.asiri) { icL += `<polygon points="268,40 340,40 340,300 250,300" style="fill:${S.renk('clin')};opacity:0.35"/>`; for (let i = 0; i < 14; i++) { const x = 230 + ((i * 29 + (RM ? 0 : t * 22)) % 76), y = 70 + (i * 53) % 170; icL += S.daire(x, y, 3, { dolgu: 'clin', renk: 'clin', w: 0.5 }); } }
    if (p.vt < 3) icL += `<polygon points="262,40 340,40 340,300 246,300" style="fill:${S.renk('muted')};opacity:0.45"/>`;
    const ust = dltYan(S) + S.akis([ [170, -30], [170, 80], [200, 108], [226, 158], [240, 196] ], t, { renk: 'basic', n: 4, r: 3, hiz: 0.5 });
    let s = yanG(ox, oy, k, toraks(S, { kR: 0.55, dR: 'chip', kL, icL, ust, aortaYok: true, svc: '' }));
    s += S.t(12, dar ? 66 : 70, ['Uppermost', 'operated,', 'collapsed'], { c: 'k b', renk: 'muted', lh: 17 });
    s += S.t(12, dar ? 200 : 204, ['Below', 'ventilated'], { c: 'k b', renk: 'basic', lh: 17 });
    if (r.asiri) s += S.t(dar ? 190 : 194, dar ? 258 : 266, 'Fluid in dependent region → shunt', { a: 'middle', c: 'b k', renk: 'clin' });
    else if (p.vt < 3) s += S.t(dar ? 190 : 194, dar ? 258 : 266, 'Atelectasis in dependent region', { a: 'middle', c: 'b k', renk: 'warn' });
    // basınç–zaman eğrisi
    const gx = dar ? 46 : 372, gw = dar ? 316 : 252, gt = dar ? 302 : 34, gh = dar ? 130 : 140;
    const X = (sn) => gx + (sn / 6) * (gw - 80), Y = (v) => gt + gh - (v / 40) * gh;
    let g = S.cizgi([ [gx, gt], [gx, gt + gh], [gx + gw, gt + gh] ], { renk: 'muted', w: 1.4 });
    [0, 10, 20, 30, 40].forEach((v) => { g += S.t(gx - 6, Y(v) + 4, String(v), { a: 'end', c: 'k m' }); });
    g += S.cizgi([ [gx, Y(25)], [gx + gw, Y(25)] ], { renk: 'warn', w: 1.4, kesik: true }) + S.cizgi([ [gx, Y(35)], [gx + gw, Y(35)] ], { renk: 'crit', w: 1.4, kesik: true });
    g += S.t(gx + gw, Y(25) - 4, 'plateau < 25', { a: 'end', c: 'k', renk: 'warn' }) + S.t(gx + gw, Y(35) - 4, 'peak < 35', { a: 'end', c: 'k', renk: 'crit' });
    const paw = (sn) => { const q = nefes(sn); return q.f === 'i' ? p.peep + (r.ppeak - p.peep) * (q.c / 0.9) : q.f === 'p' ? (q.c < 0.94 ? r.ppeak - (r.ppeak - r.pplat) * ((q.c - 0.9) / 0.04) : r.pplat) : p.peep + (r.pplat - p.peep) * Math.exp(-(q.c - 1.2) / 0.22); };
    let d1 = '', d2 = '';
    for (let i = 0; i <= 240; i++) { const sn = (i / 240) * 6, pt = S.f(X(sn)) + ' ' + S.f(Y(Math.min(40, paw(sn)))); if (sn <= tt) d1 += (d1 ? 'L' : 'M') + pt; else d2 += (d2 ? 'L' : 'M') + pt; }
    g += yol(S, d2, { renk: 'line', w: 1.6 }) + yol(S, d1, { renk: 'accent', w: 2.4 });
    g += S.daire(X(0.9), Y(r.ppeak), 4, { dolgu: 'crit', renk: 'crit' }) + S.daire(X(1.15), Y(r.pplat), 4, { dolgu: 'warn', renk: 'warn' });
    g += S.t(gx, gt - 14, 'Paw (cmH₂O)', { c: 'k m' }) + S.t(gx + gw, gt + gh + 18, 'time →', { a: 'end', c: 'k m' });
    s += g;
    // FiO2 bandı
    const fy = dar ? 468 : 206, FX = (v) => gx + ((v - 40) / 60) * gw;
    s += S.t(gx, fy, `FiO₂ ${p.fio2}% (target 50–80%)`, { c: 'b k', renk: p.fio2 > 80 || p.fio2 < 50 ? 'warn' : 'ok' });
    s += S.kutu(gx, fy + 8, gw, 12, { r: 6, dolgu: 'chip', renk: 'line' }) + S.kutu(FX(50), fy + 8, FX(80) - FX(50), 12, { r: 0, dolgu: 'ok-soft', renk: 'ok', w: 1 });
    s += yol(S, `M${S.f(FX(p.fio2))} ${fy + 6}L${S.f(FX(p.fio2) - 6)} ${fy - 2}L${S.f(FX(p.fio2) + 6)} ${fy - 2}Z`, { dolgu: 'accent', renk: 'accent', w: 1 }) + S.cizgi([ [FX(p.fio2), fy + 6], [FX(p.fio2), fy + 22] ], { renk: 'accent', w: 2.4 });
    const rr = r.iyi ? 'ok' : r.uyari[0][1];
    s += S.rozet(gx + gw / 2, dar ? 520 : 262, r.iyi ? 'Within protective OLV target' : r.uyari[0][0], { dolgu: rr + '-soft', renk: rr, w: Math.min(gw, 260) });
    return s;
  }
  VIZ.kl06b_olv = (el) => SEKIL.sahne(el, {
    baslik: 'Protective one-lung ventilation and lower lung syndrome',
    vb: [640, 284], vbDar: [380, 546], hareket: true, sure: 6,
    secenek: { id: 'sivi', ad: 'Fluid management', liste: [ { d: 'hedef', ad: 'Goal-directed fluid' }, { d: 'asiri', ad: 'Fluid overload' } ] },
    param: [
      { id: 'vt', ad: 'Tidal volume (VT)', min: 2, max: 9, adim: 0.5, deger: 5.5, birim: 'mL/kg' },
      { id: 'fio2', ad: 'FiO₂', min: 40, max: 100, adim: 5, deger: 60, birim: '%' },
      { id: 'plato', ad: 'Plateau pressure', min: 15, max: 30, adim: 1, deger: 20, birim: 'cmH₂O' },
      { id: 'tepe', ad: 'Peak pressure', min: 30, max: 40, adim: 1, deger: 30, birim: 'cmH₂O' },
      { id: 'peep', ad: 'PEEP', min: 0, max: 12, adim: 1, deger: 5, birim: 'cmH₂O' }
    ],
    ciz: olvCiz,
    metin: (p) => olvHesap(p).metin
  });

  /* ---------- 5) OLV hipoksemisi: yedi basamak ---------- */
  function drenUnite(S, x, y, h, dolum, kabarcik, t) {
    let s = S.kutu(x, y, 150, h, { r: 10, dolgu: 'chip', renk: 'muted' });
    s += S.kutu(x + 8, y + 10, 64, h - 20, { r: 4, dolgu: 'paper', renk: 'line' });
    if (dolum > 0) s += S.kutu(x + 8, y + h - 10 - (h - 20) * dolum, 64, (h - 20) * dolum, { r: 4, dolgu: 'crit-soft', renk: 'crit', w: 1.2 });
    for (let k = 1; k < 5; k++) s += S.cizgi([ [x + 8, y + 10 + k * (h - 20) / 5], [x + 20, y + 10 + k * (h - 20) / 5] ], { renk: 'muted', w: 1 });
    s += S.kutu(x + 80, y + 10, 28, h - 20, { r: 4, dolgu: 'paper', renk: 'line' }) + S.kutu(x + 80, y + h / 2, 28, h / 2 - 10, { r: 4, dolgu: 'basic-soft', renk: 'basic', w: 1 });
    s += S.kutu(x + 114, y + 10, 28, h - 20, { r: 4, dolgu: 'paper', renk: 'line' }) + S.kutu(x + 114, y + h * 0.4, 28, h * 0.6 - 10, { r: 4, dolgu: 'basic-soft', renk: 'basic', w: 1 });
    if (kabarcik) for (let i = 0; i < 6; i++) { const yy = y + h - 14 - (((RM ? 0 : t) * 46 + i * 13) % (h / 2 - 8)); s += S.daire(x + 88 + (i % 3) * 6, yy, 3, { dolgu: 'paper', renk: 'basic', w: 1.2 }); }
    s += yol(S, `M${x - 26} ${y - 8} C${x} ${y - 10} ${x + 20} ${y - 6} ${x + 30} ${y + 10}`, { renk: 'clin', w: 4 });
    return s;
  }
  function alveol(S, x, y, k, renk, t) {
    const kontur = 'M-6 -13 C-21 -29 -36 -12 -28 1 C-40 16 -22 29 -11 22 C-6 37 14 35 16 20 C33 23 38 6 27 -3 C31 -18 14 -25 6 -13';
    return `<g transform="translate(${x} ${y})">` +
      tup(S, 'M0 -47 V-3', 10, renk, renk + '-soft') +
      `<g transform="scale(${k} ${k})">` +
      yol(S, kontur, { renk, dolgu: renk + '-soft', w: 2 }) +
      yol(S, 'M-28 1 L-15 4 M-11 22 L-6 12 M16 20 L10 9 M27 -3 L13 0', { renk, w: 1.8 }) +
      yol(S, 'M-34 4 C-39 21 -25 31 -14 28 C-6 41 14 40 20 25 C32 26 40 14 36 3', { renk: 'crit', w: 3 }) +
      '</g>' + S.akis([ [0,-44], [0,0] ], t, { n: 3, renk, r: 2 }) + '</g>';
  }
  function yakin(S, i, t, cx, cy) {
    let s = '';
    const lab = (yy, yazi, renk) => S.t(cx, yy, yazi, { a: 'middle', c: 'b k', renk: renk || 'ink', lh: S.dar ? 19 : 17 });
    if (i === 0) {
      s += S.daire(cx, cy - 10, 70, { dolgu: 'crit-soft', renk: 'crit', w: 2 });
      [62, 52].forEach((rr) => { s += yol(S, `M${cx - rr} ${cy - 10} A${rr} ${rr} 0 0 1 ${cx + rr} ${cy - 10}`, { renk: 'line', w: 2 }); });
      s += elips(S, cx + 24, cy, 20, 24, { dolgu: 'muted', renk: 'crit', op: 0.85 }) + elips(S, cx - 26, cy + 2, 17, 21, { dolgu: 'muted', renk: 'crit', op: 0.85 });
      s += elips(S, cx - 26, cy + 14, 13, 7, { dolgu: 'basic-soft', renk: 'basic', w: 1.6 });
      s += lab(cy + 84, ['FOB through the tracheal lumen: blue cuff', 'in the left main bronchus, below the carina']);
      s += S.t(cx + 24, cy - 34, 'Right', { a: 'middle', c: 'k m' }) + S.t(cx - 26, cy - 30, 'Left', { a: 'middle', c: 'k m' });
    } else if (i === 1) {
      const v = RM ? 1 : 0.5 + 0.5 * Math.min(1, (t % 6) / 2.5), A0 = (val) => Math.PI * (1 - (val - 0.5) / 0.5);
      s += yol(S, `M${cx - 80} ${cy + 20} A80 80 0 0 1 ${cx + 80} ${cy + 20}`, { renk: 'line', w: 14 }) + yol(S, `M${cx - 80} ${cy + 20} A80 80 0 0 1 ${S.f(cx + 80 * Math.cos(A0(v)))} ${S.f(cy + 20 - 80 * Math.sin(A0(v)))}`, { renk: 'accent', w: 14 });
      s += S.cizgi([ [cx, cy + 20], [cx + 66 * Math.cos(A0(v)), cy + 20 - 66 * Math.sin(A0(v))] ], { renk: 'ink', w: 3 }) + S.daire(cx, cy + 20, 6, { dolgu: 'ink', renk: 'ink' });
      [0.5, 0.8, 1].forEach((val) => { const a = A0(val); s += S.t(cx + 102 * Math.cos(a), cy + 24 - 100 * Math.sin(a), String(val), { a: 'middle', c: 'k m' }); });
      s += lab(cy + 56, `FiO₂ ${v.toFixed(2)}`, 'accent') + lab(cy + 82, 'FiO₂ 1.0 to the ventilated lung');
    } else if (i === 2) {
      const uu = rampa(t, 6, 3);
      for (let j = -1; j <= 1; j++) {
        s += alveol(S, cx + j * 84, cy - 8, 0.24 + 0.76 * S.clamp(uu * 1.6 - (j + 1) * 0.3, 0, 1), 'basic', t);
      }
      s += lab(cy + 64, ['Recruitment: collapsed alveoli', 'open, shunt falls'], 'ok');
    } else if (i === 3) {
      const br = faz(t, 3, 0.9), vol = br < 0.4 ? br / 0.4 : 1 - (br - 0.4) / 0.6, sp = S.dar ? 110 : 90;
      [ ['No PEEP', 4 + 13 * vol, 'warn'], ['Adequate', 12 + 6 * vol, 'ok'], ['Excessive', 22 + 3 * vol, 'crit'] ].forEach(([ad, rr, renk], j) => {
        const x = cx + (j - 1) * sp;
        s += alveol(S, x, cy - 22, rr / 23, renk, t) + S.t(x, cy + 40, ad, { a: 'middle', c: 'b k', renk });
      });
      s += lab(cy + 76, ['PEEP to the dependent lung:', 'adequate but not excessive'], 'basic');
    } else if (i === 4) {
      s += `<g transform="translate(${cx - 56} ${cy - 96})">${cCPAP(S)}</g>` + S.akis([ [cx - 48, cy - 88], [cx - 22, cy - 38], [cx + 48, cy - 36] ], t, { renk: 'accent', n: 4, r: 3 });
      s += lab(cy + 96, ['CPAP or free-flow O₂', 'to the operated lung'], 'ok');
    } else if (i === 5) {
      s += tup(S, `M${cx - 110} ${cy - 10} L${cx + 110} ${cy - 10}`, 24, 'basic', 'basic-soft');
      s += S.akis([ [cx - 110, cy - 10], [cx - 14, cy - 10] ], t, { renk: 'basic', n: 4, r: 4, hiz: 0.6 });
      s += yol(S, `M${cx - 6} ${cy - 40} L${cx - 6} ${cy + 20} M${cx + 6} ${cy - 40} L${cx + 6} ${cy + 20}`, { renk: 'ink', w: 5 }) + yol(S, `M${cx} ${cy - 40} L${cx + 40} ${cy - 92}`, { renk: 'ink', w: 4 }) + S.daire(cx + 46, cy - 100, 9, { dolgu: 'none', renk: 'ink', w: 3 });
      s += S.t(cx - 66, cy - 30, 'PA branch', { a: 'middle', c: 'k m' });
      s += lab(cy + 50, ['Two-lung ventilation;', 'in pneumonectomy, PA clamping abolishes shunt'], 'crit');
    } else {
      s += drenUnite(S, cx - 60, cy - 70, 110, 0, true, t);
      s += lab(cy + 66, ['Stop surgery, re-inflate the operated lung,', 'place a chest drain in the opposite hemithorax immediately'], 'crit');
    }
    return s;
  }
  const HIP_AD = [
    ['Tube position and suction', 'Because surgical manipulation or traction may change the position relative to the carina, the position of the DLT or blocker is confirmed by repeated fibreoptic bronchoscopy through the tracheal lumen; both lumens are suctioned to exclude excess secretions or obstruction. [[K7 s. 1046]]'],
    ['FiO₂ = 1.0', 'FiO₂ is raised to 1.0. [[K7 s. 1046]]'],
    ['Recruitment', 'Recruitment manoeuvres applied to the dependent, ventilated lung can eliminate atelectasis and correct shunt. [[K7 s. 1046]]'],
    ['PEEP to the dependent lung', 'PEEP is applied to the dependent, non-operated lung at a level sufficient to prevent atelectasis while avoiding excessive pressure. [[K7 s. 1046]]'],
    ['CPAP to the non-dependent lung', 'CPAP or free-flow (blow-by) oxygen to the operated lung reduces shunt; in VATS it is applied with care because uncontrolled inflation makes it harder for the surgeon to see the structures. [[K7 s. 1046]]'],
    ['Two lungs / PA clamp', 'In severe hypoxaemia, two-lung ventilation is resumed; in pneumonectomy the pulmonary artery is clamped if possible to eliminate shunt. [[K7 s. 1047]]'],
    ['COPD: dependent pneumothorax', 'In a COPD patient, pneumothorax on the dependent, ventilated side is always suspected as the cause of severe hypoxaemia: surgery is stopped, the operated lung is re-inflated and a chest drain is placed immediately in the opposite hemithorax. [[K7 s. 1047]]']
  ];
  function hipOrtak(S, i, t) {
    const dar = S.dar, k = 0.78, ox = dar ? 296 : 300, oy = dar ? 0 : 6;
    const br = faz(t, 3, 0.3), vol = br < 0.35 ? br / 0.35 : Math.exp(-(br - 0.35) / 0.18);
    const o = { kR: 0.55, dR: 'chip', kL: 0.92 + 0.08 * vol, pa: i === 5, aortaYok: true, svc: '' };
    let ust = dltYan(S), icL = '';
    const solAkis = (renk, n) => S.akis([ [170, -30], [170, 80], [200, 108], [226, 158], [240, 196] ], t, { renk, n, r: 3, hiz: 0.5 });
    if (i === 0) ust += yol(S, 'M170 -46 L170 84', { renk: 'ink', w: 2.8 }) + S.daire(170, 84, 3.6, { dolgu: 'accent', renk: 'accent' }) + S.akis([ [176, 84], [176, -30] ], t, { renk: 'warn', n: 3, r: 2.4 });
    else if (i === 1) ust += solAkis('accent', 7);
    else ust += solAkis('basic', 4);
    if (i === 2) icL += `<polygon points="262,40 340,40 340,300 246,300" style="fill:${S.renk('muted')};opacity:${S.f(0.55 * (1 - rampa(t, 6, 3)))}"/>`;
    if (i === 4) { o.kR = 0.72; o.dR = 'basic-soft'; ust += S.akis([ [164, -30], [164, 80], [146, 104], [128, 122] ], t, { renk: 'accent', n: 3, r: 3 }); }
    if (i === 5) { o.kR = 0.9 + 0.08 * vol; o.dR = null; ust += S.akis([ [164, -30], [164, 80], [146, 104], [128, 122] ], t, { renk: 'basic', n: 3, r: 3 }) + yol(S, 'M150 114 L158 138 M157 112 L165 136', { renk: 'crit', w: 3.2 }); }
    if (i === 6) { o.kR = 1; o.dR = null; o.kL = 0.76; o.pnxL = true; ust += tup(S, 'M356 214 L302 196 L276 180', 9, 'clin', 'clin-soft') + S.akis([ [280, 182], [356, 214] ], t, { renk: 'basic', n: 3, r: 2.6 }); }
    o.icL = icL; o.ust = ust;
    let s = yanG(ox, oy, k, toraks(S, o));
    s += S.t(12, dar ? 66 : 70, ['Uppermost', 'operated'], { c: 'k b', renk: 'muted', lh: 17 }) + S.t(12, dar ? 200 : 204, i === 6 ? ['Below', 'pneumo-', 'thorax'] : ['Below', 'ventilated'], { c: 'k b', renk: i === 6 ? 'crit' : 'basic', lh: 17 });
    if (i === 3) s += S.rozet(dar ? 330 : 334, dar ? 30 : 36, 'PEEP', { dolgu: 'basic-soft', renk: 'basic' });
    s += yakin(S, i, t, dar ? 190 : 486, dar ? 360 : 120);
    return s;
  }
  VIZ.kl06b_hipoksemi = (el) => SEKIL.adim(el, {
    baslik: 'Steps in the management of hypoxaemia during one-lung ventilation',
    vb: [640, 290], vbDar: [380, 500], oto: false, hareket: true,
    adimlar: HIP_AD.map(([ad, metin]) => ({ ad, metin })),
    ortak: (S, i, t) => hipOrtak(S, i, t)
  });

  VIZ.kl06b_yan = el => SEKIL.cizim(el, {
    baslik: 'Position for lateral thoracotomy',
    giris: 'Examine how the arms and legs are supported. [[K7 s. 1043–1044]]',
    gorunumler: [{ ad: 'Lateral decubitus', resim: '../img/klinik/06b-yan.webp', en: 1024, boy: 683, kirp: [0, 90, 1024, 360],
      noktalar: [
        { x: 205, y: 245, ad: 'Uppermost arm', metin: 'Extending the arm in front of the head moves the scapula away from the surgical field. [[K7 s. 1043]]' },
        { x: 299, y: 352, ad: 'Dependent arm', metin: 'The dependent arm is flexed. [[K7 s. 1043]]' },
        { x: 146, y: 314, ad: 'Pillow between arms', metin: 'Place a pillow between the arms. [[K7 s. 1043]]' },
        { x: 361, y: 337, ad: 'Axillary roll', metin: 'Place the roll just below the axilla to reduce pressure on the dependent shoulder. Protection of the brachial plexus has not been proven. [[K7 s. 1043–1044]]' },
        { x: 730, y: 307, ad: 'Leg support', metin: 'Place a pillow between the legs as well. [[K7 s. 1043]]' }
      ] }]
  });
  VIZ.kl06b_brons = el => SEKIL.cizim(el, {
    baslik: 'Bronchoscopy in lobar torsion',
    giris: 'Compare the open lumen with the closed lobar orifice. The view is schematic. [[K7 s. 1050]]',
    gorunumler: [{ ad: 'Bronchoscopy', resim: '../img/klinik/06b-brons.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 248, y: 524, ad: 'Open lumen', metin: 'Look for the closed lobar orifice next to the lumen shown open for comparison. [[K7 s. 1050]]' },
        { x: 636, y: 557, ad: 'Closed lobar orifice', metin: 'A closed lobar orifice on bronchoscopy and an enlarging homogeneous opacity on the chest radiograph suggest lobar torsion. [[K7 s. 1050]]' }
      ] }]
  });

  /* ---------- 6) Postoperatif yaşamı tehdit eden komplikasyonlar ---------- */
  function izPanel(S, x, y, w, h, u, mod) {
    // İki sinyal ortak zamanı paylaşır, düşey ölçekleri bağımsızdır.
    let s = S.kutu(x,y,w,h,{renk:'line',dolgu:'paper',r:5});
    for(let j=1;j<9;j++) s+=yol(S,`M${x+j*w/9} ${y}v${h}`,{renk:'line',w:.8,op:.65});
    s += yol(S,`M${x} ${y+h*.5}h${w}`,{renk:'line',w:1.6})
      + yol(S,`M${x+.3*w} ${y}v${h}`,{renk:'muted',w:1.2,kesik:true});
    const on = 0.3, ramp = (sx) => Math.max(0, Math.min(1, (sx - on) / 0.3));
    let kb = '', cvp = '', ekg = '';
    for (let i = 0; i <= 720; i++) {
      const sx = i / 720; if (sx > Math.max(0.02, u)) break;
      const ph = (sx * 9) % 1, r = ramp(sx);
      const nab = ph < 0.2 ? Math.sin((ph / 0.2) * Math.PI / 2) : 1 - (ph - 0.2) * 1.1;
      const kv = (0.72 - 0.42 * r) + 0.1 * nab * (1 - 0.5 * r);
      kb += (kb ? 'L' : 'M') + S.f(x + sx * w) + ' ' + S.f(y + h * (.99 - kv*.53));
      if (mod === 'sag') { const cv = 0.18 + 0.5 * r + 0.02 * Math.sin(ph * 2 * Math.PI); cvp += (cvp ? 'L' : 'M') + S.f(x + sx * w) + ' ' + S.f(y + h * (.49 - cv*.54)); }
      if (mod === 'sol') {
        const st = 0.35 * r; let e = 0;
        if (ph > 0.1 && ph < 0.16) e = 0.12 * Math.sin(((ph - 0.1) / 0.06) * Math.PI);
        else if (ph >= 0.22 && ph < 0.25) e = -0.12; else if (ph >= 0.25 && ph < 0.28) e = 1; else if (ph >= 0.28 && ph < 0.31) e = -0.25;
        else if (ph >= 0.31 && ph < 0.42) e = st; else if (ph >= 0.42 && ph < 0.58) e = st + 0.3 * Math.sin(((ph - 0.42) / 0.16) * Math.PI);
        ekg += (ekg ? 'L' : 'M') + S.f(x + sx * w) + ' ' + S.f(y + h * 0.28 - e * h * 0.22);
      }
    }
    if(u<1) s+=yol(S,`M${x+w*u} ${y}v${h}`,{renk:'accent',op:.68,w:1.6});
    s += yol(S, kb, { renk: 'crit', w: 2.2 });
    if (mod === 'sag') s += yol(S, cvp, { renk: 'basic', w: 2.4 }) + S.t(x + w + 4, y + 18, 'CVP ↑', { c: 'b k', renk: 'basic' }) + S.t(x + w + 4, y + h - 10, 'BP ↓', { c: 'b k', renk: 'crit' });
    if (mod === 'sol') s += yol(S, ekg, { renk: 'ok', w: 2 }) + S.t(x + w + 4, y + 18, 'Ischaemia', { c: 'b k', renk: 'ok' }) + S.t(x + w + 4, y + h - 10, 'BP ↓', { c: 'b k', renk: 'crit' });
    return s + S.t(x + w, y + h + 18, 'time →', { a: 'end', c: 'k m' });
  }
  // Lob pedikülünün yakın planı. Ven duvarları yaklaşınca akım kesilir.
  function pedikul(S, x, y, t, u) {
    const a = 14 - 13 * u;
    let g = yol(S, 'M20 22 Q60 5 105 37 Q118 64 103 101 Q57 126 12 103 Q-4 63 20 22Z',
      { dolgu: 'crit-soft', renk: 'crit' });
    for (const h of [28, 55, 94]) {
      g += tup(S, `M28 ${h} Q60 ${h} 82 65`, 9, 'crit', 'paper');
    }
    g += yol(S, `M78 51 C125 51 122 ${65-a} 150 ${65-a} S193 51 235 51 L235 79 C193 79 178 ${65+a} 150 ${65+a} S125 79 78 79Z`,
      { dolgu: 'paper', renk: 'crit', w: 3 });
    g += S.akis([ [82,65], [u > 0.8 ? 126 : 232,65] ], t, { n: 5, renk: 'crit', r: 3 });
    g += yol(S, 'M125 48 Q143 71 174 82 M125 82 Q143 59 174 48', { renk: 'crit', w: 3, op: u });
    g += S.t(157, 29, 'Pulmonary vein', { a: 'middle', c: 'b k' });
    g += S.t(169, 111, u > 0.8 ? 'Outflow blocked' : 'Venous flow →', { a: 'middle', c: 'b k', renk: 'crit' });
    return `<g transform="translate(${x+18} ${y})">${g}</g>`;
  }
  function drenDetay(S, x, y, t, u, hava) {
    const renk = hava ? 'basic' : 'crit';
    let g = drenUnite(S, 130, 25, 112, hava ? 0 : 0.12 + 0.76*u, hava, t);
    g += tup(S, 'M22 71 C22 2 84 16 104 17 Q144 17 160 35', 10, 'clin', 'paper');
    g += S.akis([ [22,71], [25,41], [37,24], [63,16], [108,17], [140,21], [160,35] ], t, { renk, n: 7, r: 2.8 });
    g += S.t(6, 94, hava ? ['Sudden air', 'leak'] : ['Drainage', '> 200 mL/h'], { c: 'b k', renk, lh: 20 });
    return `<g transform="translate(${x} ${y})">${g}</g>`;
  }
  const POST = {
    kanama: {
      ad: 'Bleeding', metin: 'Postoperative bleeding complicates ≈ 3% of thoracotomies and carries a mortality of up to 20%; chest drain output > 200 mL/h, hypotension, tachycardia and a falling haematocrit indicate bleeding and require urgent exploratory thoracotomy. [[K7 s. 1048]][[K7 s. 1050]]',
      o: (S, t, u) => { const lv = 240 - 56 * u, cid = 'k6bh' + (++uid); return { ust: `<defs><clipPath id="${cid}"><path d="M118 18 C80 24 44 72 32 150 C26 200 26 240 30 262 C62 270 96 258 120 250 C134 246 144 248 154 252 L154 18 Z"/></clipPath></defs><g clip-path="url(#${cid})">` + yol(S, `M20 290 L20 ${S.f(lv)} C60 ${S.f(lv - 8)} 110 ${S.f(lv - 2)} 160 ${S.f(lv + 6)} L160 290 Z`, { dolgu: 'crit-soft', renk: 'crit', w: 1.8, op: 0.92 }) + '</g>' + tup(S, 'M-8 262 L40 250 L92 238', 9, 'clin', 'clin-soft') + S.akis([ [92, 238], [40, 250], [-8, 262] ], t, { renk: 'crit', n: 4, r: 3 }) }; },
      nok: [ { x: 100, y: 232, ad: 'Blood in the pleural space' }, { x: 20, y: 255, ad: 'Chest drain', renk: 'clin' } ],
      panel: (S, x, y, t, u) => drenDetay(S, x, y, t, u, false)
    },
    bpf: {
      ad: 'Bronchopleural fistula', metin: 'Bronchopleural fistula presents with a sudden large air leak from the chest drain, increasing pneumothorax and partial lung collapse; in the first 24–72 hours it is usually due to inadequate closure of the bronchial stump, and later to suture-line necrosis from poor blood supply or infection. [[K7 s. 1049–1050]]',
      o: (S, t, u) => ({ lob: { rll: 'chip' }, bronsYok: ['rll'], pnxR: true, kR: 0.94 - 0.32 * u, ust: tup(S, 'M145 122 L125 145', 7) + yol(S, 'M115 140 L121 146 M126 149 L131 154', { renk: 'accent', w: 3 }) + S.akis([ [122, 148], [96, 176], [70, 204], [36,222], [-8,236] ], t, { renk: 'basic', n: 8, r: 3.4 }) + tup(S, 'M-8 236 L36 222 L70 204', 9, 'clin', 'clin-soft') }),
      nok: [ { x: 108, y: 150, ad: 'Leak from the bronchial stump', renk: 'accent' }, { x: 64, y: 70, ad: 'Increasing pneumothorax, collapse' }, { x: 20, y: 236, ad: 'Sudden large air leak from the drain', renk: 'clin' } ],
      panel: (S, x, y, t, u) => drenDetay(S, x, y, t, u, true)
    },
    torsiyon: {
      ad: 'Lobar torsion', metin: 'A lobe or segment may twist as the remaining lung expands to fill the operated hemithorax; torsion usually occludes the pulmonary vein of that part, and venous outflow obstruction is rapidly followed by haemoptysis and infarction. An enlarging homogeneous density on the radiograph and a closed lobar orifice on bronchoscopy suggest the diagnosis; urgent exploration is needed. [[K7 s. 1050]]',
      o: (S, t, u) => ({ lob: { rul: 'chip', rml: 'crit-soft' }, bronsYok: ['rul'], ven: tup(S, 'M116 178 Q143 170 182 186', 9, 'crit', 'crit-soft') + S.akis([ [116,178], [u > 0.8 ? 138 : 180,184] ], t, { n: 3, renk: 'crit' }), icR: `<polygon points="${A.LOB.rml}" style="fill:${S.renk('crit')};opacity:${S.f(0.15 + 0.4 * u)}"/>`, ust: `<g transform="rotate(${S.f(u * 135)} 128 156)">` + yol(S, 'M116 156 A12 12 0 1 1 128 168 M120 156 A8 8 0 1 0 128 148', { renk: 'crit', w: 2.6 }) + '</g>' }),
      nok: [ { x: 128, y: 134, ad: ['Lobe twists → pulmonary', 'vein occluded'] }, { x: 112, y: 212, ad: ['Haemoptysis, infarction;', 'enlarging homogeneous density'], renk: 'crit' } ],
      panel: pedikul
    },
    hernisag: {
      ad: 'Cardiac herniation to the right', metin: 'After pneumonectomy the heart may herniate into the operated hemithorax through the remaining pericardial defect, triggered by a large pressure difference between the two hemithoraces. With herniation to the right, torsion of the central veins causes sudden severe hypotension and a high CVP; on the radiograph the cardiac shadow is shifted to the operated side. [[K7 s. 1050]]',
      o: (S, t, u) => {
        const dx = -72 * u, rot = -22 * u, th = rot * Math.PI / 180, tf = (x, y) => [206 + (x - 206) * Math.cos(th) - (y - 202) * Math.sin(th) + dx, 202 + (x - 206) * Math.sin(th) + (y - 202) * Math.cos(th)];
        const [ex, ey] = tf(160, 154), [ix, iy] = tf(178, 240);
        const svc = tup(S, `M152 6 C152 70 ${S.f(152 + dx * 0.2)} 110 ${S.f(ex+9)} ${S.f(ey-18)} L${S.f(ex)} ${S.f(ey)}`, 12, 'basic', 'basic-soft') + tup(S, `M172 284 C172 266 ${S.f(ix + 10)} 262 ${S.f(ix)} ${S.f(iy)}`, 12, 'basic', 'basic-soft');
        return { sagYok: true, svc, kalp: { dx, rot }, ust: yol(S, A.KALP, { renk: 'muted', w: 1.4, kesik: '4 4' }) + yol(S, `M${S.f(ex - 2)} ${S.f(ey - 26)} l14 10 M${S.f(ex - 2)} ${S.f(ey - 16)} l14 -10`, { renk: 'crit', w: 2.4, op: u }) };
      },
      nok: [ { x: 150, y: 214, ad: ['Into the right hemithorax:', 'cardiac herniation'] }, { x: 136, y: 70, ad: ['Central veins twist', '→ CVP ↑, BP ↓'], renk: 'basic' } ],
      panel: (S, x, y, t, u) => izPanel(S, x + 14, y + 8, S.dar ? 262 : 218, 104, u, 'sag')
    },
    hernisol: {
      ad: 'Cardiac herniation to the left', metin: 'Herniation of the heart into the left hemithorax after left pneumonectomy suddenly compresses the myocardium; hypotension, ischaemia and infarction develop. On the radiograph the cardiac shadow is shifted into the operated hemithorax; urgent exploration is needed. [[K7 s. 1050]]',
      o: (S, t, u) => ({ solYok: true, svc: tup(S, `M152 6 C152 116 152 128 ${158+56*u} 162`, 12, 'basic', 'basic-soft'), kalp: { dx: 56 * u, rot: 12 * u, dolgu: 'crit-soft' }, ust: yol(S, A.KALP, { renk: 'muted', w: 1.4, kesik: '4 4' }) + yol(S, 'M236 150 C226 190 228 226 240 256', { renk: 'crit', w: 4.5, op: S.f(u) }) }),
      nok: [ { x: 268, y: 216, ad: ['Into the left hemithorax:', 'cardiac herniation'] }, { x: 230, y: 160, ad: ['Pericardial edge squeezes the myocardium', '→ ischaemia'], renk: 'crit' } ],
      panel: (S, x, y, t, u) => izPanel(S, x + 14, y + 8, S.dar ? 262 : 218, 104, u, 'sol')
    }
  };
  function postCiz(S, t, p) {
    const v = POST[p.m], dar = S.dar, u = rampa(t, 6, 3.5), k = dar ? 0.94 : 0.86, ox = dar ? 20 : 14, oy = dar ? 8 : 10;
    const P = (x, y) => [ox + k * x, oy + k * y];
    let s = `<g transform="translate(${ox} ${oy}) scale(${k})">${toraks(S, v.o(S, t, u))}</g>`;
    s += S.t(...P(84, 296), 'Right', { a: 'middle', c: 'k m' }) + S.t(...P(256, 296), 'Left', { a: 'middle', c: 'k m' });
    v.nok.forEach((n, j) => { s += no(S, ...P(n.x, n.y), j + 1, n.renk || 'crit'); });
    const ly = dar ? 318 : 30, lh = dar ? 19 : 17;
    const lH = 28 + v.nok.reduce((a, n) => a + lh * (Array.isArray(n.ad) ? n.ad.length : 1) + 10, 0);
    s += lejant(S, dar ? 14 : 326, ly, v.ad, v.nok);
    s += v.panel(S, dar ? 14 : 326, ly + lH - 4, t, u);
    return s;
  }
  VIZ.kl06b_postop = (el) => SEKIL.sahne(el, {
    baslik: 'Life-threatening emergency complications after thoracotomy',
    vb: [640, 320], vbDar: [380, 600], hareket: true, sure: 6,
    secenek: { id: 'm', ad: 'Complication', liste: Object.keys(POST).map((d) => ({ d, ad: POST[d].ad })) },
    ciz: postCiz,
    metin: (p) => POST[p.m].metin
  });
})();
