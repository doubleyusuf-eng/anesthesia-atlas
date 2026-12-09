(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortala = { a: 'middle', c: 'b' };
  const asamalar = [
    { ad: 'Screening', toplam: 5244, ana: 574, diger: 4670, kollar: ['Full text', 'Excluded at screening'], ust: 'Records screened' },
    { ad: 'Eligibility', toplam: 574, ana: 99, diger: 475, kollar: ['Included', 'Excluded'], ust: 'Full texts assessed' },
    { ad: 'Study type', toplam: 99, ana: 61, diger: 38, kollar: ['Randomised trials', 'Systematic reviews'], ust: 'Studies included' }
  ];
  VIZ.lt10_kanit = el => SEKIL.sahne(el, {
    baslik: 'Study selection in the main search', vb: [640, 206], vbDar: [360, 206],
    secenek: { id: 'asama', ad: 'Selection stage', liste: asamalar.map((a, i) => ({ d: String(i), ad: a.ad })) },
    ciz(S, t, p) {
      const a = asamalar[p.asama], w = S.w, pad = 12, aralik = 22;
      const pay = (w - pad * 2 - aralik) * a.ana / a.toplam;
      const ayrim = pad + pay, son = w - pad;
      function serit(sol, sag, kayma, renk) {
        return '<path fill="' + S.renk(renk) + '" d="M' + sol + ' 51 H' + sag +
          ' V76 C' + sag + ' 106 ' + (sag + kayma) + ' 106 ' + (sag + kayma) + ' 133 V142 H' + (sol + kayma) +
          ' V133 C' + (sol + kayma) + ' 106 ' + sol + ' 106 ' + sol + ' 76 Z"/>';
      }
      return S.t(w/2, 30, a.ust + ' · ' + a.toplam, ortala)
        + serit(pad + aralik/2, ayrim + aralik/2, -aralik/2, 'basic')
        + serit(ayrim + aralik/2, son - aralik/2, aralik/2, 'clin')
        + S.t(pad, 169, String(a.ana), { c: 'b', renk: 'basic' }) + S.t(pad, 190, a.kollar[0])
        + S.t(son, 169, String(a.diger), { a: 'end', c: 'b', renk: 'clin' }) + S.t(son, 190, a.kollar[1], { a: 'end' });
    },
    metin: p => {
      const a = asamalar[p.asama];
      return a.ust + ': ' + a.toplam + '. The width of the bands shows the share of the two groups at this stage. [[L12 s. 4]]';
    }
  });

  // İki yol da görünür. Etkin dalın çizgisi kalın ve sürekli, diğerininki kesiktir.
  function karar(el, cfg) {
    return SEKIL.adim(el, {
      baslik: cfg.soru.join(' '), vb: [640, 300], vbDar: [380, 300], oto: false,
      adimlar: cfg.dallar,
      ortak(S, etkin) {
        const w = S.w, orta = w/2, yari = S.dar ? 122 : 130;
        let svg = S.t(orta, 22, cfg.evre, { ...ortala, renk: 'clin' })
          + S.cizgi([ [orta, 37], [orta+yari, 88], [orta, 139], [orta-yari, 88], [orta, 37] ],
            { renk: 'basic', dolgu: 'basic-soft' })
          + S.t(orta, 84, cfg.soru, ortala);
        cfg.dallar.forEach((dal, i) => {
          const x = i ? 3*w/4 : w/4, yon = i ? 1 : -1;
          const kenar = orta + yon * yari * .5, renk = etkin === i ? 'accent' : 'muted';
          svg += S.ok([ [kenar, 114], [x, 152], [x, 192] ], { renk, w: etkin === i ? 3.4 : 1.6, kesik: etkin !== i })
            + S.t(x + yon * 13, 178, i ? 'No' : 'Yes', { a: i ? 'start' : 'end', c: 'b', renk })
            + S.kutu(i*w/2+5, 197, w/2-10, 82, { yazi: dal.eylem, renk, dolgu: etkin === i ? 'accent-soft' : 'paper', yc: 'b', lh: 19 });
        });
        return svg;
      }
    });
  }
  VIZ.lt10_zaman = el => karar(el, {
    evre: 'After the baby is delivered', soru: ['Did she take oral', 'paracetamol beforehand?'],
    dallar: [
      { ad: 'Took it', eylem: ['NSAID', '+ IV dexamethasone', '8–10 mg'], metin: 'Unless contraindicated, give an NSAID and IV dexamethasone. [[L12 s. 5]]' },
      { ad: 'Did not take it', eylem: ['IV paracetamol', '+ NSAID', '+ IV dexamethasone', '8–10 mg'], metin: 'If no oral dose was taken before surgery, IV paracetamol is also given after delivery. [[L12 s. 5]]' }
    ]
  });
  VIZ.lt10_yol = el => karar(el, {
    evre: 'Elective caesarean section · neuraxial anaesthesia', soru: ['Is the primary technique', 'epidural?'],
    dallar: [
      { ad: 'Epidural', eylem: ['Epidural morphine', '2–3 mg or', 'epidural diamorphine', '2–3 mg'], metin: 'An epidural catheter used for the primary anaesthetic provides an alternative route for a long-acting opioid. [[L12 s. 2]]' },
      { ad: 'Spinal', eylem: ['Intrathecal morphine', '50–100 µg or', 'intrathecal diamorphine', '300 µg'], metin: 'Raising intrathecal morphine above 100 µg does not improve pain scores and increases adverse effects. [[L12 s. 13]]' }
    ]
  });
  VIZ.lt10_derlenme = el => karar(el, {
    evre: 'Ward · regular paracetamol + NSAID', soru: ['Is rescue analgesia', 'needed?'],
    dallar: [
      { ad: 'Additional analgesia needed', eylem: ['Continue the basic regimen', '+ oral opioid'], metin: 'Unless contraindicated, regular basic analgesia continues. An oral opioid can be used for rescue or when the other recommended methods cannot be applied. [[L12 s. 5]]' },
      { ad: 'Pain controlled', eylem: ['Continue the basic regimen', 'Oral or IV'], metin: 'Unless contraindicated, paracetamol and an NSAID are given regularly by the oral or intravenous route. [[L12 s. 5]]' }
    ]
  });
  VIZ.lt10_alternatif = el => SEKIL.cizim(el, {
    baslik: 'Devices for local anaesthetic delivery to the wound',
    giris: 'If no long-acting neuraxial opioid was given, local anaesthetic can be given to the wound as a single dose or a continuous infusion. [[L12 s. 2]]',
    gorunumler: [{ ad: 'Wound analgesia', resim: '../img/literatur/10-yara.webp', en: 1024, boy: 683, noktalar: [
      { x: 210, y: 368, ad: 'Infiltration syringe', metin: 'With the single-dose option, local anaesthetic is infiltrated into the wound. [[L12 s. 2]]' },
      { x: 582, y: 287, ad: 'Infusion pump', metin: 'Continuous wound infusion is an alternative to single-dose infiltration. [[L12 s. 5]]' },
      { x: 492, y: 598, ad: 'Wound catheter', metin: 'With continuous delivery, local anaesthetic is given into the wound. [[L12 s. 5]]' }
    ] }]
  });
  VIZ.lt10_destek = el => SEKIL.cizim(el, {
    baslik: 'Abdominal binder and TENS device',
    giris: 'The binder and transcutaneous electrical nerve stimulation (TENS) are supportive options after caesarean section. [[L12 s. 2]]',
    gorunumler: [{ ad: 'Postoperative support', resim: '../img/literatur/10-destek.webp', en: 1024, boy: 683, noktalar: [
      { x: 247, y: 361, ad: 'Abdominal binder', metin: 'In two meta-analyses, the binder reduced distress at 24 and 48 hours. A reduction in pain scores was found in only one. [[L12 s. 12]]' },
      { x: 580, y: 365, ad: 'TENS device', metin: 'TENS can be considered as an addition to analgesia. [[L12 s. 2]]' },
      { x: 908, y: 477, ad: 'Skin electrode', metin: 'With TENS, pain scores and total analgesic requirement were lower at 24 hours. [[L12 s. 12]]' }
    ] }]
  });
})();
