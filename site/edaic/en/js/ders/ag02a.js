(function () {
  'use strict';
  const VIZ = window.VIZ;
  const kaynak = (s) => ' [[K8 C2 s. ' + s + ']]';

  function resim(el, dosya, baslik, sayfa, noktalar) {
    return SEKIL.cizim(el, {
      baslik, giris: 'Select one of the numbers in the illustration.' + kaynak(sayfa),
      gorunumler: [{ ad: baslik, en: 1024, boy: 683, resim: '../img/agri/02a-' + dosya + '.webp', noktalar }]
    });
  }

  VIZ.ag02a_palyatif = (el) => resim(el, 'hospis', 'Home hospice visit', 67, [
    { x: 103, y: 225, ad: 'Home nursing support', metin: 'The nurse monitors clinical care at home. The family can phone a nurse at any time, day or night.' + kaynak(67) },
    { x: 376, y: 295, ad: 'Patient', metin: 'A patient with symptoms that cannot be controlled is entitled to continuous care and a short inpatient stay.' + kaynak(67) },
    { x: 242, y: 443, ad: 'Adjustable bed', metin: 'Medical equipment, for example a bed and a walking frame, is covered by hospice insurance.' + kaynak(67) },
    { x: 880, y: 327, ad: 'Family and bereavement support', metin: 'The family is entitled to bereavement counselling for one year after the death.' + kaynak(67) }
  ]);

  const senaryolar = [
    { ad: 'Best case', etiket: ['Move to a care home', 'Return home possible'], metin: 'In the source example, even the best surgical outcome involves a long operation, 1–3 weeks in intensive care and then a move to a care home. With supportive care, pain control, saying goodbye and returning home may be possible.' },
    { ad: 'Most likely', etiket: ['Prolonged ICU stay', 'Time with family'], metin: 'The likely outcome of surgery lies close to the worst-case outcome. In the example, intensive care lasts 2–6 weeks and life expectancy is 2–3 months. With supportive care, weakness may persist, but there may be time for pain control and for the family to come together.' },
    { ad: 'Worst case', etiket: ['Death in the ICU', 'Death is near'], metin: 'Postoperative complications may mean the patient dies in intensive care before they can see their family. In the worst case with supportive care, very little time remains.' }
  ];
  VIZ.ag02a_karar = (el) => SEKIL.sahne(el, {
    baslik: 'Outcome ranges for surgery and supportive care', vb: [640, 290], vbDar: [360, 290],
    secenek: { id: 'sonuc', ad: 'Scenario', liste: senaryolar.map((s, i) => ({ d: String(i), ad: s.ad })) },
    ciz(S, t, p) {
      const secili = Number(p.sonuc);
      return ['Surgery', 'Supportive care'].map((ad, k) => {
        const x = k * S.w / 2 + (S.dar ? 19 : 36);
        const etiketX = x + (S.dar ? 22 : 36);
        const ys = [70, k ? 142 : 195, 255];
        const renk = k ? 'basic' : 'clin';
        const ayrinti = k ? ['Pain control', 'Weakness', 'Little time left'] : ['ICU: 1–3 weeks', 'ICU: 2–6 weeks', 'Complications'];
        const simgeler = [
          '<path d="M0 -12 L3.5 -4 L13 -4 L5.5 2 L8 12 L0 6 L-8 12 L-5.5 2 L-13 -4 L-3.5 -4Z"/>',
          '<ellipse rx="10" ry="5"/>',
          '<rect x="-7" y="-7" width="14" height="14"/>'
        ];
        return S.t(x - 10, 24, ad, { c: 'b', renk })
          + S.cizgi([ [x, ys[0]], [x, ys[2]] ], { renk, w: 2 })
          + ys.map((y, j) => {
            const halka = j === secili ? S.daire(x, y, 16, { renk, dolgu: renk + '-soft' }) : '';
            return halka + '<g transform="translate(' + x + ' ' + y + ')" fill="' + S.renk(renk) + '">' + simgeler[j] + '</g>'
              + S.t(etiketX, y - 1, senaryolar[j].etiket[k], { c: 'b k' })
              + S.t(etiketX, y + 17, ayrinti[j], { c: 'k m' });
          }).join('');
      }).join('');
    },
    metin: (p) => senaryolar[p.sonuc].metin + kaynak(69)
  });

  VIZ.ag02a_iletisim = (el) => SEKIL.adim(el, {
    baslik: 'Patient’s preference for sharing information', vb: [640, 360], vbDar: [360, 360], oto: false,
    adimlar: [
      { ad: 'Ask what the patient prefers', metin: 'If the family wants the diagnosis withheld, first listen to their concern. Then ask the patient how he or she wants to receive the information.' + kaynak(72) },
      { ad: 'Wants to be told directly', metin: 'If the patient wants to receive the information directly, establish the level of detail wanted and share it in language the patient can understand.' + kaynak('72–74') },
      { ad: 'Wants a proxy', metin: 'The patient may prefer that a relative receives the information and makes the decisions. The patient may also name a surrogate decision-maker.' + kaynak(72) }
    ],
    ortak(S, i) {
      const x = S.w / 2;
      const sol = x * 0.49, sag = x * 1.49;
      const soru = (cx, cy, w, h, satir, renk) =>
        S.cizgi([ [cx, cy-h], [cx+w, cy], [cx, cy+h], [cx-w, cy], [cx, cy-h] ], { renk, dolgu: renk + '-soft' })
        + S.t(cx, cy - 4, satir, { a: 'middle', c: 'b k' });
      const dogrudan = i === 1 ? 'basic' : 'muted';
      const vekil = i === 2 ? 'clin' : 'muted';
      return soru(x, 62, 84, 54, ['Does the patient want', 'to be told directly?'], 'accent')
        + S.ok([ [x-84, 62], [sol, 62], [sol, 143] ], { renk: dogrudan })
        + S.t(sol+8, 131, 'Yes', { c: 'b k', renk: dogrudan })
        + S.kutu(sol-71, 147, 142, 49, { yazi: ['Give the patient', 'the detail they want'], yc: 'b k', renk: dogrudan })
        + S.ok([ [x+84, 62], [sag, 62], [sag, 143] ], { renk: vekil })
        + S.t(sag+8, 131, 'No', { c: 'b k', renk: vekil })
        + soru(sag, 196, S.dar ? 82 : 96, 50, ['Does the patient', 'choose a relative?'], 'clin')
        + S.ok([ [sag, 247], [sag, 292] ], { renk: vekil })
        + S.t(sag+8, 279, 'Yes', { c: 'b k', renk: vekil })
        + S.kutu(sag-71, 297, 142, 49, { yazi: ['Invite their chosen', 'relative to the meeting'], yc: 'b k', renk: vekil })
        + S.ok([ [sag-(S.dar ? 82 : 96), 196], [sol, 243], [sol, 292] ], { renk: 'muted' })
        + S.t(sol+8, 278, 'No', { c: 'b k' })
        + S.kutu(sol-71, 297, 142, 49, { yazi: ['Ask how they', 'want to take part'], yc: 'b k', renk: 'muted' });
    }
  });

  VIZ.ag02a_protokol = (el) => resim(el, 'gorusme', 'Setting for a serious illness conversation', '72–74', [
    { x: 695, y: 230, ad: 'Closed door · privacy', metin: 'Before a SPIKES conversation, prepare a quiet, private space that will fit everyone.' + kaynak(74) },
    { x: 133, y: 308, ad: 'Patient · information preference', metin: 'First ask how the patient understands his or her illness. Then find out how much detail he or she wants.' + kaynak('73–74') },
    { x: 410, y: 305, ad: 'Relative · the patient’s values', metin: 'Ask the relative what the patient values in life. Leave time for the answer and listen to what he or she wants to add.' + kaynak(74) },
    { x: 730, y: 482, ad: 'Physician · empathic response', metin: 'Acknowledge the emotion. Summarise the patient’s priorities and explain the next step you have agreed together.' + kaynak('73–74') }
  ]);

  const gruplar = {
    sagkalim: { ad: 'Survival', hemsire: [45, 38, 17], hekim: [14, 57, 29], n: '26 and 7', sekil: '52.8' },
    kalite: { ad: 'Quality of life', hemsire: [41, 44, 15], hekim: [32, 59, 9], n: '45 and 26', sekil: '52.9' }
  };
  VIZ.ag02a_prognoz = (el) => SEKIL.grafik(el, {
    baslik: 'Self-assessment of patients alive at six months', vb: [640, 328], vbDar: [360, 325],
    secenek: { id: 'grup', ad: 'Outcome the team doubted treatment would improve', liste: Object.entries(gruplar).map(([d, g]) => ({ d, ad: g.ad })) },
    x: { min: 0, max: 3, ad: 'Patients’ ratings of their own condition' },
    y: { min: 0, max: 70, ad: 'Respondents (%)', adimlar: [0, 20, 40, 60] },
    ek(S, p, X, Y) {
      const g = gruplar[p.grup], w = (X(1) - X(0)) * 0.25;
      return ['Good', 'Poor', 'Bad'].map((ad, j) => {
        const orta = X(j + 0.5);
        return S.t(orta, Y(0) + 20, ad, { a: 'middle', c: 'b' }) + [g.hemsire[j], g.hekim[j]].map((v, k) => {
          const x = orta + (k ? 0.62 : -0.62) * w, renk = k ? 'clin' : 'basic';
          return S.kutu(x - w / 2, Y(v), w, Y(0) - Y(v), { dolgu: renk, renk, r: 2 })
            + S.t(x, Y(v) - 7, String(v), { a: 'middle', c: 'b k' });
        }).join('');
      }).join('');
    },
    okuma(p) {
      const g = gruplar[p.grup];
      return 'In each pair, the left column shows patients whose nurse questioned the benefit of treatment. The right column shows those whose doctor did so (' + g.n + ' patients, respectively). Percentages show how survivors responded at six months.' + kaynak(75);
    }
  });
})();
