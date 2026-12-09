(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Puanlar ayrık olduğundan iki puan arasında risk kestirimi yapılmaz.
  function riskGrafigi(modeller, baslik) {
    const satirSayisi = Math.max(...modeller.map(m => m.risk.length));
    return {
      baslik, vb: [640, 300], vbDar: [360, 310],
      secenek: { id: 'model', ad: 'Risk model', liste: modeller.map(m => ({ d: m.ad, ad: m.ad })) },
      x: { min: 0, max: 100, ad: 'Predicted risk (%)', adimlar: [0, 20, 40, 60, 80, 100] },
      y: { min: 0, max: satirSayisi, ad: 'Score' },
      ek(S, p, X, Y) {
        const model = modeller.find(m => m.ad === p.model);
        const aralik = satirSayisi / model.risk.length;
        const yukseklik = (Y(0) - Y(aralik)) * 0.54;
        return model.risk.map((risk, puan) => {
          const y = Y(satirSayisi - (puan + 0.5) * aralik);
          return S.t(X(0) - 10, y + 5, String(puan), { a: 'end', c: 'b' })
            + `<rect x="${X(0)}" y="${y - yukseklik / 2}" width="${X(risk) - X(0)}" height="${yukseklik}" rx="3" fill="${S.renk(model.renk)}"/>`
            + S.t(X(risk) + 6, y + 5, risk + '\x25', { c: 'b k' });
        }).join('');
      },
      okuma(p) {
        return modeller.find(m => m.ad === p.model).metin;
      }
    };
  }

  VIZ.lt09_risk = (el) => SEKIL.grafik(el, riskGrafigi([
    { ad: 'Apfel · PONV', risk: [10, 20, 40, 60, 80], renk: 'basic',
      metin: 'The risk of postoperative nausea and vomiting is about 40% at an Apfel score of two and 80% at four. [[L10 s. 2]]' },
    { ad: 'Apfel · PDNV', risk: [10, 20, 30, 50, 60, 80], renk: 'clin',
      metin: 'Risk after discharge is calculated with a separate score that also includes opioid use and nausea in the recovery unit. [[L10 s. 3]] In this model a score of two corresponds to about 30%. [[L10 s. 2]]' }
  ], 'Apfel score and predicted risk in adults'));

  VIZ.lt09_azalt = (el) => SEKIL.cizim(el, {
    baslik: 'Modifiable risks in anaesthetic maintenance',
    giris: 'Select the syringe or fluid bag on the pump. [[L10 s. 3–4]]',
    gorunumler: [{ ad: 'Infusion set-up', resim: '../img/literatur/09-idame.webp', en: 1024, boy: 525,
      noktalar: [
        { x: 333, y: 376, ad: 'Propofol syringe', metin: 'With propofol total intravenous anaesthesia the PONV risk is similar to that with volatile anaesthesia plus a 5-HT₃ antagonist or droperidol (A1). [[L10 s. 3]]' },
        { x: 870, y: 184, ad: 'Crystalloid bag', metin: 'Giving additional intravenous crystalloid reduces the PONV risk (A1). [[L10 s. 4]]' }
      ] }]
  });

  // İki seçenekte de karar ve her iki sonuç görünür. Seçili olgu kendi yolunu vurgular.
  function kararAgaci(baslik, soru, dallar) {
    return {
      baslik, vb: [640, 240], vbDar: [360, 244], oto: false,
      adimlar: dallar.map((dal, secim) => ({
        ad: dal.ad, metin: dal.metin,
        ciz(S) {
          const orta = S.w / 2;
          const karar = [ [orta, 8], [orta + 93, 55], [orta, 102], [orta - 93, 55], [orta, 8] ];
          let svg = S.cizgi(karar, { renk: 'basic', dolgu: 'basic-soft' })
            + S.t(orta, 51, soru, { a: 'middle', c: 'b' });
          dallar.forEach((d, i) => {
            const x = S.w * (i ? 0.75 : 0.25);
            const renk = i === secim ? 'clin' : 'muted';
            const genislik = S.dar ? 166 : 244;
            svg += S.ok([ [orta, 103], [orta, 119], [x, 119], [x, 164] ], { renk, w: i === secim ? 3 : 1.5 })
              + S.t(x + (i ? -12 : 12), 148, d.yanit, { a: i ? 'end' : 'start', renk, c: 'b' })
              + S.kutu(x - genislik / 2, 168, genislik, 65, { yazi: d.eylem, renk,
                dolgu: i === secim ? 'clin-soft' : 'paper', yc: 'b k', w: i === secim ? 3 : 1 });
          });
          return svg;
        }
      }))
    };
  }

  VIZ.lt09_koru = (el) => SEKIL.adim(el, kararAgaci('Prophylaxis in an adult at risk', ['At least three', 'risk factors?'], [
    { ad: '1–2 factors', yanit: 'No', eylem: ['Give two agents', 'Reduce the risk'],
      metin: 'With one or two risk factors, two antiemetics are given together with measures that reduce the baseline risk. [[L10 s. 8]]' },
    { ad: '≥3 factors', yanit: 'Yes', eylem: ['Three or four agents', 'Minimise the risk'],
      metin: 'The guideline algorithm shows three or four agents. [[L10 s. 8]] Evidence for the additional agents is limited. [[L10 s. 6]] Reducing the modifiable risks is particularly important. [[L10 s. 6–7]]' }
  ]));

  VIZ.lt09_tedavi = (el) => SEKIL.adim(el, kararAgaci('Choosing rescue treatment when PONV develops', ['Did the patient', 'receive prophylaxis?'], [
    { ad: 'Received prophylaxis', yanit: 'Yes', eylem: ['Give an antiemetic', 'from a different class'],
      metin: 'If prophylaxis fails, a different class is chosen. [[L10 s. 7]] If there is no alternative and more than six hours have passed, a second dose of a 5-HT₃ antagonist or butyrophenone may be considered. [[L10 s. 7]] Long-acting palonosetron, aprepitant and fosaprepitant are not repeated in the PACU. [[L10 s. 7]]' },
    { ad: 'No prophylaxis received', yanit: 'No', eylem: ['Give ondansetron', 'or droperidol'],
      metin: 'For a patient who has received no prior antiemetic, effective rescue options include ondansetron 4–8 mg or droperidol 1–1.25 mg (A3). [[L10 s. 7]]' }
  ]));

  VIZ.lt09_cocuk = (el) => SEKIL.grafik(el, riskGrafigi([
    { ad: 'VPOP', risk: [5, 6, 13, 21, 36, 48, 52], renk: 'basic',
      metin: 'In the VPOP model, the points awarded depend on the age group. [[L10 s. 9]] At three points the predicted risk of postoperative vomiting is 21%. [[L10 s. 9]]' },
    { ad: 'POVOC', risk: [9, 10, 30, 55, 70], renk: 'clin',
      metin: 'In the POVOC model each of the four criteria adds one point. [[L10 s. 9]] At three points the predicted risk of postoperative vomiting is 55%. [[L10 s. 9]]' }
  ], 'Risk of postoperative vomiting in children by score'));

  VIZ.lt09_kurum = (el) => SEKIL.cizim(el, {
    baslik: 'Access to rescue treatment in recovery',
    giris: 'In the recovery area, review the symptom, the care team and access to rescue medication. [[L10 s. 7–8, 11]]',
    gorunumler: [{ ad: 'Recovery area', resim: '../img/literatur/09-derlenme.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 275, y: 301, ad: 'Recognising the symptom', metin: 'A patient who develops nausea or vomiting in recovery despite prophylaxis must have timely access to rescue treatment. [[L10 s. 7, 11]]' },
        { x: 572, y: 193, ad: 'Care team', metin: 'When choosing the rescue agent, the team considers the class and the timing of the prophylaxis already given. [[L10 s. 7]]' },
        { x: 891, y: 279, ad: 'Access to rescue medication', metin: 'The institution builds timely rescue treatment, as well as multimodal prophylaxis, into the care pathway. [[L10 s. 11]]' }
      ] }]
  });
})();
