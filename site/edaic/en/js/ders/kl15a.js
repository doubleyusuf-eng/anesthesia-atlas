(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ================= ortak çizim yardımcıları ================= */
  const P = (S, d, dolgu, renk, w = 1.6, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const pol = (r, a) => [r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)];
  const yayN = (r, a1, a2, n = 36) => { const o = []; for (let k = 0; k <= n; k++) o.push(pol(r, a1 + (a2 - a1) * k / n)); return o; };
  const D = (pts) => 'M' + pts.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L');
  const G = (x, y, k, ic) => `<g transform="translate(${x} ${y}) scale(${k})">${ic}</g>`;
  const donustur = (x, y, k) => (a, b) => [x + a * k, y + b * k];
  const boru = (S, d, renk, w) => P(S, d, 'none', renk, w) + P(S, d, 'none', 'paper', Math.max(1, w - 5));

  /* ---- Göz küresi sagittal kesiti (merkez 0,0; yarıçap 90; ön taraf solda) ---- */
  function kapYuk(V) {
    const R = 80, alan = (h) => R * R * Math.acos((R - h) / R) - (R - h) * Math.sqrt(Math.max(0, 2 * R * h - h * h));
    const hedef = V * alan(17);
    let a = 0, b = 2 * R;
    for (let k = 0; k < 30; k++) { const m = (a + b) / 2; if (alan(m) < hedef) a = m; else b = m; }
    return a;
  }
  function kas(S, sg, mt, o) {
    const dis = [], ic = [];
    for (let k = 0; k <= 16; k++) {
      const u = k / 16, a = -130 + 102 * u, tw = mt * (0.4 + 0.6 * Math.sin(Math.PI * (0.12 + 0.8 * u)));
      dis.push(pol(93 + tw, a)); ic.push(pol(93, a));
    }
    const yol = dis.concat([ [168, -17 - mt * 0.7], [168, -16] ], ic.reverse());
    const ayna = (q) => [q[0], sg < 0 ? q[1] : -q[1]];
    let s = P(S, D(yol.map(ayna)) + 'Z', o.dolgu || 'crit-soft', o.renk || 'crit', 1.3, o.op ? `;opacity:${o.op}` : '');
    [0.35, 0.68].forEach((f) => {
      const l = []; for (let k = 2; k <= 15; k++) { const u = k / 16, a = -130 + 102 * u, tw = mt * (0.4 + 0.6 * Math.sin(Math.PI * (0.12 + 0.8 * u))); l.push(ayna(pol(93 + tw * f, a))); }
      s += P(S, D(l), 'none', 'paper', 0.8, ';opacity:.7');
    });
    return s;
  }
  function goz(S, o = {}) {
    const ch = o.ch ?? 6, pu = o.pu ?? 14, mt = o.mt ?? 9, t = o.t || 0;
    let s = '';
    const nL = o.sade ? 118 : 168;
    s += P(S, `M84 -11 C110 -12 140 -13 ${nL} -14 L${nL} 14 C140 13 110 12 84 11 Z`, 'warn-soft', 'warn', 1.3);
    if (!o.sade) {
      const vw = o.ven ?? 5, vp = pol(86, 52);
      s += boru(S, `M${vp[0].toFixed(1)} ${vp[1].toFixed(1)} C80 96 110 110 150 116`, 'basic', vw + 4);
    }
    s += `<circle r="88" style="fill:${S.renk('paper')}"/>`;
    s += `<circle r="${86 - ch}" style="fill:${S.renk('basic-soft')};opacity:.45"/>`;
    if (o.kabarcik) {
      const R = 80, h = kapYuk(o.kabarcik), w = Math.sqrt(Math.max(0, 2 * R * h - h * h)), y = -R + h;
      s += P(S, `M${(-w).toFixed(1)} ${y.toFixed(1)} A${R} ${R} 0 ${h > R ? 1 : 0} 1 ${w.toFixed(1)} ${y.toFixed(1)} Z`, 'paper', 'basic', 2);
      s += P(S, `M${(-w * 0.55).toFixed(1)} ${(y - h * 0.45).toFixed(1)} Q0 ${(y - h * 0.75).toFixed(1)} ${(w * 0.55).toFixed(1)} ${(y - h * 0.45).toFixed(1)}`, 'none', 'basic-soft', 3);
    }
    s += P(S, D(yayN(86 - ch / 2, -140, 140)), 'none', 'crit-soft', ch);
    s += P(S, D(yayN(86 - ch / 2 - ch / 2, -140, 140)), 'none', 'crit', 0.8, ';opacity:.55');
    s += P(S, D(yayN(85 - ch - 1.2, -126, 126)), 'none', 'warn', 1.6);
    const sd = 'M-81.6 -38 A90 90 0 1 1 -81.6 38';
    s += P(S, sd, 'none', 'muted', 8.5) + P(S, sd, 'none', 'paper', 5.2);
    s += P(S, 'M-81.6 -38 A50 50 0 0 0 -81.6 38 L-75 36 L-75 -36 Z', 'accent-soft', 'none', 0, ';opacity:.75');
    s += P(S, 'M-81.6 -38 A50 50 0 0 0 -81.6 38', 'none', 'accent', 3);
    s += `<ellipse cx="-56" cy="0" rx="11.5" ry="29" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.6"/>`;
    [-1, 1].forEach((sg) => {
      s += P(S, `M-79 ${38.5 * sg} L-63 ${45 * sg} L-57 ${39 * sg} L-70 ${33.5 * sg} Z`, 'crit-soft', 'crit', 1);
      s += P(S, `M-60 ${37 * sg} L-56 ${28.5 * sg} M-62 ${35 * sg} L-60 ${27 * sg}`, 'none', 'muted', 0.7);
      s += P(S, `M-78.5 ${36.5 * sg} L-73 ${pu * sg} L-70.5 ${pu * sg} L-74.5 ${35 * sg} Z`, 'warn', 'warn', 0.8);
      s += P(S, `M-83 ${36 * sg} C-87 ${44 * sg} -86 ${54 * sg} -80 ${60 * sg} S-72 ${68 * sg} -66 ${70 * sg}`, 'none', 'basic', 2.2);
    });
    if (!o.sade) {
      s += kas(S, -1, mt, o.kas || {}) + kas(S, 1, mt, o.kas || {});
      if (o.akis !== false) {
        [-1, 1].forEach((sg) => {
          const q = Math.max(pu - 4, 2);
          const yol = [ [-60, 35 * sg], [-66, 22 * sg], [-69, q * sg], [-78, q * sg], [-88, (pu + 7) * sg], [-83, 34 * sg], [-86, 45 * sg], [-82, 58 * sg], [-68, 69 * sg] ];
          s += S.akis(yol, t, { renk: 'accent', n: 4, hiz: o.hiz ?? 0.3, r: 2.4 });
        });
      }
    }
    return s;
  }

  /* ---- Manometre (GİB 0–60 mm Hg) ---- */
  function gosterge(S, cx, cy, R, v, o = {}) {
    const th = (x) => Math.PI * (1 - S.clamp(x, 0, 62) / 60);
    const pt = (x, r) => [cx + r * Math.cos(th(x)), cy - r * Math.sin(th(x))];
    const yay = (a, b, r) => { const l = []; for (let k = 0; k <= 30; k++) l.push(pt(a + (b - a) * k / 30, r)); return D(l); };
    let s = P(S, yay(0, 60, R), 'none', 'line', 13);
    s += P(S, yay(12, 20, R), 'none', 'ok', 13);
    if (o.bant) s += P(S, yay(o.bant[0], o.bant[1], R), 'none', o.bantRenk || 'crit', 13, ';opacity:.55');
    for (let x = 0; x <= 60; x += 10) {
      const a = pt(x, R - 9), b = pt(x, R + 7), l = pt(x, R + 19);
      s += S.cizgi([a, b], { renk: 'muted', w: 1.2 }) + S.t(l[0], l[1] + 5, String(x), { a: 'middle', c: 'k m' });
    }
    const uc = pt(v, R - 16);
    s += S.cizgi([ [cx, cy], uc ], { renk: o.ibre || 'ink', w: 3.2 }) + S.daire(cx, cy, 6, { dolgu: 'ink', renk: 'paper', w: 1.5 });
    s += S.t(cx, cy + 24, 'IOP (mmHg)', { a: 'middle', c: 'k b' });
    return s;
  }

  /* ---- EKG ve diğer monitör izleri ---- */
  function dalga(ph, ves) {
    if (ves) {
      if (ph < 4) return 0;
      if (ph < 14) return 20 * (ph - 4) / 10;
      if (ph < 26) return 20 - 32 * (ph - 14) / 12;
      if (ph < 38) return -12 + 12 * (ph - 26) / 12;
      if (ph < 56) return -6 * Math.sin(Math.PI * (ph - 38) / 18);
      return 0;
    }
    if (ph < 10) return 3.5 * Math.sin(Math.PI * ph / 10);
    if (ph < 17) return 0;
    if (ph < 19) return -3 * (ph - 17) / 2;
    if (ph < 21.5) return -3 + 25 * (ph - 19) / 2.5;
    if (ph < 24) return 22 - 29 * (ph - 21.5) / 2.5;
    if (ph < 26) return -7 + 7 * (ph - 24) / 2;
    if (ph < 34) return 0;
    if (ph < 50) return 6 * Math.sin(Math.PI * (ph - 34) / 16);
    return 0;
  }
  function ekg(S, x0, x1, yb, rr, t, o = {}) {
    const l = [], A = o.a || 1;
    for (let x = x0; x <= x1; x += 1.5) {
      const u = (x - x0) + t * 60, k = Math.floor(u / rr), ph = u - k * rr;
      l.push([x, yb - A * dalga(ph, o.ves && k % o.ves === o.ves - 1)]);
    }
    return S.cizgi(l, { renk: o.renk || 'ok', w: 1.8 });
  }
  function pletis(S, x0, x1, yb, h, t) {
    const l = [];
    for (let x = x0; x <= x1; x += 1.5) { const ph = ((x - x0) + t * 60) % 56; const y = ph < 14 ? Math.sin(Math.PI / 2 * ph / 14) : Math.exp(-(ph - 14) / 16) * (1 + 0.12 * Math.sin((ph - 14) / 5)); l.push([x, yb - h * y]); }
    return S.cizgi(l, { renk: 'basic', w: 1.8 });
  }
  function kapno(S, x0, x1, yb, h, t, q) {
    const l = [], rise = 6 + 34 * q, H = h * (1 - 0.55 * q);
    for (let x = x0; x <= x1; x += 1.5) {
      const ph = ((x - x0) + t * 30) % 90;
      let y = 0;
      if (ph < rise) y = ph / rise; else if (ph < 58) y = 1 + 0.06 * (ph - rise) / 58; else if (ph < 64) y = 1.06 * (1 - (ph - 58) / 6);
      l.push([x, yb - H * Math.min(y, 1.08)]);
    }
    return S.cizgi(l, { renk: 'warn', w: 1.8 });
  }
  function kalp(S, k, renk = 'crit') {
    return P(S, 'M-6 -22 C-26 -26 -36 -4 -28 12 C-20 26 -6 34 6 40 C18 30 32 16 30 -2 C28 -20 12 -26 2 -18 C0 -21 -3 -22 -6 -22 Z', renk + '-soft', renk, 1.6 / k)
      + P(S, 'M2 -16 C6 0 4 20 6 38', 'none', renk, 1 / k, ';opacity:.5')
      + P(S, 'M-3 -20 C-5 -36 12 -42 22 -32', 'none', renk, 5 / k) + P(S, 'M-3 -20 C-5 -36 12 -42 22 -32', 'none', renk + '-soft', 2.2 / k)
      + P(S, 'M8 -18 C10 -30 20 -32 26 -26', 'none', 'basic', 3.4 / k);
  }

  /* ================= 1) Göz küresi sagittal anatomisi (SEKIL.cizim) ================= */
  VIZ.kl15a_anatomi = (el) => SEKIL.cizim(el, {
    baslik: 'Sagittal anatomy of the globe and orbit',
    giris: 'Schematic drawing. Tap a number or structure name to see its relation to intraocular pressure, drug absorption and the gas bubble. [[K7 s. 1445–1450]]',
    gorunumler: [{
      ad: 'Sagittal section',
      resim: '../img/klinik/15a-okuler-anatomi.webp',
      en: 1024,
      boy: 765,
      noktalar: [
        { x: 238, y: 375, ad: 'Cornea and anterior chamber', metin: 'With corneal perforation or open-globe surgery, intraocular pressure approaches atmospheric pressure, and a rise in pressure can cause aqueous humour to drain out through the wound. Placing adrenaline directly into the anterior chamber has not been associated with cardiovascular toxicity. [[K7 s. 1446]][[K7 s. 1451]]' },
        { x: 274, y: 245, ad: 'Anterior chamber angle (aqueous outflow)', metin: 'Obstruction of aqueous humour outflow leads to glaucoma and to intraocular pressure rising above the normal 12–20 mmHg range. Mydriasis produced by topical anticholinergics can precipitate or aggravate angle-closure glaucoma. [[K7 s. 1445]][[K7 s. 1447]]' },
        { x: 272, y: 310, ad: 'Iris and pupil', metin: 'Pupillary constriction produced by inhalational anaesthetics facilitates aqueous outflow and contributes to the fall in intraocular pressure. [[K7 s. 1446]]' },
        { x: 318, y: 222, ad: 'Ciliary body', metin: 'The topical non-selective β-adrenergic antagonist timolol lowers intraocular pressure by reducing aqueous humour production. [[K7 s. 1451]]' },
        { x: 320, y: 375, ad: 'Lens', metin: 'Cataract extraction and secondary intraocular lens implantation are among the surgical procedures in which the globe is opened. [[K7 s. 1446]]' },
        { x: 230, y: 542, ad: 'Conjunctival sac and lid margin', metin: 'Topical eye drops are absorbed systemically through the vessels of the conjunctival sac and nasolacrimal duct mucosa at a rate between intravenous and subcutaneous injection. Blinking raises pressure by 5 mmHg, whereas forceful eyelid closure can raise it by more than 50 mmHg. [[K7 s. 1443]][[K7 s. 1446]][[K7 s. 1450]]' },
        { x: 525, y: 405, ad: 'Vitreous cavity', metin: 'With an open globe, a rise in intraocular pressure can cause the vitreous to be extruded through the wound (extrusion), permanently damaging vision. [[K7 s. 1443]][[K7 s. 1446]]' },
        { x: 577, y: 136, ad: 'Intravitreal gas bubble', metin: 'A bubble of air or sulfur hexafluoride injected in vitreous surgery to flatten a detached retina can expand through inward diffusion of N₂O, which is 35 times more soluble in blood, during nitrous oxide breathing, and raise intraocular pressure. [[K7 s. 1449]]' },
        { x: 780, y: 255, ad: 'Choroid', metin: 'When venous pressure rises, aqueous drainage falls and choroidal blood volume increases, raising intraocular pressure; inhalational anaesthetics, in contrast, lower blood pressure and reduce choroidal volume. [[K7 s. 1445–1446]]' },
        { x: 794, y: 382, ad: 'Retina', metin: 'In patients with low ophthalmic artery pressure, even brief rises in pressure can cause retinal ischaemia; when N₂O is stopped, rapid absorption of the N₂O–SF₆ bubble can trigger a new retinal detachment. [[K7 s. 1446]][[K7 s. 1449]]' },
        { x: 720, y: 72, ad: 'Extraocular muscle (rectus)', metin: 'Extraocular muscle myocytes contain multiple neuromuscular junctions; suxamethonium raises intraocular pressure by 5–10 mmHg through prolonged contracture. Traction on these muscles triggers the oculocardiac reflex. [[K7 s. 1447–1448]]' },
        { x: 845, y: 472, ad: 'Optic nerve and its sheath', metin: 'The apnoea syndrome after retrobulbar block is most probably caused by local anaesthetic being injected into the optic nerve sheath and spreading into the cerebrospinal fluid. [[K7 s. 1444]]' }
      ]
    }]
  });

  /* ================= 2) GİB mekanizma sahnesi: göz kesiti + manometre (SEKIL.sahne) ================= */
  const YER = {
    aci: [-86, -37], kor: pol(80, 18), kas: (mt) => pol(93 + mt * 0.55, -78), kasA: (mt) => { const q = pol(93 + mt * 0.55, -78); return [q[0], -q[1]]; },
    iris: [-73, -22], ven: [118, 110], kornea: [-100, -14], kornea2: [-100, 16]
  };
  const GIB = {
    nor: {
      ch: 6, pu: 13, mt: 9, ven: 5, hiz: 0.3, v: () => 16, rozet: () => ['Normal: 12–20 mmHg', 'ok-soft', 'ok'],
      isaret: [ ['aci', ['Aqueous drains', 'via the anterior chamber angle'], 'accent'], ['kor', ['Choroidal blood volume'], 'crit'], ['kas', ['Extraocular muscle tone'], 'clin'] ],
      metin: 'The eye is a hollow sphere with a rigid wall; any increase in its contents raises IOP, which is normally 12–20 mmHg. Obstruction of aqueous outflow (glaucoma) or an increase in blood volume within the globe raises pressure. [[K7 s. 1445]]'
    },
    inh: {
      ch: 3, pu: 6, mt: 5.5, ven: 4, hiz: 0.55, kas: { op: 0.5 }, v: () => 10, rozet: () => ['IOP ↓ · proportional to depth', 'ok-soft', 'ok'],
      isaret: [ ['kor', ['BP ↓ → choroidal volume ↓'], 'ok'], ['kas', ['Muscle relaxes → wall', 'tension ↓'], 'ok'], ['iris', ['Miosis → improved', 'aqueous outflow'], 'ok'] ],
      metin: 'Inhalational anaesthetics lower IOP in proportion to depth of anaesthesia: the fall in blood pressure reduces choroidal volume, extraocular muscle relaxation lowers wall tension, and pupillary constriction facilitates aqueous outflow. Volatile agents ↓↓, nitrous oxide ↓ (Table 36-3). [[K7 s. 1446–1447]]'
    },
    ket: {
      ch: 8, pu: 13, mt: 9.5, ven: 5, hiz: 0.3, v: () => 18, rozet: () => ['Ketamine: “?” (Table 36-3)', 'warn-soft', 'warn'],
      isaret: [ ['kor', ['Arterial BP generally ↑'], 'warn'], ['kas', ['Does not relax', 'the extraocular muscles'], 'warn'], ['iris', ['Propofol, benzodiazepines ↓↓;', 'opioid ↓'], 'ok'] ],
      metin: 'Most intravenous anaesthetics lower IOP (propofol and benzodiazepines ↓↓, opioids ↓); the exception is ketamine, which generally raises arterial blood pressure and does not relax the extraocular muscles. [[K7 s. 1446–1447]]'
    },
    sux: {
      ch: 6, pu: 13, hiz: 0.3, ven: 5, kas: { dolgu: 'crit', op: 0.62 },
      mt: (t) => 9 + 6 * GIBsux(t), v: (t) => 16 + 7.5 * GIBsux(t), bant: [21, 26],
      rozet: () => ['Suxamethonium: +5–10 mmHg, 5–10 min', 'crit-soft', 'crit'],
      isaret: [ ['kas', ['Fibres with multiple NMJs →', 'prolonged contracture'], 'crit'], ['kasA', ['May affect glaucoma assessment', 'and forced duction testing'], 'crit'], ['iris', ['Non-depolarising NMB:', 'IOP not raised'], 'ok'] ],
      metin: 'Suxamethonium raises IOP by 5–10 mmHg for 5–10 minutes through prolonged contracture of extraocular muscle fibres with multiple neuromuscular junctions; it can affect IOP measurements under anaesthesia in glaucoma and forced duction test results in strabismus. It is not contraindicated in an open globe, but it is recommended that it be reserved for rapid sequence induction; non-depolarising agents do not raise IOP. [[K7 s. 1443]][[K7 s. 1447–1448]]'
    },
    ven: {
      ch: 10, pu: 13, mt: 9, ven: 11, hiz: 0.1, v: (t) => 32 + 3 * Math.sin(t * 2.4), rozet: () => ['CVP ↑ → IOP ↑↑↑ (Table 36-1)', 'crit-soft', 'crit'],
      isaret: [ ['ven', ['Venous pressure ↑'], 'crit'], ['kor', ['Choroidal blood volume ↑'], 'crit'], ['aci', ['Aqueous drainage ↓'], 'crit'] ],
      metin: 'A rise in venous pressure both reduces aqueous drainage and increases choroidal blood volume. Laryngoscopy, intubation, airway obstruction, coughing and the Trendelenburg position can raise IOP; central venous pressure is the strongest factor (↑↑↑), hypercapnia ↑↑, hypoxaemia ↑. [[K7 s. 1445]]'
    },
    bas: {
      ch: 6, pu: 13, mt: 9, ven: 5, hiz: 0.3, bant: [50, 60],
      v: (t) => { const u = t % 8; return u > 1 && u < 1.7 ? 21 : (u > 3 && u < 6 ? 55 : 16); },
      rozet: (t) => { const u = t % 8; return u > 1 && u < 1.7 ? ['Blink: +5 mmHg', 'warn-soft', 'warn'] : (u > 3 && u < 6 ? ['Squeezing lids: >50 mmHg', 'crit-soft', 'crit'] : ['Rest', 'ok-soft', 'ok']); },
      isaret: [ ['kornea', ['External pressure: misplaced mask,', 'poor prone positioning, retrobulbar haemorrhage'], 'crit'], ['kornea2', ['Blink +5; squeeze', '>50 mmHg (transient)'], 'warn'], ['kor', ['Low ophthalmic artery pressure:', 'risk of retinal ischaemia'], 'crit'] ],
      metin: 'Compressing the globe externally without a change in content volume also markedly raises IOP: a poorly positioned face mask, inappropriate prone positioning or retrobulbar haemorrhage can cause pain and visual loss. Blinking raises IOP by 5 mmHg, and tight eyelid closure transiently raises it above 50 mmHg; if ophthalmic artery pressure is low, even brief rises can cause retinal ischaemia. [[K7 s. 1445–1446]]'
    }
  };
  function GIBsux(t) { const u = (t % 9) / 9; return u < 0.12 ? u / 0.12 : u < 0.72 ? 1 : Math.max(0, 1 - (u - 0.72) / 0.2); }

  VIZ.kl15a_gib_ilac = (el) => SEKIL.sahne(el, {
    baslik: 'Drugs and mechanical factors that change intraocular pressure',
    vb: [640, 330], vbDar: [380, 610], hareket: true,
    secenek: {
      id: 'g', ad: 'Factor',
      liste: [
        { d: 'nor', ad: 'Normal' },
        { d: 'inh', ad: 'Inhalational agent' },
        { d: 'ket', ad: 'IV agent · ketamine' },
        { d: 'sux', ad: 'Suxamethonium' },
        { d: 'ven', ad: 'Cough · venous pressure' },
        { d: 'bas', ad: 'Blink · squeeze · pressure' }
      ]
    },
    ciz: (S, t, p) => {
      const d = GIB[p.g], dar = S.dar;
      const mt = typeof d.mt === 'function' ? d.mt(t) : d.mt;
      const ex = dar ? 150 : 178, ey = dar ? 150 : 165, k = dar ? 1.0 : 1.15;
      const T = donustur(ex, ey, k);
      let s = G(ex, ey, k, goz(S, { ch: d.ch, pu: d.pu, mt, ven: d.ven, hiz: d.hiz, t, kas: d.kas }));
      // dış etkiler (oklar)
      if (p.g === 'sux') {
        [-1, 1].forEach((sg) => [-100, -62].forEach((a) => {
          const m = sg < 0 ? 1 : -1, A = pol(128 + mt, a), B = pol(100 + mt, a);
          s += S.ok([ T(A[0], A[1] * m), T(B[0], B[1] * m) ], { renk: 'crit', w: 2 });
        }));
      }
      if (p.g === 'bas') {
        const u = t % 8, guc = u > 3 && u < 6 ? 1 : (u > 1 && u < 1.7 ? 0.45 : 0.15);
        [-1, 1].forEach((sg) => { s += S.ok([ T(-150, 44 * sg), T(-112 - 4 * guc, 20 * sg) ], { renk: guc > 0.9 ? 'crit' : 'warn', w: 1.6 + 2.2 * guc, soluk: guc < 0.2 }); });
      }
      if (p.g === 'ven') s += S.ok([ T(170, 150), T(140, 122) ], { renk: 'crit', w: 2.4 });
      // yapı etiketleri
      if (!dar) s += S.t(T(-101, 0)[0] - 6, T(-101, 0)[1] + 5, 'Cornea', { a: 'end', c: 'k m' });
      else s += S.t(T(-112, 84)[0], T(-112, 84)[1], 'Cornea', { a: 'middle', c: 'k m' });
      s += S.t(T(-40, 4)[0], T(-40, 4)[1], 'Lens', { c: 'k m' });
      s += S.t(T(10, -122)[0], T(10, -122)[1], 'Rectus muscle', { a: 'middle', c: 'k m' });
      s += S.t(T(150, 132)[0], T(150, 132)[1] + 4, 'Vortex vein', { a: 'end', c: 'k m' });
      // numaralı işaretler
      const yerAl = (ad) => { const y = YER[ad]; return typeof y === 'function' ? y(mt) : y; };
      d.isaret.forEach((m, i) => { const q = yerAl(m[0]), g = T(q[0], q[1]); s += S.daire(g[0], g[1], 10, { dolgu: m[2], renk: 'paper', w: 1.5 }) + S.t(g[0], g[1] + 5, String(i + 1), { a: 'middle', c: 'b k', renk: 'paper' }); });
      // manometre + açıklama satırları
      const gx = dar ? 190 : 545, gy = dar ? 425 : 140, R = dar ? 72 : 70;
      const rz = d.rozet(t);
      s += S.rozet(gx, dar ? 306 : 26, rz[0], { dolgu: rz[1], renk: rz[2] });
      s += gosterge(S, gx, gy, R, d.v(t), { bant: d.bant, bantRenk: p.g === 'bas' ? 'crit' : 'crit' });
      const lx = dar ? 22 : 450; let ly = dar ? 478 : 192;
      d.isaret.forEach((m, i) => {
        s += S.daire(lx + 10, ly - 5, 10, { dolgu: m[2], renk: 'paper', w: 1.5 }) + S.t(lx + 10, ly, String(i + 1), { a: 'middle', c: 'b k', renk: 'paper' });
        s += S.t(lx + 28, ly, m[1], { c: 'k', lh: dar ? 18 : 16 });
        ly += dar ? 42 : 44;
      });
      return s;
    },
    metin: (p) => GIB[p.g].metin
  });

  /* ================= 3) Okülokardiyak refleks arkı + yönetim algoritması (SEKIL.adim) ================= */
  const OCR = [
    { ad: 'Traction', metin: 'Extraocular muscle traction, pressure on the globe, retrobulbar block or eye trauma can cause bradycardia, ventricular ectopy, sinus arrest or ventricular fibrillation via a trigeminal (V1) afferent and vagal efferent pathway; it is most common in children undergoing strabismus surgery, and in awake patients nausea may accompany it. [[K7 s. 1443]][[K7 s. 1448]]', rr: 104 },
    { ad: 'Stop the stimulus', metin: '(1) The surgeon is informed immediately and surgical stimulation is stopped until the heart rate recovers. [[K7 s. 1448]]', rr: 78 },
    { ad: 'Ventilation · depth', metin: '(2) Adequate ventilation, oxygenation and depth of anaesthesia are confirmed; deep inhalational anaesthesia or a retrobulbar block can prevent the reflex, although the block itself can also trigger it. [[K7 s. 1448–1449]]', rr: 78 },
    { ad: 'Atropine', metin: '(3) If bradycardia persists, IV atropine (10 mcg/kg) is given. IV atropine/glycopyrronium bromide just before traction is more effective than IM premedication; it is given with caution in coronary patients, as tachycardia-related ischaemia, VT and VF have been reported. [[K7 s. 1448–1449]]', rr: 54 },
    { ad: 'Rectus infiltration', metin: '(4) In refractory episodes, local anaesthetic is infiltrated into the rectus muscles. [[K7 s. 1449]]', rr: 92 }
  ];
  function ocrArk(S, ox, oy, i, t) {
    const T = (x, y) => [ox + x, oy + y];
    let s = '';
    const aktif = i === 0;
    // göz (küçük sagittal kesit)
    s += G(ox + 62, oy + 84, 0.36, goz(S, { ch: 5, pu: 12, mt: 9, akis: false }));
    // traksiyon kancası + ok
    const kq = pol(93 + 6, -78), kx = ox + 62 + kq[0] * 0.36, ky = oy + 84 + kq[1] * 0.36;
    s += P(S, `M${kx - 2} ${ky + 3} C${kx - 8} ${ky + 1} ${kx - 9} ${ky - 8} ${kx - 3} ${ky - 10} L${kx - 10} ${ky - 44}`, 'none', 'muted', 2.6, aktif ? '' : ';opacity:.3');
    s += S.ok([ [kx - 10, ky - 30], [kx - 10, ky - 54] ], { renk: 'warn', w: 2.4, soluk: !aktif });
    s += S.t(kx + 2, ky - 46, 'Traction', { c: 'k b', renk: aktif ? 'warn' : 'muted' });
    if (i === 4) {
      s += S.cizgi([ [kx - 40, ky - 8], [kx - 6, ky + 2] ], { renk: 'muted', w: 2 }) + S.kutu(kx - 58, ky - 13, 18, 10, { dolgu: 'clin-soft', renk: 'clin', r: 2 });
      s += S.t(kx - 49, ky - 18, 'LA', { a: 'middle', c: 'k b', renk: 'clin' });
    }
    // trigeminal V1 afferent
    const aff = [ T(98, 80), T(130, 66), T(158, 58) ], aff2 = [ T(182, 58), T(206, 66), T(226, 82) ];
    s += P(S, `M${aff[0]} C${T(118, 70)} ${T(140, 58)} ${aff[2]}`, 'none', 'basic', 3);
    s += `<ellipse cx="${ox + 170}" cy="${oy + 58}" rx="13" ry="7.5" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.5"/>`;
    s += P(S, `M${aff2[0]} C${T(196, 60)} ${T(214, 70)} ${aff2[2]}`, 'none', 'basic', 3);
    s += S.t(ox + 128, oy + 44, 'V1 (afferent)', { a: 'middle', c: 'k b', renk: 'basic' });
    // beyin sapı
    s += P(S, `M${T(228, 26)} C${T(212, 52)} ${T(210, 110)} ${T(226, 132)} C${T(230, 166)} ${T(232, 206)} ${T(238, 236)} L${T(262, 236)} C${T(262, 196)} ${T(266, 146)} ${T(270, 126)} C${T(284, 102)} ${T(284, 56)} ${T(266, 26)} Z`, 'basic-soft', 'muted', 1.5, ';fill-opacity:.4');
    s += S.daire(ox + 243, oy + 86, 5, { dolgu: 'basic', renk: 'paper', w: 1 }) + S.daire(ox + 249, oy + 184, 5, { dolgu: 'clin', renk: 'paper', w: 1 });
    s += S.cizgi([ T(243, 92), T(249, 178) ], { renk: 'muted', w: 1.4, kesik: true });
    s += S.t(ox + 248, oy + 18, 'Brainstem', { a: 'middle', c: 'k m' });
    // vagus efferent
    const vag = `M${T(246, 190)} C${T(220, 214)} ${T(180, 236)} ${T(132, 252)}`;
    s += P(S, vag, 'none', 'clin', 3);
    s += S.t(ox + 196, oy + 252, 'Vagus (efferent)', { a: 'middle', c: 'k b', renk: 'clin' });
    // kalp
    const rr = OCR[i].rr, ph = ((t * 60) % rr) / rr, at = ph < 0.18 ? Math.sin(Math.PI * ph / 0.18) : 0;
    const kk = 0.78 * (1 + 0.07 * at);
    s += G(ox + 100, oy + 262, kk, kalp(S, kk));
    if (i === 3) s += S.rozet(ox + 58, oy + 228, 'Atropine', { dolgu: 'accent-soft', renk: 'accent' });
    // sinyal akışı
    if (aktif) {
      s += S.akis([ T(98, 80), T(130, 64), T(170, 58), T(206, 66), T(243, 86), T(249, 184), T(220, 214), T(132, 252) ], t, { renk: 'warn', n: 3, hiz: 0.28, r: 4 });
    }
    // EKG şeridi
    s += S.kutu(ox + 8, oy + 296, 274, 40, { dolgu: 'paper', renk: 'line', r: 6 });
    s += ekg(S, ox + 14, ox + 276, oy + 326, rr, t, { a: 0.95, renk: i === 0 || i === 4 ? 'crit' : 'ok' });
    s += S.t(ox + 140, oy + 290, i === 0 ? 'ECG: bradycardia' : (i === 4 ? 'ECG: refractory bradycardia' : (i === 3 ? 'ECG: rate rises after atropine' : 'ECG: heart rate recovering')), { c: 'k b', renk: i === 0 || i === 4 ? 'crit' : 'ok' });
    return s;
  }
  function ocrAlgo(S, ox, oy, i) {
    const cx = ox + 118;
    const karo = (y, sat, on) => P(S, `M${cx - 110} ${y} L${cx - 86} ${y - 26} L${cx + 86} ${y - 26} L${cx + 110} ${y} L${cx + 86} ${y + 26} L${cx - 86} ${y + 26} Z`, on ? 'accent-soft' : 'paper', on ? 'accent' : 'muted', on ? 2.2 : 1.4)
      + S.t(cx, y + 5 - (sat.length - 1) * 7.5, sat, { a: 'middle', c: 'k b', lh: 15 });
    const kutu = (y, yazi, on, renk = 'accent') => S.kutu(cx - 113, y, 226, 34, { yazi, yc: 'k b', dolgu: on ? renk + '-soft' : 'paper', renk: on ? renk : 'line', w: on ? 2.2 : 1.4 });
    const ok = (a, b, on) => S.ok([a, b], { renk: on ? 'accent' : 'muted', w: on ? 2.2 : 1.4 });
    let s = '';
    s += karo(oy + 26, ['During traction', 'bradycardia / arrhythmia?'], i === 0);
    s += ok([cx, oy + 52], [cx, oy + 63], i === 1) + S.t(cx + 6, oy + 61, 'Yes', { c: 'k m' });
    s += kutu(oy + 64, '① Alert surgeon, stop stimulus', i === 1, 'crit');
    s += ok([cx, oy + 98], [cx, oy + 107], i === 2);
    s += kutu(oy + 108, '② Ventilation · O₂ · depth', i === 2, 'warn');
    s += ok([cx, oy + 142], [cx, oy + 151], i === 3);
    s += karo(oy + 178, ['Bradycardia', 'persisting?'], i === 3);
    s += ok([cx, oy + 204], [cx, oy + 215], i === 3) + S.t(cx + 6, oy + 214, 'Yes', { c: 'k m' });
    s += kutu(oy + 216, '③ Atropine 10 mcg/kg IV', i === 3);
    s += ok([cx, oy + 250], [cx, oy + 259], i === 4);
    s += karo(oy + 286, ['Refractory', 'episode?'], i === 4);
    s += ok([cx, oy + 312], [cx, oy + 323], i === 4) + S.t(cx + 6, oy + 322, 'Yes', { c: 'k m' });
    s += kutu(oy + 324, '④ LA into rectus muscles', i === 4, 'clin');
    const hx = ox + 290;
    s += S.ok([ [cx + 110, oy + 178], [hx, oy + 178], [hx, oy + 220] ], { renk: 'muted', w: 1.4 }) + S.t(cx + 114, oy + 172, 'No', { c: 'k m' });
    s += S.ok([ [cx + 110, oy + 286], [hx, oy + 286], [hx, oy + 266] ], { renk: 'muted', w: 1.4 }) + S.t(cx + 114, oy + 280, 'No', { c: 'k m' });
    s += S.kutu(hx - 46, oy + 222, 92, 42, { yazi: ['HR recovered:', 'monitor'], yc: 'k b', dolgu: 'ok-soft', renk: 'ok' });
    return s;
  }
  VIZ.kl15a_ocr_adim = (el) => SEKIL.adim(el, {
    baslik: 'Oculocardiac reflex arc and four-step management',
    vb: [640, 372], vbDar: [380, 712], oto: false, hareket: true,
    ortak: (S, i, t) => S.dar
      ? ocrArk(S, 45, 4, i, t) + ocrAlgo(S, 12, 350, i)
      : ocrArk(S, 2, 4, i, t) + ocrAlgo(S, 298, 6, i),
    adimlar: OCR.map((a) => ({ ad: a.ad, metin: a.metin }))
  });

  /* ================= 4) Göz içi gaz genişlemesi (SEKIL.grafik + göz kesiti) ================= */
  function sf6Hacim(x, mod) {
    if (mod === 'n2o') {
      if (x <= 30) return 1 + 1.95 * (1 - Math.exp(-x / 10));
      return 1 + 1.95 * (1 - Math.exp(-3)) - 2.1 * (1 - Math.exp(-(x - 30) / 10));
    }
    return 1 + 0.04 * (x / 60);
  }
  VIZ.kl15a_gaz_grafik = (el) => SEKIL.grafik(el, {
    baslik: 'Intravitreal SF₆ bubble (1 mL): effect of N₂O (schematic)',
    vb: [640, 330], vbDar: [380, 360],
    x: { min: 0, max: 60, ad: 'Time (minutes)', adimlar: [0, 15, 30, 45, 60] },
    y: { min: 0, max: 3.5, ad: 'Bubble volume (mL)', adimlar: [0, 1, 2, 3] },
    secenek: {
      id: 'mod', ad: 'N₂O status',
      liste: [
        { d: 'n2o', ad: '70% N₂O on → stopped at 30 min' },
        { d: 'yok', ad: 'N₂O never given' },
        { d: 'kes', ad: 'Stopped ≥15 min before injection' }
      ]
    },
    param: [{ id: 'dk', ad: 'Time', min: 0, max: 60, adim: 1, deger: 30, birim: 'min' }],
    bolgeler: (p) => p.mod === 'n2o' ? [{ x1: 0, x2: 30, renk: 'crit-soft', ad: 'N₂O on' }, { x1: 30, x2: 60, renk: 'warn-soft', ad: 'N₂O stopped' }] : [],
    egriler: [
      { f: (x) => sf6Hacim(x, 'yok'), renk: 'ok', ad: 'No N₂O', kesik: true, adYer: 0.3 },
      { f: (x, p) => sf6Hacim(x, p.mod), renk: 'crit', ad: 'Volume', goster: (p) => p.mod === 'n2o', adYer: 0.22 }
    ],
    dikey: (p) => [{ x: p.dk, ad: p.dk + ' min', renk: 'accent' }],
    yatay: () => [{ y: 1, ad: '1 mL', renk: 'muted' }],
    noktalar: (p) => [{ x: p.dk, y: sf6Hacim(p.dk, p.mod), renk: p.mod === 'n2o' ? 'crit' : 'ok'}],
    ek: (S, p, X, Y) => {
      const x1 = X(43.5), x2 = X(59.5), y1 = Y(3.08), y2 = Y(1.85);
      const k = Math.min((y2 - y1) / 190, (x2 - x1) / 225), cx = (x1 + x2) / 2 - 10 * k, cy = (y1 + y2) / 2;
      const V = sf6Hacim(p.dk, p.mod);
      let s = S.kutu(x1 - 4, y1 - 4, x2 - x1 + 8, y2 - y1 + 8, { dolgu: 'paper', renk: 'line', r: 8 });
      s += G(cx, cy, k, goz(S, { sade: true, ch: 5, pu: 12, kabarcik: V }));
      const yuk = p.mod === 'n2o' && p.dk > 3 && p.dk <= 30, dus = p.mod === 'n2o' && p.dk > 32;
      s += S.t((x1 + x2) / 2, y2 + 20, yuk ? 'IOP ↑' : (dus ? 'IOP ↓: risk of detachment' : 'IOP unchanged'), { a: 'middle', c: 'k b', renk: yuk || dus ? 'crit' : 'ok' });
      return s;
    },
    okuma: (p) => {
      const v = sf6Hacim(p.dk, p.mod).toFixed(1);
      if (p.mod === 'n2o') return `At ${p.dk} min, bubble volume ≈ ${v} mL (schematic). 70% inspired N₂O almost triples the volume of a 1 mL SF₆ bubble in 30 minutes and can double the pressure in a closed eye, because N₂O is 35 times more soluble in blood than nitrogen and enters the bubble rapidly. When N₂O is stopped, the N₂O–SF₆ mixture is reabsorbed; the fall in pressure can cause a new retinal detachment. [[K7 s. 1449]]`;
      if (p.mod === 'kes') return 'Stopping N₂O at least 15 minutes before air or SF₆ injection prevents the complications of gas expansion; N₂O is avoided until the bubble is absorbed (5 days for air, 10 days for SF₆). According to the authors, the simplest route is not to use N₂O at all. [[K7 s. 1443]][[K7 s. 1449]]';
      return 'If N₂O is not given, the SF₆ bubble doubles in 24 hours as nitrogen in inspired air enters faster than SF₆ passes into the blood; this slow expansion generally does not raise IOP unless a high volume of pure SF₆ is given. SF₆ can persist for up to 10 days. [[K7 s. 1449]]';
    }
  });

  /* ================= 5) Göz damlasının sistemik yolculuğu (SEKIL.sahne) ================= */
  const DAMLA = {
    fen: { baslik: 'Phenylephrine: dose in a single drop', metin: 'One drop (about 1/20 mL) of 10% phenylephrine contains about 5 mg; the IV dose in adults for acute hypotension is only 0.05–0.1 mg. Absorption through mucosa is at a rate between IV and subcutaneous injection; for this reason a solution of no more than 2.5% is used in children and the elderly (≈1.25 mg for 2.5% is calculated from these numbers). [[K7 s. 1443]][[K7 s. 1450]]' },
    eko: { baslik: 'Ecothiopate: plasma cholinesterase', metin: 'The irreversible cholinesterase inhibitor ecothiopate suppresses plasma cholinesterase through systemic absorption and prolongs the effect of suxamethonium (and mivacurium); paralysis does not usually exceed 20–30 minutes, and postoperative apnoea is unlikely. Inhibition lasts 3–7 weeks after the drops are stopped; bradycardia at induction is prevented with IV atropine/glycopyrronium bromide. [[K7 s. 1444]][[K7 s. 1450–1451]]' },
    tim: { baslik: 'Timolol: β-blockade', metin: 'The non-selective β-blocker timolol lowers IOP by reducing aqueous production; the topical drops often reduce heart rate and during general anaesthesia can rarely cause bradycardia refractory to atropine, hypotension and bronchospasm. Table 36-4 also lists asthma and congestive heart failure. [[K7 s. 1450–1451]]' },
    epi: { baslik: 'Adrenaline drops', metin: 'Adrenaline drops can cause hypertension, tachycardia and ventricular arrhythmias; halothane potentiates the arrhythmogenic effect. Placing adrenaline directly into the anterior chamber has not been associated with cardiovascular toxicity. [[K7 s. 1450–1451]]' }
  };
  function lakrimal(S, ox, oy, t) {
    const T = (x, y) => [ox + x, oy + y];
    const d = (pts) => D(pts.map((q) => T(q[0], q[1])));
    let s = '';
    // damlalık ve damla
    s += P(S, d([ [84, 0], [116, 0], [112, 30], [104, 46], [100, 52], [96, 46], [88, 30] ]) + 'Z', 'basic-soft', 'basic', 1.5);
    const u = (t % 2.2) / 2.2, dy = 58 + 118 * Math.min(1, u * 1.25);
    if (u < 0.8) s += P(S, `M${T(100, dy - 9)} C${T(106, dy - 1)} ${T(106, dy + 6)} ${T(100, dy + 6)} C${T(94, dy + 6)} ${T(94, dy - 1)} ${T(100, dy - 9)} Z`, 'basic-soft', 'basic', 1.3);
    s += S.t(ox + 122, oy + 28, '1 drop ≈ 1/20 mL', { c: 'k b' });
    // göz küresi (önden)
    s += S.daire(ox + 108, oy + 140, 46, { dolgu: 'paper', renk: 'muted', w: 1.6 });
    s += S.daire(ox + 108, oy + 140, 20, { dolgu: 'basic-soft', renk: 'basic', w: 1.5 }) + S.daire(ox + 108, oy + 140, 8, { dolgu: 'ink', renk: 'ink', w: 1 });
    // konjonktival kese
    s += P(S, `M${T(62, 154)} C${T(74, 202)} ${T(146, 202)} ${T(158, 154)} C${T(140, 186)} ${T(80, 186)} ${T(62, 154)} Z`, 'accent-soft', 'accent', 1.5);
    s += P(S, `M${T(80, 188)} q6 6 12 0 t12 0 M${T(112, 190)} q6 6 12 0 t12 0`, 'none', 'crit', 1.1, ';opacity:.8');
    // kanalikül, kese, nazolakrimal kanal
    s += boru(S, `M${T(150, 104)} C${T(162, 96)} ${T(184, 104)} ${T(198, 116)}`, 'accent', 6.5);
    s += boru(S, `M${T(154, 174)} C${T(168, 178)} ${T(186, 160)} ${T(198, 146)}`, 'accent', 6.5);
    s += S.kutu(ox + 196, oy + 100, 20, 62, { dolgu: 'accent-soft', renk: 'accent', r: 10 });
    s += boru(S, `M${T(206, 160)} C${T(206, 190)} ${T(210, 218)} ${T(214, 246)}`, 'accent', 9);
    s += S.t(ox + 206, oy + 92, 'Lacrimal sac', { a: 'middle', c: 'k m' });
    s += S.t(ox + 224, oy + 192, ['Nasolacrimal', 'canal'], { c: 'k m', lh: 15 });
    s += S.t(ox + 96, oy + 210, ['Conjunctival', 'sac'], { c: 'k m', lh: 15 });
    // burun mukozası ve kılcallar
    s += P(S, `M${T(150, 250)} C${T(180, 240)} ${T(210, 258)} ${T(240, 248)} C${T(262, 242)} ${T(284, 252)} ${T(298, 248)} L${T(298, 288)} C${T(270, 296)} ${T(200, 290)} ${T(150, 292)} Z`, 'crit-soft', 'crit', 1.3);
    s += P(S, `M${T(166, 268)} q8 -10 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0`, 'none', 'crit', 1.2, ';opacity:.7');
    s += S.t(ox + 236, oy + 282, 'Nasal mucosa', { a: 'middle', c: 'k b' });
    // sistemik ven
    s += S.ok([ T(152, 276), T(100, 292), T(14, 300) ], { renk: 'basic', w: 4 });
    s += boru(S, `M${T(80, 194)} C${T(64, 220)} ${T(48, 262)} ${T(40, 296)}`, 'crit', 5);
    s += S.t(ox + 14, oy + 318, 'Systemic circulation (rate between IV and SC)', { c: 'k b', renk: 'basic' });
    // ilaç parçacıkları
    s += S.akis([ [100, 182], [130, 178], [154, 174], [168, 176], [196, 148], [206, 152], [206, 164], [208, 200], [214, 244], [200, 270], [152, 276], [100, 292], [14, 300] ].map((q) => T(q[0], q[1])), t, { renk: 'clin', n: 6, hiz: 0.12, r: 3.6 });
    s += S.akis([ [88, 188], [70, 206], [54, 246], [42, 290], [14, 300] ].map((q) => T(q[0], q[1])), t, { renk: 'clin', n: 3, hiz: 0.16, r: 3.6 });
    return s;
  }
  function damlaSag(S, ox, oy, ilac, t) {
    const T = (x, y) => [ox + x, oy + y];
    let s = S.t(ox + 8, oy + 18, DAMLA[ilac].baslik, { c: 'b' });
    if (ilac === 'fen') {
      const X = (mg) => ox + 20 + (Math.log10(mg) + 2) / 3 * 280;
      const bar = (y, ust, son, renk, yazi, ic, ara) => {
        let b = S.t(ox + 20, oy + y - 7, ust, { c: 'k' });
        b += S.kutu(X(0.01), oy + y, son - X(0.01), 18, { dolgu: renk + '-soft', renk, r: 3, w: 1.2 });
        if (ara) b += S.kutu(ara, oy + y, son - ara, 18, { dolgu: renk, renk, r: 3, w: 1.2 });
        b += ic ? S.t(son - 6, oy + y + 14, yazi, { a: 'end', c: 'k b' }) : S.t(son + 6, oy + y + 14, yazi, { c: 'k b' });
        return b;
      };
      s += bar(56, 'IV bolus (adult hypotension)', X(0.1), 'basic', '0.05–0.1 mg', false, X(0.05));
      s += bar(108, '2.5% drop (upper limit for children and older adults)', X(1.25), 'warn', '≈1.25 mg (calculated)', true);
      s += bar(160, '10% drops', X(5), 'crit', '≈5 mg', true);
      s += S.cizgi([ [X(0.01), oy + 196], [X(10), oy + 196] ], { renk: 'muted', w: 1.4 });
      [0.01, 0.1, 1, 10].forEach((m) => { s += S.cizgi([ [X(m), oy + 192], [X(m), oy + 200] ], { renk: 'muted', w: 1.2 }) + S.t(X(m), oy + 214, String(m), { a: 'middle', c: 'k m' }); });
      s += S.t(ox + 160, oy + 232, 'mg (logarithmic scale)', { a: 'middle', c: 'k m' });
      s += S.ok([ [X(0.1), oy + 254], [X(5), oy + 254] ], { renk: 'crit', w: 2, cift: true }) + S.t((X(0.1) + X(5)) / 2, oy + 247, '50–100-fold (calculated)', { a: 'middle', c: 'k b', renk: 'crit' });
      s += S.t(ox + 20, oy + 284, 'Systemic: HTN · tachycardia · dysrhythmia', { c: 'k b', renk: 'crit' });
      s += S.t(ox + 20, oy + 302, 'Table 36-4', { c: 'k m' });
    } else if (ilac === 'eko') {
      // enzim ve bağlı inhibitör
      s += P(S, `M${T(90, 90)} L${T(118, 72)} A32 32 0 1 0 ${T(118, 108)} Z`, 'basic-soft', 'basic', 1.6);
      s += P(S, `M${T(102, 90)} L${T(114, 80)} L${T(126, 90)} L${T(114, 100)} Z`, 'clin', 'clin', 1.2);
      s += S.t(ox + 82, oy + 140, 'Plasma cholinesterase blocked', { a: 'middle', c: 'k b', renk: 'crit' });
      for (let k = 0; k < 3; k++) {
        const u = ((t * 0.25) + k / 3) % 1, x = ox + 300 - u * 150, y = oy + 64 + k * 20;
        s += S.cizgi([ [x - 6, y], [x + 6, y] ], { renk: 'warn', w: 2 }) + S.daire(x - 7, y, 4, { dolgu: 'warn', renk: 'paper', w: 1 }) + S.daire(x + 7, y, 4, { dolgu: 'warn', renk: 'paper', w: 1 });
      }
      s += S.t(ox + 306, oy + 48, 'Suxamethonium', { a: 'end', c: 'k', renk: 'warn' });
      const X = (w) => ox + 20 + w * 35;
      s += S.t(ox + 20, oy + 168, 'Drops stopped → inhibition for 3–7 weeks', { c: 'k b' });
      s += S.kutu(X(0), oy + 176, X(3) - X(0), 16, { dolgu: 'crit', renk: 'crit', r: 2, w: 1 });
      for (let k = 0; k < 8; k++) s += `<rect x="${(X(3 + k * 0.5)).toFixed(1)}" y="${oy + 176}" width="${(17.5).toFixed(1)}" height="16" style="fill:${S.renk('crit')};opacity:${(0.85 - k * 0.1).toFixed(2)}"/>`;
      s += S.cizgi([ [X(0), oy + 198], [X(8), oy + 198] ], { renk: 'muted', w: 1.4 });
      for (let w = 0; w <= 8; w++) s += S.cizgi([ [X(w), oy + 194], [X(w), oy + 202] ], { renk: 'muted', w: 1 }) + S.t(X(w), oy + 216, String(w), { a: 'middle', c: 'k m' });
      s += S.t(X(8), oy + 232, 'week', { a: 'end', c: 'k m' });
      s += S.t(ox + 20, oy + 258, ['Paralysis prolonged: usually ≤20–30 min', 'Postoperative apnoea unlikely', 'Bradycardia → IV atropine/glycopyrronium bromide'], { c: 'k', lh: 19 });
    } else if (ilac === 'tim') {
      s += S.t(ox + 8, oy + 42, 'Aqueous production ↓ → IOP ↓ (glaucoma)', { c: 'k' });
      s += S.kutu(ox + 8, oy + 56, 300, 72, { dolgu: 'paper', renk: 'line', r: 6 });
      s += S.t(ox + 16, oy + 76, 'ECG: heart rate often ↓', { c: 'k b', renk: 'crit' });
      s += ekg(S, ox + 14, ox + 302, oy + 116, 108, t, { a: 0.9, renk: 'ok' });
      const sp = 0.5 + 0.5 * Math.sin(t * 1.6), w = 15 - 7 * sp;
      const br = `M${T(150, 146)} L${T(150, 186)} C${T(150, 200)} ${T(130, 214)} ${T(106, 246)} M${T(150, 186)} C${T(150, 200)} ${T(170, 214)} ${T(194, 246)}`;
      s += P(S, br, 'none', 'muted', 24) + P(S, br, 'none', 'paper', w);
      [ [150, 160], [150, 176], [126, 222], [174, 222] ].forEach((q) => { s += S.cizgi([ T(q[0] - 12, q[1]), T(q[0] + 12, q[1]) ], { renk: 'crit', w: 2.4, soluk: sp < 0.3 }); });
      s += S.t(ox + 214, oy + 196, 'Bronchospasm', { c: 'k b', renk: 'crit' });
      s += S.t(ox + 8, oy + 280, ['Rarely under GA: refractory to atropine', 'bradycardia · hypotension'], { c: 'k b', renk: 'crit', lh: 18 });
    } else {
      s += S.kutu(ox + 8, oy + 34, 300, 94, { dolgu: 'paper', renk: 'line', r: 6 });
      s += S.t(ox + 16, oy + 54, 'Drops: tachycardia, ventricular arrhythmia', { c: 'k b', renk: 'crit' });
      s += ekg(S, ox + 14, ox + 302, oy + 112, 46, t, { a: 0.9, renk: 'ok', ves: 5 });
      s += S.t(ox + 8, oy + 150, 'Halothane potentiates arrhythmogenic effect', { c: 'k' });
      s += S.kutu(ox + 8, oy + 170, 300, 60, { dolgu: 'ok-soft', renk: 'ok' });
      s += S.t(ox + 158, oy + 194, ['Direct placement in anterior chamber:', 'no cardiovascular toxicity'], { a: 'middle', c: 'k b', lh: 19 });
      s += S.t(ox + 8, oy + 266, ['Table 36-4: HTN, bradycardia,', 'tachycardia, headache'], { c: 'k', lh: 18 });
    }
    return s;
  }
  VIZ.kl15a_damla_emilim = (el) => SEKIL.sahne(el, {
    baslik: 'Systemic absorption pathway of an eye drop and its consequences',
    vb: [640, 330], vbDar: [380, 668], hareket: true,
    secenek: {
      id: 'ilac', ad: 'Ophthalmic drug',
      liste: [
        { d: 'fen', ad: 'Phenylephrine' },
        { d: 'eko', ad: 'Ecothiopate' },
        { d: 'tim', ad: 'Timolol' },
        { d: 'epi', ad: 'Adrenaline' }
      ]
    },
    ciz: (S, t, p) => S.dar
      ? lakrimal(S, 36, 4, t) + damlaSag(S, 30, 342, p.ilac, t)
      : lakrimal(S, 2, 4, t) + damlaSag(S, 318, 4, p.ilac, t),
    metin: (p) => DAMLA[p.ilac].metin
  });

  /* ================= 6) Oral RAE tüpü ve kıvrılma (SEKIL.sahne) ================= */
  function tupSahne(S, ox, oy, k, p, t) {
    const T = (x, y) => [ox + x * k, oy + y * k];
    const g = (pts) => D(pts.map((q) => T(q[0], q[1])));
    const rae = p.tup === 'rae', b = rae ? 0 : p.bas;
    let s = '';
    // cerrahi alan ve diş düzeyi
    const a1 = T(16, 16), a2 = T(206, 140);
    s += `<rect x="${a1[0].toFixed(1)}" y="${a1[1].toFixed(1)}" width="${(a2[0] - a1[0]).toFixed(1)}" height="${(a2[1] - a1[1]).toFixed(1)}" rx="10" style="fill:${S.renk('warn-soft')};opacity:.55;stroke:${S.renk('warn')};stroke-dasharray:6 5"/>`;
    s += S.t(a1[0] + 10, a2[1] - 26, 'Surgical field (eye)', { c: 'k b', renk: 'warn' });
    s += S.t(a1[0] + 10, a2[1] - 9, 'sterile drape', { c: 'k m' });
    s += S.cizgi([ T(16, 150), T(414, 150) ], { renk: 'muted', w: 1.4, kesik: true });
    s += S.t(T(20, 150)[0], T(20, 150)[1] + 18, 'Tooth level', { c: 'k m' });
    s += S.t(T(414, 40)[0], T(414, 40)[1], 'Caudal: chin, chest →', { a: 'end', c: 'k m' });
    // ağız içi / trakeal bölüm
    const ic = `M${T(230, 150)} C${T(230, 215)} ${T(270, 270)} ${T(346, 290)}`;
    s += boru(S, ic, 'clin', 12 * k);
    const kf = T(312, 282);
    s += `<ellipse cx="${kf[0].toFixed(1)}" cy="${kf[1].toFixed(1)}" rx="${(22 * k).toFixed(1)}" ry="${(11 * k).toFixed(1)}" transform="rotate(20 ${kf[0].toFixed(1)} ${kf[1].toFixed(1)})" style="fill:${S.renk('accent-soft')};opacity:.75;stroke:${S.renk('accent')};stroke-width:1.4"/>`;
    s += S.t(kf[0], kf[1] + 30 * k + 6, 'Cuff', { a: 'middle', c: 'k m' });
    s += P(S, g([ [346, 284], [356, 293], [344, 296] ]) + 'Z', 'clin', 'clin', 1);
    // pilot balon hattı
    s += P(S, `M${T(300, 278)} C${T(270, 230)} ${T(256, 180)} ${T(262, 120)} L${T(266, 92)}`, 'none', 'accent', 1.2);
    const pb = T(266, 84);
    s += `<ellipse cx="${pb[0].toFixed(1)}" cy="${pb[1].toFixed(1)}" rx="${(6 * k).toFixed(1)}" ry="${(10 * k).toFixed(1)}" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.3"/>`;
    // ağız dışı bölüm
    let akisYol;
    if (rae) {
      const ex = `M${T(230, 150)} Q${T(231, 138)} ${T(244, 138)} L${T(388, 138)}`;
      s += boru(S, ex, 'clin', 12 * k);
      s += S.kutu(T(388, 131)[0], T(388, 131)[1], 16 * k, 14 * k, { dolgu: 'muted', renk: 'muted', r: 2 });
      s += P(S, `M${T(404, 138)} C${T(414, 140)} ${T(418, 150)} ${T(420, 168)}`, 'none', 'muted', 10 * k, ';stroke-dasharray:2 3');
      s += S.daire(T(232, 142)[0], T(232, 142)[1], 9 * k, { dolgu: 'none', renk: 'ok', w: 2 });
      s += S.t(T(250, 124)[0], T(250, 124)[1], 'Preformed 90° bend', { c: 'k b', renk: 'ok' });
      akisYol = [ [400, 138], [244, 138], [231, 142], [230, 160], [236, 210], [270, 262], [346, 290] ];
    } else {
      const K = [226, 100], a = b * 7 * Math.PI / 180, E0 = [-12, -52];
      const E = [K[0] + E0[0] * Math.cos(a) - E0[1] * Math.sin(a), K[1] + E0[0] * Math.sin(a) + E0[1] * Math.cos(a)];
      s += P(S, `M${T(E[0], E[1])} C${T(E[0] - 40, E[1] - 36)} ${T(120, 8)} ${T(24, 12)}`, 'none', 'muted', 10 * k, ';stroke-dasharray:2 3');
      const ex = g([ [230, 150], K, E ]);
      s += P(S, ex, 'none', 'clin', 12 * k) + P(S, ex, 'none', 'paper', Math.max(1, (7 - 6 * b / 10)) * k);
      const Ek = T(E[0], E[1]);
      s += S.daire(Ek[0], Ek[1], 7 * k, { dolgu: 'muted', renk: 'muted' });
      if (b > 0) {
        s += S.ok([ T(150, 40 + 4 * (10 - b)), T(K[0] - 12, K[1] - 12) ], { renk: 'crit', w: 1.5 + b * 0.25 });
        s += S.t(T(150, 40 + 4 * (10 - b))[0] - 4, T(150, 40 + 4 * (10 - b))[1] - 6, 'Drape / surgeon’s hand', { a: 'end', c: 'k b', renk: 'crit' });
      }
      if (b >= 4) { const kk = T(K[0], K[1]); s += S.daire(kk[0], kk[1], (4 + b * 0.8) * k, { dolgu: 'none', renk: 'crit', w: 2 }) + S.t(kk[0] + 14 * k, kk[1] + 5, 'Kinking', { c: 'k b', renk: 'crit' }); }
      akisYol = [ E, K, [230, 150], [232, 200], [250, 245], [290, 275], [346, 290] ];
    }
    const hiz = rae ? 0.32 : 0.32 * Math.max(0.04, 1 - b / 10.5);
    s += S.akis(akisYol.map((q) => T(q[0], q[1])), t, { renk: 'accent', n: 5, hiz, r: 3 });
    return s;
  }
  function monitor(S, x, y, w, p, t) {
    const rae = p.tup === 'rae', q = rae ? 0 : Math.max(0, (p.bas - 3) / 7);
    let s = S.kutu(x, y, w, 190, { dolgu: 'paper', renk: 'muted', r: 10, w: 2 });
    s += S.t(x + 12, y + 22, 'ECG', { c: 'k b', renk: 'ok' }) + ekg(S, x + 12, x + w - 12, y + 56, 52, t, { a: 0.9, renk: 'ok' });
    s += S.t(x + 12, y + 82, 'SpO₂', { c: 'k b', renk: 'basic' }) + pletis(S, x + 12, x + w - 12, y + 114, 24, t);
    s += S.t(x + 12, y + 140, 'Capnogram', { c: 'k b', renk: 'warn' }) + kapno(S, x + 12, x + w - 12, y + 178, 30, t, q);
    return s;
  }
  VIZ.kl15a_ga_akis = (el) => SEKIL.sahne(el, {
    baslik: 'Oral RAE tube: right angle at tooth level and the risk of kinking',
    vb: [640, 320], vbDar: [380, 600], hareket: true,
    secenek: { id: 'tup', ad: 'Tube', liste: [{ d: 'rae', ad: 'Oral RAE tube' }, { d: 'std', ad: 'Standard (straight) tube' }] },
    param: [{ id: 'bas', ad: 'Pressure from surgical field (relative)', min: 0, max: 10, adim: 1, deger: 6 }],
    ciz: (S, t, p) => {
      const dar = S.dar, rae = p.tup === 'rae', tik = !rae && p.bas >= 4;
      let s = dar ? tupSahne(S, 4, 4, 0.88, p, t) : tupSahne(S, 2, 2, 1, p, t);
      const mx = dar ? 20 : 434, my = dar ? 300 : 30, mw = dar ? 340 : 196;
      s += monitor(S, mx, my, mw, p, t);
      const rz = rae ? ['Tube away from field: flow unobstructed', 'ok-soft', 'ok'] : (tik ? ['Kinking → obstruction', 'crit-soft', 'crit'] : ['Tube in surgical field', 'warn-soft', 'warn']);
      s += S.rozet(mx + mw / 2, my + 212, rz[0], { dolgu: rz[1], renk: rz[2] });
      s += S.t(mx + mw / 2, my + 244, ['Anaesthetist away from airway:', 'Monitor SpO₂, capnography and ECG closely'], { a: 'middle', c: 'k', lh: 17 });
      return s;
    },
    metin: (p) => p.tup === 'rae'
      ? 'The preformed right-angle bend of the oral RAE (Ring-Adair-Elwyn) tube at tooth level carries the tube out of the mouth away from the surgical field towards the chin, minimising the risk of kinking and obstruction. The ECG is also closely monitored because of oculocardiac reflex arrhythmias. [[K7 s. 1452–1453]]'
      : 'In eye surgery the anaesthetist is away from the airway; because the surgeon works close to the airway, tube kinking, circuit disconnection and inadvertent extubation are more likely. Pulse oximetry and capnography are therefore monitored especially closely. [[K7 s. 1452]]'
  });
})();
