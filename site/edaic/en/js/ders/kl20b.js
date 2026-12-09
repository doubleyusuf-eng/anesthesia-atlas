(function () {
  'use strict';
  const VIZ = window.VIZ;
  const mid = {a:'middle', c:'b'};
  const midK = {a:'middle', c:'k'};
  // Dolgulu/çizgili serbest yol (renkler kit adlarıyla).
  const P = (S, d, dolgu, cizgi, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  // Düğüm noktaları arasında yumuşak (kosinüs) geçişli eğri.
  function yumusak(dugum, n = 14) {
    const out = [];
    for (let i = 0; i < dugum.length - 1; i++) {
      const [x0, y0] = dugum[i], [x1, y1] = dugum[i + 1];
      for (let k = 0; k < n; k++) { const u = k / n, e = (1 - Math.cos(Math.PI * u)) / 2; out.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * e]); }
    }
    out.push(dugum[dugum.length - 1]);
    return out;
  }
  // Üst ve alt eğri arasındaki alan.
  const alan = (S, ust, alt, dolgu, cizgi, op = 1) =>
    P(S, S.d(ust.concat(alt.slice().reverse())) + 'Z', dolgu, cizgi, 1.4, `;opacity:${op}`);

  /* ---------- 1) Biliş zaman noktaları: bildirilen oranlar + başlangıç ölçümünün önemi ---------- */
  VIZ.kl20b_zaman = el => SEKIL.sahne(el, {baslik:'Perioperative cognition: rates and baseline measurement',
    vb:[640,340], vbDar:[360,382], hareket:true, sure:8,
    secenek:{id:'g', ad:'View', liste:[{d:'oran',ad:'Reported rates'},{d:'normal',ad:'Normal cognition at baseline'},{d:'bozuk',ad:'Impaired cognition at baseline'}]},
    ciz(S, t, p) {
      const d = S.dar, L = d ? 50 : 72, R = S.w - (d ? 12 : 22), T = 34, B = d ? 292 : 250;
      const xs = [0.14, 0.5, 0.86].map(u => L + (R - L) * u);
      const zad = d ? ['Before', '1. hafta', '3. ay'] : ['Preoperative', 'First week', 'Up to three months'];
      let s = `<path d="M${L} ${T-6}V${B}H${R}" class="sk-eksen"/>`;
      xs.forEach((x, i) => { s += S.t(x, B + 22, zad[i], mid); });
      if (p.g === 'oran') {
        const Y = v => B - (B - T) * v / 40, bw = d ? 56 : 84, g = Math.min(1, t / 1.4);
        [0, 10, 20, 30, 40].forEach(v => { s += `<line x1="${L}" x2="${R}" y1="${Y(v)}" y2="${Y(v)}" class="sk-izgara"/>` + S.t(L - 8, Y(v) + 5, v + '\x25', {a:'end', c:'k m'}); });
        const bar = [
          {v:20, renk:'basic', yazi:'%20', grup:d ? ['Elective','artroplasti'] : ['Elective total joint','arthroplasty']},
          {v:30, renk:'accent', yazi:'≤ %30', grup:d ? ['Elderly','surgical patients'] : ['Older patients','undergoing surgery']},
          {v:10, v2:15, renk:'clin', yazi:'%10–15', grup:d ? ['> 60 years,','major surgery'] : ['> 60 years,','major surgery']}
        ];
        bar.forEach((b, i) => {
          const x = xs[i] - bw / 2, h = (B - Y(b.v)) * g;
          s += S.kutu(x, B - h, bw, h, {dolgu:b.renk + '-soft', renk:b.renk, r:4, w:2});
          if (b.v2) { const h2 = (Y(b.v) - Y(b.v2)) * g; s += S.kutu(x, B - h - h2, bw, h2, {dolgu:'paper', renk:b.renk, r:4, kesik:true}); }
          s += S.t(xs[i], Y(b.v2 || b.v) - 9, b.yazi, {a:'middle', c:'b', renk:b.renk});
          s += S.t(xs[i], B + (d ? 44 : 42), b.grup, {a:'middle', c:'k m', lh:d ? 17 : 15});
        });
        s += S.t(L + 4, T - 14, d ? 'Patients with impairment (%)' : 'Patients with cognitive impairment (%)', {c:'k m'});
        return s;
      }
      // Tek hasta izi (şematik test puanı).
      const Y = v => B - (B - T) * v / 100, xc = L + (R - L) * 0.3, esik = 60;
      s += `<rect x="${L}" y="${Y(esik)}" width="${R - L}" height="${B - Y(esik)}" style="fill:${S.renk('crit-soft')};opacity:.45"/>`;
      s += S.cizgi([ [L, Y(esik)], [R, Y(esik)] ], {renk:'crit', w:1.6, kesik:true}) + S.t(R - 4, Y(esik) + 18, 'Impairment threshold', {a:'end', c:'k', renk:'crit'});
      s += S.cizgi([ [xc, T - 4], [xc, B] ], {renk:'muted', w:1.4, kesik:true}) + S.t(xc + 6, T + 8, 'Surgery', {c:'k b', renk:'muted'});
      s += S.t(L + 4, T - 14, 'Neurobehavioural test score (schematic)', {c:'k m'});
      const iz = {
        normal: yumusak([ [L, 82], [xs[0], 82], [xc, 82], [xc + 18, 50], [xs[1], 53], [xs[2], 76], [R, 78] ].map(([x, v]) => [x, Y(v)])),
        bozuk: yumusak([ [L, 55], [xs[0], 55], [xc, 55], [xc + 18, 48], [xs[1], 52], [xs[2], 53], [R, 53] ].map(([x, v]) => [x, Y(v)]))
      };
      const diger = p.g === 'normal' ? 'bozuk' : 'normal';
      s += S.cizgi(iz[diger], {renk:'muted', w:2, soluk:true});
      s += S.cizgi(iz[p.g], {renk:p.g === 'normal' ? 'basic' : 'clin', w:3.5});
      const v0 = p.g === 'normal' ? 82 : 55, v1 = p.g === 'normal' ? 53 : 52;
      s += S.daire(xs[0], Y(v0), 7, {dolgu:'paper', renk:'ink', w:2.4});
      s += S.daire(xs[1], Y(v1), 7, {dolgu:'crit', renk:'paper', w:2});
      s += S.ok([ [xs[1] + 18, Y(v0)], [xs[1] + 18, Y(v1) - 6] ], {renk:'ink', w:2});
      s += S.cizgi([ [xs[0] + 9, Y(v0)], [xs[1] + 18, Y(v0)] ], {renk:'ink', w:1, kesik:true});
      s += S.t(xs[1] + 26, (Y(v0) + Y(v1)) / 2 + 5, p.g === 'normal' ? (d ? 'New loss' : 'New loss: large fall') : (d ? 'Small difference' : 'Small difference: pre-existing deficit'), {c:'k b'});
      s += S.t(xs[0], Y(v0) - 14, d ? 'Baseline' : 'Baseline measurement', {a:'middle', c:'k b'});
      const q = S.boyunca(iz[p.g], (t % 8) / 8);
      s += S.daire(q[0], q[1], 5.5, {dolgu:'accent', renk:'paper', w:2});
      return s;
    },
    metin:p => p.g === 'oran'
      ? 'The three columns come from three different patient groups: 20% of those presenting for elective total joint arthroplasty had impairment at baseline, the first-week test is abnormal in up to 30% of elderly patients having surgery, and POCD has been shown for up to three months in 10–15% of patients over 60 years of age who had major surgery. [[K7 s. 1741]] [[K7 s. 1744]]'
      : p.g === 'normal'
        ? 'In a patient who is above the threshold at baseline, a low test score in the first week indicates a new deficit. In some patients the deficit may persist or be permanent. [[K7 s. 1741]] [[K7 s. 1744]]'
        : 'In a patient who is already below the threshold at baseline, the test score in the first week is almost unchanged. Without a baseline measurement, this result may reflect an impairment present before surgery. [[K7 s. 1741]]'
  });

  /* ---------- 2) Deliryum: yatkınlık zemini + perioperatif tetikleyiciler (şematik eşik modeli) ---------- */
  VIZ.kl20b_risk = el => SEKIL.sahne(el, {baslik:'Predisposing and precipitating factors',
    vb:[640,310], vbDar:[360,346],
    param:[{id:'y', ad:'Number of predisposing factors', min:0, max:4, adim:1, deger:2}],
    secenek:{id:'tk', ad:'Precipitants', liste:[{d:'c',ad:'Surgery alone'},{d:'h',ad:'+ Early hypoxaemia'},{d:'e',ad:'+ Late infection'}]},
    ciz(S, t, p) {
      const d = S.dar, L = d ? 16 : 26, R = S.w - (d ? 12 : 20), T = 48, B = d ? 330 : 262;
      const X = u => L + (R - L) * u / 4, Y = v => B - (B - T) * v / 160, N = 96;
      const g = (x, m, sd) => Math.exp(-((x - m) ** 2) / (2 * sd * sd));
      const taban = () => p.y * 17;
      const cer = x => 58 * g(x, 1.5, 0.3) + (x < 1.5 ? 22 * g(x, 1.5, 0.3) : 22 * Math.exp(-(x - 1.5) / 1.3));
      const ek = x => p.tk === 'h' ? 44 * g(x, 2.45, 0.26) : p.tk === 'e' ? 48 * g(x, 3.4, 0.28) : 0;
      const top = x => taban() + cer(x) + ek(x), ESIK = 110;
      const ornek = f => Array.from({length:N + 1}, (_, k) => { const x = 4 * k / N; return [X(x), Y(f(x))]; });
      let s = '';
      const evre = d ? ['Before', 'Surgery', 'Early', 'Late'] : ['Preoperative', 'Intraoperative', 'Early postoperative', 'Late postoperative'];
      for (let i = 0; i < 4; i++) {
        if (i) s += S.cizgi([ [X(i), T - 14], [X(i), B] ], {renk:'line', w:1.2});
        s += S.t(X(i + 0.5), T - 22, evre[i], {a:'middle', c:'k b'});
      }
      s += S.cizgi([ [L, B], [R, B] ], {renk:'ink', w:1.6});
      const sifir = ornek(() => 0), tb = ornek(taban), cr = ornek(x => taban() + cer(x)), tp = ornek(top);
      if (p.y) s += alan(S, tb, sifir, 'basic-soft', 'basic');
      s += alan(S, cr, tb, 'accent-soft', 'accent');
      if (p.tk !== 'c') s += alan(S, tp, cr, 'warn-soft', 'warn');
      s += alan(S, ornek(x => Math.max(ESIK, top(x))), ornek(() => ESIK), 'crit', 'crit', 0.55);
      s += S.cizgi([ [L, Y(ESIK)], [R, Y(ESIK)] ], {renk:'crit', w:1.8, kesik:true});
      s += S.t(R - 4, Y(ESIK) - 7, d ? 'Delirium threshold' : 'Delirium threshold (schematic)', {a:'end', c:'k b', renk:'crit'});
      if (p.y) s += S.t(X(0.5), Y(taban() / 2) + 5, d ? 'Predisposition' : 'Predisposition (baseline risk)', {a:'middle', c:'k b'});
      s += S.t(X(d ? 1.5 : 1.5), Y(taban() + 40) + 5, d ? ['Surgery +','anestezi'] : 'Surgery + anaesthesia', {a:'middle', c:'k b', lh:16});
      s += S.t(X(2.75), Y(taban() + 8) + 5, 'Pain', {a:'middle', c:'k'});
      if (p.tk === 'h') s += S.t(X(2.45), Y(top(2.45)) - 8, 'Hypoxaemia', {a:'middle', c:'k b', renk:'warn'});
      if (p.tk === 'e') s += S.t(X(3.4), Y(top(3.4)) - 8, 'Infection', {a:'middle', c:'k b', renk:'warn'});
      return s;
    },
    metin:p => {
      const g = (x, m, sd) => Math.exp(-((x - m) ** 2) / (2 * sd * sd));
      let tepe = 0;
      for (let k = 0; k <= 80; k++) { const x = 4 * k / 80; const v = p.y * 17 + 58 * g(x, 1.5, 0.3) + (x < 1.5 ? 22 * g(x, 1.5, 0.3) : 22 * Math.exp(-(x - 1.5) / 1.3)) + (p.tk === 'h' ? 44 * g(x, 2.45, 0.26) : p.tk === 'e' ? 48 * g(x, 3.4, 0.28) : 0); tepe = Math.max(tepe, v); }
      const asti = tepe > 110;
      return (asti ? '<b>Threshold exceeded.</b> ' : '<b>Below the threshold.</b> ') +
        'Predisposing factors such as dementia, mild cognitive impairment, and hearing or visual loss raise the baseline; hip fracture surgery, hypotension, drugs, early hypoxaemia, late infection and pain are added on top. [[K7 s. 1742]] ' +
        (p.y >= 3 ? 'In a patient with a high baseline, surgery alone may exceed the threshold; delirium is common in those with pre-existing cognitive impairment. [[K7 s. 1741]]' : 'In a patient with little predisposition, additional precipitants are needed to exceed the threshold.');
    }
  });

  /* ---------- 3) Dağılım hacmi + klirens: aynı doz, iki "kap" (animasyon) ---------- */
  VIZ.kl20b_dagilim = el => SEKIL.sahne(el, {baslik:'Same dose, different volume of distribution and clearance',
    vb:[640,330], vbDar:[360,500], hareket:true, sure:10,
    secenek:{id:'coz', ad:'Solubility', liste:[{d:'su',ad:'Water-soluble drug'},{d:'yag',ad:'Lipid-soluble drug'}]},
    ciz(S, t, p) {
      const d = S.dar, su = p.coz === 'su', tau = t * 0.3;
      const hs = [{ad:'Young adult', V:1, CL:1, renk:'basic', alt:'Reference'},
                  {ad:'Elderly', V:su ? 0.78 : 1.45, CL:0.75, renk:'clin', alt:su ? 'Body water ↓' : 'Body fat proportion ↑'}];
      hs.forEach(h => { h.k = h.CL / h.V; h.c = t => Math.exp(-h.k * t) / h.V; });
      const alt = d ? 236 : 236, ust = alt - 160, cx = d ? [92, 262] : [106, 298];
      let s = '';
      hs.forEach((h, i) => {
        const w = 100 * h.V, x1 = cx[i] - w / 2, x2 = cx[i] + w / 2, lv = 92 * h.c(tau);
        // Sıvı (ilaç dağılan hacim) ve kap duvarı.
        s += S.kutu(x1 + 2, alt - Math.max(lv, 2), w - 4, Math.max(lv, 2), {dolgu:h.renk + '-soft', renk:'none', r:6, w:0});
        s += S.cizgi([ [x1 - 6, ust], [x1, ust + 4], [x1, alt - 8], [x1 + 8, alt], [x2 - 8, alt], [x2, alt - 8], [x2, ust + 4], [x2 + 6, ust] ], {renk:'ink', w:2.6});
        s += S.cizgi([ [x1 + 2, alt - lv], [x2 - 2, alt - lv] ], {renk:h.renk, w:2.5});
        // İlaç molekülleri: kalan miktar kadar nokta, hacme yayılmış.
        const n = Math.round(10 * Math.exp(-h.k * tau));
        for (let j = 0; j < n; j++) {
          const u = (j * 0.618 + 0.1) % 1, v = (j * 0.37 + 0.2) % 1;
          const px = x1 + 10 + u * (w - 20) + 3 * Math.sin(t * 2 + j), py = alt - 6 - v * Math.max(lv - 12, 0) + 2 * Math.cos(t * 1.7 + j);
          s += S.daire(px, py, 4.2, {dolgu:'clin', renk:'paper', w:1});
        }
        // Klirens: kabın altından çıkan boru.
        const boru = [ [x2 - 14, alt], [x2 - 14, alt + 22], [x2 + 18, alt + 22] ];
        s += S.cizgi(boru, {renk:'ink', w:9}) + S.cizgi(boru, {renk:'paper', w:5});
        if (lv > 3) s += S.akis(boru, t, {renk:'clin', n:3, hiz:0.5 * h.CL, r:2.6});
        s += S.t(x2 + 24, alt + 27, d ? 'CL' : 'Clearance', {c:'k m'});
        // Doz oku.
        s += S.ok([ [cx[i], ust - 30], [cx[i], ust - 4] ], {renk:'clin', w:2.5}) + S.t(cx[i], ust - 36, 'Same dose', {a:'middle', c:'k b', renk:'clin'});
        s += S.t(cx[i], alt + 52, h.ad, mid) + S.t(cx[i], alt + 72, h.alt, {a:'middle', c:'k m'});
        if (i) s += S.t(cx[i], alt + 90, d ? 'CL ↓' : 'Hepatic/renal clearance ↓', {a:'middle', c:'k m'});
      });
      // Konsantrasyon–zaman eğrisi.
      const g0 = d ? {l:46, r:346, t:356, b:470} : {l:432, r:626, t:56, b:236};
      const GX = v => g0.l + (g0.r - g0.l) * v / 3, GY = v => g0.b - (g0.b - g0.t) * v / 1.4;
      s += `<path d="M${g0.l} ${g0.t - 8}V${g0.b}H${g0.r}" class="sk-eksen"/>`;
      s += S.t(g0.l + 4, g0.t - 14, 'Plasma C (schematic)', {c:'k m'}) + S.t(g0.r, g0.b + 20, 'Time →', {a:'end', c:'k m'});
      hs.forEach((h, i) => {
        const pts = Array.from({length:61}, (_, k) => { const v = 3 * k / 60; return [GX(v), GY(h.c(v))]; });
        s += S.cizgi(pts, {renk:h.renk, w:3, kesik:h.V === 1});
        const th = Math.LN2 / h.k;
        if (th < 3) s += S.cizgi([ [GX(th), GY(h.c(th))], [GX(th), g0.b] ], {renk:h.renk, w:1.3, kesik:true}) + S.t(GX(th) + (i ? 14 : -14), g0.b + 20, 't½', {a:'middle', c:'k b', renk:h.renk});
      });
      s += S.cizgi([ [GX(Math.min(tau, 3)), g0.t], [GX(Math.min(tau, 3)), g0.b] ], {renk:'muted', w:1});
      s += S.t(GX(0) + 10, GY(hs[1].c(0)) + (su ? -6 : 16), su ? 'Elderly: peak C ↑' : 'Elderly: peak C ↓, t½ prolonged', {c:'k b', renk:'clin'});
      return s;
    },
    metin:p => p.coz === 'su'
      ? 'Because total body water is reduced, a water-soluble drug distributes into a smaller volume: the same dose produces a higher plasma concentration. When liver and renal function decline, clearance falls and the effect is prolonged. [[K7 s. 1745]]'
      : 'As the proportion of body fat increases, the volume of distribution of a lipid-soluble drug expands: peak concentration theoretically falls, but the drug is eliminated more slowly and the elimination half-life is prolonged, as with benzodiazepines. [[K7 s. 1745]] [[K7 s. 1746]]'
  });

  /* ---------- 4) Volatil ajan: arteriyel/inspire oran yükselişi ve uyanmada düşüşü ---------- */
  const vol = (x, p, ref) => {
    const deb = ref ? 100 : p.deb, vq = ref ? 0 : p.vq, yag = ref ? 0 : p.yag;
    if (p.ev === 'ind') {
      const U = 0.45 * deb / 100, t1 = 1.2 * (1 + 0.6 * vq), t2 = 40 * (1 + 0.3 * vq);
      return (1 - U) * (1 - Math.exp(-x / t1)) + U * (1 - Math.exp(-x / t2));
    }
    const W = 0.22 * (1 + 0.7 * yag), t1 = 1.2 * (1 + 0.6 * vq), t2 = 25 * (1 + 0.6 * yag);
    return (1 - W) * Math.exp(-x / t1) + W * Math.exp(-x / t2);
  };
  VIZ.kl20b_volatil = el => SEKIL.grafik(el, {baslik:'Inhalational agent: onset and emergence curve',
    vb:[640,340], vbDar:[380,400],
    secenek:{id:'ev', ad:'Phase', liste:[{d:'ind',ad:'Induction'},{d:'uya',ad:'Emergence'}]},
    x:{min:0, max:30, ad:'Time (min, schematic)', adimlar:[0,5,10,15,20,25,30]},
    y:{min:0, max:1, ad:'Fa/FI · Fa/Fa₀ (schematic)', adimlar:[0,0.25,0.5,0.75,1]},
    param:[{id:'deb', ad:'Cardiac output (% of normal)', min:50, max:100, adim:5, deger:70, birim:'%'},
           {id:'vq', ad:'V/Q mismatch (0 none – 2 marked)', min:0, max:2, adim:0.5, deger:0},
           {id:'yag', ad:'Increase in fat mass (0 – 2)', min:0, max:2, adim:0.5, deger:0}],
    egriler:[
      {f:(x, p) => vol(x, p, true), renk:'muted', kesik:true, w:2, ad:'Reference', adYer:0.9},
      {f:(x, p) => vol(x, p, false), renk:'clin', w:3.2}
    ],
    dikey:p => [{x:p.ev === 'ind' ? 5 : 10, ad:p.ev === 'ind' ? '5. dk' : '10. dk'}],
    noktalar:p => { const x = p.ev === 'ind' ? 5 : 10; return [{x, y:vol(x, p, true), renk:'muted'}, {x, y:vol(x, p, false), renk:'clin'}]; },
    okuma:p => {
      const x = p.ev === 'ind' ? 5 : 10, a = vol(x, p, false), r = vol(x, p, true), f = v => v.toFixed(2);
      if (p.ev === 'ind') return `At minute ${x} the ratio is <b>${f(a)}</b> (reference ${f(r)}). Low cardiac output speeds onset with inhalational agents, whereas marked ventilation/perfusion mismatch delays onset. [[K7 s. 1746]]`;
      return `At minute ${x} the remaining fraction is <b>${f(a)}</b> (reference ${f(r)}). The expanded volume of distribution with increased fat mass and reduced pulmonary gas exchange slow the decline and delay emergence; rapidly eliminated sevoflurane and desflurane may be chosen to reduce this delay. [[K7 s. 1746]]` + (p.deb < 100 ? ' Cardiac output does not change the emergence curve in this diagram.' : '');
    }
  });

  /* ---------- 5) Kırık hattı ve vaka anatomisi (GPT Image + noktalar) ---------- */
  VIZ.kl20b_femur = el => SEKIL.cizim(el, {baslik:'Subtrochanteric femoral fracture', giris:'Tap the numbered points to explore the fracture and how it affects the anaesthetic plan in this case. [[K7 s. 1747]]',
    gorunumler:[{ad:'Proximal femur, anterior view', resim:'../img/klinik/20b-subtrokanterik.webp', en:1024, boy:1024, noktalar:[
      {x:362, y:168, ad:'Femoral head (hip joint)', metin:'For spinal or epidural block in hip surgery, a T10 sensory level is targeted; the patient must be able to remain still throughout the operation. [[K7 s. 1748]]'},
      {x:626, y:170, ad:'Greater trochanter (lateral aspect)', metin:'Lying on the fractured side is painful; a hypobaric or isobaric intrathecal solution may avoid having the patient lie on the fracture. [[K7 s. 1749]]'},
      {x:420, y:385, ad:'Lesser trochanter', metin:'A subtrochanteric fracture lies just below this level; in the case, open reduction and internal fixation is planned. [[K7 s. 1747]]'},
      {x:515, y:541, ad:'Subtrochanteric fracture line', metin:'Long delays can make repair of the fracture more difficult and markedly increase the likelihood of death in an elderly patient with a femoral fracture. [[K7 s. 1748]]'},
      {x:512, y:800, ad:'Shaft and thigh', metin:'Concealed blood loss around the fracture can exceed 1 L; at induction with propofol, arterial pressure may fall more than expected. [[K7 s. 1749]]'}
    ]}]
  });

  /* ---------- 6) Teknik seçimi: gerçek dallanan algoritma ---------- */
  VIZ.kl20b_karar = el => SEKIL.adim(el, {baslik:'Choice of anaesthetic technique in hip fracture',
    vb:[600,440], vbDar:[360,560], oto:false,
    ortak(S, i) {
      const d = S.dar;
      const on = (...k) => k.includes(i);
      const elmas = (cx, y, hw, yazi, a) => P(S, `M${cx} ${y - 38}L${cx + hw} ${y}L${cx} ${y + 38}L${cx - hw} ${y}Z`, a ? 'accent-soft' : 'paper', a ? 'accent' : 'muted', 2)
        + S.t(cx, y - 3, yazi, {a:'middle', c:'k b', lh:d ? 18 : 16});
      const kenar = (pts, a) => S.ok(pts, {renk:a ? 'accent' : 'muted', w:a ? 3 : 1.5});
      const eylem = (x, y, w, h, yazi, a, renk = 'accent') => S.kutu(x, y, w, h, {yazi, yc:'k b', lh:d ? 18 : 16, renk:a ? renk : 'line', dolgu:a ? renk + '-soft' : 'paper'});
      if (!d) {
        const q = 170;
        return elmas(q, 52, 120, ['Does the patient accept', 'regional anaesthesia?'], true)
          + kenar([ [q + 120, 52], [398, 52] ], on(0)) + S.t(300, 44, 'No', {c:'k'})
          + eylem(400, 8, 192, 112, ['General anaesthesia:', 'induction in bed', 'and intubation,', 'then to the table'], on(0, 1), 'clin')
          + kenar([ [q, 90], [q, 132] ], on(1, 2, 3)) + S.t(q + 8, 118, 'Yes', {c:'k'})
          + elmas(q, 172, 120, ['Can the patient cooperate', 'and remain still?'], on(1, 2, 3))
          + kenar([ [q + 120, 172], [496, 172], [496, 122] ], on(1)) + S.t(300, 164, 'No', {c:'k'})
          + kenar([ [q, 210], [q, 252] ], on(2, 3)) + S.t(q + 8, 238, 'Yes', {c:'k'})
          + elmas(q, 292, 120, ['Can a suitable position', 'be achieved?'], on(2, 3))
          + kenar([ [q + 120, 292], [398, 292] ], on(3)) + S.t(300, 284, 'No', {c:'k'})
          + eylem(400, 248, 192, 88, ['Paramedian approach', 'hypobaric/isobaric', 'solution'], on(3))
          + kenar([ [q, 330], [q, 366] ], on(2)) + S.t(q + 8, 354, 'Yes', {c:'k'})
          + kenar([ [496, 338], [496, 398], [312, 398] ], on(3))
          + eylem(28, 368, 282, 62, ['Spinal / epidural block', 'T10 sensory level'], on(2, 3), 'ok')
          + S.t(450, 426, 'Aortic stenosis: severe hypotension', {a:'middle', c:'k', renk:'crit'});
      }
      const q = 112;
      return elmas(q, 50, 104, ['Does the patient accept', 'regional anaesthesia?'], true)
        + kenar([ [q + 104, 50], [234, 50] ], on(0)) + S.t(q + 108, 40, 'H', {c:'k b'})
        + eylem(236, 6, 120, 150, ['General', 'anestezi:', 'yatakta', 'induction,', 'then to the table'], on(0, 1), 'clin')
        + kenar([ [q, 88], [q, 136] ], on(1, 2, 3)) + S.t(q + 8, 120, 'E', {c:'k b'})
        + elmas(q, 176, 104, ['Can the patient stay', 'still?'], on(1, 2, 3))
        + kenar([ [q + 104, 176], [296, 176], [296, 158] ], on(1)) + S.t(q + 108, 166, 'H', {c:'k b'})
        + kenar([ [q, 214], [q, 262] ], on(2, 3)) + S.t(q + 8, 246, 'E', {c:'k b'})
        + elmas(q, 302, 104, ['Suitable', 'pozisyon?'], on(2, 3))
        + kenar([ [q + 104, 302], [234, 302] ], on(3)) + S.t(q + 108, 292, 'H', {c:'k b'})
        + eylem(236, 250, 120, 122, ['Paramedian', 'approach,', 'hypobaric/', 'isobaric'], on(3))
        + kenar([ [q, 340], [q, 410] ], on(2)) + S.t(q + 8, 384, 'E', {c:'k b'})
        + kenar([ [296, 374], [296, 438], [226, 438] ], on(3))
        + eylem(6, 412, 218, 64, ['Spinal / epidural', 'T10 level'], on(2, 3), 'ok')
        + S.t(12, 510, ['In aortic stenosis, sympathetic block', 'can cause severe hypotension'], {c:'k', renk:'crit', lh:18});
    },
    adimlar:[
      {ad:'Declines', metin:'If the patient does not want regional anaesthesia, general anaesthesia is acceptable: inducing anaesthesia and intubating the patient in bed before transfer to the operating table avoids a painful change of position. Because concealed blood loss can exceed 1 L, pressure may fall too far with propofol. [[K7 s. 1749]]'},
      {ad:'Cannot remain still', metin:'Neuraxial block requires the patient\'s cooperation and the ability to remain still throughout the operation; if this cannot be achieved, general anaesthesia is the remaining option. [[K7 s. 1748]]'},
      {ad:'Position suitable', metin:'For hip surgery, a spinal or epidural block reaching the T10 sensory level is used. Sympathetic block lowers pressure; in aortic stenosis, severe hypotension and arrest may develop. [[K7 s. 1748]]'},
      {ad:'Position difficult', metin:'If fracture pain and a degenerative spine make positioning difficult, a paramedian approach helps; a hypobaric or isobaric solution may avoid having the patient lie on the fracture. [[K7 s. 1748–1749]]'}
    ]
  });

  VIZ.kl20b_pozisyon = (el) => SEKIL.cizim(el, {
    baslik: 'Lateral position with the fractured hip uppermost and paramedian spinal approach',
    giris: 'Lateral position with the fractured hip uppermost, the spine and entry of the spinal needle are shown schematically. [[K7 s. 1748–1749]]',
    gorunumler: [{
      ad: 'Lateral position (posterior view)', resim: '../img/klinik/20b-spinal-pozisyon.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 612, y: 268, ad: 'Fractured side (hip uppermost)', metin: 'A hypobaric or isobaric intrathecal solution may be used to avoid having the patient lie on the fracture. [[K7 s. 1749]]' },
        { x: 755, y: 368, ad: 'Pillow between the knees', metin: 'The pillow is an illustrative detail. The book gives no specific positioning instructions. Fracture pain makes it difficult to position the patient appropriately. [[K7 s. 1749]]' },
        { x: 504, y: 344, ad: 'Paramedian entry site (lumbar)', metin: 'A paramedian approach may help when the ideal position cannot be achieved. [[K7 s. 1748]]' },
        { x: 534, y: 244, ad: 'Iliac crest level', metin: 'In the elderly, degeneration obscures surface landmarks; the iliac crest is shown in the drawing for orientation. [[K7 s. 1749]]' },
        { x: 274, y: 326, ad: 'Kyphosis (elderly spine)', metin: 'Degeneration of the spine obscures landmarks and makes a suitable position difficult. [[K7 s. 1749]]' },
        { x: 712, y: 290, ad: 'Swollen thigh (concealed blood loss)', metin: 'A subtrochanteric fracture may be accompanied by concealed blood loss exceeding 1 L; at induction with propofol, arterial pressure may fall excessively. [[K7 s. 1749]]' }
      ]
    }]
  });

  VIZ.kl20b_beyin = (el) => SEKIL.cizim(el, {
    baslik: 'Young and elderly brain: coronal section comparison',
    giris: 'Schematic comparison of a young and an elderly brain; tap the points. [[K7 s. 1740]]',
    gorunumler: [{
      ad: 'Coronal comparison', resim: '../img/klinik/20b-yasli-beyin.webp', en: 1024, boy: 572,
      noktalar: [
        { x: 140, y: 145, ad: '1. Frontal cortex (young)', metin: 'Young adult cortex for comparison. Brain mass decreases with age. [[K7 s. 1740]]' },
        { x: 645, y: 165, ad: '2. Frontal cortical thinning (elderly)', metin: 'Neuronal loss is most marked in the cortex, particularly in the frontal lobes. [[K7 s. 1740]]' },
        { x: 908, y: 275, ad: '3. Widened sulci', metin: 'The decrease in brain mass is shown in the drawing as widening of the sulci (schematic interpretation). [[K7 s. 1740]]' },
        { x: 796, y: 255, ad: '4. Enlarged lateral ventricle', metin: 'Ventricular enlargement is the drawing\'s indicator of the same loss of mass; the book does not describe the ventricle separately. [[K7 s. 1740]]' },
        { x: 336, y: 305, ad: '5. White matter (schematic)', metin: 'The book does not describe white matter; in neurons, dendritic branching, synapse number and neurotransmitter synthesis decrease. [[K7 s. 1740]]' }
      ]
    }]
  });
})();
