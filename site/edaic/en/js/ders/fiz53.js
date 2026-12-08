/* Bölüm 53 · Sinapslar ve nöromüsküler kavşak — SEKIL kiti bileşenleri */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const REF = window.REF || ((s) => s);

  /* 1) Kimyasal sinaps vs elektriksel sinaps */
  VIZ.f53_tur = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 390], hareket: true, sure: 6,
    baslik: 'Chemical versus electrical synapse',
    secenek: { id: 'tip', ad: 'Synapse type', liste: [{ d: 'kim', ad: 'Chemical synapse' }, { d: 'el', ad: 'Electrical synapse' }] },
    ciz: (S, t, p) => {
      let s = '';
      if (p.tip === 'kim') {
        if (!S.dar) {
          s += S.kutu(36, 48, 210, 172, { dolgu: 'basic-soft', renk: 'basic', r: 14 });
          s += S.t(141, 74, 'Presynaptic terminal bouton', { a: 'middle', c: 'b k' });
          s += S.t(141, 94, '(e.g. α-motor neurone)', { a: 'middle', c: 'k m' });
          [[95, 132], [140, 122], [185, 132], [118, 168], [172, 168]].forEach(([cx, cy]) => {
            s += S.daire(cx, cy, 13, { dolgu: 'paper', renk: 'basic' });
            s += S.daire(cx, cy, 3.5, { dolgu: 'accent', renk: 'none' });
          });
          s += S.ok([[8, 134], [34, 134]], { renk: 'warn', w: 2.5 });
          s += S.t(22, 118, 'AP', { a: 'middle', c: 'b k', renk: 'warn' });

          s += S.cizgi([[246, 42], [246, 226]], { renk: 'muted', kesik: true, w: 1.2 });
          s += S.cizgi([[348, 42], [348, 226]], { renk: 'muted', kesik: true, w: 1.2 });
          s += S.t(297, 26, 'Synaptic cleft (20–50 nm)', { a: 'middle', c: 'b k', renk: 'accent' });
          s += S.akis([[248, 120], [346, 120]], t, { renk: 'accent', n: 3, hiz: 0.42, r: 4.5 });
          s += S.akis([[248, 164], [346, 164]], t, { renk: 'accent', n: 3, hiz: 0.42, r: 4.5 });

          s += S.kutu(348, 48, 256, 172, { dolgu: 'accent-soft', renk: 'accent', r: 14 });
          s += S.kutu(342, 108, 14, 24, { dolgu: 'paper', renk: 'accent', r: 4 });
          s += S.kutu(342, 152, 14, 24, { dolgu: 'paper', renk: 'accent', r: 4 });
          s += S.t(478, 76, 'Postsynaptic membrane', { a: 'middle', c: 'b k' });
          s += S.t(478, 96, '(e.g. motor end-plate)', { a: 'middle', c: 'k m' });
          s += S.t(480, 132, ['Excitatory: glutamate (>90%),', 'NMJ nicotinic ACh'], { a: 'middle', c: 'k' });
          s += S.t(480, 174, ['Inhibitory: GABA, glycine,', 'kardiyak M₂ ACh'], { a: 'middle', c: 'k m' });

          s += S.rozet(185, 258, 'Unidirectional (pre → post)', { dolgu: 'basic-soft', renk: 'basic', w: 205 });
          s += S.rozet(450, 258, 'Synaptic delay present', { dolgu: 'warn-soft', renk: 'warn', w: 200 });
        } else {
          s += S.kutu(20, 18, 340, 102, { dolgu: 'basic-soft', renk: 'basic', r: 12 });
          s += S.t(190, 42, 'Presynaptic terminal bouton', { a: 'middle', c: 'b k' });
          [[95, 82], [158, 82], [222, 82], [285, 82]].forEach(([cx, cy]) => {
            s += S.daire(cx, cy, 12, { dolgu: 'paper', renk: 'basic' });
            s += S.daire(cx, cy, 3.5, { dolgu: 'accent', renk: 'none' });
          });
          s += S.t(190, 146, 'Synaptic cleft (20–50 nm)', { a: 'middle', c: 'b k', renk: 'accent' });
          s += S.akis([[90, 122], [90, 184]], t, { renk: 'accent', n: 3, hiz: 0.45, r: 4 });
          s += S.akis([[290, 122], [290, 184]], t, { renk: 'accent', n: 3, hiz: 0.45, r: 4 });

          s += S.kutu(20, 186, 340, 112, { dolgu: 'accent-soft', renk: 'accent', r: 12 });
          s += S.kutu(78, 179, 24, 14, { dolgu: 'paper', renk: 'accent', r: 4 });
          s += S.kutu(278, 179, 24, 14, { dolgu: 'paper', renk: 'accent', r: 4 });
          s += S.t(190, 214, 'Postsynaptic membrane (e.g. motor end-plate)', { a: 'middle', c: 'b k' });
          s += S.t(190, 240, 'Excitatory: glutamate (>90%), NMJ ACh', { a: 'middle', c: 'k' });
          s += S.t(190, 264, 'Inhibitory: GABA, glycine, cardiac M₂', { a: 'middle', c: 'k m' });

          s += S.rozet(190, 326, 'Unidirectional (pre → post)', { dolgu: 'basic-soft', renk: 'basic', w: 230 });
          s += S.rozet(190, 360, 'Synaptic delay present', { dolgu: 'warn-soft', renk: 'warn', w: 230 });
        }
      } else {
        if (!S.dar) {
          s += S.t(320, 28, 'Gap junctions', { a: 'middle', c: 'b k', renk: 'ok' });
          s += S.kutu(44, 48, 254, 172, { dolgu: 'ok-soft', renk: 'ok', r: 14 });
          s += S.kutu(342, 48, 254, 172, { dolgu: 'ok-soft', renk: 'ok', r: 14 });
          [88, 126, 164].forEach((yy) => {
            s += S.kutu(290, yy, 60, 18, { dolgu: 'paper', renk: 'ok', r: 5 });
          });
          s += S.t(171, 76, 'Presynaptic cell', { a: 'middle', c: 'b k' });
          s += S.t(469, 76, 'Postsynaptic cell', { a: 'middle', c: 'b k' });
          s += S.akis([[100, 97], [540, 97]], t, { renk: 'ok', n: 4, hiz: 0.85, r: 4.5 });
          s += S.akis([[100, 173], [540, 173]], t, { renk: 'ok', n: 4, hiz: 0.85, r: 4.5, ters: true });
          s += S.t(171, 138, 'Direct flow of local current', { a: 'middle', c: 'k m' });
          s += S.t(469, 138, 'Example: cardiac muscle', { a: 'middle', c: 'k m' });

          s += S.rozet(185, 258, 'Bidirectional (pre ↔ post)', { dolgu: 'ok-soft', renk: 'ok', w: 210 });
          s += S.rozet(450, 258, 'No synaptic delay', { dolgu: 'accent-soft', renk: 'accent', w: 205 });
        } else {
          s += S.kutu(20, 18, 340, 102, { dolgu: 'ok-soft', renk: 'ok', r: 12 });
          s += S.t(190, 44, 'Presynaptic cell', { a: 'middle', c: 'b k' });
          s += S.t(190, 68, 'Local electrical current', { a: 'middle', c: 'k m' });
          s += S.kutu(20, 170, 340, 108, { dolgu: 'ok-soft', renk: 'ok', r: 12 });
          [100, 190, 280].forEach((xx) => {
            s += S.kutu(xx - 10, 114, 20, 62, { dolgu: 'paper', renk: 'ok', r: 5 });
          });
          s += S.akis([[100, 88], [100, 210]], t, { renk: 'ok', n: 3, hiz: 0.85, r: 4 });
          s += S.akis([[280, 88], [280, 210]], t, { renk: 'ok', n: 3, hiz: 0.85, r: 4, ters: true });
          s += S.t(190, 232, 'Postsynaptic cell (e.g. cardiac muscle)', { a: 'middle', c: 'b k' });
          s += S.t(190, 256, 'Rapid conduction through gap junctions', { a: 'middle', c: 'k m' });

          s += S.rozet(190, 314, 'Bidirectional (pre ↔ post)', { dolgu: 'ok-soft', renk: 'ok', w: 235 });
          s += S.rozet(190, 350, 'No synaptic delay', { dolgu: 'accent-soft', renk: 'accent', w: 235 });
        }
      }
      return s;
    },
    metin: (p) => REF(p.tip === 'kim'
      ? '<b>Chemical synapse.</b> The action potential releases neurotransmitter into the 20–50 nm synaptic cleft; because release, diffusion and receptor binding take time, there is a synaptic delay and transmission is unidirectional. Switch to the electrical synapse. [[K1 s. 231]]'
      : '<b>Electrical synapse.</b> Gap junctions join the cells; the presynaptic action potential directly generates a local current in the postsynaptic cell. There is no synaptic delay, transmission is faster and passes in both directions (e.g. cardiac muscle). [[K1 s. 231]]'),
  });

  /* 2) Kimyasal sinapsta salınım ve sonlandırma (4 adım) */
  VIZ.f53_iletim = (el) => SEKIL.adim(el, {
    vb: [640, 300], vbDar: [380, 330], hareket: true, oto: false,
    baslik: 'Neurotransmitter release and clearance at a chemical synapse',
    ortak: (S) => {
      const w = S.w, cx = w / 2, bw = S.dar ? 336 : 470, bx = cx - bw / 2;
      let s = '';
      s += S.kutu(bx, 18, bw, 118, { dolgu: 'basic-soft', renk: 'basic', r: 16 });
      s += S.t(cx, 40, S.dar ? 'Terminal bouton (active zone)' : 'Terminal bouton (presynaptic membrane and active zone)', { a: 'middle', c: 'b k' });
      s += S.t(S.dar ? 68 : 95, 168, 'Synaptic cleft', { a: 'middle', c: 'k m' });
      s += S.kutu(bx, 202, bw, 76, { dolgu: 'accent-soft', renk: 'accent', r: 12 });
      s += S.t(cx, 260, S.dar ? 'Postsynaptic membrane and receptors' : 'Postsynaptic membrane and specific receptors', { a: 'middle', c: 'b k' });
      return s;
    },
    adimlar: [
      {
        ad: 'Ca²⁺ entry',
        metin: REF('An action potential reaching the terminal bouton opens N-type voltage-gated Ca²⁺ channels; Ca²⁺ diffuses from the ECF into the cell down its electrochemical gradient. [[K1 s. 232]]'),
        ciz: (S, t) => {
          const cx = S.w / 2, lx = S.dar ? 34 : 108;
          let s = '';
          s += S.kutu(lx - 10, 68, 22, 30, { dolgu: 'warn-soft', renk: 'warn', r: 4 });
          s += S.t(lx + 18, 62, 'N-type Ca²⁺ channel (open)', { c: 'b k', renk: 'warn' });
          s += S.akis([[lx - 22, 83], [lx + 42, 83]], t, { renk: 'warn', n: 3, hiz: 0.55, r: 4.5 });
          [cx - 48, cx, cx + 48].forEach((vx) => {
            s += S.daire(vx, 112, 14, { dolgu: 'paper', renk: 'basic' });
            s += S.daire(vx, 112, 4, { dolgu: 'accent', renk: 'none' });
          });
          [-55, 0, 55].forEach((dx) => {
            s += S.kutu(cx + dx - 11, 194, 22, 16, { dolgu: 'paper', renk: 'muted', r: 4 });
          });
          return s;
        },
      },
      {
        ad: 'SNARE and exocytosis',
        metin: REF('Axonal Ca²⁺ binds synaptotagmin on the vesicle membrane and, together with SNARE proteins, triggers exocytosis of 50–100 vesicles at the active zone. [[K1 s. 232]]'),
        ciz: (S, t) => {
          const cx = S.w / 2;
          let s = '';
          [-55, 0, 55].forEach((dx) => {
            s += S.daire(cx + dx, 130, 14, { dolgu: 'paper', renk: 'warn', w: 2 });
            s += S.akis([[cx + dx, 130], [cx + dx, 174]], t, { renk: 'accent', n: 3, hiz: 0.6, r: 4 });
            s += S.kutu(cx + dx - 11, 194, 22, 16, { dolgu: 'paper', renk: 'muted', r: 4 });
          });
          s += S.rozet(cx, 82, S.dar ? 'Ca²⁺ + synaptotagmin/SNARE (50–100)' : 'Ca²⁺ + synaptotagmin + SNARE → 50–100 vesicles', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 314 : 355 });
          return s;
        },
      },
      {
        ad: 'Diffusion and binding',
        metin: REF('The neurotransmitter crosses the synaptic cleft down its concentration gradient and binds postsynaptic receptors; the membrane is excited or inhibited. [[K1 s. 232–233]]'),
        ciz: (S, t) => {
          const cx = S.w / 2;
          let s = '';
          [-55, 0, 55].forEach((dx) => {
            s += S.akis([[cx + dx, 140], [cx + dx, 196]], t, { renk: 'accent', n: 3, hiz: 0.5, r: 4 });
            s += S.kutu(cx + dx - 13, 192, 26, 20, { dolgu: 'ok-soft', renk: 'ok', r: 4 });
            s += S.akis([[cx + dx, 196], [cx + dx, 240]], t, { renk: 'ok', n: 2, hiz: 0.55, r: 3.8 });
          });
          s += S.rozet(cx, 92, 'Diffusion down the concentration gradient', { dolgu: 'accent-soft', renk: 'accent', w: 285 });
          return s;
        },
      },
      {
        ad: 'Termination (3 routes)',
        metin: REF('To prevent repeated stimulation the messenger is removed in three ways: 1) diffusion out of the cleft (slow), 2) enzymatic breakdown (AChE) and 3) neuronal reuptake (NA, DA; target of SSRIs and cocaine). [[K1 s. 235]]'),
        ciz: (S, t) => {
          const cx = S.w / 2, rx = S.dar ? cx + 150 : cx + 195;
          let s = '';
          s += S.ok([[cx + 68, 174], [rx, 174]], { renk: 'muted', w: 2 });
          s += S.t(rx - 4, 158, '1 · Diffusion', { a: 'end', c: 'b k', renk: 'muted' });

          s += S.rozet(cx - 12, 174, '2 · Breakdown (AChE)', { dolgu: 'warn-soft', renk: 'warn', w: 152 });

          s += S.akis([[cx - 102, 182], [cx - 102, 92]], t, { renk: 'ok', n: 3, hiz: 0.5, r: 4 });
          s += S.t(cx, 84, S.dar ? '3 · Neuronal reuptake (NA, DA)' : '3 · Neuronal reuptake (active transport: NA, DA)', { a: 'middle', c: 'b k', renk: 'ok' });
          s += S.t(cx, 108, S.dar ? 'Block: SSRIs (5-HT), cocaine (DA)' : 'Reuptake block: SSRIs (5-HT), cocaine (DA)', { a: 'middle', c: 'k m' });
          return s;
        },
      },
    ],
  });

  /* 3) EPSP toplaması ve IPSP (K⁺ çıkışı vs Cl⁻ klempi) */
  VIZ.f53_potansiyel = (el) => SEKIL.grafik(el, {
    vb: [640, 320], vbDar: [380, 340],
    baslik: 'Postsynaptic potentials: EPSP, K⁺ IPSP and the chloride clamp',
    secenek: {
      id: 'mod', ad: 'Response type',
      liste: [{ d: 'epsp', ad: 'EPSP and summation' }, { d: 'ipsp_k', ad: 'IPSP (K⁺ efflux)' }, { d: 'ipsp_cl', ad: 'IPSP (Cl⁻ clamp)' }],
    },
    param: [{ id: 'vez', ad: 'Number of excitatory vesicles releasing transmitter simultaneously (schematic)', min: 1, max: 40, adim: 1, deger: 1 }],
    x: { min: 0, max: 30, ad: 'Time (ms)', adimlar: [0, 5, 10, 15, 20, 25, 30] },
    y: { min: -90, max: 35, ad: 'Postsynaptic potential (mV)', adimlar: [-90, -70, -55, -30, 0, 30] },
    yatay: () => [
      { y: -55, ad: 'Threshold (−55 mV)', renk: 'warn' },
      { y: -70, ad: 'RMP (−70 mV)', renk: 'muted' },
    ],
    dikey: () => [{ x: 5, ad: 'Release', renk: 'muted' }],
    egriler: [
      {
        renk: 'accent', w: 3,
        goster: (p) => p.mod === 'epsp',
        f: (x, p) => {
          if (x < 5) return -70;
          const u = x - 5, amp = p.vez * 0.5;
          if (amp < 15.2) return -70 + amp * (u / 2.2) * Math.exp(1 - u / 2.2);
          if (u < 1.8) return -70 + (15.5 * u) / 1.8;
          if (u < 3.0) return -54.5 + 84.5 * Math.sin(((u - 1.8) / 1.2) * (Math.PI / 2));
          if (u < 5.2) return 30 - 108 * ((u - 3.0) / 2.2);
          return -70 - 8 * Math.exp(-(u - 5.2) / 3.2);
        },
      },
      {
        renk: 'clin', w: 3, ad: 'K⁺ efflux → hyperpolarisation', adYer: 0.55,
        goster: (p) => p.mod === 'ipsp_k',
        f: (x) => {
          if (x < 5) return -70;
          const u = x - 5;
          return -70 - 13 * (u / 3.5) * Math.exp(1 - u / 3.5);
        },
      },
      {
        renk: 'clin', w: 3, ad: 'Cl⁻ only (E_Cl = −70 mV)', adYer: 0.72,
        goster: (p) => p.mod === 'ipsp_cl',
        f: () => -70,
      },
      {
        renk: 'accent', w: 2.6, kesik: true, ad: 'EPSP under Cl⁻ clamp', adYer: 0.42,
        goster: (p) => p.mod === 'ipsp_cl',
        f: (x, p) => {
          if (x < 5) return -70;
          const u = x - 5, amp = p.vez * 0.5 * 0.32;
          return -70 + amp * (u / 2.2) * Math.exp(1 - u / 2.2);
        },
      },
    ],
    ek: (S, p, X, Y) => {
      if (p.mod === 'epsp' && p.vez === 1) {
        return S.rozet(X(16.5), Y(-34), '1 vesicle = +0.5 mV miniature EPSP', { dolgu: 'accent-soft', renk: 'accent', w: S.dar ? 255 : 265 });
      }
      if (p.mod === 'epsp' && p.vez * 0.5 >= 15.2) {
        return S.rozet(X(18.5), Y(18), S.dar ? 'Threshold exceeded → AP (+30 mV)' : 'Threshold exceeded → action potential (+30 mV)', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 220 : 295 });
      }
      return '';
    },
    okuma: (p) => {
      if (p.mod === 'epsp') {
        if (p.vez === 1) return REF('<b>EPSP · 1 vesicle.</b> Spontaneous exocytosis of a single vesicle produces only a miniature depolarisation of 0.5 mV; it cannot reach threshold (−55 mV) and decays back to −70 mV. Increase the number of vesicles. [[K1 s. 233–234]]');
        if (p.vez * 0.5 < 15.2) return REF(`<b>EPSP · ${p.vez} vesicles (summation +${(p.vez * 0.5).toFixed(1)} mV).</b> Net Na⁺ entry through non-specific cation channels depolarises the membrane, but the membrane potential remains below the −55 mV threshold. [[K1 s. 233–234]]`);
        return REF(`<b>Suprathreshold EPSP · ${p.vez} vesicles.</b> The summed depolarisation caused by simultaneous release from many vesicles exceeds the −55 mV threshold and triggers an action potential (+30 mV) in the postsynaptic cell. [[K1 s. 233–234]]`);
      }
      if (p.mod === 'ipsp_k') {
        return REF('<b>K⁺-mediated IPSP.</b> When ligand-gated K⁺ channels open, positively charged K⁺ ions flow from the cell into the synaptic cleft; the membrane hyperpolarises and moves away from threshold. [[K1 s. 233–234]]');
      }
      return REF(`<b>Cl⁻-mediated IPSP (chloride clamp).</b> Because the Cl⁻ Nernst potential (−70 mV) is about the same as the RMP, Cl⁻ entry alone barely changes the voltage; however, it becomes very difficult for the excitatory Na⁺ influx triggered by release from ${p.vez} vesicles to exceed Cl⁻ entry plus K⁺ efflux, so in the figure the EPSP stays below threshold. [[K1 s. 233]]`);
    },
  });

  /* 4) Genel anesteziklerin sinaptik hedefleri (GABAA ve NMDA) */
  VIZ.f53_ga = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 340], hareket: true, sure: 6,
    baslik: 'Effects of general anaesthetics at GABAA and NMDA receptors',
    secenek: {
      id: 'hedef', ad: 'Drug group',
      liste: [
        { d: 'bz', ad: 'GABAA · Benzodiazepine' },
        { d: 'iv', ad: 'GABAA · Propofol / Thiopental / Etomidate' },
        { d: 'nmda', ad: 'NMDA · Ketamine / N₂O / Xe' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, my = S.dar ? 154 : 146;
      let s = '';
      s += S.kutu(20, my - 28, S.w - 40, 56, { dolgu: 'bg', renk: 'line', r: 8 });
      s += S.t(24, my - 94, '↑ Extracellular (cleft)', { c: 'k m' });
      s += S.t(24, my + 68, '↓ Intracellular', { c: 'k m' });

      if (p.hedef === 'bz' || p.hedef === 'iv') {
        const subs = [[-96, 'β'], [-58, 'α'], [26, 'γ'], [64, 'α'], [102, 'β']];
        subs.forEach(([dx, ad]) => {
          s += S.kutu(cx + dx - 17, my - 46, 34, 92, { dolgu: 'clin-soft', renk: 'clin', r: 10, yazi: ad });
        });
        s += S.kutu(cx - 21, my - 46, 28, 92, { dolgu: 'paper', renk: 'clin', kesik: true, r: 4 });
        s += S.akis([[cx - 7, my - 78], [cx - 7, my + 78]], t, { renk: 'clin', n: p.hedef === 'iv' ? 5 : 4, hiz: 0.65, r: 4.5 });
        s += S.rozet(cx - (S.dar ? 102 : 112), my - 68, 'GABA', { dolgu: 'ok-soft', renk: 'ok', w: 68 });
        if (p.hedef === 'bz') {
          s += S.rozet(cx + (S.dar ? 66 : 74), my - 68, S.dar ? 'Benzodiazepine (α–γ)' : 'Benzodiazepine (between α and γ)', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 186 : 215 });
          s += S.rozet(cx, my + 106, S.dar ? '5-subunit GABAA · GABA affinity ↑' : '5-subunit GABAA · GABA affinity ↑ → Cl⁻ entry ↑', { dolgu: 'clin-soft', renk: 'clin', w: S.dar ? 320 : 410 });
        } else {
          s += S.rozet(cx + (S.dar ? 52 : 68), my + 68, 'Propofol / Thiopental / Etomidate', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 248 : 258 });
          s += S.rozet(cx, my + 108, S.dar ? 'Distant site → Cl⁻ conductance ↑' : 'Site distant from the GABA binding site → Cl⁻ conductance ↑ (inhibition ↑)', { dolgu: 'clin-soft', renk: 'clin', w: S.dar ? 285 : 420 });
        }
      } else {
        [[-74, '1'], [-38, '2'], [28, '3'], [64, '4']].forEach(([dx, ad]) => {
          s += S.kutu(cx + dx - 15, my - 46, 32, 92, { dolgu: 'basic-soft', renk: 'basic', r: 10, yazi: ad });
        });
        s += S.kutu(cx - 6, my - 46, 34, 92, { dolgu: 'crit-soft', renk: 'crit', r: 4, yazi: '✗' });
        s += S.rozet(cx - (S.dar ? 98 : 108), my - 68, 'Glutamate', { dolgu: 'paper', renk: 'muted', w: 108 });
        s += S.rozet(cx + (S.dar ? 72 : 82), my - 68, S.dar ? 'Ketamine (distant site)' : 'Ketamine (distant site)', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 176 : 188 });
        s += S.rozet(cx, my + 74, 'N₂O and Xe → NMDA antagonism', { dolgu: 'warn-soft', renk: 'warn', w: 278 });
        s += S.rozet(cx, my + 110, S.dar ? 'Tetrameric NMDA blocked → excitation ↓' : 'Tetrameric NMDA blocked → excitatory transmission reduced', { dolgu: 'basic-soft', renk: 'basic', w: S.dar ? 310 : 385 });
      }
      return s;
    },
    metin: (p) => {
      if (p.hedef === 'bz') return REF('<b>GABAA · Benzodiazepine.</b> On the five-subunit Cl⁻ channel, a benzodiazepine binds between the α and γ subunits at a site distinct from the GABA binding site and increases the receptor\'s affinity for GABA. [[K1 s. 234]]');
      if (p.hedef === 'iv') return REF('<b>GABAA · Propofol, thiopental and etomidate.</b> All three attach to a region distant from the GABA binding site and increase Cl⁻ conductance; their exact binding sites and the reason they differ from benzodiazepines are not yet known. [[K1 s. 234]]');
      return REF('<b>Tetrameric NMDA · Ketamine, N₂O and Xe.</b> Ketamine binds away from the glutamate site; the book describes this as a conformational change that prevents glutamate binding, but ketamine is in fact a non-competitive antagonist that blocks the channel pore. N₂O and xenon are also thought to reduce excitatory transmission through NMDA antagonism. [[K1 s. 234]]');
    },
  });

  /* 5) Nöromüsküler kavşak yapısı, vezikül havuzları ve iletim (4 adım) */
  VIZ.f53_nmj = (el) => SEKIL.adim(el, {
    vb: [640, 320], vbDar: [380, 360], hareket: true, oto: false,
    baslik: 'Structure of the neuromuscular junction and steps of transmission',
    ortak: (S) => {
      const w = S.w, cx = w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
      let s = '';
      s += S.kutu(bx, 16, bw, 126, { dolgu: 'basic-soft', renk: 'basic', r: 16 });
      const pts = [[bx, 220]];
      const folds = S.dar ? 3 : 5, step = bw / folds;
      for (let k = 0; k < folds; k++) {
        const x0 = bx + k * step;
        pts.push([x0 + step * 0.35, 220], [x0 + step * 0.35, 266], [x0 + step * 0.65, 266], [x0 + step * 0.65, 220], [x0 + step, 220]);
      }
      pts.push([bx + bw, 298], [bx, 298], [bx, 220]);
      s += S.cizgi(pts, { dolgu: 'accent-soft', renk: 'accent', w: 2 });
      return s;
    },
    adimlar: [
      {
        ad: 'Structure and 3 pools',
        metin: REF('In the terminal bouton, 1% of vesicles, each carrying ≈5000 ACh molecules (one quantum), are docked at the active zone. ≈80% are in the reserve pool and ≈20% in the stationary store; opposite them the end-plate crests carry >1,000,000 AChRs and the troughs contain AChE. [[K1 s. 235–236]]'),
        ciz: (S) => {
          const cx = S.w / 2;
          let s = '';
          s += S.kutu(cx - (S.dar ? 156 : 220), 28, S.dar ? 102 : 132, 46, { dolgu: 'paper', renk: 'muted', yazi: ['Stationary store', '≈%20'], yc: 'k m', lh: 15 });
          s += S.kutu(cx - (S.dar ? 46 : 72), 28, S.dar ? 202 : 292, 46, { dolgu: 'paper', renk: 'basic', yazi: ['Reserve pool ≈80%', '(replenishes the active zone)'], yc: 'b k', lh: 15 });
          s += S.rozet(cx, 122, 'Active zone 1% · 1 quantum ≈ 5000 ACh', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 310 : 320 });
          s += S.t(cx, 206, 'Crests: >1,000,000 nicotinic AChRs', { a: 'middle', c: 'b k', renk: 'accent' });
          s += S.t(cx, 286, 'Troughs (junctional folds): AChE', { a: 'middle', c: 'b k', renk: 'clin' });
          return s;
        },
      },
      {
        ad: '2αβδε and opening',
        metin: REF('Ca²⁺ entry releases >250,000 ACh molecules from 50–100 vesicles. When two ACh molecules bind the two α subunits of the cylindrical 5-subunit (2α, β, δ, ε) nicotinic AChR, the channel opens for ≈1 ms. [[K1 s. 236]]'),
        ciz: (S, t) => {
          const cx = S.w / 2;
          let s = '';
          s += S.rozet(cx, 54, '50–100 vesicles → >250,000 ACh', { dolgu: 'warn-soft', renk: 'warn', w: 270 });
          s += S.akis([[cx - 40, 138], [cx - 40, 218]], t, { renk: 'accent', n: 3, hiz: 0.6, r: 4 });
          s += S.akis([[cx + 40, 138], [cx + 40, 218]], t, { renk: 'accent', n: 3, hiz: 0.6, r: 4 });
          s += S.rozet(cx, 178, S.dar ? '2αβδε AChR: 2 ACh → 2α (≈1 ms)' : 'AChR (2α, β, δ, ε): 2 ACh → 2 α (open ≈1 ms)', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 300 : 365 });
          s += S.akis([[cx, 212], [cx, 278]], t, { renk: 'ok', n: 3, hiz: 0.7, r: 4.5 });
          s += S.t(cx, 290, S.dar ? 'Net cation entry (Na⁺ > K⁺)' : 'Net cation entry (Na⁺ in > K⁺ out)', { a: 'middle', c: 'b k', renk: 'ok' });
          return s;
        },
      },
      {
        ad: '70–80% safety margin',
        metin: REF('Because excess ACh is released, the end-plate potential (EPP) easily exceeds threshold and triggers the muscle action potential; 70–80% of AChRs must be blocked to stop transmission. [[K1 s. 236]]'),
        ciz: (S, t) => {
          const cx = S.w / 2, bw = S.dar ? 300 : 380, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 48, bw, 32, { dolgu: 'paper', renk: 'line', r: 8 });
          s += S.kutu(bx, 48, bw * 0.75, 32, { dolgu: 'warn-soft', renk: 'warn', r: 8, yazi: '70–80% AChR block threshold', yc: 'b k' });
          s += S.t(cx, 106, S.dar ? 'Safety margin: EPP easily exceeds threshold' : 'High safety margin: EPP easily exceeds threshold', { a: 'middle', c: 'b k' });
          s += S.akis([[cx - 20, 222], [cx - (S.dar ? 148 : 225), 222]], t, { renk: 'warn', n: 3, hiz: 0.65, r: 4.5 });
          s += S.akis([[cx + 20, 222], [cx + (S.dar ? 148 : 225), 222]], t, { renk: 'warn', n: 3, hiz: 0.65, r: 4.5 });
          s += S.rozet(cx, 252, S.dar ? 'Action potential in the muscle fibre' : 'Propagated action potential in the muscle fibre', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 275 : 320 });
          return s;
        },
      },
      {
        ad: 'AChE and other AChRs',
        metin: REF('AChE in the troughs (with anionic and esteratic sites) breaks ACh down into choline and acetic acid. Presynaptic AChRs mobilise the reserve pool through Na⁺ entry; extrajunctional AChRs are scarce in healthy muscle. [[K1 s. 236–237]]'),
        ciz: (S, t) => {
          const cx = S.w / 2;
          let s = '';
          s += S.rozet(cx, 50, S.dar ? 'Presynaptic AChR → reserve vesicles are mobilised' : 'Presynaptic AChR: Na⁺ entry → reserve vesicles are mobilised', { dolgu: 'basic-soft', renk: 'basic', w: S.dar ? 320 : 385 });
          s += S.akis([[cx - 85, 196], [cx - 85, 128]], t, { renk: 'ok', n: 3, hiz: 0.5, r: 4 });
          s += S.t(cx + 12, 174, S.dar ? 'Choline reuptake (ChAT)' : 'Choline reuptake → choline + acetyl-CoA (ChAT)', { a: 'middle', c: 'k' });
          s += S.rozet(cx, 248, S.dar ? 'AChE → choline + acetic acid' : 'AChE (anionic + esteratic sites) → choline + acetic acid', { dolgu: 'clin-soft', renk: 'clin', w: S.dar ? 260 : 405 });
          s += S.t(cx, 290, S.dar ? 'Outside the junction: few extrajunctional AChRs' : 'Membrane outside the junction: few extrajunctional AChRs', { a: 'middle', c: 'k m' });
          return s;
        },
      },
    ],
  });

  /* 6) NMJ'de etki eden ilaçlar ve toksinler */
  VIZ.f53_ilac = (el) => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [380, 360], hareket: true, sure: 6,
    baslik: 'Sites of action of drugs at the neuromuscular junction',
    secenek: {
      id: 'ilac', ad: 'Drug / mechanism',
      liste: [
        { d: 'pre', ad: 'Presynaptic blockers' },
        { d: 'suk', ad: 'Suxamethonium' },
        { d: 'nd', ad: 'Non-depolarising' },
        { d: 'ache', ad: 'Anticholinesterase' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      let s = '';
      s += S.kutu(bx, 18, bw, 108, { dolgu: 'basic-soft', renk: 'basic', r: 14 });
      s += S.t(cx, 40, 'Presynaptic terminal bouton', { a: 'middle', c: 'b k' });
      s += S.kutu(bx, 192, bw, 88, { dolgu: 'accent-soft', renk: 'accent', r: 14 });

      if (p.ilac === 'pre') {
        if (!S.dar) {
          s += S.kutu(bx + 14, 54, 152, 58, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Hemicholinium', 'Choline uptake ✗'], yc: 'b k', lh: 16 });
          s += S.kutu(cx - 82, 54, 164, 58, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Mg²⁺ / Aminoglycoside', 'Ca²⁺ channel ✗'], yc: 'b k', lh: 16 });
          s += S.kutu(bx + bw - 166, 54, 152, 58, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Botulinum toxin', 'SNAP-25 cleaved ✗'], yc: 'b k', lh: 16 });
        } else {
          s += S.t(cx, 64, '1 · Hemicholinium: choline uptake ✗', { a: 'middle', c: 'b k', renk: 'crit' });
          s += S.t(cx, 86, '2 · Mg²⁺ / aminoglycoside: Ca²⁺ channel ✗', { a: 'middle', c: 'b k', renk: 'warn' });
          s += S.t(cx, 108, '3 · Botulinum toxin: SNAP-25 cleaved ✗', { a: 'middle', c: 'b k', renk: 'crit' });
        }
        s += S.rozet(cx, 158, 'No ACh can be released into the cleft', { dolgu: 'paper', renk: 'muted', w: 265 });
        s += S.t(cx, S.dar ? 230 : 238, S.dar ? ['Motor end-plate remains unstimulated', '(e.g. Mg²⁺-induced weakness in pre-eclampsia)'] : 'Motor end-plate remains unstimulated (e.g. Mg²⁺-induced weakness in pre-eclampsia)', { a: 'middle', c: 'k m', lh: 18 });
      } else if (p.ilac === 'suk') {
        s += S.t(cx, 82, 'AChE cannot hydrolyse suxamethonium', { a: 'middle', c: 'b k', renk: 'warn' });
        s += S.rozet(cx, 156, S.dar ? 'Suxamethonium (2×ACh) → two α' : 'Suxamethonium (ACh–ACh) → two α subunits', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 285 : 350 });
        s += S.kutu(cx - 24, 182, 48, 26, { dolgu: 'ok-soft', renk: 'ok', yazi: 'Open', yc: 'b k' });
        s += S.akis([[cx, 168], [cx, 226]], t, { renk: 'warn', n: 3, hiz: 0.55, r: 4 });
        s += S.t(cx, 240, S.dar ? 'Sustained depolarisation → Na⁺ channel inactive' : 'Sustained depolarisation → voltage-gated Na⁺ channels inactive', { a: 'middle', c: 'b k', renk: 'crit' });
        s += S.t(cx, 264, 'Single firing (fasciculation) → flaccid paralysis', { a: 'middle', c: 'k' });
      } else if (p.ilac === 'nd') {
        s += S.t(cx, 82, 'Aminosteroids and benzylisoquinoliniums', { a: 'middle', c: 'b k' });
        s += S.rozet(cx, 156, S.dar ? 'Competitive block · No intrinsic activity' : 'Competitive antagonism with ACh · No intrinsic activity', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 295 : 385 });
        s += S.kutu(cx - 32, 182, 64, 26, { dolgu: 'crit-soft', renk: 'crit', yazi: 'Closed', yc: 'b k' });
        s += S.t(cx, 240, S.dar ? 'Insufficient ACh can bind → EPP subthreshold' : 'Insufficient ACh can bind → EPP stays below threshold', { a: 'middle', c: 'b k' });
        s += S.t(cx, 264, S.dar ? 'Flaccid paralysis without fasciculation' : 'Flaccid paralysis without initial contraction (fasciculation)', { a: 'middle', c: 'k m' });
      } else {
        s += S.akis([[cx - 50, 126], [cx - 50, 188]], t, { renk: 'ok', n: 4, hiz: 0.5, r: 4.5 });
        s += S.akis([[cx + 50, 126], [cx + 50, 188]], t, { renk: 'ok', n: 4, hiz: 0.5, r: 4.5 });
        s += S.rozet(cx, 158, S.dar ? 'Anticholinesterase → AChE blocked' : 'Anticholinesterase → AChE (anionic + esteratic) blocked', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 280 : 395 });
        s += S.t(cx, 236, S.dar ? 'AChE (anionic + esteratic) inhibition' : 'Reversible or irreversible AChE inhibition', { a: 'middle', c: 'b k', renk: 'ok' });
        s += S.t(cx, 262, S.dar ? 'ACh breakdown at the junction stops, effect prolonged' : 'ACh breakdown at the junction stops; ACh concentration and duration of effect increase', { a: 'middle', c: 'k' });
      }
      return s;
    },
    metin: (p) => {
      if (p.ilac === 'pre') return REF('<b>Presynaptic blockers.</b> Hemicholinium blocks choline uptake, Mg²⁺ and aminoglycosides block voltage-gated Ca²⁺ channels, and botulinum toxin targets the vesicle-docking protein SNAP-25; all prevent ACh release. [[K1 s. 236–237]]');
      if (p.ilac === 'suk') return REF('<b>Suxamethonium (depolarising block).</b> It consists of two ACh molecules joined end to end; it binds the two α subunits and opens the channel but is not broken down by AChE. While the membrane stays depolarised, fast voltage-gated Na⁺ channels cannot leave the inactive state: fasciculation is followed by flaccid paralysis. [[K1 s. 237]]');
      if (p.ilac === 'nd') return REF('<b>Non-depolarising muscle relaxants.</b> Aminosteroids and benzylisoquinoliniums compete with ACh for the AChR binding site; having no intrinsic activity, they produce flaccid paralysis without fasciculation. [[K1 s. 237]]');
      return REF('<b>Anticholinesterases.</b> They bind reversibly or irreversibly to the anionic and esteratic binding sites in the active centre of AChE and prevent ACh hydrolysis. [[K1 s. 236]]');
    },
  });

  /* 7) Miyastenia gravis: ardışık uyarılarda EPP ve güvenlik payı (% eşik) */
  VIZ.f53_mg = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'End-plate potential during repeated stimulation in myasthenia gravis',
    secenek: {
      id: 'durum', ad: 'View',
      liste: [{ d: 'norm', ad: 'Healthy NMJ' }, { d: 'mg', ad: 'Myasthenia gravis' }, { d: 'ikisi', ad: 'Compare both' }],
    },
    x: { min: 1, max: 6, ad: 'Successive action potentials (1 → 6)', adimlar: [1, 2, 3, 4, 5, 6] },
    y: { min: 0, max: 350, ad: 'EPP amplitude (% of threshold, schematic)', adimlar: [0, 100, 200, 300] },
    yatay: () => [{ y: 100, ad: 'Muscle AP threshold (100%)', renk: 'warn' }],
    egriler: [
      {
        renk: 'ok', w: 3, ad: 'Healthy NMJ', adYer: 0.72,
        goster: (p) => p.durum !== 'mg',
        f: (x) => 220 + 100 * Math.exp(-(x - 1) / 1.8),
      },
      {
        renk: 'crit', w: 3, ad: 'Myasthenia gravis', adYer: 0.68,
        goster: (p) => p.durum !== 'norm',
        f: (x) => 65 + 58 * Math.exp(-(x - 1) / 1.6),
      },
    ],
    noktalar: (p) => {
      const pts = [];
      for (let k = 1; k <= 6; k++) {
        if (p.durum !== 'mg') pts.push({ x: k, y: 220 + 100 * Math.exp(-(k - 1) / 1.8), renk: 'ok' });
        if (p.durum !== 'norm') pts.push({ x: k, y: 65 + 58 * Math.exp(-(k - 1) / 1.6), renk: 'crit' });
      }
      return pts;
    },
    okuma: (p) => {
      if (p.durum === 'norm') return REF('<b>Healthy NMJ.</b> Thanks to the wide safety margin (70–80% block threshold), with repeated stimulation the EPP comfortably exceeds the muscle action potential threshold (100%) every time. Switch to the myasthenia gravis view. [[K1 s. 236–237]]');
      if (p.durum === 'mg') return REF('<b>Myasthenia gravis.</b> Anti-AChR IgG (anti-MuSK in some of the 10% of patients who are AChR-seronegative) reduces the number of AChRs and flattens the folds, so the EPP is smaller; according to the book, autoimmune destruction of presynaptic AChRs also reduces mobilisation of the reserve pool, so with repeated stimulation the EPP falls below threshold (fatigable weakness). [[K1 s. 237]]');
      return REF('<b>Comparison.</b> In a healthy end-plate repeated stimuli stay within the safety margin, whereas in MG reduced ACh–AChR interaction and diminishing vesicle supply quickly push the EPP below threshold. [[K1 s. 237]]');
    },
  });

  /* 8) Denervasyon aşırı duyarlılığı ve süksametonyum hiperkalemisi */
  VIZ.f53_denerv = (el) => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [380, 360], hareket: true, sure: 6,
    baslik: 'Denervation hypersensitivity and extrajunctional receptors',
    secenek: {
      id: 'kas', ad: 'Muscle membrane',
      liste: [{ d: 'norm', ad: 'Normal muscle (2αβδε)' }, { d: 'den', ad: 'Denervated muscle (2αβδγ + suxamethonium)' }],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 540, bx = cx - bw / 2;
      let s = '';
      s += S.t(cx, 28, 'Extracellular fluid / plasma', { a: 'middle', c: 'k m' });
      s += S.kutu(bx, 110, bw, 108, { dolgu: p.kas === 'norm' ? 'ok-soft' : 'crit-soft', renk: p.kas === 'norm' ? 'ok' : 'crit', r: 16 });
      s += S.kutu(cx - 58, 98, 116, 24, { dolgu: 'accent-soft', renk: 'accent', yazi: 'Motor end-plate', yc: 'b k' });

      if (p.kas === 'norm') {
        [-32, 0, 32].forEach((dx) => {
          s += S.kutu(cx + dx - 8, 92, 16, 26, { dolgu: 'paper', renk: 'ok', r: 4 });
        });
        s += S.akis([[cx, 145], [cx, 54]], t, { renk: 'ok', n: 2, hiz: 0.45, r: 4 });
        s += S.t(cx, 158, S.dar ? 'AChR at the junction only (2α, β, δ, ε)' : 'Adult AChR at the junction only (2α, β, δ, ε)', { a: 'middle', c: 'b k' });
        s += S.t(cx, 184, 'Channel open ≈ 1 ms · Limited K⁺ efflux', { a: 'middle', c: 'k m' });
        s += S.rozet(cx, 258, 'Very few AChRs outside the junction', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 315 : 335 });
      } else {
        const n = S.dar ? 7 : 11;
        for (let k = 0; k < n; k++) {
          const rx = bx + 22 + (k * (bw - 44)) / (n - 1);
          s += S.kutu(rx - 7, 94, 14, 26, { dolgu: 'warn-soft', renk: 'crit', r: 3 });
          if (k % 2 === 0) s += S.akis([[rx, 154], [rx, 46]], t, { renk: 'crit', n: 2, hiz: 0.65, r: 4.2 });
        }
        s += S.rozet(cx, 62, S.dar ? 'Large K⁺ efflux → severe hyperkalaemia' : 'Large K⁺ efflux → life-threatening hyperkalaemia', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 305 : 395 });
        s += S.t(cx, 156, S.dar ? 'Fetal AChR over the whole membrane (ε → γ)' : 'Fetal-type extrajunctional AChR over the whole membrane (ε → γ)', { a: 'middle', c: 'b k', renk: 'crit' });
        s += S.t(cx, 182, S.dar ? 'Open ≤ 10 ms (burns, MND, CMT)' : 'Open time ≤ 10 ms (burns, spinal cord injury, MND, CMT)', { a: 'middle', c: 'k' });
        s += S.rozet(cx, 258, S.dar ? '<24 h safe · >24 h–100 days risk' : 'Book: <24 h safe · >24 h risk · declines after ≈100 days', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 318 : 425 });
      }
      return s;
    },
    metin: (p) => REF(p.kas === 'norm'
      ? '<b>Normal muscle (2αβδε).</b> ACh receptors are almost exclusively at the motor end-plate and stay open ≈1 ms when activated; the rise in plasma K⁺ after suxamethonium is limited. Switch to the denervated muscle view. [[K1 s. 236–238]]'
      : '<b>Denervated muscle (2αβδγ + suxamethonium).</b> The adult ε subunit is replaced by the fetal γ subunit and receptors spread over the whole muscle membrane. Suxamethonium keeps a large number of channels open for up to 10 ms, causing a large K⁺ efflux and fatal hyperkalaemia (according to the book the risk begins after 24 hours). [[K1 s. 237–238]]'),
  });
})();
