(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.lt01_yenilik = (el) => SEKIL.cizim(el, {
    baslik: 'Chest seen from the front and left side with the anterolateral pad pair',
    giris: 'For the first shock, find the pad on the front of the chest and the lateral pad level with the left axilla. [[L01 s. 7, 19–20]]',
    gorunumler: [{
      ad: 'Anterolateral', resim: '../img/literatur/01-ped.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 290, y: 268, ad: 'Right infraclavicular pad', metin: 'It lies on the patient\'s right, below the clavicle and lateral to the sternum. [[L01 s. 19–20]]' },
        { x: 629, y: 478, ad: 'Left mid-axillary pad', metin: 'The apical pad lies on the left lateral chest wall, on the mid-axillary line just below the axilla. [[L01 s. 7, 19–20]]' }
      ]
    }]
  });

  VIZ.lt01_havayolu = (el) => SEKIL.cizim(el, {
    baslik: 'Bag-mask set-up showing the mask, patient valve and squeeze bag',
    giris: 'Starting from the mask, select the parts of the ventilation set-up. [[L01 s. 8, 25]]',
    gorunumler: [{
      ad: 'Bag-mask', resim: '../img/literatur/01-maske.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 125, y: 333, ad: 'Face mask', metin: 'A tight seal on the face and an open airway are needed for effective ventilation. [[L01 s. 8, 25]]' },
        { x: 169, y: 217, ad: 'Patient valve', metin: 'In the two-person technique, one rescuer seats the mask with both hands and keeps the airway open. [[L01 s. 8, 25]]' },
        { x: 450, y: 220, ad: 'Squeeze bag', metin: 'The other rescuer squeezes the bag, delivering each breath over about one second until the chest visibly rises. [[L01 s. 8, 25]]' }
      ]
    }]
  });

  // Seçilen olgunun yolu kalın, alternatifler ince çizilir.
  function akisPlani(S) {
    const m = S.w / 2, l = m / 2, r = m + l;
    const w = S.dar ? 168 : 228;
    const yazi = (x,y,s,renk='ink') => S.t(x,y,s,{a:'middle',c:'b k',renk});
    const ok = (pts,on=true) => S.ok(pts,{renk:on?'clin':'muted', w:on?3:1.4});
    function karar(x,y,s,on=true) {
      const a = x === m ? (S.dar ? 112 : 144) : w/2;
      return S.cizgi([ [x,y-48],[x+a,y],[x,y+48],[x-a,y],[x,y-48] ],
        {dolgu:on?'basic-soft':'paper',renk:on?'basic':'muted'})
        + yazi(x,y+(Array.isArray(s)?-4:5),s);
    }
    function eylem(x,y,s,on=true,gen=w) {
      return S.kutu(x-gen/2,y-24,gen,48,{yazi:s,yc:'b k',renk:on?'clin':'line',
        dolgu:on?'clin-soft':'paper',w:on?2.4:1.5});
    }
    function ayrim(y,s,dal,sol='Yes',sag='No') {
      const a = S.dar ? 112 : 144;
      return karar(m,y,s,dal!==null) + [l,r].map((x,i)=>{
        const d=i?1:-1, on=dal===i;
        return ok([ [m+d*a,y],[m+d*(l+46),y],[m+d*(l+46),y+48],[x,y+48],[x,y+73] ],on)
          + yazi(x,y+40,i?sag:sol,on?'clin':'muted');
      }).join('');
    }
    return {m,l,r,yazi,ok,karar,eylem,ayrim};
  }

  VIZ.lt01_onleme = (el) => SEKIL.adim(el, {
    baslik:'Initial in-hospital assessment and decision to shock', vb:[640,458], vbDar:[380,458], oto:false,
    adimlar:[
      ['Arrest · VF','If signs of life are absent or uncertain, call the team, start chest compressions and fetch the defibrillator simultaneously. In VF, resume compressions immediately after the shock. [[L01 s. 5, 14]]'],
      ['Arrest · asystole','Do not shock asystole. Resume compressions immediately and give adrenaline as soon as possible. [[L01 s. 5, 8, 14]]'],
      ['Signs of life present','Use ABCDE to identify and treat problems. Attach a monitor and call the rapid response team if needed. [[L01 s. 14]]']
    ].map(([ad,metin],i)=>({ad,metin,ciz(S){
      const {m,l,r,yazi,ok,ayrim,eylem}=akisPlani(S), arrest=i!==2;
      return yazi(m,19,'Call for help · Check response and breathing')
        + ok([ [m,26],[m,45] ]) + ayrim(96,['Signs of life','present?'],arrest?0:1,'No¹','Yes')
        + eylem(l,195,['Start CPR','Call the cardiac arrest team'],arrest)
        + eylem(r,195,['Use ABCDE','Treat problems'],!arrest)
        + ok([ [r,219],[r,249] ],!arrest) + eylem(r,275,['Monitor','Obtain IV access'],!arrest)
        + ok([ [l,219],[l,243],[m,243],[m,279] ],arrest)
        + yazi(l,264,'Apply pads',arrest?'clin':'muted')
        + ayrim(330,['Shock','advised?'],arrest?i:null)
        + eylem(l,429,['Give shock','Resume compressions'],i===0)
        + eylem(r,429,'Resume compressions',i===1);
    }}))
  });

  VIZ.lt01_als = (el) => SEKIL.adim(el, {
    baslik:'Rhythm analysis, the two-minute CPR cycle and ROSC', vb:[640,440], vbDar:[380,440], oto:false,
    adimlar:[
      ['VF / pulseless VT','After a single shock, resume compressions without pausing to check the rhythm. Give adrenaline and amiodarone after the third shock. [[L01 s. 5, 7–8]]'],
      ['PEA / asystole','Resume compressions immediately and give 1 mg of adrenaline as soon as possible. In both branches, look for and treat reversible causes. [[L01 s. 5, 8]]'],
      ['ROSC','Exit the CPR cycle when spontaneous circulation returns. Assess using ABCDE and treat the cause of the arrest. [[L01 s. 5]]']
    ].map(([ad,metin],i)=>({ad,metin,ciz(S){
      const {m,l,r,yazi,ok,karar,eylem}=akisPlani(S), devam=i!==2;
      const a=S.dar?112:144, b=S.dar?78:100;
      return yazi(m,20,'CPR · Attach defibrillator')
        + ok([ [m,27],[m,48] ]) + karar(m,99,['Shockable','rhythm?'],devam)
        + [l,r].map((x,j)=>{
          const d=j?1:-1, on=i===j;
          return ok([ [m+d*a,99],[m+d*(l+46),99],[m+d*(l+46),155],[x,155],[x,185] ],on)
            + yazi(x,145,j?'No':'Yes',on?'clin':'muted')
            + eylem(x,211,j?['PEA / asystole','Early adrenaline']:['VF / pulseless VT','Single shock'],on,b*2)
            + ok([ [x,235],[x,263],[m+d*30,263],[m+d*30,281] ],on);
        }).join('')
        + eylem(m,307,'Resume CPR immediately for 2 min',devam,192)
        + ok([ [m-96,307],[9,307],[9,56],[m-55,56],[m-55,75] ],devam)
        + yazi(m-139,346,'Recheck rhythm',devam?'clin':'muted')
        + ok([ [m,331],[m,383] ],!devam) + yazi(m+49,363,'ROSC',!devam?'clin':'muted')
        + eylem(m,409,'ABCDE · Treat the cause',!devam,238);
    }}))
  });

  const sonuclar = [
    { ad: 'Sustained ROSC', or: 0.89, alt: 0.80, ust: 0.99, yorum: 'With an IO-first strategy, the probability of sustained ROSC may be lower.' },
    { ad: '30-day survival', or: 0.99, alt: 0.84, ust: 1.17, yorum: 'Superiority of an IO-first strategy has not been shown for 30-day survival.' },
    { ad: 'Good neurological outcome', or: 1.07, alt: 0.88, ust: 1.30, yorum: 'For survival with a good neurological outcome on the thirtieth day or at hospital discharge, the confidence interval includes 1.' }
  ];
  const sayi = (n) => n.toFixed(2);
  VIZ.lt01_ilac = (el) => SEKIL.grafik(el, {
    baslik: 'Odds ratios and 95% confidence intervals for IO-first and IV-first access',
    vb: [640, 316], vbDar: [380, 316],
    secenek: { id: 'sonuc', ad: 'Review the result', liste: sonuclar.map((s, i) => ({ d: String(i), ad: s.ad })) },
    x: { min: 0.76, max: 1.34, ad: 'Odds ratio (IO-first / IV-first)', adimlar: [0.8, 0.9, 1, 1.1, 1.2, 1.3] },
    y: { min: 0, max: 3.4, ad: '' },
    dikey: () => [{ x: 1, renk: 'muted' }],
    ek(S, p, X, Y) {
      return sonuclar.map((s, i) => {
        const y = Y(2.65 - i);
        const renk = i === +p.sonuc ? 'clin' : 'muted';
        return '<g style="paint-order:stroke;stroke:var(--paper);stroke-width:5px;stroke-linejoin:round">'
          + S.t(X(0.78), y - 18, s.ad + ' · ' + sayi(s.or), { c: 'b k', renk }) + '</g>'
          + S.cizgi([ [X(s.alt), y], [X(s.ust), y] ], { renk, w: 3 })
          + [s.alt, s.ust].map((n) => S.cizgi([ [X(n), y - 5], [X(n), y + 5] ], { renk })).join('')
          + S.kutu(X(s.or) - 5, y - 5, 10, 10, { r: 0, renk, dolgu: renk });
      }).join('');
    },
    okuma(p) {
      const s = sonuclar[p.sonuc];
      return s.ad + ': OR ' + sayi(s.or) + ' (95% CI ' + sayi(s.alt) + '–' + sayi(s.ust) + '). ' + s.yorum + ' [[L01 s. 28–29]]';
    }
  });

  VIZ.lt01_aritmi = (el) => SEKIL.adim(el, {
    baslik:'QRS duration in tachyarrhythmia with a pulse and risk of asystole in bradycardia',vb:[640,425],vbDar:[380,425],oto:false,
    adimlar:[
      ['Unstable tachyarrhythmia','Follow the synchronised shock pathway for shock, syncope with severe or persistent hypotension, myocardial ischaemia, severe heart failure or the period immediately after ROSC. Provide sedation or anaesthesia if the patient is conscious. [[L01 s. 37]]'],
      ['Stable · broad QRS','Follow the broad QRS pathway if QRS duration is 0.12 s or more. If the rhythm is irregular, consider pre-excited AF or polymorphic VT. [[L01 s. 37]]'],
      ['Stable · narrow QRS','Start with vagal manoeuvres for a regular narrow-complex tachyarrhythmia. An irregular narrow-complex rhythm suggests atrial fibrillation. [[L01 s. 37]]'],
      ['Bradycardia · no response','In suitable patients, if the response to 500 µg of IV atropine is inadequate, provide temporary support and call for expert help with transvenous pacing. Avoid atropine in heart transplant recipients and in high-grade AV block with a broad QRS. [[L01 s. 10, 38]]'],
      ['Bradycardia · at risk','Recent asystole, Mobitz II block, complete heart block with a broad QRS or a ventricular pause longer than 3 s indicates a risk of asystole. Provide temporary support and plan transvenous pacing. [[L01 s. 38]]'],
      ['Bradycardia · no risk','If there is no life-threatening feature or the response to initial treatment is adequate, assess the risk of asystole. If there are no risk features, observe the patient. [[L01 s. 38]]']
    ].map(([ad,metin],i)=>({ad,metin,ciz(S){
      const {m,l,r,yazi,ok,ayrim,eylem}=akisPlani(S);
      const bradi=i>=3, ilk=i%3===0;
      return yazi(m,19,bradi?'Bradycardia · After initial treatment':'Tachyarrhythmia with a pulse · ABCDE')
        + ok([ [m,26],[m,45] ])
        + ayrim(96,bradi?['Response','inadequate?']:['Instability','present?'],ilk?0:1)
        + eylem(l,195,bradi?['Provide interim support','Call an expert']:['Synchronised','cardioversion'],ilk)
        + eylem(r,195,bradi?['Assess risk','of asystole']:['Measure','QRS duration'],!ilk)
        + ok([ [r,219],[r,235],[m,235],[m,243] ],!ilk)
        + ayrim(294,bradi?['Risk factors','present?']:['QRS','≥ 0.12 s?'],ilk?null:i%3-1)
        + eylem(l,393,bradi?['Provide interim support','Call an expert']:['Broad QRS','Assess regularity'],i%3===1)
        + eylem(r,393,bradi?'Observe the patient':['Narrow QRS','Assess regularity'],i%3===2);
    }}))
  });
})();
