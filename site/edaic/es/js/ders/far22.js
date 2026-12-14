/* Diüretikler · K3 s. 328–333. Parçacık yoğunlukları niteldir. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  function sahne(el, baslik, yukseklik, secenek, metinler, ciz) {
    return SEKIL.sahne(el, {
      baslik, vb: [520, yukseklik], vbDar: [360, yukseklik], hareket: true,
      secenek: { id: 'durum', ad: secenek, liste: Object.keys(metinler).map(ad => ({ ad, d: ad })) },
      metin: p => metinler[p.durum], ciz: (S, t, p) => ciz(S, t, p.durum),
    });
  }
  function yol(S, d, kenar, ic = 'none', w = 2) {
    return `<path d="${d}" fill="${S.renk(ic)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function oval(S, x, y, rx, ry, renk, dolgu) {
    return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="1.5"/>`;
  }
  function etiket(S, x, y, ad, renk = 'ink') {
    return S.t(x, y, ad, { a: 'middle', c: 'b k', renk });
  }
  function akim(S, t, pts, renk, n) {
    return S.ok(pts, { renk, w: 1.6 }) + S.akis(pts, t, { renk, n, r: 3.8, hiz: 0.32 });
  }
  function engel(S, x, y) {
    return yol(S, `M${x-9} ${y}h18`, 'crit', 'none', 5);
  }
  // Boyuna tübül kesitinde kıvrımlı hücre sınırları, apikal yüz ve bazal çekirdekler.
  function epitel(S, y, h, sayi) {
    let svg = '';
    const gen = (S.w - 16) / sayi;
    for (let i = 0; i < sayi; i++) {
      const x = 8 + i * gen;
      svg += yol(S, `M${x} ${y}q${gen/2} -11 ${gen} 0
        c-8 12 7 22 0 35 l0 ${h-35}q${-gen/2} 8 ${-gen} 0
        l0 ${35-h}c7 -13 -8 -23 0 -35Z`, 'basic', 'basic-soft', 1.5);
      svg += oval(S, x + gen * 0.65, y+h-13, 10, 5, 'basic', 'paper');
    }
    return svg;
  }

  const yerler = {
    'Tiazida': 'La reabsorción de Na⁺ y Cl⁻ en el túbulo distal inicial disminuye. [[K3 s. 328]]',
    'De asa': 'La reabsorción disminuye sobre todo en la rama ascendente gruesa y, en menor medida, en el túbulo distal inicial. [[K3 s. 330]]',
    'Amilorida': 'La amilorida bloquea el intercambio Na⁺/K⁺ en el túbulo contorneado distal. [[K3 s. 331]]',
    'Espironolactona': 'La espironolactona reduce el efecto de la aldosterona en el túbulo distal. [[K3 s. 331]]',
    'Manitol': 'El manitol filtrado por el glomérulo no se reabsorbe en el túbulo y aumenta la osmolalidad del filtrado. [[K3 s. 332]]',
    'Acetazolamida': 'En el túbulo proximal se inhibe la anhidrasa carbónica. [[K3 s. 333]]',
  };
  VIZ.a22_yer = el => sahne(el, 'Recorrido del filtrado en la nefrona y lugares de acción de los fármacos', 295, 'Grupo', yerler, (S,t,ilac) => {
    // Görünümün enini değiştirirken tübülün cidar kalınlığı ve etiket boyu sabit kalır.
    const olcek = (S.w-18)/342;
    const segmentler = [
      ['M58 85 C84 83 62 35 85 43 S82 99 105 82 S104 42 116 52 Q126 61 119 99', 'Acetazolamida'],
      ['M119 99 C118 139 122 202 128 229 C134 260 158 260 166 229', ''],
      ['M166 229 C178 192 169 126 191 86', 'De asa'],
      ['M191 86 C201 73 181 57 199 50 S211 86 225 77', 'Tiazida'],
      ['M225 77 C244 71 231 44 249 49 S255 88 275 82 Q291 79 299 94', 'distal'],
      ['M299 62 Q298 127 303 172 T312 259', ''],
    ];
    let nefron = yol(S,'M0 131 Q100 124 177 131 T342 130','line') +
      yol(S,'M8 60 Q22 58 32 74 M5 70 Q20 68 30 81','clin','none',3);
    for (const [d, grup] of segmentler) {
      const secili = grup === ilac || (grup === 'distal' && ['Amilorida','Espironolactona'].includes(ilac));
      const ikinci = ilac === 'De asa' && grup === 'Tiazida';
      const renk = secili || ikinci ? 'accent' : 'basic';
      nefron += yol(S,d,renk,'none', grup === 'De asa' || grup === 'distal' ? 16 : 13) +
        yol(S,d,secili ? 'accent-soft' : 'paper','none',8);
      if (secili || ikinci || ilac === 'Manitol') {
        nefron += `<path d="${d}" fill="none" stroke="${S.renk(ikinci ? 'muted' : 'accent')}" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 12" stroke-dashoffset="${-t*14}"/>`;
      }
    }
    nefron += yol(S,'M25 64 C61 44 75 88 51 105 C36 116 17 102 18 85 Q17 76 24 73',ilac === 'Manitol' ? 'accent' : 'basic','basic-soft',3);
    nefron += yol(S,'M25 81 C44 53 58 79 36 82 C16 87 41 110 49 87 C54 63 25 76 32 94 C38 105 61 82 46 74 C30 65 20 93 36 94','clin','none',2.3);
    return `<g transform="translate(8 0) scale(${olcek} 1)">${nefron}</g>` +
      etiket(S,8+90*olcek,25,'Proximal') + etiket(S,8+199*olcek,29,'Distal inicial') +
      etiket(S,8+264*olcek,112,'Distal') + etiket(S,8+40*olcek,124,'Glomérulo') +
      etiket(S,8+47*olcek,182,'Médula','muted') + etiket(S,8+226*olcek,190,'Rama ascendente gruesa') +
      etiket(S,8+143*olcek,278,'Asa de Henle') + etiket(S,8+280*olcek,281,'Conducto colector');
  });

  VIZ.a22_tiyazid = el => sahne(el, 'Reabsorción en el segmento distal inicial e intercambio iónico en el segmento siguiente', 267, 'Estado', {
    'Con tiazida': 'La reabsorción de Na⁺ y Cl⁻ disminuye. Llega más Na⁺ al túbulo distal y aumenta la pérdida de K⁺ y H⁺. Puede aparecer alcalosis hipopotasémica e hipoclorémica. [[K3 s. 328]]',
    'Sin fármaco': 'El Na⁺ reabsorbido en el segmento distal inicial reduce la carga de sodio del segmento siguiente. [[K3 s. 328]]',
  }, (S,t,durum) => {
    const ilac = durum === 'Con tiazida', w = S.w, a = w*.23, b = w*.74;
    return etiket(S,a,27,'Túbulo distal inicial') + etiket(S,b,27,'Segmento siguiente') +
      epitel(S,149,76,S.dar ? 5 : 7) +
      etiket(S,w/2,66,ilac ? 'Carga distal de Na⁺ ↑' : 'Aporte distal de Na⁺') +
      akim(S,t,[ [a,87],[b,87] ],'basic',ilac ? 6 : 2) +
      etiket(S,a-18,126,'NaCl') +
      akim(S,t,[ [a+15,105],[a+15,ilac ? 139 : 190] ],'basic',ilac ? 1 : 3) +
      (ilac ? engel(S,a+15,143) : '') +
      akim(S,t,[ [b-22,106],[b-22,193] ],'basic',ilac ? 3 : 1) +
      akim(S,t,[ [b+22,192],[b+22,106] ],'clin',ilac ? 4 : 1) +
      etiket(S,b-42,132,'Na⁺') + etiket(S,b+42,132,'K⁺/H⁺') +
      etiket(S,w/2,252,'Epitelio tubular','muted');
  });

  VIZ.a22_kars = el => sahne(el, 'Excreción de calcio en el líquido tubular', 216, 'Grupo', {
    'Tiazida': 'La excreción renal de Ca²⁺ disminuye y puede aparecer hipercalcemia. [[K3 s. 329]]',
    'De asa': 'La excreción renal de Ca²⁺ aumenta y puede aparecer hipocalcemia. [[K3 s. 330]]',
  }, (S,t,durum) => {
    const w = S.w, loop = durum === 'De asa';
    // Etki yerini (solda) ve sonuçta idrarla taşınan Ca²⁺ yükünü (sağda) birlikte göster.
    const giris = w*.45, uzunluk = w-giris-8;
    const dirsek = 'M62 100C66 121 58 160 71 165S84 135 85 124';
    const cikan = 'M85 124Q84 103 93 85';
    const distal = 'M93 85C108 57 104 106 120 93';
    let svg = '';
    for (const [d, secili] of [
      ['M28 92Q33 65 44 77T56 90Q60 74 62 100',false],
      [dirsek,false],[cikan,loop],[distal,!loop],
      [`M120 93Q136 75 ${giris} 107`,false],
    ]) {
      svg += yol(S,d,secili ? 'accent' : 'basic','none',9)
        + yol(S,d,secili ? 'accent-soft' : 'paper','none',4);
    }
    svg += oval(S,24,93,13,12,'basic','basic-soft') +
      yol(S,'M16 95q-2 -21 12 -9q9 9 -4 12q-13 -1 0 -13q13 1 3 11','clin','none',2);
    // Kesitin iki duvarı sola doğru daralarak aynı tübüle bağlanır.
    for (const isaret of [-1,1]) {
      svg += `<g transform="translate(${giris} 107) scale(1 ${isaret})">` +
        yol(S,`M0 2Q20 20 42 22T${uzunluk} 22v16Q40 42 18 21Q7 12 0 7Z`,'basic','basic-soft') +
        oval(S,uzunluk*.62,30,9,3,'basic','paper') + '</g>';
    }
    for (let i=0; i<(loop ? 3 : 1); i++) {
      const y = loop ? 97+i*10 : 107;
      svg += S.akis([ [giris+28,y],[w-12,y] ],t+i*.7,{renk:'clin',n:loop ? 5 : 2,r:4,hiz:.22});
    }
    return svg + etiket(S,w/2,24,loop ? 'Excreción urinaria de Ca²⁺ ↑' : 'Excreción urinaria de Ca²⁺ ↓') +
      etiket(S,79,195,loop ? 'Rama ascendente gruesa' : 'Túbulo distal inicial') +
      etiket(S,giris+uzunluk*.52,174,'Flujo urinario') +
      S.ok([ [giris+35,188],[w-24,188] ],{renk:'basic'});

  });

  VIZ.a22_aldo = el => sahne(el, 'Paso de sodio y potasio a través del epitelio distal', 277, 'Estado', {
    Normal: 'La reabsorción de Na⁺ estimulada por la aldosterona proporciona la fuerza impulsora para la excreción de K⁺. [[K3 s. 331]]',
    'Amilorida': 'Se bloquea el intercambio distal Na⁺/K⁺ y disminuye la excreción de K⁺. [[K3 s. 331]]',
    'Espironolactona': 'La espironolactona compite con la aldosterona por el receptor. La excreción de K⁺ disminuye de forma notable. Como solo el 2% de la reabsorción de Na⁺ está bajo control de la aldosterona, la diuresis es limitada. [[K3 s. 331]]',
  }, (S,t,durum) => {
    const w = S.w, a=w*.23, b=w*.45, r=w*.76;
    const blok=durum==='Amilorida', spiro=durum==='Espironolactona';
    let svg = epitel(S,95,116,1) + etiket(S,w/2,23,'Luz del túbulo distal') +
      etiket(S,a-20,63,'Na⁺') + etiket(S,b+20,63,'K⁺');
    for (const x of [a,b]) {
      for (const k of [-1,1]) svg += yol(S,`M${x+k*11} 83q${-k*9} 11 0 24l${k*5} -2q${-k*6} -12 0 -20Z`,'basic','paper');
    }
    svg += akim(S,t,[ [a,48],[a,blok ? 80 : 158] ],'basic',spiro || blok ? 1 : 4) +
      akim(S,t,[ [b,158],[b,blok ? 107 : 48] ],'clin',spiro || blok ? 1 : 4);
    if (blok) svg += engel(S,a,83) + engel(S,b,105);
    // Aynı bağlanma cebinde agonist ve antagonist seçenekleri.
    svg += yol(S,`M${r-22} 158q-8 -25 8 -31q15 -8 26 4q8 6 7 23l-12 -4q0 -12 -9 -12t-9 16Z`,'clin','clin-soft') +
      oval(S,r,151,8,5,spiro ? 'crit' : 'clin',spiro ? 'crit-soft' : 'clin-soft') +
      etiket(S,r,178,'Receptor') + etiket(S,r,246,spiro ? 'Espironolactona' : 'Aldosterona') +
      S.ok([ [r,225],[r,186] ],{renk:spiro ? 'crit' : 'clin'}) + etiket(S,w*.24,246,'Lado vascular','muted');
    return svg;
  });

  VIZ.a22_mannitol = el => sahne(el, 'Paso de agua y manitol a través de los capilares cerebrales', 266, 'Barrera hematoencefálica', {
    'Barrera íntegra': 'El manitol permanece en el plasma. El aumento de la osmolalidad plasmática atrae el agua del tejido cerebral hacia la sangre. [[K3 s. 332]]',
    'Barrera dañada': 'El manitol que atraviesa la barrera atrae agua hacia el tejido cerebral. El edema cerebral puede aumentar. [[K3 s. 332]]',
  }, (S,t,durum) => {
    const w=S.w, mid=w/2, hasar=durum==='Barrera dañada', gap=hasar ? 27 : 0;
    const endotel=(x,y,len) => yol(S,`M${x} ${y}q${len*.2} -4 ${len*.38} -2 q${len*.12} -13 ${len*.25} 0t${len*.37} 2l0 8q${-len*.48} -2 ${-len} 0Z`,'clin','clin-soft',1.5)
      + oval(S,x+len*.5,y-2,7,3,'clin','paper');
    let svg=endotel(6,48,w-12) + endotel(6,145,mid-6-gap) + endotel(mid+gap,145,mid-6-gap);
    // Boyuna damar kesitinde eritrositler.
    for (const x of [w*.13,w*.85]) {
      svg += `<g transform="rotate(-14 ${x} 100)">${oval(S,x,100,19,9,'crit','crit-soft')}${oval(S,x,100,9,3,'crit','paper')}</g>`;
    }
    const x=mid-12, su=mid+13;
    svg += etiket(S,w/2,24,'Capilares cerebrales') + etiket(S,w*.18,77,'Plasma') +
      etiket(S,w*.32,105,'Manitol','clin') + etiket(S,w*.69,191,'Agua','basic') +
      etiket(S,w/2,248,'Cerebro • LEC') +
      akim(S,t,[ [x,80],[x,hasar ? 216 : 134] ],'clin',3) +
      akim(S,t,hasar ? [ [su,80],[su,215] ] : [ [su,215],[su,80] ],'basic',3);
    return svg + (hasar ? '' : engel(S,x,137));
  });

  VIZ.a22_ka = el => sahne(el, 'Anhidrasa carbónica y bicarbonato en el túbulo proximal', 284, 'Estado', {
    'Con acetazolamida': 'La inhibición no competitiva reduce la formación y la excreción de H⁺. El HCO₃⁻ permanece en la orina. La orina alcalina se acompaña de acidosis metabólica hiperclorémica. [[K3 s. 333]]',
    'Sin fármaco': 'La anhidrasa carbónica acelera la formación de H⁺ y HCO₃⁻ a partir de CO₂ y H₂O a través de H₂CO₃. [[K3 s. 333]]',
  }, (S,t,durum) => {
    const w=S.w, a=w*.24, b=w*.74, mid=w/2, ilac=durum==='Con acetazolamida';
    let svg=epitel(S,110,142,1);
    // Proksimal tübülün apikal fırçamsı kenarı.
    for (let x=14;x<w-10;x+=8) svg+=yol(S,`M${x} 108q-3 -16 0 -17q3 0 3 16`,'basic','basic-soft',1);
    svg += etiket(S,mid,24,ilac ? 'Luz • orina alcalina' : 'Luz del túbulo proximal') +
      etiket(S,a-25,75,'H⁺') + etiket(S,b,53,'HCO₃⁻') +
      akim(S,t,[ [a,149],[a,59] ],'clin',ilac ? 1 : 4) +
      (ilac ? akim(S,t,[ [b-30,74],[w-14,74] ],'basic',3)
        : akim(S,t,[ [b,67],[b,149] ],'basic',3));
    const enzim=`M${mid-30} 168q-6 -23 10 -26q6 -2 11 7l7 6q5 2 7 -6q6 -12 18 -6q17 9 7 24q-6 9 -19 6q-7 -3 -16 2q-15 7 -25 -7Z`;
    svg += yol(S,enzim,'clin','clin-soft') + (ilac ? oval(S,mid+25,165,8,6,'crit','crit-soft') : '') +
      etiket(S,mid,201,'Anhidrasa carbónica') + etiket(S,mid,225,'CO₂ + H₂O ⇄ H₂CO₃ ⇄ H⁺ + HCO₃⁻') +
      etiket(S,mid,270,ilac ? 'Sangre • acidosis metabólica' : 'Lado vascular','muted');
    return svg;
  });
})();
