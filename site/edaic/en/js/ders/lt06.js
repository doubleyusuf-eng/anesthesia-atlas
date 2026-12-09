(function () {
  'use strict';
  const VIZ = window.VIZ;

  // İki olguyu aynı ağaçta tutarak yalnız seçilen yolu vurgula.
  function dallar(S, soru, sonuclar, secili) {
    const orta = S.w / 2;
    const yariEn = S.dar ? 130 : 156;
    const karar = [ [orta, 8], [orta + yariEn, 68], [orta, 128], [orta - yariEn, 68], [orta, 8] ];
    let svg = S.cizgi(karar, { dolgu: 'basic-soft', renk: 'basic' })
      + S.t(orta, 64, soru, { a: 'middle', c: 'b' });
    sonuclar.forEach((satirlar, i) => {
      const x = S.w * (i ? 0.745 : 0.255);
      const y = 128 - Math.abs(x - orta) * 60 / yariEn;
      const sec = i === secili;
      const renk = sec ? 'accent' : 'muted';
      svg += S.ok([ [x, y], [x, 168] ], { renk, w: sec ? 3.5 : 1.6 })
        + S.t(x + 8, 149, i ? 'No' : 'Yes', { c: 'b k', renk })
        + S.kutu(x - S.w * 0.233, 174, S.w * 0.466, 62, { renk, dolgu: sec ? 'accent-soft' : 'paper' })
        + S.t(x, 201, satirlar, { a: 'middle', c: sec ? 'b k' : 'k' });
    });
    return svg;
  }

  function olgular(soru, sonuclar, olgu) {
    return {
      baslik: soru.join(' '), vb: [600, 249], vbDar: [360, 249], oto: false,
      adimlar: olgu.map(([ad, metin], i) => ({
        ad, metin, ciz: (S) => dallar(S, soru, sonuclar, i)
      }))
    };
  }

  VIZ.lt06_anemi = (el) => SEKIL.grafik(el, {
    baslik: 'Time allowed for treating anaemia',
    vb: [620, 245], vbDar: [360, 260],
    x: { min: 0, max: 8, ad: 'Weeks from the start of treatment', adimlar: [0, 1, 2, 3, 8] },
    y: { min: 0, max: 3, ad: '' },
    secenek: { id: 'yol', ad: 'Route of treatment', liste: [
      { d: 'iv', ad: 'Parenteral stimulation' }, { d: 'oral', ad: 'Oral iron' }
    ] },
    ek(S, p, X, Y) {
      const araliklar = [
        { ad: 'Parenteral stimulation', id: 'iv', alt: 1, ust: 2, y: 2 },
        { ad: 'Oral correction', id: 'oral', alt: 3, ust: 8, y: 0.65 }
      ];
      return araliklar.map((a) => {
        const etkin = p.yol === a.id;
        const renk = etkin ? 'accent' : 'muted';
        const y = Y(a.y);
        return S.t(X(0) + 6, y - 21, a.ad + ' · ' + a.alt + '–' + a.ust + ' weeks', { c: etkin ? 'b' : 'k', renk })
          + S.cizgi([ [X(a.alt), y], [X(a.ust), y] ], { renk, w: etkin ? 8 : 3 })
          + [a.alt, a.ust].map((v) => S.daire(X(v), y, 5, { renk, dolgu: 'paper' })).join('');
      }).join('');
    },
    okuma: (p) => p.yol === 'iv'
      ? 'In uncomplicated anaemia, allow 1–2 weeks after parenteral stimulation of erythropoiesis (2C). [[L04 s. 5]]'
      : '3–8 weeks may be needed for oral treatment of iron-deficiency anaemia or when the cause of anaemia is complex (2C). [[L04 s. 5]]'
  });

  VIZ.lt06_antitrombotik = (el) => SEKIL.adim(el, olgular(
    ['Creatinine clearance', '>50 mL/min?'],
    [ ['After the last dose', 'Wait 3 days'], ['After the last dose', 'Wait 5 days'] ],
    [ ['Clearance >50', 'For an intervention with a moderate or high bleeding risk, wait 3 days after the last dose of dabigatran. Bridging is not recommended (1C). [[L04 s. 6]]'],
      ['Clearance 30–50', 'If creatinine clearance is 30–50 mL/min, leave 5 days between the last dose and an intervention with a moderate or high bleeding risk. Bridging is not recommended (1C). [[L04 s. 6]]'] ]
  ));

  VIZ.lt06_komorbid = (el) => SEKIL.adim(el, olgular(
    ['Factor inhibitor', 'present?'],
    [ ['rFVIIa or', 'activated PCC'], ['Missing factor concentrate', ''] ],
    [ ['Inhibitor present', 'In haemophilia with inhibitors, recombinant activated factor VII or activated prothrombin complex concentrate is considered (2C). [[L04 s. 6]]'],
      ['No inhibitor', 'For major bleeding or major surgery in haemophilia A or B, replacement with a plasma-derived or recombinant factor concentrate is recommended (1C). [[L04 s. 6]]'] ]
  ));

  VIZ.lt06_kalp_ort = (el) => SEKIL.cizim(el, {
    baslik: 'Intramedullary fixation of a trochanteric femoral fracture',
    giris: 'Follow the fracture line and the course of the implant within the bone using the dots. [[L04 s. 7]]',
    gorunumler: [{ ad: 'Frontal section', resim: '../img/literatur/06-kalca.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 452, y: 593, ad: 'Trochanteric fracture line', metin: 'To reduce perioperative complications, the guideline recommends treating a hip fracture within 48 hours (1B). [[L04 s. 7]]' },
        { x: 590, y: 835, ad: 'Intramedullary nail', metin: 'In a trochanteric femoral fracture, proximal intramedullary nailing may reduce blood loss (1B). [[L04 s. 7]]' },
        { x: 325, y: 283, ad: 'Screw extending into the femoral head', metin: 'In the drawing, the proximal fixation crosses the femoral neck and ends within the head. [[L04 s. 7]]' }
      ] }]
  });

  VIZ.lt06_visseral_gis = (el) => SEKIL.cizim(el, {
    baslik: 'Endoscopic band ligation of oesophageal varices',
    giris: 'Compare the dilated vein with the varix grasped by the band. [[L04 s. 8]]',
    gorunumler: [{ ad: 'Endoscopic view', resim: '../img/literatur/06-varis.webp', en: 1024, boy: 683,
      kirp: [156, 0, 708, 683], noktalar: [
        { x: 245, y: 281, ad: 'Oesophageal varix', metin: 'In acute variceal bleeding, a drug producing splanchnic vasoconstriction is recommended together with early interventional endoscopy (1B). [[L04 s. 8]]' },
        { x: 730, y: 422, ad: 'Ligation band', metin: 'For secondary prophylaxis of variceal bleeding in cirrhosis, endoscopic band ligation together with a beta-blocker is recommended (1C). [[L04 s. 8]]' },
        { x: 690, y: 380, ad: 'Banded varix', metin: 'After initial control of bleeding with drugs and band ligation, TIPS within 72 hours after endoscopy may be considered in selected high-risk cirrhotic patients (2C). [[L04 s. 8]]' }
      ] }]
  });

  VIZ.lt06_obst_masif = (el) => SEKIL.adim(el, olgular(
    ['Hypofibrinogenaemia', 'demonstrated?'],
    [ ['Give fibrinogen', 'replacement'], ['Avoid empirical fibrinogen', ''] ],
    [ ['Deficiency documented', 'If hypofibrinogenaemia is detected in ongoing postpartum haemorrhage, fibrinogen replacement is recommended (1B). [[L04 s. 9]]'],
      ['Deficiency not demonstrated', 'Pre-emptive fibrinogen is not recommended. While bleeding continues, if fibrinogen is >2 g/L or FIBTEM A5 is >12 mm, there is no indication for replacement (1B). [[L04 s. 9]]'] ]
  ));
})();
