(function () {
  'use strict';
  const VIZ = window.VIZ;
  const r1 = (v) => Math.round(v * 10) / 10;
  // Serbest yol: d dizgesi, renk adları kitten.
  const yol = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'ink')};stroke-width:${o.w || 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const dik = (S, x, y, w, h, o = {}) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${o.r ?? 3}" style="fill:${S.renk(o.dolgu || 'paper')};stroke:${S.renk(o.renk || 'line')};stroke-width:${o.w || 1.4};opacity:${o.op ?? 1}${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const isaret = (S, x, y, ok, r = 11) => S.daire(x, y, r, { dolgu: ok ? 'ok-soft' : 'crit-soft', renk: ok ? 'ok' : 'crit', w: 1.5 }) +
    (ok ? yol(S, `M${r1(x - r * 0.45)} ${y}l${r1(r * 0.32)} ${r1(r * 0.38)}l${r1(r * 0.6)} ${r1(-r * 0.72)}`, { renk: 'ok', w: 2.2 })
      : yol(S, `M${r1(x - r * 0.4)} ${r1(y - r * 0.4)}l${r1(r * 0.8)} ${r1(r * 0.8)}M${r1(x + r * 0.4)} ${r1(y - r * 0.4)}l${r1(-r * 0.8)} ${r1(r * 0.8)}`, { renk: 'crit', w: 2.2 }));

  // Kâğıt belge: kıvrık köşe, yazı satırları, imza, isteğe bağlı mühür.
  function belge(S, x, y, w, h, o = {}) {
    const k = Math.min(14, w * 0.22), op = o.op ?? 1, rk = o.renk || 'line';
    let s = yol(S, `M${x} ${y}H${r1(x + w - k)}L${x + w} ${r1(y + k)}V${y + h}H${x}Z`, { dolgu: o.dolgu || 'paper', renk: rk, w: o.kalin ? 2.4 : 1.5, op, kesik: o.kesik });
    s += yol(S, `M${r1(x + w - k)} ${y}V${r1(y + k)}H${x + w}`, { renk: rk, w: 1.2, op });
    const n = o.satir ?? 4;
    for (let i = 0; i < n; i++) {
      const yy = y + h * 0.28 + i * h * 0.12;
      s += yol(S, `M${x + 7} ${r1(yy)}H${r1(x + w - (i === n - 1 ? w * 0.45 : 8))}`, { renk: 'muted', w: 1.2, op: op * 0.5 });
    }
    if (o.imza !== false) s += yol(S, `M${x + 7} ${r1(y + h - 10)}q4 -7 8 0t8 0t8 -2`, { renk: 'ink', w: 1.3, op });
    if (o.muhur) {
      const mx = x + w - 15, my = y + h - 15;
      s += `<g style="opacity:${op}">${S.daire(mx, my, 9, { dolgu: 'warn-soft', renk: 'warn', w: 1.4 })}${S.daire(mx, my, 5, { dolgu: 'none', renk: 'warn', w: 1 })}</g>`;
    }
    return s;
  }

  /* ---------- 1) Vekil: belgeler ve yasal karar verici sırası ---------- */
  const BASAMAK = [
    { ad: 'Court-appointed guardian', n: 1 },
    { ad: 'Agent under power of attorney', n: 1 },
    { ad: 'Spouse / legal partner', n: 1 },
    { ad: 'Children', kural: 'if all agree', n: 3 },
    { ad: 'Parents', kural: 'if both agree', n: 2 },
    { ad: 'Siblings', kural: 'if all agree', n: 3 }
  ];
  const BELGE = [ [ 'Living', 'advance directive' ], [ 'DNAR', '' ], [ 'Health', 'power of attorney' ], [ 'Court', 'order' ] ];
  // belge durumu: 2 vurgulu, 1 kayıtta, 0 yok
  const VEKIL = {
    dpoa: { etkin: 1, belge: [1, 1, 2, 0], metin: 'If the patient appointed a person by durable power of attorney for health care while able to decide, this agent takes precedence over other decision-makers, including family members, except a court-appointed guardian. Before taking the patient to the operating theatre, verify the directive and the agent\'s identity in the record. [[K8 C1 s. 282]]' },
    es: { etkin: 2, belge: [1, 1, 0, 0], metin: 'If there is no appointed agent, physicians turn to family members. In many states the statutory order starts with the spouse or a legally recognised partner. The order depends on local law; the anaesthetist must know the rules where they work. [[K8 C1 s. 282]]' },
    cocuk: { etkin: 3, belge: [1, 1, 0, 0], metin: 'If there is no spouse, authority passes to the children, but only if they all agree. Both parents must agree if they are the decision-makers. If siblings are the decision-makers, all must agree. [[K8 C1 s. 282]]' },
    ekt: { etkin: -1, belge: [1, 1, 1, 2], metin: 'For interventions with strong cultural meaning, that restrict liberties such as reproduction, or that have been misused historically (such as sterilisation and electroconvulsive therapy), the decision is made by court review even when an agent exists. Make sure the appropriate court order has been obtained before the procedure. [[K8 C1 s. 282]]' }
  };

  VIZ.kl41b_vekil = (el) => SEKIL.sahne(el, {
    baslik: 'Documents and the legal order of priority among surrogate decision-makers',
    vb: [640, 330], vbDar: [360, 590], hareket: true, sure: 6,
    secenek: { id: 'd', ad: 'Situation', liste: [
      { d: 'dpoa', ad: 'Power of attorney present' }, { d: 'es', ad: 'No agent · spouse present' },
      { d: 'cocuk', ad: 'No spouse · children' }, { d: 'ekt', ad: 'ECT / sterilisation' }] },
    ciz(S, t, p) {
      const D = VEKIL[p.d], dar = S.dar;
      let s = '';
      // Belgeler
      s += S.t(dar ? 14 : 24, dar ? 20 : 22, 'Documents on record', { c: 'b k m' });
      const bw = dar ? 52 : 60, bh = dar ? 64 : 76;
      const bpos = (i) => (dar ? [22 + i * 86, 32] : [30 + (i % 2) * 100, i < 2 ? 36 : 166]);
      BELGE.forEach((ad, i) => {
        const [x, y] = bpos(i), d = D.belge[i];
        s += belge(S, x, y, bw, bh, { op: d === 0 ? 0.3 : 1, kesik: d === 0, renk: d === 2 ? (i === 3 ? 'warn' : 'accent') : 'line',
          dolgu: d === 2 ? (i === 3 ? 'warn-soft' : 'accent-soft') : 'paper', kalin: d === 2, muhur: i === 3 });
        s += S.t(x + bw / 2, y + bh + 18, ad.filter(Boolean), { a: 'middle', c: d === 2 ? 'b k' : 'k m', lh: 15 });
        if (d === 0) s += isaret(S, x + bw - 2, y + 4, false, 9);
      });
      // Onam hedefi
      const onam = dar ? [180, 566] : [105, 306];
      s += S.rozet(onam[0], onam[1], 'Consent to the procedure', { w: 104, dolgu: D.etkin < 0 ? 'warn-soft' : 'accent-soft', renk: D.etkin < 0 ? 'warn' : 'accent' });
      // Basamaklar
      const st = (i) => (dar ? { x: 20 + i * 12, y: 150 + i * 58, w: 320 - i * 12, h: 48 } : { x: 290 + i * 18, y: 22 + i * 49, w: 330 - i * 18, h: 42 });
      BASAMAK.forEach((b, i) => {
        const g = st(i), etkin = i === D.etkin, ust = D.etkin >= 0 && i < D.etkin, alt = D.etkin < 0 || i > D.etkin;
        const op = alt ? 0.35 : 1;
        s += dik(S, g.x, g.y, g.w, g.h, { r: 6, dolgu: etkin ? 'accent-soft' : 'paper', renk: etkin ? 'accent' : 'line', w: etkin ? 2.4 : 1.4, op, kesik: ust || i === 0 && D.etkin !== 0 });
        const ly = b.kural ? g.y + (dar ? 21 : 18) : g.y + g.h / 2 + 5;
        s += `<g style="opacity:${op}">` + S.t(g.x + 10, ly, b.ad, { c: etkin ? 'b' : 'b m' });
        if (b.kural) s += S.t(g.x + 10, g.y + (dar ? 40 : 35), b.kural, { c: 'k', renk: etkin ? 'accent' : 'muted' });
        for (let j = 0; j < b.n; j++) {
          const cx = g.x + g.w - 18 - j * 22, cy = g.y + g.h / 2;
          const onay = etkin && (b.n === 1 || t > 0.9 * (j + 1));
          s += onay ? isaret(S, cx, cy, true, 8) : S.daire(cx, cy, 8, { dolgu: etkin ? 'paper' : 'line', renk: etkin ? 'accent' : 'muted', w: 1.3 });
        }
        s += '</g>';
        if (ust) s += S.t(g.x + g.w - (b.n * 22) - 14, g.y + g.h / 2 + 5, 'none', { a: 'end', c: 'k m' });
      });
      if (D.etkin < 0) {
        const g = st(2);
        s += S.rozet(dar ? 180 : 455, dar ? g.y + 24 + 58 : g.y + 44, 'Agent\'s consent is not enough', { w: 176, dolgu: 'crit-soft', renk: 'crit' });
      }
      // Yetki akışı: etkin basamaktan (ya da mahkeme kararından) onama
      let yolu;
      if (D.etkin >= 0) {
        const g = st(D.etkin), ym = g.y + g.h / 2;
        yolu = dar ? [ [g.x, ym], [10, ym], [10, onam[1]], [128, onam[1]] ] : [ [g.x, ym], [262, ym], [262, onam[1]], [157, onam[1]] ];
      } else {
        const [x, y] = bpos(3);
        yolu = dar ? [ [x + bw, y + bh / 2], [352, y + bh / 2], [352, onam[1]], [232, onam[1]] ] : [ [x + bw, y + bh / 2], [262, y + bh / 2], [262, onam[1]], [157, onam[1]] ];
      }
      const rk = D.etkin < 0 ? 'warn' : 'accent';
      s += S.ok(yolu, { renk: rk, w: 2.2, kesik: true }) + S.akis(yolu, t, { renk: rk, n: 4, hiz: 0.35, r: 4 });
      return s;
    },
    metin: (p) => VEKIL[p.d].metin
  });

  /* ---------- 2) DNAR: dört girişim, kayıt ve ekip, ≈%25 sağkalım ---------- */
  function tup(S, cx, cy, op) {
    const p0 = [cx - 42, cy - 30], p1 = [cx - 36, cy + 42], p2 = [cx + 44, cy + 34];
    const q = (u) => [0, 1].map((k) => (1 - u) * (1 - u) * p0[k] + 2 * (1 - u) * u * p1[k] + u * u * p2[k]);
    const d = `M${p0[0]} ${p0[1]}Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}`;
    let s = yol(S, d, { renk: 'muted', w: 11, op }) + yol(S, d, { renk: 'paper', w: 7, op });
    const c = q(0.8), c2 = q(0.84), aci = Math.atan2(c2[1] - c[1], c2[0] - c[0]) * 180 / Math.PI;
    s += `<ellipse cx="${r1(c[0])}" cy="${r1(c[1])}" rx="14" ry="10" transform="rotate(${r1(aci)} ${r1(c[0])} ${r1(c[1])})" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.3;opacity:${op}"/>`;
    s += yol(S, `M${p2[0] - 2} ${p2[1] - 6}L${p2[0] + 3} ${p2[1] + 5}`, { renk: 'muted', w: 2, op });
    s += dik(S, cx - 50, cy - 48, 16, 18, { dolgu: 'basic-soft', renk: 'basic', op });
    const pl = q(0.32);
    s += yol(S, `M${r1(pl[0])} ${r1(pl[1])}C${r1(pl[0] + 24)} ${r1(pl[1] - 8)} ${cx + 6} ${cy - 26} ${cx + 18} ${cy - 36}`, { renk: 'muted', w: 1.2, op });
    s += `<ellipse cx="${cx + 23}" cy="${cy - 42}" rx="6" ry="8" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.2;opacity:${op}"/>`;
    return s;
  }
  function siringa(S, cx, cy, op, t, akar) {
    let s = dik(S, cx - 60, cy - 12, 5, 24, { dolgu: 'line', renk: 'muted', op, r: 1 });
    s += yol(S, `M${cx - 56} ${cy}H${cx - 16}`, { renk: 'muted', w: 4, op });
    s += dik(S, cx - 40, cy - 18, 4, 36, { dolgu: 'line', renk: 'muted', op, r: 1 });
    s += dik(S, cx - 36, cy - 11, 68, 22, { dolgu: 'paper', renk: 'muted', op, r: 3 });
    s += dik(S, cx - 12, cy - 9.5, 43, 19, { dolgu: 'clin-soft', renk: 'none', op, r: 2 });
    s += dik(S, cx - 18, cy - 10, 6, 20, { dolgu: 'ink', renk: 'ink', op: op * 0.7, r: 1 });
    for (let i = 0; i < 8; i++) s += yol(S, `M${cx - 28 + i * 7.5} ${cy - 11}v${i % 2 ? 4 : 7}`, { renk: 'muted', w: 1, op });
    s += yol(S, `M${cx + 32} ${cy - 6}L${cx + 40} ${cy - 3}V${cy + 3}L${cx + 32} ${cy + 6}Z`, { dolgu: 'line', renk: 'muted', w: 1.2, op });
    s += yol(S, `M${cx + 40} ${cy}H${cx + 64}`, { renk: 'muted', w: 1.3, op });
    // ampul
    s += yol(S, `M${cx - 12} ${cy + 46}V${cy + 30}q0 -5 5 -7v-5h8v5q5 2 5 7V${cy + 46}Z`, { dolgu: 'clin-soft', renk: 'clin', w: 1.3, op });
    if (akar) { const u = (t * 0.8) % 1; s += S.daire(cx + 66, cy + 4 + u * 16, 2.6, { dolgu: 'clin', renk: 'clin', w: 1 }); }
    return s;
  }
  function pedler(S, cx, cy, op, t, akar) {
    const ped = (x, y, a) => `<g transform="rotate(${a} ${x + 17} ${y + 24})">${dik(S, x, y, 34, 48, { r: 8, dolgu: 'paper', renk: 'muted', op })}${dik(S, x + 5, y + 6, 24, 34, { r: 5, dolgu: 'warn-soft', renk: 'warn', w: 1, op })}</g>`;
    let s = yol(S, `M${cx - 33} ${cy + 14}C${cx - 30} ${cy + 34} ${cx - 8} ${cy + 30} ${cx - 3} ${cy + 40}`, { renk: 'muted', w: 2, op });
    s += yol(S, `M${cx + 31} ${cy + 22}C${cx + 28} ${cy + 38} ${cx + 8} ${cy + 30} ${cx + 3} ${cy + 40}`, { renk: 'muted', w: 2, op });
    s += ped(cx - 54, cy - 38, -12) + ped(cx + 10, cy - 30, 10);
    s += dik(S, cx - 9, cy + 38, 18, 13, { dolgu: 'line', renk: 'muted', op, r: 2 });
    if (akar && (t % 1.6) < 0.35) s += yol(S, `M${cx - 14} ${cy - 30}l8 9l-6 3l9 10`, { renk: 'accent', w: 2.4 });
    return s;
  }
  function gogus(S, cx, cy, op, t, akar) {
    const dz = akar ? Math.max(0, Math.sin(t * Math.PI * 3.6)) * 7 : 0;
    // Sırtüstü göğüs kafesinin sagittal kesiti: önde sternum, arkada omurlar, arada kalp.
    let s = yol(S, `M${cx - 60} ${cy + 6}C${cx - 56} ${cy - 22 + dz} ${cx + 48} ${cy - 30 + dz} ${cx + 60} ${cy - 2}L${cx + 60} ${cy + 28}C${cx + 38} ${cy + 38} ${cx - 38} ${cy + 38} ${cx - 60} ${cy + 28}Z`,
      { dolgu: 'basic-soft', renk: 'basic', w: 1.4, op: op * 0.9 });
    s += yol(S, `M${cx - 34} ${cy - 18 + dz}C${cx - 12} ${cy - 26 + dz} ${cx + 14} ${cy - 27 + dz} ${cx + 34} ${cy - 21 + dz}`, { renk: 'muted', w: 6, op });
    for (let i = 0; i < 6; i++) s += dik(S, cx - 50 + i * 17, cy + 20, 14, 12, { r: 3, dolgu: 'paper', renk: 'muted', op });
    const k = 1 - dz / 30;
    s += `<g transform="translate(${cx + 2} ${r1(cy + 4 + dz / 2)}) scale(1 ${r1(k * 100) / 100})">` +
      yol(S, 'M-22 -4C-22 -18 -6 -18 0 -9C6 -18 22 -18 22 -4C22 8 8 13 0 17C-8 13 -22 8 -22 -4Z', { dolgu: 'crit-soft', renk: 'crit', w: 1.3, op }) + '</g>';
    s += yol(S, `M${cx - 66} ${cy + 42}H${cx + 66}`, { renk: 'muted', w: 3, op });
    s += S.ok([ [cx + 2, cy - 64], [cx + 2, cy - 32 + dz] ], { renk: akar ? 'accent' : 'muted', w: 2.6, soluk: op < 1 });
    return s;
  }
  const GIRISIM = [ ['Intubation', tup], ['Vasoactive drug', siringa], ['Direct current (DC) shock', pedler], ['Chest compressions', gogus] ];
  const PLAN = {
    tum: { ad: 'Accepts all', k: [1, 1, 1, 1], metin: 'The patient can weigh the benefits and risks alongside the roughly 25% chance of sustained survival after an arrest in the operating theatre, and accept all four interventions. Contrary to what about 60% of anaesthetists believe, this is not an automatic suspension but a documented reconsideration. [[K8 C1 s. 282]]' },
    kismi: { ad: 'Some', k: [1, 1, 0, 0], metin: 'The book lists four interventions (intubation, vasoactive drugs, DC shocks, chest compressions); which are accepted depends on the agreement reached with the patient. The distribution in the diagram is only an example. The boundary between routine anaesthetic care and "resuscitation" is clarified with the patient; accepted interventions are written down one by one and shared with the team. [[K8 C1 s. 282–283]]' },
    hic: { ad: 'None', k: [0, 0, 0, 0], metin: 'If the patient accepts no intervention, this decision is documented; advance directives are legally and ethically binding. DNAR does not mean "not caring" for the patient or avoiding monitoring expected to be beneficial. The agreement is shared with the team; a member with a serious conscientious objection may withdraw from the team. [[K8 C1 s. 283]]' }
  };

  VIZ.kl41b_dnar = (el) => SEKIL.sahne(el, {
    baslik: 'Perioperative resuscitation interventions, record and survival',
    vb: [640, 400], vbDar: [360, 736], hareket: true, sure: 12,
    secenek: { id: 'p', ad: 'Agreement reached with the patient', liste: [ { d: 'tum', ad: 'All' }, { d: 'kismi', ad: 'Some' }, { d: 'hic', ad: 'None' } ] },
    ciz(S, t, p) {
      const P = PLAN[p.p], dar = S.dar;
      let s = '';
      GIRISIM.forEach(([ad, fn], i) => {
        const cx = dar ? (i % 2 ? 268 : 92) : 88 + i * 156, cy = dar ? (i < 2 ? 82 : 240) : 80, ok = !!P.k[i];
        s += dik(S, cx - (dar ? 80 : 72), cy - 66, dar ? 160 : 144, dar ? 154 : 150, { r: 10, dolgu: 'paper', renk: ok ? 'ok' : 'line', w: ok ? 2 : 1.2 });
        s += fn(S, cx, cy - 4, ok ? 1 : 0.35, t, ok);
        s += S.t(cx, cy + (dar ? 76 : 74), ad, { a: 'middle', c: ok ? 'b k' : 'k m' });
        s += isaret(S, cx + (dar ? 64 : 56), cy - 50, ok, 10);
      });
      // Belgelenen plan ve ekip
      const bx = dar ? 24 : 26, by = dar ? 372 : 212, ys = dar ? [390, 426, 462, 500] : [226, 260, 294, 334];
      s += S.t(dar ? 14 : 24, by - 12, 'Documented plan · ' + P.ad, { c: 'b k' });
      s += belge(S, bx, by, 72, 100, { satir: 0, imza: true });
      P.k.forEach((ok, i) => {
        const yy = by + 18 + i * 17;
        s += dik(S, bx + 7, yy - 6, 11, 11, { r: 2, dolgu: ok ? 'ok-soft' : 'crit-soft', renk: ok ? 'ok' : 'crit', w: 1.2 });
        s += yol(S, `M${bx + 23} ${yy}H${bx + 62}`, { renk: 'muted', w: 1.2, op: 0.6 });
      });
      const rx = dar ? 262 : 246, rw = dar ? 150 : 140, x0 = bx + 72;
      [ 'Surgeon', 'Anaesthetist', 'Nurse', 'Objecting member' ].forEach((ad, i) => {
        const yy = ys[i], son = i === 3;
        const yolu = [ [x0, by + 50], [x0 + 26, by + 50], [x0 + 26, yy], [rx - rw / 2, yy] ];
        s += S.cizgi(yolu, { renk: 'line', w: 1.6, kesik: son }) + (son ? '' : S.akis(yolu, t + i * 0.4, { renk: 'accent', n: 2, hiz: 0.3, r: 3.6 }));
        s += S.rozet(rx, yy, ad, { w: rw, dolgu: son ? 'paper' : 'accent-soft', renk: son ? 'muted' : 'accent' });
        if (son) {
          s += S.ok([ [rx + rw / 2 + 4, yy], [rx + rw / 2 + (dar ? 22 : 34), yy] ], { renk: 'muted', w: 1.6 });
          if (!dar) s += S.t(rx + rw / 2 + 40, yy + 5, 'may withdraw', { c: 'k m' });
        }
      });
      // 100 hastalık kare: ≈ 25 sürdürülebilir sağkalım
      const gx = dar ? 95 : 436, gy = dar ? 562 : 218, h = 17;
      s += S.t(gx + 84, gy - 14, '≈25% sustained survival', { a: 'middle', c: 'b k' });
      for (let i = 0; i < 100; i++) {
        const x = gx + (i % 10) * h, y = gy + Math.floor(i / 10) * h;
        s += dik(S, x, y, 15, 15, { r: 3, dolgu: i < 25 ? 'ok' : 'paper', renk: i < 25 ? 'ok' : 'line', w: 1 });
      }
      return s;
    },
    metin: (p) => PLAN[p.p].metin
  });

  VIZ.kl41b_yasamsonu = (el) => SEKIL.cizim(el, {
    baslik: 'Maintaining comfort while support is withdrawn',
    giris: 'Examine which care goal each device serves. [[K8 C1 s. 284]]',
    gorunumler: [{ ad: 'Bedside', resim: '../img/klinik/41b-destek.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 410, y: 96, ad: 'Ventilator', metin: 'Dependence on respiratory support, consciousness and the patient\'s wishes determine the withdrawal plan. Prepare the family for changes they may observe. [[K8 C1 s. 284]]' },
        { x: 394, y: 366, ad: 'Patient circuit', metin: 'After ventilatory support is withdrawn, death may not occur immediately; the patient may live for some time. The family should be prepared for the changes they may expect to see as support is withdrawn. [[K8 C1 s. 284]]' },
        { x: 708, y: 215, ad: 'Infusion pump', metin: 'Treatment of pain and dyspnoea continues while ventilation is withdrawn. For intolerable symptoms, continuous sedation is discussed separately with the patient or the appropriate surrogate. [[K8 C1 s. 284]]' },
        { x: 624, y: 262, ad: 'Infusion line: no NMB', metin: 'A neuromuscular blocker has no anaesthetic, analgesic or sedative effect; it hides respiratory effort and so prevents distress from being recognised and relieved. It is not started while support is being withdrawn, and if the patient is already receiving it, it is not continued except in extraordinary circumstances. [[K8 C1 s. 284]]' }
      ] }]
  });

  VIZ.kl41b_cied = (el) => SEKIL.cizim(el, {
    baslik: 'Implantable cardioverter-defibrillator',
    giris: 'Examine the ICD therapy that is the subject of the end-of-life discussion. [[K8 C1 s. 284–285]]',
    gorunumler: [{ ad: 'Single-lead ICD', resim: '../img/klinik/41b-icd.webp', en: 1024, boy: 683, kirp: [0, 130, 1024, 415],
      noktalar: [
        { x: 151, y: 348, ad: 'Generator', metin: 'Therapy from an implanted device can also be reconsidered when the patient\'s goals change. A DNAR order alone is not counted as a request to deactivate it. [[K8 C1 s. 285]]' },
        { x: 193, y: 212, ad: 'Header (connector block)', metin: 'In response to the view that an implanted device becomes an integral part of the body, Miller gives the examples of artificial joints and intraocular lenses, which can be removed when they lose their benefit. Implantation does not oblige the patient to accept the therapy for life. [[K8 C1 s. 285]]' },
        { x: 914, y: 310, ad: 'Shock lead', metin: 'Shocks in the last hours of life can be painful; the equipment or experience needed to switch them off may not be available at that moment. Discuss the patient\'s preferences about shock therapy before they can no longer express their distress. [[K8 C1 s. 284–285]]' }
      ] }]
  });

  /* ---------- 3) Vicdani ret: bakım akışı, çekilme ve sevk ---------- */
  const RET = {
    standart: { ana: true, yan: false, rozet: 'Objection is not reasonable', metin: 'Objection to established professional standards such as informed consent is not reasonable; withdrawal on this ground is not considered reasonable. That is why the withdrawal valve is closed in the diagram and care continues along the main line. An objection is more effective when it rests on professionally formed standards rather than personal belief. [[K8 C1 s. 289]]' },
    cekilme: { ana: false, yan: true, rozet: 'Withdrawal + handover', metin: 'The ASA, the BMA and the Hastings Center recognise the right to withdraw from care in serious value conflict; the ASA accepts this specifically for DNAR and other directives limiting treatment. Sharing the plan with the team in advance allows withdrawal to be arranged. In the diagram, withdrawal is shown as care passing to a colleague; the source does not give details of the handover. [[K8 C1 s. 283]] [[K8 C1 s. 289]]' },
    sevk: { ana: false, yan: false, rozet: 'Barrier to access', metin: 'In the diagram, the patient cannot access the requested care if the physician neither provides it nor makes a referral. When personal beliefs replace the patient\'s, vulnerable groups such as women, adolescents and older people have met almost uniform barriers. While HHS in 2018 tried to strengthen the right to refuse referral, a court in Ontario held that a duty to refer was a reasonable limit on freedom of religion. [[K8 C1 s. 289]]' }
  };

  VIZ.kl41b_ret = (el) => SEKIL.sahne(el, {
    baslik: 'Patient access to care in conscientious objection',
    vb: [640, 290], vbDar: [360, 530], hareket: true, sure: 40,
    secenek: { id: 'r', ad: 'Type of objection', liste: [ { d: 'standart', ad: 'Established standard' }, { d: 'cekilme', ad: 'Value conflict' }, { d: 'sevk', ad: 'Refusal to refer' } ] },
    ciz(S, t, p) {
      const R = RET[p.r], dar = S.dar;
      const L = (a, b) => (dar ? [120 + b * 120, 92 + a * 300] : [110 + a * 440, 118 + b * 96]);
      const A1 = 0.2, A2 = 0.7, AV = 0.45;
      const src = dar ? [120, 70] : [100, 118];
      const kuyruk = dar ? [ [120, 410] ] : [ [594, 118], [594, 142] ];
      const ana = [src, L(A1, 0), L(A2, 0), ...kuyruk];
      const yan = [src, L(A1, 0), L(A1, 1), L(A2, 1), L(A2, 0), ...kuyruk];
      const boru = (pts, akar) => S.cizgi(pts, { renk: 'muted', w: 20 }) + S.cizgi(pts, { renk: akar ? 'basic-soft' : 'paper', w: 14 });
      let s = '';
      // Kaynak hazne ve bakım kabı
      const tank = dar ? [72, 14, 96, 56] : [22, 74, 78, 88];
      s += dik(S, tank[0], tank[1], tank[2], tank[3], { r: 12, dolgu: 'paper', renk: 'muted', w: 2 });
      s += dik(S, tank[0] + 3, tank[1] + tank[3] * 0.35, tank[2] - 6, tank[3] * 0.65 - 3, { r: 9, dolgu: 'basic-soft', renk: 'none', w: 0 });
      s += boru(yan, R.yan) + boru(ana, R.ana);
      const akar = R.ana || R.yan;
      const kap = dar ? [82, 404, 76, 54] : [556, 138, 76, 50];
      const dolu = akar ? 0.25 + 0.5 * Math.min(1, t / 8) : 0.04;
      s += dik(S, kap[0] + 3, kap[1] + kap[3] * (1 - dolu), kap[2] - 6, Math.max(0, kap[3] * dolu - 3), { r: 6, dolgu: 'basic-soft', renk: 'none', w: 0 });
      s += yol(S, `M${kap[0]} ${kap[1]}V${kap[1] + kap[3] - 8}q0 8 8 8H${kap[0] + kap[2] - 8}q8 0 8 -8V${kap[1]}`, { renk: 'muted', w: 2.4 });
      // Akış
      if (R.ana) s += S.akis(ana, t, { renk: 'basic', n: 9, hiz: 0.16, r: 4.2 });
      if (R.yan) s += S.akis(yan, t, { renk: 'basic', n: 11, hiz: 0.12, r: 4.2 });
      if (!akar) {
        for (let k = 0; k < 6; k++) { const q = L(AV - 0.045 - k * 0.045, 0), j = Math.sin(t * 3 + k) * 1.2; s += S.daire(q[0] + (dar ? 0 : j), q[1] + (dar ? j : 0), 4.2, { dolgu: 'basic', renk: 'paper', w: 1.2 }); }
        for (let k = 0; k < 5; k++) { const a = AV - 0.045 - k * 0.045; if (a < A1 + 0.02) break; const q = L(a, 1); s += S.daire(q[0], q[1], 4.2, { dolgu: 'basic', renk: 'paper', w: 1.2 }); }
      }
      // Vanalar
      const vana = (q, acik) => {
        const [x, y] = q, rk = acik ? 'ok' : 'crit';
        return `<g transform="rotate(${dar ? 90 : 0} ${x} ${y})">` +
          yol(S, `M${x - 14} ${y - 12}L${x} ${y}L${x - 14} ${y + 12}ZM${x + 14} ${y - 12}L${x} ${y}L${x + 14} ${y + 12}Z`, { dolgu: acik ? 'ok-soft' : 'crit', renk: rk, w: 1.6 }) +
          yol(S, `M${x} ${y}V${y - 24}`, { renk: rk, w: 2.4 }) +
          `<ellipse cx="${x}" cy="${y - 26}" rx="12" ry="4" style="fill:${S.renk(acik ? 'ok-soft' : 'crit-soft')};stroke:${S.renk(rk)};stroke-width:1.6"/></g>`;
      };
      s += vana(L(AV, 0), R.ana) + vana(L(AV, 1), R.yan);
      // Etiketler
      if (dar) {
        s += S.t(178, 38, 'Patient\'s request', { c: 'b k' });
        if (!akar) s += S.t(178, 60, 'Woman, adolescent, older person', { c: 'k', renk: 'crit' });
        s += S.t(12, 222, [ 'Objecting', 'physician' ], { c: 'b k', lh: 17 });
        s += S.t(256, 290, [ 'Colleague /', 'effective referral' ], { c: 'b k', lh: 17 });
        s += S.t(170, 438, 'Access to care', { c: 'b k' });
        s += S.rozet(180, 506, R.rozet, { w: 190, dolgu: akar ? 'ok-soft' : 'crit-soft', renk: akar ? 'ok' : 'crit' });
      } else {
        s += S.t(61, 184, 'Patient\'s request', { a: 'middle', c: 'b k' });
        if (!akar) s += S.t(14, 204, [ 'Women, adolescents,', 'older people' ], { c: 'k', renk: 'crit', lh: 15 });
        s += S.t(L(AV, 0)[0], 74, 'Objecting physician', { a: 'middle', c: 'b' });
        s += S.t(L(AV, 1)[0], 252, 'Colleague / effective referral', { a: 'middle', c: 'b' });
        s += S.t(588, 210, 'Access to care', { a: 'middle', c: 'b k' });
        s += S.rozet(L(AV, 0)[0], 26, R.rozet, { w: 190, dolgu: akar ? 'ok-soft' : 'crit-soft', renk: akar ? 'ok' : 'crit' });
      }
      return s;
    },
    metin: (p) => RET[p.r].metin
  });
})();
