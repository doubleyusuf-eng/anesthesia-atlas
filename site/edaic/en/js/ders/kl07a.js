(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.kl07a_ketamin_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'NMDA channel at the synapse',
    giris: 'Find glutamate and ketamine in the channel. Cellular details are shown at different scales. [[K7 s. 1093]]',
    gorunumler: [{ ad: 'NMDA channel at the synapse', resim: '../img/klinik/07a-nmda-sinaps.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 346, y: 112, ad: 'Presynaptic vesicle', metin: 'Vesicles release glutamate into the synaptic cleft. [[K7 s. 1093]]' },
        { x: 458, y: 216, ad: 'Glutamate', metin: 'The gold particles represent glutamate. [[K7 s. 1093]]' },
        { x: 488, y: 358, ad: 'Ketamine and the NMDA channel', metin: 'The orange shape represents ketamine blocking ion flow within the open channel. [[K7 s. 1093]]' },
        { x: 172, y: 564, ad: 'Mitochondrion', metin: 'The folded inner membrane identifies the mitochondrion. [[K7 s. 1093]]' },
        { x: 866, y: 540, ad: 'Nuclear detail', metin: 'The lower right inset shows chromatin separately. [[K7 s. 1093]]' },
        { x: 368, y: 452, ad: 'Postsynaptic proteins', metin: 'Follow the intracellular membrane surface beneath the channel. [[K7 s. 1093]]' }
      ]
    }]
  });

  VIZ.kl07a_vazo_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'Blood–brain barrier integrity',
    giris: 'Compare the distribution of the gold molecules on the two sides. [[K7 s. 1094]]',
    gorunumler: [{ ad: 'Blood–brain barrier integrity', resim: '../img/klinik/07a-kbb-arteriyol.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 270, y: 398, ad: 'Endothelial layer', metin: 'On the left the endothelial cells form a continuous boundary. [[K7 s. 1094]]' },
        { x: 168, y: 208, ad: 'Vascular smooth muscle', metin: 'Look for pink fibres in the outer vessel wall. [[K7 s. 1094]]' },
        { x: 130, y: 502, ad: 'Astrocyte endfoot', metin: 'The green processes lie against the outer vessel surface. [[K7 s. 1094]]' },
        { x: 780, y: 410, ad: 'Barrier disruption', metin: 'The gap on the right symbolises increased permeability. [[K7 s. 1094]]' },
        { x: 760, y: 536, ad: 'Passage beyond the vessel', metin: 'Some molecules have reached the surrounding tissue on the right. [[K7 s. 1094]]' }
      ]
    }]
  });


  /* ---------- 1) Volatil anestezikler: Şekil 26-8 OAB-SKA eğri ailesi + arteriyol ---------- */
  VIZ.kl07a_volatil = (el) => SEKIL.sahne(el, {
    baslik: 'Effect of volatile agents on the autoregulation curve, CMRO₂ and CBF',
    vb: [640, 355], vbDar: [380, 520], hareket: true,
    secenek: {
      id: 'a', ad: 'Volatile agent',
      liste: [
        { d: 'izo', ad: 'Isoflurane' },
        { d: 'des', ad: 'Desflurane' },
        { d: 'sev', ad: 'Sevoflurane' },
        { d: 'hal', ad: 'Halothane' }
      ]
    },
    param: [
      { id: 'mac', ad: 'Anaesthetic level', min: 0, max: 2, adim: 0.5, deger: 1, ondalik: 1, birim: 'MAC' },
      { id: 'co2', ad: 'PaCO₂', min: 25, max: 45, adim: 5, deger: 40, birim: 'mmHg' }
    ],
    ciz(S, t, p) {
      const dar = S.dar, a = p.a, mac = p.mac, co2 = p.co2, f = S.f;
      const co2F = 1 + (co2 - 40) * 0.024;
      const cbfAt = (map, m) => {
        const hal = a === 'hal', sev = a === 'sev';
        const baz = m === 0 ? 100 : (hal ? 100 + 200 * Math.min(1, m * 0.85) : sev ? 100 + 12 * Math.min(1.5, m) : 100 + 20 * Math.min(1.5, m));
        const egim = m === 0 ? 0.02 : (hal && m >= 1 ? 1.15 : (hal ? 0.55 * m : (sev ? 0.25 * m : 0.38 * m)));
        let y = baz;
        if (map < 55) y = baz * (0.45 + 0.55 * (map - 30) / 25);
        else if (map <= 155) y = baz + (map - 100) * egim;
        else y = baz + 55 * egim + (map - 155) * (0.95 + egim * 0.4);
        return Math.max(20, y * co2F);
      };
      // Sol/üst grafik: Şekil 26-8 OAB–SKA eğri ailesi
      const gx0 = dar ? 52 : 56, gx1 = dar ? 362 : 344, gy0 = 26, gy1 = dar ? 222 : 272;
      const X = (v) => gx0 + ((v - 30) / 150) * (gx1 - gx0);
      const Y = (v) => gy1 - (S.clamp(v, 0, 320) / 320) * (gy1 - gy0);
      let s = `<rect x="${f(X(55))}" y="${gy0}" width="${f(X(155) - X(55))}" height="${gy1 - gy0}" style="fill:${S.renk('ok-soft')};opacity:.45"/>`;
      s += S.cizgi([ [gx0, gy0], [gx0, gy1], [gx1, gy1] ], { renk: 'ink', w: 1.6 });
      s += S.cizgi([ [X(55), gy0], [X(55), gy1] ], { renk: 'muted', w: 1.1, kesik: true });
      s += S.cizgi([ [X(155), gy0], [X(155), gy1] ], { renk: 'muted', w: 1.1, kesik: true });
      [0, 100, 200, 300].forEach((v) => {
        s += S.cizgi([ [gx0 - 4, Y(v)], [gx0, Y(v)] ], { renk: 'muted', w: 1.1 });
        s += S.t(gx0 - 7, Y(v) + 4, String(v), { a: 'end', c: 'k m' });
      });
      s += S.t(X(55), gy1 + 16, '55', { a: 'middle', c: 'k m' });
      s += S.t(X(100), gy1 + 16, '100', { a: 'middle', c: 'k m' });
      s += S.t(X(155), gy1 + 16, '155', { a: 'middle', c: 'k m' });
      s += S.t((gx0 + gx1) / 2, gy1 + 33, 'Mean arterial pressure — MAP (mmHg)', { a: 'middle', c: 'k' });
      s += S.t(15, (gy0 + gy1) / 2, 'CBF (% baseline)', { a: 'middle', c: 'k', r: -90 });
      s += S.t(X(105), gy0 + 13, 'Normal plateau (schematic)', { a: 'middle', c: 'k m' });
      const macList = [0, 0.5, 1, 2];
      let prevLblY = 999;
      macList.forEach((m) => {
        const pts = [];
        for (let v = 30; v <= 180; v += 5) pts.push([X(v), Y(cbfAt(v, m))]);
        const ak = Math.abs(m - mac) < 0.01;
        const r = m === 0 ? 'ok' : (a === 'hal' && m >= 1 ? 'crit' : 'clin');
        s += S.cizgi(pts, { renk: ak ? r : 'muted', w: ak ? 3.2 : 1.5, kesik: !ak && m > 0, soluk: !ak });
        let lblY = S.clamp(Y(cbfAt(175, m)) - 4, gy0 + 14, gy1 - 8);
        if (Math.abs(prevLblY - lblY) < 13) lblY = prevLblY - 13;
        prevLblY = lblY;
        s += S.t(gx1 - 3, lblY, (m === 0 ? 'Awake' : String(m) + ' MAC'), { a: 'end', c: ak ? 'k b' : 'k m', renk: ak ? r : 'muted' });
      });
      if (Math.abs(mac - 1.5) < 0.01) {
        const pts = [];
        for (let v = 30; v <= 180; v += 5) pts.push([X(v), Y(cbfAt(v, 1.5))]);
        s += S.cizgi(pts, { renk: a === 'hal' ? 'crit' : 'clin', w: 3.2 });
      }
      // Sağ/alt panel: Serebral arteriyol kesiti + akış + CMRO2 / SKA çubukları
      const rx = dar ? 16 : 362, ry = dar ? 276 : 22, rw = dar ? 348 : 262;
      const cbf = cbfAt(100, mac);
      const maxAz = a === 'hal' ? 22 : (a === 'izo' ? 50 : 48);
      const uC = Math.min(1, mac / 1.5);
      const cmr = 100 - maxAz * (1 - (1 - uC) * (1 - uC));
      const yari = S.clamp(8 + (cbf - 70) * 0.075, 6, 23);
      const ay = ry + 34;
      s += S.t(rx, ry + 10, 'Cerebral arteriolar diameter and flow', { c: 'b k' });
      s += `<path d="M${rx + 6} ${f(ay - yari - 5)} Q${rx + rw * 0.5} ${f(ay - yari - 7)} ${rx + rw - 6} ${f(ay - yari - 5)} L${rx + rw - 6} ${f(ay + yari + 5)} Q${rx + rw * 0.5} ${f(ay + yari + 7)} ${rx + 6} ${f(ay + yari + 5)} Z" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.6"/>`;
      s += `<path d="M${rx + 6} ${f(ay - yari)} Q${rx + rw * 0.5} ${f(ay - yari - 2)} ${rx + rw - 6} ${f(ay - yari)} L${rx + rw - 6} ${f(ay + yari)} Q${rx + rw * 0.5} ${f(ay + yari + 2)} ${rx + 6} ${f(ay + yari)} Z" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1"/>`;
      s += S.akis([ [rx + 14, ay], [rx + rw - 14, ay] ], t, { renk: a === 'hal' && mac >= 1 ? 'crit' : 'clin', n: cbf > 150 ? 6 : 4, hiz: S.clamp(cbf / 260, 0.25, 1.1), r: S.clamp(yari * 0.34, 3, 5.2) });
      // CMRO2 & SKA oran çubukları
      const by1 = ry + 84, bw = rw - 10;
      const bar = (yy, ad, val, maxV, renk) => {
        const wFill = S.clamp(val / maxV, 0.05, 1) * bw;
        let b = S.t(rx, yy, `${ad}: ${Math.round(val)}%`, { c: 'k b', renk });
        b += `<rect x="${rx}" y="${yy + 6}" width="${bw}" height="12" rx="6" style="fill:${S.renk('chip')};stroke:${S.renk('line')};stroke-width:1"/>`;
        b += `<rect x="${rx}" y="${yy + 6}" width="${f(wFill)}" height="12" rx="6" style="fill:${S.renk(renk)}"/>`;
        b += S.cizgi([ [rx + (100 / maxV) * bw, yy + 4], [rx + (100 / maxV) * bw, yy + 20] ], { renk: 'ink', w: 1.4, kesik: true });
        return b;
      };
      s += bar(by1, 'CMRO₂ (metabolic demand)', cmr, 150, 'basic');
      s += bar(by1 + 40, 'CBF (metabolic supply)', cbf, 300, a === 'hal' && mac >= 1 ? 'crit' : 'clin');
      // Alt rozetler: lüks perfüzyon / BOS / zamanlama
      const by2 = by1 + 92;
      const bosTxt = a === 'hal' ? 'CSF absorption ↓ (impeded)' : (a === 'izo' ? 'CSF absorption ↑ (facilitated)' : 'CSF effect not stated in the book');
      s += S.rozet(rx + rw / 2, by2, mac > 0 ? 'Luxury perfusion · risk of steal in focal ischaemia' : 'Normal CBF–CMRO₂ coupling', { dolgu: mac > 0 ? 'warn-soft' : 'ok-soft', renk: mac > 0 ? 'warn' : 'ok', w: rw });
      s += S.rozet(rx + rw / 2, by2 + 31, bosTxt, { dolgu: a === 'izo' ? 'ok-soft' : 'paper', renk: a === 'izo' ? 'ok' : 'line', w: rw });
      if (co2 < 40) {
        s += S.t(rx + rw / 2, by2 + 60, a === 'hal' ? 'With halothane, hyperventilation must be started BEFOREHAND' : 'Concurrent hypocapnia blunts the rise in CBF/ICP', { a: 'middle', c: 'k b', renk: 'accent' });
      } else {
        s += S.t(rx + rw / 2, by2 + 60, 'With continuous administration for 2–5 h, CBF begins to return to normal', { a: 'middle', c: 'k m' });
      }
      return s;
    },
    metin: (p) => {
      const ad = { izo: 'Isoflurane', des: 'Desflurane', sev: 'Sevoflurane', hal: 'Halothane' }[p.a];
      const mS = String(p.mac);
      if (p.mac === 0) return `<b>0 MAC (awake).</b> With intact cerebral autoregulation, CBF is kept constant at a MAP of about 55–155 mmHg [[K7 s. 1087–1088]].`;
      const etki = p.a === 'hal'
        ? `At concentrations >1%, halothane almost abolishes autoregulation, increases CBF by up to 200%, reduces CMRO₂ by <25% and impedes CSF absorption; to prevent the rise in CBF, hyperventilation must be started BEFORE halothane [[K7 s. 1087–1089]].`
        : p.a === 'izo'
          ? `Isoflurane reduces CMRO₂ by up to 50% (no further reduction beyond an isoelectric EEG), increases CBF by 20% at equivalent MAC and facilitates CSF absorption [[K7 s. 1087–1089]].`
          : p.a === 'des'
            ? `Desflurane reduces CMRO₂ to a similar extent as isoflurane, increases CBF by 20% at equivalent MAC and impairs autoregulation in a dose-dependent manner [[K7 s. 1087–1088]].`
            : `Sevoflurane reduces CMRO₂ similarly to isoflurane while producing the least cerebral vasodilatation among the volatiles [[K7 s. 1087–1088]].`;
      const co2Not = p.co2 < 40 ? ` At a PaCO₂ of ${p.co2} mmHg, the CO₂ response is preserved and the rise in CBF/CBV is attenuated [[K7 s. 1088–1089]].` : ` In focal ischaemia it may dilate normal vessels and cause circulatory steal; CBV rises by 10–12% [[K7 s. 1089]].`;
      return `<b>${ad} (${mS} MAC).</b> ${etki}${co2Not}`;
    }
  });

  /* ---------- 2) İV indüksiyon ajanları: Beyin + arteriyol kesiti & Tablo 26-1 iki yönlü grafik ---------- */
  VIZ.kl07a_iv = (el) => SEKIL.sahne(el, {
    baslik: 'Regional cerebral metabolism, vascular flow and Table 26–1 profile of intravenous agents',
    vb: [640, 355], vbDar: [380, 540], hareket: true,
    secenek: {
      id: 'a', ad: 'IV agent',
      liste: [
        { d: 'barb', ad: 'Barbiturate' },
        { d: 'prop', ad: 'Propofol' },
        { d: 'etom', ad: 'Etomidate' },
        { d: 'bzd', ad: 'Benzodiazepine' },
        { d: 'opio', ad: 'Opioid' },
        { d: 'lido', ad: 'Lidocaine' }
      ]
    },
    ciz(S, t, p) {
      const dar = S.dar, f = S.f;
      const V = {
        barb: { ad: 'Barbiturates', t: [-4, -3, 0, 1, -2, -3], cOp: 0.78, bOp: 0.78, nR: 4.5, iR: 9, flow: 'ters', dip: 'Vessels in the normal area constrict → flow is diverted to the ischaemic area', metin: '<b>Barbiturates.</b> They reduce CMRO₂ uniformly throughout the brain (maximum reduction of 50% when the EEG becomes isoelectric) and divert flow to the ischaemic area by constricting normal vessels. They increase CSF absorption, markedly lower ICP and have anticonvulsant activity [[K7 s. 1090]].' },
        prop: { ad: 'Propofol', t: [-3, -4, null, null, -2, -2], cOp: 0.7, bOp: 0.6, nR: 5.5, iR: 6, flow: 'az', dip: 'Anticonvulsant · agent of choice for TIVA when ICP is raised', metin: '<b>Propofol.</b> Reduces CBF and CMRO₂ similarly to barbiturates and etomidate; with its short half-life and strong anticonvulsant effect, it is the most commonly used induction agent and the agent of choice for TIVA in neuroanaesthesia [[K7 s. 1091]].' },
        etom: { ad: 'Etomidate', t: [-3, -2, 0, 1, -2, -2], cOp: 0.85, bOp: 0.25, nR: 6, iR: 6.5, flow: 'az', dip: 'Cortex > brainstem · avoid in epilepsy', metin: '<b>Etomidate.</b> Depresses the cortex more than the brainstem; the text states that it decreases CSF production and increases absorption (production ± in Table 26–1). Myoclonus is common on induction; avoid in epilepsy [[K7 s. 1091]].' },
        bzd:  { ad: 'Benzodiazepines', t: [-2, -1, 0, 1, -1, -1], cOp: 0.48, bOp: 0.45, nR: 7.5, iR: 7.5, flow: 'az', dip: 'Midazolam preferred · CPP ↓ on induction / delayed emergence', metin: '<b>Benzodiazepines.</b> Reduce CBF and CMRO₂ more modestly and are anticonvulsant. Midazolam is chosen for its short half-life, but an induction dose may lower BP/CPP and prolong emergence [[K7 s. 1091–1092]].' },
        opio: { ad: 'Opioids', t: [0, 0, 0, 1, 0, 0], cOp: 0.14, bOp: 0.14, nR: 10.5, iR: 9.5, flow: 'refleks', dip: '± at normocapnia; sudden BP ↓ → reflex vasodilatation!', metin: '<b>Opioids.</b> Have minimal effects on CBF, CMRO₂ and ICP unless PaCO₂ rises; however, in a patient with a tumour, a sudden fall in BP impairs CPP and may raise ICP through reflex cerebral vasodilatation [[K7 s. 1091]].' },
        lido: { ad: 'Lidocaine', t: [-2, -2, null, null, -2, -2], cOp: 0.42, bOp: 0.4, nR: 6.2, iR: 6.5, flow: 'az', dip: 'Raises CVR without altering haemodynamics → CBF ↓', metin: '<b>Intravenous lidocaine.</b> Reduces CMRO₂, CBF and ICP, although more modestly than other agents; its main advantage is that it lowers CBF by increasing cerebral vascular resistance without other marked haemodynamic effects [[K7 s. 1094]].' }
      }[p.a];
      // Sol/üst: Anatomik beyin kesiti (korteks + beyin sapı + BOS/ventrikül + normal vs iskemik arteriyol)
      const bx = dar ? 16 : 16, by = 14, bw = dar ? 348 : 284;
      const cx = bx + bw / 2, cy = by + 76;
      let s = `<path d="M${f(cx - 78)} ${f(cy + 14)} C${f(cx - 92)} ${f(cy - 34)} ${f(cx - 56)} ${f(cy - 68)} ${f(cx)} ${f(cy - 68)} C${f(cx + 56)} ${f(cy - 68)} ${f(cx + 92)} ${f(cy - 34)} ${f(cx + 78)} ${f(cy + 14)} C${f(cx + 68)} ${f(cy + 34)} ${f(cx + 28)} ${f(cy + 32)} ${f(cx + 16)} ${f(cy + 20)} L${f(cx - 16)} ${f(cy + 20)} C${f(cx - 28)} ${f(cy + 32)} ${f(cx - 68)} ${f(cy + 34)} ${f(cx - 78)} ${f(cy + 14)} Z" style="fill:${S.renk('basic-soft')};opacity:${V.cOp};stroke:${S.renk('basic')};stroke-width:2"/>`;
      // Girus/sulkus kıvrımları ve beyaz cevher ayrımı
      s += `<path d="M${f(cx - 54)} ${f(cy - 22)} Q${f(cx - 32)} ${f(cy - 44)} ${f(cx)} ${f(cy - 42)} Q${f(cx + 32)} ${f(cy - 44)} ${f(cx + 54)} ${f(cy - 22)} Q${f(cx + 42)} ${f(cy + 12)} ${f(cx)} ${f(cy + 10)} Q${f(cx - 42)} ${f(cy + 12)} ${f(cx - 54)} ${f(cy - 22)} Z" style="fill:${S.renk('paper')};opacity:.78;stroke:${S.renk('line')};stroke-width:1.2"/>`;
      // Beyin sapı (pons + medulla)
      s += `<path d="M${f(cx - 18)} ${f(cy + 12)} C${f(cx - 24)} ${f(cy + 34)} ${f(cx - 14)} ${f(cy + 58)} ${f(cx - 12)} ${f(cy + 74)} L${f(cx + 12)} ${f(cy + 74)} C${f(cx + 14)} ${f(cy + 58)} ${f(cx + 24)} ${f(cy + 34)} ${f(cx + 18)} ${f(cy + 12)} Z" style="fill:${S.renk('clin-soft')};opacity:${V.bOp + 0.15};stroke:${S.renk('clin')};stroke-width:1.6"/>`;
      // Lateral ventriküller (BOS emilimi)
      s += `<path d="M${f(cx - 22)} ${f(cy - 18)} Q${f(cx - 8)} ${f(cy - 26)} ${f(cx - 4)} ${f(cy - 6)} Q${f(cx - 16)} ${f(cy - 4)} ${f(cx - 22)} ${f(cy - 18)} Z" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.1"/>`;
      s += `<path d="M${f(cx + 22)} ${f(cy - 18)} Q${f(cx + 8)} ${f(cy - 26)} ${f(cx + 4)} ${f(cy - 6)} Q${f(cx + 16)} ${f(cy - 4)} ${f(cx + 22)} ${f(cy - 18)} Z" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.1"/>`;
      s += S.t(cx, cy - 48, p.a === 'etom' ? 'Cortex: marked suppression' : 'Cortical CMR', { a: 'middle', c: 'k b', renk: 'basic' });
      s += S.t(cx, cy + 50, p.a === 'etom' ? 'Brainstem: mild suppression' : 'Brainstem', { a: 'middle', c: 'k' });
      // Eşli arteriyol dallanması (Normal vs İskemik alan)
      const vy = cy + 96, vw = bw - 28, vx = bx + 14;
      const forkX = vx + vw * 0.35;
      s += `<path d="M${vx} ${vy + 22 - 8} L${forkX} ${vy + 22 - 8} L${vx + vw} ${vy + 8 - V.nR} L${vx + vw} ${vy + 8 + V.nR} L${forkX} ${vy + 22} L${vx + vw} ${vy + 38 - V.iR} L${vx + vw} ${vy + 38 + V.iR} L${forkX} ${vy + 22 + 8} L${vx} ${vy + 22 + 8} Z" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.4"/>`;
      s += S.akis([ [vx + 6, vy + 22], [forkX, vy + 22], [vx + vw - 6, vy + 8] ], t, { renk: V.flow === 'refleks' ? 'warn' : 'ok', n: 3, hiz: V.flow === 'ters' ? 0.25 : 0.45, r: 2.8 });
      s += S.akis([ [vx + 6, vy + 22], [forkX, vy + 22], [vx + vw - 6, vy + 38] ], t, { renk: V.flow === 'ters' ? 'ok' : 'clin', n: V.flow === 'ters' ? 5 : 3, hiz: V.flow === 'ters' ? 0.72 : 0.45, r: 3.4 });
      s += S.t(vx + vw - 4, vy - 5, 'Normal vessel', { a: 'end', c: 'k' });
      s += S.t(vx + vw - 4, vy + 58, 'Ischaemic area (maximally dilated)', { a: 'end', c: 'k m' });
      s += S.rozet(cx, vy + 82, V.dip, { dolgu: V.flow === 'refleks' ? 'warn-soft' : 'accent-soft', renk: V.flow === 'refleks' ? 'warn' : 'accent', w: bw - 8 });

      // Sağ/alt: Tablo 26-1 iki yönlü çubuk grafiği
      const tx = dar ? 18 : 320, ty = dar ? 304 : 18, tw = dar ? 344 : 304;
      const lblW = 86, mid = tx + lblW + (tw - lblW) / 2, half = (tw - lblW) / 2 - 14;
      s += S.t(tx, ty + 12, `Table 26–1 profile · ${V.ad}`, { c: 'b' });
      s += S.t(mid - half * 0.55, ty + 32, '← Decrease (↓)', { a: 'middle', c: 'k', renk: 'ok' });
      s += S.t(mid + half * 0.55, ty + 32, 'Increase (↑) →', { a: 'middle', c: 'k', renk: 'warn' });
      s += S.cizgi([ [mid, ty + 38], [mid, ty + 280] ], { renk: 'ink', w: 1.5 });
      const satir = ['CMR', 'CBF', 'CSF production', 'CSF absorption', 'CBV', 'ICP'];
      satir.forEach((ad, i) => {
        const y = ty + 48 + i * 38, val = V.t[i];
        s += S.cizgi([ [tx + lblW, y + 12], [tx + tw, y + 12] ], { renk: 'line', w: 1, soluk: true });
        s += S.t(tx, y + 16, ad, { c: 'k b' });
        if (val === null) {
          s += S.daire(mid, y + 12, 9, { dolgu: 'chip', renk: 'muted', w: 1.2 }) + S.t(mid, y + 16, '?', { a: 'middle', c: 'k b', renk: 'muted' });
        } else if (val === 0) {
          s += S.daire(mid, y + 12, 10, { dolgu: 'paper', renk: 'line', w: 1.2 }) + S.t(mid, y + 16, '±', { a: 'middle', c: 'k b' });
        } else {
          const w = (Math.abs(val) / 4) * half;
          const clr = val < 0 ? 'ok' : 'warn';
          const rxBar = val < 0 ? mid - w : mid;
          s += `<rect x="${f(rxBar)}" y="${y + 3}" width="${f(w)}" height="18" rx="4" style="fill:${S.renk(clr + '-soft')};stroke:${S.renk(clr)};stroke-width:1.4"/>`;
          const okTxt = (val < 0 ? '↓' : '↑').repeat(Math.abs(val));
          const txP = val < 0 ? rxBar - 4 : rxBar + w + 4;
          s += S.t(txP, y + 16, okTxt, { a: val < 0 ? 'end' : 'start', c: 'k b', renk: clr });
        }
      });
      s += S.t(tx, ty + 296, 'Note: ? unknown, ± little or no change', { c: 'k m' });
      return s;
    },
    metin: (p) => ({
      barb: '<b>Barbiturates.</b> Reduce CMRO₂ homogeneously by up to 50% at an isoelectric EEG; by constricting only normal vessels they divert flow to the ischaemic area, and they increase CSF absorption and lower ICP [[K7 s. 1090]].',
      prop: '<b>Propofol.</b> Reduces CBF and CMRO₂; with its short half-life and strong anticonvulsant activity, it is used for TIVA and is the most commonly used induction agent in patients at risk of raised ICP [[K7 s. 1091]].',
      etom: '<b>Etomidate.</b> Depresses the cortex more than the brainstem; the text states that it decreases CSF production and increases absorption; avoid with a history of epilepsy [[K7 s. 1091]].',
      bzd:  '<b>Benzodiazepines.</b> Midazolam is chosen for its anticonvulsant effect and short half-life, but an induction dose may lower BP/CPP and prolong emergence [[K7 s. 1091–1092]].',
      opio: '<b>Opioids.</b> Effects are minimal unless PaCO₂ rises; in a patient with a tumour, a sudden fall in BP may raise ICP through reflex vasodilatation [[K7 s. 1091]].',
      lido: '<b>Lidocaine.</b> Raises cerebral vascular resistance and lowers CBF without marked systemic haemodynamic effects [[K7 s. 1094]].'
    })[p.a]
  });

  /* ---------- 3) Ketamin: Şekil 26-9 NMDA sinaps blokajı animasyonu & KİB bağlamı ---------- */
  VIZ.kl07a_ketamin = (el) => SEKIL.sahne(el, {
    baslik: 'NMDA receptor blockade by ketamine at the synapse, the neuroprotection pathway and the ICP context',
    vb: [640, 355], vbDar: [380, 544], hareket: true,
    secenek: {
      id: 'mod', ad: 'View',
      liste: [
        { d: 'ketamin', ad: 'Ketamine · NMDA blockade' },
        { d: 'hasar', ad: 'Injury · no blockade' },
        { d: 'kib', ad: 'ICP and CSF context' }
      ]
    },
    ciz(S, t, p) {
      const dar = S.dar, f = S.f, m = p.mod;
      let s = '';
      if (m === 'kib') {
        const kart = (x, y, w, h, bas, sk, bos, cmr, clr, not) => {
          let k = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" style="fill:${S.renk('paper')};stroke:${S.renk(clr)};stroke-width:1.8"/>`;
          k += S.t(x + w / 2, y + 22, bas, { a: 'middle', c: 'b', renk: clr });
          const ay = y + 66, yr = sk === 'yuksek' ? 16 : 9;
          k += `<path d="M${x + 20} ${ay - yr} L${x + w - 20} ${ay - yr} L${x + w - 20} ${ay + yr} L${x + 20} ${ay + yr} Z" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.4"/>`;
          k += S.akis([ [x + 24, ay], [x + w - 24, ay] ], t, { renk: clr, n: sk === 'yuksek' ? 6 : 3, hiz: sk === 'yuksek' ? 0.8 : 0.4, r: sk === 'yuksek' ? 4.5 : 3.2 });
          k += S.t(x + w / 2, ay + 34, sk === 'yuksek' ? 'CBF +50–60% (vasodilatation)' : 'Propofol / BZD + controlled ventilation', { a: 'middle', c: 'k b', renk: clr });
          k += S.t(x + 14, ay + 64, '• Total CMRO₂: ' + cmr, { c: 'k' });
          k += S.t(x + 14, ay + 84, '• CSF absorption: ' + bos, { c: 'k' });
          k += S.rozet(x + w / 2, y + h - 24, not, { dolgu: clr + '-soft', renk: clr, w: w - 24 });
          return k;
        };
        if (dar) {
          s += kart(14, 14, 352, 236, 'Ketamine alone', 'yuksek', 'Impeded (production constant)', '± (limbic ↑ / somatosens. ↓)', 'warn', 'Marked rise in ICP with low compliance');
          s += kart(14, 266, 352, 236, 'Controlled ventilation + propofol/BZD', 'normal', 'Not stated in the book', 'Suppressed', 'ok', 'ICP does not rise in patients with neurological disorders');
        } else {
          s += kart(16, 24, 294, 296, 'Ketamine alone', 'yuksek', 'Impeded (production constant)', '± (limbic ↑ / somatosens. ↓)', 'warn', 'ICP ↑ with low compliance');
          s += kart(330, 24, 294, 296, 'Controlled ventilation + propofol/BZD', 'normal', 'Not stated in the book', 'Suppressed together', 'ok', 'Used in trauma without adverse effects on ICP');
        }
        return s;
      }
      // Şekil 26-9: Presinaptik terminal + glutamat + NMDA kanalı + postsinaptik organeller
      const blok = m === 'ketamin';
      const sx = dar ? 16 : 16, sy = 14, sw = dar ? 348 : 276, sh = dar ? 210 : 316;
      const scx = sx + sw / 2;
      s += `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="12" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.2"/>`;
      // Presinaptik uç
      s += `<path d="M${scx - 42} ${sy + 14} L${scx + 42} ${sy + 14} C${scx + 56} ${sy + 48} ${scx + 36} ${sy + 66} ${scx} ${sy + 68} C${scx - 36} ${sy + 66} ${scx - 56} ${sy + 48} ${scx - 42} ${sy + 14} Z" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.6"/>`;
      s += S.t(scx, sy + 38, 'Presynaptic terminal', { a: 'middle', c: 'k b', renk: 'basic' });
      s += S.t(scx, sy + 54, 'Glutamate ↑ in injury', { a: 'middle', c: 'k' });
      // Sinaps yarığı (glutamat vezikül/akışı)
      const memY = sy + (dar ? 128 : 168);
      s += S.akis([ [scx - 16, sy + 70], [scx - 16, memY - 10] ], t, { renk: 'warn', n: 3, hiz: 0.55, r: 3.2 });
      s += S.akis([ [scx + 16, sy + 70], [scx + 16, memY - 10] ], t, { renk: 'warn', n: 3, hiz: 0.48, r: 3.2 });
      // Postsinaptik membran + NMDA kanalı (iki alt ünite)
      s += `<path d="M${sx + 10} ${memY} L${scx - 28} ${memY} M${scx + 28} ${memY} L${sx + sw - 10} ${memY}" style="stroke:${S.renk('ink')};stroke-width:4;stroke-linecap:round"/>`;
      s += `<path d="M${scx - 28} ${memY - 14} C${scx - 14} ${memY - 14} ${scx - 10} ${memY + 26} ${scx - 24} ${memY + 34} L${scx - 30} ${memY + 34} Z" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.6"/>`;
      s += `<path d="M${scx + 28} ${memY - 14} C${scx + 14} ${memY - 14} ${scx + 10} ${memY + 26} ${scx + 24} ${memY + 34} L${scx + 30} ${memY + 34} Z" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.6"/>`;
      s += S.t(sx + 14, memY - 8, 'NMDA', { c: 'k b', renk: 'clin' });
      if (blok) {
        s += S.daire(scx, memY + 6, 11, { dolgu: 'ok-soft', renk: 'ok', w: 2 });
        s += S.t(scx, memY + 10, 'K', { a: 'middle', c: 'k b', renk: 'ok' });
        s += S.rozet(scx, memY + 58, '1 · *NMDA blockade → Ca²⁺ influx ↓', { dolgu: 'ok-soft', renk: 'ok', w: sw - 22 });
      } else {
        s += S.akis([ [scx, sy + 88], [scx, memY + 58] ], t, { renk: 'crit', n: 5, hiz: 0.7, r: 4 });
        s += S.rozet(scx, memY + 64, 'Excess Ca²⁺ influx → excitotoxicity', { dolgu: 'crit-soft', renk: 'crit', w: sw - 22 });
      }
      // Sağ/alt: Hücre içi kaskad (PSD/kinaz 2 -> Mitokondri 3 -> Çekirdek/DNA 4-5 -> Sağkalım/rejenerasyon 6-8)
      const px = dar ? 16 : 308, py = dar ? 236 : 14, pw = dar ? 348 : 316, ph = dar ? 294 : 316;
      s += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="12" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.2"/>`;
      s += S.t(px + 12, py + 20, blok ? 'Postsynaptic protection (Figure 26–9 · 2–8)' : 'Injury cascade without blockade', { c: 'b k', renk: blok ? 'ok' : 'crit' });
      // 2. PSD & Kinaz kompleksi
      const cy2 = py + 52, mx = px + pw * 0.5;
      s += `<ellipse cx="${f(px + 72)}" cy="${cy2}" rx="56" ry="18" style="fill:${S.renk(blok ? 'basic-soft' : 'warn-soft')};stroke:${S.renk(blok ? 'basic' : 'warn')};stroke-width:1.5"/>`;
      s += S.t(px + 72, cy2 + 4, blok ? '2 · PSD / kinase ↓' : '2 · Excessive kinase activation ↑', { a: 'middle', c: 'k b' });
      // 3. Mitokondri (krista kıvrımlı elips)
      const mtx = px + pw - 86, mty = cy2;
      s += `<ellipse cx="${f(mtx)}" cy="${mty}" rx="68" ry="22" style="fill:${S.renk(blok ? 'ok-soft' : 'crit-soft')};stroke:${S.renk(blok ? 'ok' : 'crit')};stroke-width:1.6"/>`;
      s += `<path d="M${f(mtx - 48)} ${mty} Q${f(mtx - 32)} ${mty - 12} ${f(mtx - 18)} ${mty} Q${f(mtx)} ${mty + 12} ${f(mtx + 18)} ${mty} Q${f(mtx + 34)} ${mty - 12} ${f(mtx + 48)} ${mty}" style="fill:none;stroke:${S.renk(blok ? 'ok' : 'crit')};stroke-width:1.5"/>`;
      s += S.t(mtx, mty + 34, blok ? '3 · *Mitochondrial ΔΨm preserved' : '3 · Mitochondrial collapse', { a: 'middle', c: 'k b', renk: blok ? 'ok' : 'crit' });
      s += S.ok([ [px + 130, cy2], [mtx - 70, mty] ], { renk: blok ? 'ok' : 'crit', w: 2 });
      // 4-5. Çekirdek & DNA (sağkalım/apoptoz)
      const ny = py + (dar ? 124 : 132);
      s += `<circle cx="${f(px + 76)}" cy="${ny + 14}" r="30" style="fill:${S.renk(blok ? 'clin-soft' : 'crit-soft')};stroke:${S.renk(blok ? 'clin' : 'crit')};stroke-width:1.5"/>`;
      if (blok) s += `<path d="M${px + 60} ${ny + 10} Q${px + 76} ${ny - 2} ${px + 92} ${ny + 10} M${px + 60} ${ny + 18} Q${px + 76} ${ny + 30} ${px + 92} ${ny + 18}" style="fill:none;stroke:${S.renk('clin')};stroke-width:2"/>`;
      else s += S.cizgi([ [px + 60, ny + 8], [px + 70, ny + 18], [px + 78, ny + 4], [px + 92, ny + 22] ], { renk: 'crit', w: 2, kesik: true });
      s += S.t(px + 114, ny + 4, blok ? '4–5 · Transcription factors ↓' : '4–5 · Apoptosis proteins ↑', { c: 'k b' });
      s += S.t(px + 114, ny + 22, blok ? '*Apoptosis and DNA breaks ↓' : 'DNA fragmentation and cell death', { c: 'k', renk: blok ? 'ok' : 'crit' });
      // 6-8. Sinaptik ve büyüme proteinleri + Sağkalım
      const ry2 = py + (dar ? 188 : 210);
      s += S.ok([ [mx, ny + 44], [mx, ry2 + 4] ], { renk: blok ? 'ok' : 'crit', w: 2 });
      s += S.rozet(mx, ry2 + 20, blok ? '6–7 · Synaptic and growth proteins ↑' : 'Loss of synaptic proteins', { dolgu: blok ? 'clin-soft' : 'crit-soft', renk: blok ? 'clin' : 'crit', w: pw - 22 });
      s += S.rozet(mx, ry2 + 52, blok ? '8 · *Survival, integrity and *regeneration' : 'Neuronal injury progresses', { dolgu: blok ? 'ok-soft' : 'crit-soft', renk: blok ? 'ok' : 'crit', w: pw - 22 });
      s += S.t(mx, py + ph - 10, '*Steps at which S(+)-ketamine shows superiority', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => ({
      ketamin: '<b>NMDA receptor blockade (Figure 26–9).</b> Ketamine interrupts excessive glutamate stimulation and reduces Ca²⁺ flux (1); lowers kinase activation (2); preserves metabolism and mitochondrial potential (3); reduces apoptosis and DNA breaks (4–5) while supporting synaptic/growth proteins and *survival (6–8) [[K7 s. 1092–1093]].',
      hasar:   '<b>Injury pathway without blockade.</b> In brain injury, excess glutamate keeps NMDA channels open, leading to uncontrolled Ca²⁺ influx, excessive kinase activation, mitochondrial energy collapse and apoptosis [[K7 s. 1093]].',
      kib:     '<b>ICP and CSF context.</b> Ketamine alone increases CBF by 50–60% and may impede CSF absorption (total CMRO₂ ±); however, when given with propofol or a benzodiazepine under controlled ventilation, it does not raise ICP [[K7 s. 1092]].'
    })[p.mod]
  });

  /* ---------- 4) Vazopresörler, vazodilatörler, KBB arteriyolü ve NMB ---------- */
  VIZ.kl07a_vazo = (el) => SEKIL.sahne(el, {
    baslik: 'MAP, cerebral arteriole, blood–brain barrier and NMB response',
    vb: [640, 355], vbDar: [380, 530], hareket: true,
    secenek: {
      id: 'm', ad: 'Clinical situation',
      liste: [
        { d: 'oto', ad: 'Intact autoregulation' },
        { d: 'bozuk', ad: 'No autoregulation' },
        { d: 'kbb', ad: 'Impaired BBB + β₁' },
        { d: 'vdil', ad: 'Vasodilator' },
        { d: 'nmb', ad: 'NMB and intubation' }
      ]
    },
    param: [{ id: 'map', ad: 'Mean arterial pressure (MAP)', min: 30, max: 180, adim: 10, deger: 90, birim: 'mmHg' }],
    ciz(S, t, p) {
      const dar = S.dar, m = p.m, map = p.map, f = S.f;
      const cbf = (v, mode) => {
        if (mode === 'oto') return v < 55 ? 22 + (v - 30) * (28 / 25) : (v <= 155 ? 50 : 50 + (v - 155) * 1.1);
        if (mode === 'bozuk') return 20 + (v - 30) * 0.48;
        if (mode === 'kbb') return 32 + (v - 30) * 0.52;
        return 64 + Math.max(0, v - 55) * 0.22;
      };
      let s = '';
      // Sol/üst panel: NMB modunda laringoskopi + apne anatomik refleksi; diğerlerinde OAB-SKA grafiği
      if (m !== 'nmb') {
        const gx0 = dar ? 52 : 56, gx1 = dar ? 360 : 344, gy0 = 26, gy1 = dar ? 216 : 268;
        const X = (v) => gx0 + ((v - 30) / 150) * (gx1 - gx0);
        const Y = (v) => gy1 - (S.clamp(v, 0, 100) / 100) * (gy1 - gy0);
        s += `<rect x="${f(X(55))}" y="${gy0}" width="${f(X(155) - X(55))}" height="${gy1 - gy0}" style="fill:${S.renk('ok-soft')};opacity:.45"/>`;
        s += S.cizgi([ [gx0, gy0], [gx0, gy1], [gx1, gy1] ], { renk: 'ink', w: 1.6 });
        s += S.cizgi([ [X(55), gy0], [X(55), gy1] ], { renk: 'muted', w: 1.2, kesik: true });
        s += S.cizgi([ [X(155), gy0], [X(155), gy1] ], { renk: 'muted', w: 1.2, kesik: true });
        s += S.t(X(55), gy1 + 17, '50–60', { a: 'middle', c: 'k m' });
        s += S.t(X(155), gy1 + 17, '150–160', { a: 'middle', c: 'k m' });
        s += S.t((gx0 + gx1) / 2, gy1 + 35, 'MAP (mmHg)', { a: 'middle', c: 'k' });
        s += S.t(15, (gy0 + gy1) / 2, 'CBF (schematic)', { a: 'middle', c: 'k', r: -90 });
        if (m !== 'oto') {
          const ref = []; for (let v = 30; v <= 180; v += 5) ref.push([X(v), Y(cbf(v, 'oto'))]);
          s += S.cizgi(ref, { renk: 'muted', w: 1.8, kesik: true, soluk: true });
        }
        const pts = []; for (let v = 30; v <= 180; v += 5) pts.push([X(v), Y(cbf(v, m))]);
        const cr = m === 'oto' ? 'ok' : (m === 'bozuk' ? 'crit' : 'warn');
        s += S.cizgi(pts, { renk: cr, w: 3 });
        s += S.cizgi([ [X(map), gy0], [X(map), gy1] ], { renk: 'accent', w: 1.5, kesik: true });
        s += S.daire(X(map), Y(cbf(map, m)), 7, { dolgu: 'accent', renk: 'paper', w: 2 });
        s += S.t(X(map), gy0 + 14, `MAP ${map}`, { a: map > 140 ? 'end' : 'start', c: 'k b', renk: 'accent' });
      } else {
        // NMB anatomik uyarı ve ikincil KİB yolu (kutu yığını yok!)
        const ax = dar ? 16 : 16, ay = 20, aw = dar ? 348 : 324;
        // Laringoskop bıçağı + hava yolu lümeni
        s += `<path d="M${ax + 24} ${ay + 36} Q${ax + 68} ${ay + 18} ${ax + 98} ${ay + 48} L${ax + 98} ${ay + 128} L${ax + 72} ${ay + 128} L${ax + 72} ${ay + 62} Q${ax + 54} ${ay + 44} ${ax + 24} ${ay + 54} Z" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.6"/>`;
        s += `<path d="M${ax + 12} ${ay + 14} L${ax + 24} ${ay + 42} Q${ax + 56} ${ay + 36} ${ax + 78} ${ay + 22}" style="fill:none;stroke:${S.renk('ink')};stroke-width:4;stroke-linecap:round"/>`;
        s += S.t(ax + 14, ay + 10, 'Laryngoscopy', { c: 'k b' });
        s += S.t(ax + 66, ay + 144, 'Trachea', { a: 'middle', c: 'k m' });
        // Sempatik sempatoadrenal refleks dalgası → Sistemik KB ↑
        s += S.ok([ [ax + 104, ay + 54], [ax + 178, ay + 54] ], { renk: 'crit', w: 2.4 });
        s += S.rozet(ax + 248, ay + 54, 'Hypertension in light anaesthesia', { dolgu: 'crit-soft', renk: 'crit', w: 146 });
        s += S.ok([ [ax + 104, ay + 104], [ax + 178, ay + 104] ], { renk: 'warn', w: 2.2 });
        s += S.rozet(ax + 248, ay + 104, 'Prolonged apnoea: PaCO₂ ↑ / SpO₂ ↓', { dolgu: 'warn-soft', renk: 'warn', w: 146 });
        s += S.ok([ [ax + 248, ay + 118], [ax + 248, ay + 152] ], { renk: 'crit', w: 2.2 });
        s += S.rozet(ax + aw / 2, ay + 170, 'Suxamethonium causes only a minimal direct rise in ICP', { dolgu: 'ok-soft', renk: 'ok', w: aw - 12 });
        s += S.rozet(ax + aw / 2, ay + 206, 'Histamine release/ganglionic blockade: vasodilatation or BP ↓', { dolgu: 'paper', renk: 'line', w: aw - 12 });
      }
      // Sağ/alt panel: Kan-Beyin Bariyeri (KBB) + Serebral arteriyol kesiti
      const rx = dar ? 16 : 360, ry = dar ? 274 : 22, rw = dar ? 348 : 264;
      const curY = m === 'nmb' ? 68 : cbf(map, m);
      const yari = m === 'vdil' ? 22 : S.clamp(9 + (curY - 25) * 0.16, 7, 23);
      const kbbBozuk = m === 'kbb' || (m === 'oto' && map > 155);
      const ay = ry + 90;
      s += S.t(rx, ry + 10, 'Cerebral arteriole and blood–brain barrier (BBB)', { c: 'b k' });
      // Parenkim ve astrosit son ayakları + beta-1 reseptörleri
      s += `<rect x="${rx}" y="${ry + 24}" width="${rw}" height="156" rx="10" style="fill:${S.renk('basic-soft')};opacity:.45;stroke:${S.renk('line')};stroke-width:1.2"/>`;
      s += S.t(rx + rw / 2, ry + 42, m === 'kbb' ? 'BBB IMPAIRED · central β₁ stimulated (CMRO₂ & CBF ↑)' : kbbBozuk ? 'BBB may be disrupted (excessive rise in MAP)' : 'BBB intact (tight junctions impermeable)', { a: 'middle', c: 'k b', renk: kbbBozuk ? 'crit' : 'ok' });
      // Endotel hücre zinciri (üst ve alt duvar); KBB bozuksa aralık açılır
      const gap = kbbBozuk ? 6 : 0;
      for (let i = 0; i < 4; i++) {
        const ex = rx + 12 + i * ((rw - 24) / 4);
        const ew = ((rw - 24) / 4) - 2 - gap;
        s += `<rect x="${f(ex)}" y="${f(ay - yari - 12)}" width="${f(ew)}" height="11" rx="4" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.3"/>`;
        s += `<rect x="${f(ex)}" y="${f(ay + yari + 1)}" width="${f(ew)}" height="11" rx="4" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.3"/>`;
      }
      // Damar lümeni + akış
      s += `<rect x="${rx + 8}" y="${f(ay - yari)}" width="${rw - 16}" height="${f(yari * 2)}" style="fill:${S.renk('paper')}"/>`;
      s += S.akis([ [rx + 14, ay], [rx + rw - 14, ay] ], t, { renk: kbbBozuk ? 'crit' : 'clin', n: curY > 60 ? 6 : 4, hiz: S.clamp(curY / 110, 0.25, 1), r: S.clamp(yari * 0.34, 2.8, 4.8) });
      // KBB geçişi (β-agonist noktaları santral β1'e ulaşır)
      if (m === 'kbb') {
        s += S.akis([ [rx + rw * 0.35, ay], [rx + rw * 0.35, ay - yari - 28] ], t, { renk: 'warn', n: 3, hiz: 0.65, r: 3 });
        s += S.akis([ [rx + rw * 0.7, ay], [rx + rw * 0.7, ay + yari + 28] ], t, { renk: 'warn', n: 3, hiz: 0.65, r: 3 });
      }
      s += S.t(rx + 14, ay + yari + 28, m === 'vdil' ? 'CBV ↑ → ICP ↑ with low compliance' : 'β-blockers do not directly change CMRO₂/CBF', { c: 'k' });
      // Alt özet rozeti
      const ozet = m === 'oto' ? (map < 55 ? 'Below 50–60: vasopressor increases CBF' : map > 155 ? 'Above 150–160: risk of BBB damage!' : 'Plateau: vasopressor does not increase CBF')
        : m === 'bozuk' ? 'No autoregulation: CBF follows CPP directly'
          : m === 'kbb' ? 'Excessive rise in BP may further impair the BBB'
            : m === 'vdil' ? 'Even if BP falls, CBF is maintained or increases'
              : 'Responses to intubation and apnoea are the main cause of the rise in ICP';
      s += S.rozet(rx + rw / 2, ry + 206, ozet, { dolgu: (m === 'bozuk' || kbbBozuk) ? 'crit-soft' : 'accent-soft', renk: (m === 'bozuk' || kbbBozuk) ? 'crit' : 'accent', w: rw });
      return s;
    },
    metin: (p) => {
      const m = p.m, map = p.map;
      if (m === 'oto') return map < 55
        ? `<b>MAP ${map} mmHg (below 50–60).</b> With intact autoregulation, a vasopressor increases CBF at a MAP below 50–60 mmHg; falls in cardiac output also reduce CBF [[K7 s. 1094]].`
        : map > 155
          ? `<b>MAP ${map} mmHg (above 150–160).</b> When MAP rises above 150–160 mmHg, a vasopressor increases CBF, and an excessive rise in pressure may impair the BBB [[K7 s. 1094]].`
          : `<b>MAP ${map} mmHg (plateau).</b> With normal autoregulation and an intact BBB, a vasopressor does not increase CBF [[K7 s. 1094]].`;
      if (m === 'bozuk') return `<b>No autoregulation (MAP ${map} mmHg).</b> Vasopressors increase CBF by raising CPP; changes in CMRO₂ generally parallel blood flow [[K7 s. 1094]].`;
      if (m === 'kbb') return `<b>Impaired BBB (MAP ${map} mmHg).</b> The effect of β-adrenergic agents on the brain is increased; central β₁ stimulation raises CMRO₂ and CBF, whereas β-blockers have no direct effect [[K7 s. 1094]].`;
      if (m === 'vdil') return `<b>Vasodilator effect (MAP ${map} mmHg).</b> In the absence of hypotension, CBF increases in a dose-dependent manner; even when BP falls, CBF may be maintained/increased, and the rise in CBV may raise ICP with low compliance [[K7 s. 1094]].`;
      return `<b>NMB and intubation response.</b> NMBs have no direct effect on the brain; suxamethonium causes a small, clinically unimportant rise in ICP. The main increases in ICP are due to the hypertensive response to laryngoscopy during light anaesthesia or to hypercapnia/hypoxaemia from prolonged apnoea [[K7 s. 1095]].`;
    }
  });
})();
