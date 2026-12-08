/* Farmakoloji 24a · Özgün, nitel mekanizma çizimleri. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortada = { a: 'middle', c: 'b' };
  const secim = (ad, adlar) => ({ id: 'durum', ad, liste: adlar.map(ad => ({ ad, d: ad })) });
  const grup = (x, y, ic, don = 0, olcek = 1) =>
    `<g transform="translate(${x} ${y}) rotate(${don}) scale(${olcek})">${ic}</g>`;
  const yol = (S, d, dolgu, kenar, w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const tekrar = (n, ciz) => Array.from({ length: n }, (_, i) => ciz(i)).join('');
  const ilerleme = (t, sure) => Math.min(1, t / sure);

  function trombosit(S, x, y, don = 0, olcek = 1) {
    const dis = yol(S, 'M-36 3 Q-37 -5 -48 -11 Q-34 -8 -26 -13 Q-19 -20 -22 -26 Q-13 -17 -4 -19 Q12 -24 18 -16 L33 -22 Q26 -12 35 -6 L48 -3 Q37 0 35 7 Q32 16 18 15 L23 23 Q12 16 4 19 Q-10 24 -19 15 L-38 21 Q-27 12 -36 3Z', 'basic-soft', 'basic');
    const tane = [ [-17,-4],[0,8],[13,-5],[-8,-11],[22,4]];
    return grup(x, y, dis + tane.map(([a,b]) => yol(S, `M${a} ${b}q4 -4 7 -1q1 5 -5 5q-5 0 -2 -4Z`, 'basic', 'none')).join(''), don, olcek);
  }

  function duvar(S, y) {
    const orta = S.w / 2;
    const hucre = yol(S, 'M0 0 Q12 -8 28 -5 Q43 -4 56 0 Q47 9 26 9 Q9 8 0 0Z', 'basic-soft', 'basic', 1.4)
      + yol(S, 'M18 1 Q27 -5 36 1 Q29 6 18 1Z', 'basic', 'none');
    let doku = yol(S, `M0 ${y}H${S.w}v36H0Z`, 'clin-soft', 'none');
    for (let j = 0; j < 4; j++) {
      const h = y + 6 + j * 6;
      doku += yol(S, `M0 ${h} Q${orta / 2} ${h-9} ${orta} ${h} T${S.w} ${h}`, 'none', 'clin', 1.2);
    }
    for (let x = orta - 86; x > -60; x -= 56) doku += grup(x, y, hucre);
    for (let x = orta + 30; x < S.w; x += 56) doku += grup(x, y, hucre);
    return doku;
  }

  VIZ.a24a_hemostaz = el => SEKIL.sahne(el, {
    baslik: 'Final common pathway and fibrin mesh', vb: [600, 272], vbDar: [360, 272], hareket: true, sure: 8,
    secenek: secim('View', ['Classical model', 'Cell surface', 'Haemophilia']),
    metin: ({ durum }) => ({
      'Classical model': 'The intrinsic pathway, started by collagen, and the extrinsic pathway, started by tissue factor, converge at factor X. The resulting fibrin forms a mesh around the platelets adhering to the damaged surface. [[K3 s. 371–372]]',
      'Cell surface': 'The response that starts on the tissue factor-bearing cell produces a small amount of thrombin. The response is amplified on the platelet surface, and in the propagation phase abundant thrombin and fibrin are formed. [[K3 s. 372]]',
      'Haemophilia': 'Initiation and amplification are relatively preserved. In the propagation phase, insufficient thrombin is generated on the platelet surface, so fibrin support remains weak. [[K3 s. 372]]',
    })[durum],
    ciz(S, t, { durum }) {
      const x = S.w / 2, klasik = durum === 'Classical model', eksik = durum === 'Haemophilia';
      let govde = duvar(S, 215);
      const asama = ilerleme(t, 4);
      govde += trombosit(S, x-23, 201, -12, .67) + trombosit(S, x+24, 202, 10, .65)
        + trombosit(S, x+4, 158 + 27 * asama, -3, .64);
      let ag = '';
      for (let i = 0; i < (eksik ? 2 : 8); i++) {
        const a = -54 + i * 10;
        ag += yol(S, `M${a} 213q8 -21 25 -33 M${-a} 213q-6 -18 -25 -32`, 'none', 'accent', 1.6);
      }
      govde += `<g opacity="${.2 + .8 * asama}" transform="translate(${x} 0)">${ag}</g>`;
      const kol = S.dar ? 92 : 140;
      if (klasik) {
        for (const yon of [-1, 1]) {
          const a = x + yon * kol;
          const iz = [ [a, 33], [a, 48], [x + yon * 24, 75] ];
          govde += S.t(a, 24, yon < 0 ? 'Collagen · XII' : 'Tissue factor · VII', ortada)
            + S.ok(iz, { renk: 'basic' }) + S.akis(iz, t, { n: 2, renk: 'basic', r: 3 });
        }
        govde += S.t(x, 84, 'FX', ortada) + S.ok([ [x, 93], [x, 110] ], { renk: 'basic' });
      } else {
        govde += S.t(x-kol, 32, 'Tissue factor-bearing cell', ortada)
          + grup(x-kol, 70, yol(S, 'M-37 6 Q-32 -18 -9 -14 Q1 -20 17 -12 Q35 -9 39 2 Q18 15 -14 11Z', 'clin-soft', 'clin')
            + yol(S, 'M-12 0 Q-3 -11 9 -3 Q6 7 -8 6Z', 'clin','none'))
          + S.ok([ [x-kol+35, 76], [x-20, 165] ], { renk: 'clin' })
          + S.akis([ [x-kol+35, 76], [x-20, 165] ], t, { n: 2, renk: 'clin', r: 3 });
        const cikis = [ [x+16, 164], [x+kol-8, 93] ];
        govde += S.t(x+kol, 73, eksik ? 'Thrombin ↓' : 'Abundant thrombin', ortada)
          + S.ok(cikis, { renk:'accent', soluk:eksik })
          + S.akis(cikis, t, { n:eksik ? 1 : 5, renk:'accent', r:3 });
      }
      if (klasik) govde += S.t(x, 132, 'Thrombin', ortada)
        + S.akis([ [x, 139], [x, 169] ], t, { n:4, renk:'accent', r:3 });
      return govde + S.t(x, 265, eksik ? 'Sparse fibrin mesh' : 'Platelet plug and fibrin mesh', ortada);
    },
  });

  // İki yapraklı zarın kesiti. Silindirik kuyruklar hücre içini plazmadan ayırır.
  function zar(S, y) {
    let svg = yol(S, `M0 ${y}H${S.w}V${S.h}H0Z`, 'basic-soft', 'none');
    const lipid = yol(S, 'M0 2l-2 7m4 -7 1 7 M0 19l-2 -6m4 6 1 -6', 'none', 'basic', 1)
      + S.daire(0, 0, 2.8, { dolgu:'basic', renk:'basic' })
      + S.daire(0, 21, 2.8, { dolgu:'basic', renk:'basic' });
    return svg + tekrar(Math.ceil(S.w / 9), i => grup(4 + i*9, y, lipid));
  }
  function enzim(S, x, y) {
    return grup(x, y, yol(S, 'M-36 9 Q-45 -10 -30 -22 Q-17 -33 -9 -19 L-4 -10 Q2 -4 8 -14 L14 -24 Q39 -29 40 -3 Q45 14 30 20 Q21 32 3 26 Q-17 29 -24 21 Q-34 20 -36 9Z', 'clin-soft', 'clin', 2.4));
  }
  function ilac(S, x, y, don = 0) {
    return grup(x, y, yol(S, 'M-9 -5 L-1 -10 8 -5 8 4 1 9 -8 5Z','accent','paper',1.4), don);
  }
  VIZ.a24a_cox_pde = el => SEKIL.sahne(el, {
    baslik:'Inhibition of platelet enzymes', vb:[600,250], vbDar:[360,250], hareket:true, sure:6,
    secenek:secim('Platelet', ['No drug', 'Aspirin', 'Dipyridamole']),
    metin: ({durum}) => ({
      'No drug':'TXA₂ released from the platelet increases aggregation of neighbouring platelets. [[K3 s. 371]]',
      'Aspirin':'Aspirin irreversibly acetylates COX. TXA₂ production falls. [[K3 s. 372]]',
      'Dipyridamole':'At high doses dipyridamole inhibits platelet phosphodiesterase. Intraplatelet cAMP rises and calcium falls. [[K3 s. 373]]',
    })[durum],
    ciz(S, t, {durum}) {
      const x = S.w * .32, b = S.w * .72;
      const pde = durum === 'Dipyridamole', blok = durum !== 'No drug';
      let s = zar(S, 96) + enzim(S,x,169) + S.t(x, 224, pde ? 'PDE' : 'COX-1', ortada);
      if (blok) s += ilac(S, x, 131 + 24 * ilerleme(t, 1.3));
      if (pde) {
        s += S.t(b, 159, 'cAMP ↑', ortada) + S.t(b, 213, 'Ca²⁺ ↓', ortada);
        s += tekrar(6, i => S.daire(b - 27 + 10*i, 174 + 3*Math.sin(t+i), 3, {renk:'accent',dolgu:'accent'}));
        s += S.t(S.w/2, 52, 'High-dose dipyridamole', ortada);
      } else {
        const iz = [ [x+40, 166], [b-17, 148], [b, 102], [b+4, 57] ];
        s += S.ok(iz, {renk:'basic', soluk:blok}) + S.akis(iz, t, {renk:'basic', n:blok ? 1 : 6, r:4})
          + S.t(b, 36, blok ? 'TXA₂ ↓' : 'TXA₂ release', ortada);
      }
      return s + S.t(10, 87, 'Plasma', {c:'k m'});
    },
  });

  function integrin(S, x, y, acik) {
    const kol = acik ? 'M-7 18Q-13 -4 -19 -15T-14 -49Q-10 -60 -3 -59' : 'M-7 18Q-9 -12 -19 -26Q-24 -39 -12 -38L1 -26';
    const es = acik ? 'M8 18Q13 -1 4 -17Q-1 -26 6 -44Q13 -59 1 -62' : 'M8 18Q15 -4 4 -23Q-4 -39 6 -32L13 -23';
    return grup(x,y,yol(S,kol,'none','basic',8) + yol(S,es,'none','clin',7));
  }
  VIZ.a24a_adp = el => SEKIL.sahne(el, {
    baslik:'P2Y₁₂ signalling and GP IIb/IIIa', vb:[600,244], vbDar:[360,244], hareket:true, sure:6,
    secenek:secim('Binding', ['ADP', 'Clopidogrel', 'Ticagrelor']),
    metin: ({durum}) => ({
      ADP:'Binding of ADP to P2Y₁₂ switches GP IIb/IIIa into a form suitable for cross-linking between platelets. [[K3 s. 373]]',
      'Clopidogrel':'The active metabolite of clopidogrel forms an irreversible disulphide bond with P2Y₁₂. GP IIb/IIIa stays inactive. [[K3 s. 373]]',
      'Ticagrelor':'Ticagrelor blocks the effect of ADP by binding to a different site on the receptor. [[K3 s. 374]]',
    })[durum],
    ciz(S,t,{durum}) {
      const x = S.w*.27, b = S.w*.75, aktif = durum === 'ADP', yan = durum === 'Ticagrelor';
      const u = ilerleme(t,1.6);
      let s = zar(S,132);
      const kivrim = yol(S,'M-31 9 Q-40 -15 -29 -23 Q-22 -28 -16 -17 Q-8 -5 -1 -16 Q6 -34 17 -23 Q28 -14 24 6 L20 31 Q16 43 11 31 L8 12 Q4 1 1 21 L-2 33 Q-7 41 -10 25 L-14 8 Q-18 2 -18 24 Q-21 41 -27 30Z','clin-soft','clin',2.5);
      s += grup(x,132,kivrim) + integrin(S,b,132,aktif && u >= .98);
      const adpY = aktif ? 60 + 58*u : 60 + 18*u;
      s += grup(x-8,adpY,yol(S,'M-12 0l7 -7 8 3 4 8 -8 4Z','basic','basic'))
        + S.t(x-8,adpY-15,'ADP',ortada);
      if (!aktif) s += ilac(S, yan ? x+48-22*u : x-8, yan ? 100+28*u : 90+27*u);
      s += S.t(x,193,'P2Y₁₂',ortada) + S.t(b,193,'GP IIb/IIIa',ortada)
        + S.t(b,46,aktif && u >= .98 ? 'Active' : 'Inactive',ortada);
      const iz = [ [x+21,211], [b-15,211] ];
      if (aktif) {
        if (u >= .98) s += S.ok(iz,{renk:'basic'}) + S.akis(iz,t,{renk:'basic',n:3,r:3});
      }
      else s += S.cizgi([ [x+21,211],[S.w/2,211] ], {renk:'accent'})
        + S.cizgi([ [S.w/2,203],[S.w/2,219] ], {renk:'accent',w:4});
      return s;
    },
  });

  VIZ.a24a_gp = el => SEKIL.sahne(el, {
    baslik:'Adhesion and platelet-to-platelet binding', vb:[600,254], vbDar:[360,254], hareket:true, sure:7,
    secenek:secim('Receptor', ['Free', 'Blocked by antagonist']),
    metin: ({durum}) => durum === 'Free'
      ? 'Adhesion to the damaged surface and binding of platelets to one another are two separate events. Active GP IIb/IIIa facilitates cross-linking between platelets. [[K3 s. 371]] [[K3 s. 373]]'
      : 'The antagonist blocks aggregation via GP IIb/IIIa. The lower platelet still adheres to the damaged wall. [[K3 s. 374]]',
    ciz(S,t,{durum}) {
      const x = S.w/2, blok = durum !== 'Free', u = ilerleme(t,2.5);
      const ust = blok ? 60+4*Math.sin(t) : 59+28*u;
      let s = duvar(S,209) + trombosit(S,x,185,0,1.34) + trombosit(S,x,ust,176,1.1);
      const altUc = 146, ustUc = ust+37;
      s += grup(x,160,integrin(S,0,0,true),0,.26)
        + grup(x,ust+21,integrin(S,0,0,true),180,.26);
      if (blok) s += ilac(S,x,altUc-3) + ilac(S,x,ustUc+3);
      else {
        const bag = yol(S,`M${x} ${altUc} C${x-13} ${altUc-7} ${x+14} ${ustUc+7} ${x} ${ustUc}`,'none','accent',4);
        s += `<g opacity="${u}">${bag}</g>`;
      }
      const a = S.dar ? 10 : 55;
      s += S.t(a,134,blok ? 'Block' : 'Cross-link', {c:'b'})
        + S.cizgi([ [a+(blok ? 63 : 94),129], [x-12,blok ? altUc-3 : (altUc+ustUc)/2] ],{renk:'muted',w:1})
        + S.t(x,23,'Circulating platelet',ortada)
        + S.t(x,249,'Adhesion to the damaged surface',ortada);
      return s;
    },
  });
})();
