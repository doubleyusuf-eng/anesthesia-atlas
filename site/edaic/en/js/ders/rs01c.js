(function () {
  'use strict';
  const VIZ = window.VIZ;
  const middle = { a: 'middle', c: 'b' };
  const size = h => ({ vb: [560, h], vbDar: [370, h] });
  const choice = (ad, names) => ({
    id: 'durum', ad, liste: names.map((name, i) => ({ ad: name, d: String(i) })),
  });
  const pin = (x, y, ad, metin) => ({ x, y, ad, metin });

  VIZ.rs01c_derinlik = el => SEKIL.cizim(el, {
    baslik: 'Depth of damage in a skin section',
    giris: 'The dots on the cross-section of intact skin show how deep each degree of burn can extend. [[K7 s. 1556]]',
    gorunumler: [{ ad: 'Skin section', resim: '../img/resus/01c-deri.webp', en: 1024, boy: 683,
      noktalar: [
        pin(200, 144, 'I · Epidermis', 'First-degree damage is confined to the epidermis. [[K7 s. 1556]]'),
        pin(505, 288, 'II · Part of the dermis', 'A second-degree burn extends into the dermis and involves part of its thickness. [[K7 s. 1556]]'),
        pin(815, 498, 'III · Lower border of the dermis', 'In a full-thickness burn the damage extends through the whole dermis, and deep vessels and nerves may be destroyed. [[K7 s. 1556]]'),
      ] }],
  });

  VIZ.rs01c_sok = el => SEKIL.sahne(el, {
    ...size(203), hareket: true, baslik: 'Vascular tone and perfusion after burns',
    secenek: choice('Phase', RS01C_OKUMA.sok.map(row => row[0])),
    ciz(S, t, p) {
      const i = +p.durum, w = S.w, y = 100;
      const radius = [14, 30, 35][i];
      const wall = side => {
        const edge = y + side * 36, mid = y + side * radius;
        return `M18 ${edge} C${w*.23} ${edge} ${w*.29} ${mid} ${w*.48} ${mid} S${w*.77} ${edge} ${w-18} ${edge}`;
      };
      let svg = S.t(w/2, 27, ['Vasoconstriction', 'Recovery with crystalloid', 'Hyperdynamic circulation'][i], middle);
      svg += `<path d="${wall(-1)} L${w-18} 136 C${w*.77} 136 ${w*.67} ${y+radius} ${w*.48} ${y+radius} S${w*.23} 136 18 136Z" fill="var(--crit-soft)"/>`;
      for (const side of [-1, 1]) {
        svg += `<path d="${wall(side)}" fill="none" stroke="var(--crit)" stroke-width="9"/><path d="${wall(side)}" fill="none" stroke="var(--paper)" stroke-width="2"/>`;
      }
      const count = [5, 9, 13][i];
      for (let k = 0; k < count; k++) {
        const u = (k/count + t*[.09,.16,.23][i]) % 1;
        const x = 25 + u*(w-50), cy = y + Math.sin(k*2.7) * (radius-8);
        svg += `<g transform="translate(${x} ${cy}) rotate(-13)"><ellipse rx="8" ry="4" fill="var(--crit)"/><ellipse rx="4" ry="1.5" fill="var(--crit-soft)"/></g>`;
      }
      return svg + S.t(w/2, 181, ['Cardiac output falls by up to 50%', 'Cardiac function returns to normal', 'Metabolic demand rises'][i], middle);
    },
    metin: p => RS01C_OKUMA.sok[+p.durum][1],
  });

  VIZ.rs01c_alan = el => {
    const sites = [
      [266,61,'Head · front','%4,5'], [755,61,'Head · back','%4,5'],
      [183,192,'Arm · front','%4,5'], [836,192,'Arm · back','%4,5'],
      [266,202,'Trunk · front','%18'], [754,202,'Trunk · back','%18'],
      [229,391,'Leg · front','%9'], [791,393,'Leg · back','%9'],
      [266,330,'Perineum','%1'],
    ];
    return SEKIL.cizim(el, { baslik: 'Rule of Nines · adult',
      giris: 'Select a region on either the front or the back of the adult figure. Each arm or leg percentage refers to the selected surface of one limb. [[K7 s. 1558]]',
      gorunumler: [{ ad: 'Front and back', resim: '../img/resus/01c-alan.webp', en: 1024, boy: 683,
        noktalar: sites.map(([x,y,ad,pay]) => pin(x,y,ad+' '+pay, ad+' accounts for '+pay+' of total body surface area. [[K7 s. 1558]]')) }],
    });
  };

  const total = p => (p.durum === '0' ? 4 : 2) * p.alan;
  VIZ.rs01c_hacim = el => SEKIL.grafik(el, {
    ...size(310), baslik: 'Planned cumulative fluid volume after the burn',
    secenek: choice('Protocol', ['Parkland','Modified Brooke']),
    param: [{ id:'alan', ad:'Area of second- and third-degree burns', min:20, max:100, adim:1, deger:40, birim:'%' }],
    x:{ min:0, max:24, ad:'After the burn (hours)', adimlar:[0,8,16,24] },
    y:{ min:0, max:400, ad:'Volume (mL/kg)', adimlar:[0,100,200,300,400] },
    egriler:[{ f:(h,p) => total(p)*(h <= 8 ? h/16 : .5+(h-8)/32), renk:'clin' }],
    noktalar:p => [{ x:8,y:total(p)/2 }, { x:24,y:total(p) }],
    dikey:() => [{x:8}],
    okuma:p => `Assuming a constant infusion rate within each period, the cumulative volume is ${total(p)/2} mL/kg at 8 hours and ${total(p)} mL/kg at 24 hours. In practice, adjust the infusion rate according to urine output. [[K7 s. 1557]]`,
  });

  VIZ.rs01c_mesane = el => SEKIL.cizim(el, {
    baslik: 'From the Foley catheter to the transducer', giris: 'The side connection branching from the catheter\'s drainage line allows pressure measurement. [[K7 s. 1559]]',
    gorunumler: [{ ad: 'External connections', resim: '../img/resus/01c-mesane.webp', en: 1024, boy: 683,
      noktalar: [ [275, 247], [511, 195], [835, 245], [790, 555] ].map(([x, y], i) => {
        const [ad, metin] = RS01C_OKUMA.mesane[i];
        return { x, y, ad, metin };
      }),
    }],
  });

  function decision(el, question, outcomes, readings) {
    return SEKIL.adim(el, {
      ...size(208), baslik: question.join(' '), oto: false,
      adimlar: readings.map(([ad, metin, yes]) => ({ ad, metin, ciz(S) {
        const w = S.w, x = w/2;
        let svg = S.cizgi([ [x,5], [x+96,56], [x,107], [x-96,56], [x,5] ],
          { renk:'basic', dolgu:'basic-soft' }) + S.t(x,53,question,middle);
        outcomes.forEach((lines,j) => {
          const active = Number(yes) === j;
          const c = active ? 'clin' : 'muted', end = w*(j ? .75 : .25);
          const via = j ? w-22 : 22;
          svg += S.ok([ [x+(j ? 96 : -96),56], [via,56], [via,122], [end,122], [end,145] ], {renk:c,w:active ? 3 : 1.5});
          svg += S.t(via+(j ? -8 : 8),101,j ? 'Yes' : 'No',{a:j ? 'end' : 'start',renk:c});
          svg += S.kutu(end-w*.235,148,w*.47,53,{yazi:lines,renk:c,dolgu:active ? 'clin-soft' : 'paper'});
        });
        return svg;
      } })),
    });
  }

  VIZ.rs01c_hava = el => decision(el, ['Emergency airway','finding present?'],
    [ ['Continue','the examination'], ['Secure the airway','O₂ and ventilation'] ],
    RS01C_OKUMA.hava.map(([ad,metin],i) => [ad,metin,i>0]));

  VIZ.rs01c_dusme = el => SEKIL.sahne(el, {
    ...size(205), baslik:'Risk of death when trauma severity is matched',
    secenek:choice('Indicator',['Relative risk of death','Proportion of injuries due to falls']),
    ciz(S,t,p) {
      const w = S.w, left = 100, span = w-left-56;
      if (p.durum === '1') {
        const margin = 22, full = w-2*margin;
        return S.t(w/2,41,'Injuries in people aged over 65',middle) +
          S.kutu(margin,78,full,37,{r:2,dolgu:'basic-soft'}) +
          S.kutu(margin,78,full*.9,37,{r:2,dolgu:'basic',renk:'basic'}) +
          S.t(margin,152,'Fall from standing height · 90%',{c:'b',renk:'basic'});
      }
      let svg = S.t(w/2,33,'At the same injury severity',middle);
      ['<65 years','>65 years'].forEach((ad,i) => {
        const y = 64+i*62, bar = span*(i+1)/2;
        svg += S.t(left-12,y+22,ad.replace('<','&lt;'),{a:'end'}) +
          S.kutu(left,y,bar,30,{r:2,dolgu:i ? 'clin' : 'basic',renk:i ? 'clin' : 'basic'}) +
          S.t(left+bar+8,y+22,(i+1)+'×',{c:'b'});
      });
      return svg + S.t(w/2,190,'Risk of death (relative to people aged under 65)',{a:'middle'});
    },
    metin:p => p.durum === '0' ? 'In some studies the risk of death in the over-65 group was found to be twice as high when injury severity was matched. [[K7 s. 1562]]' :
      '90% of injuries in people over 65 years are associated with falls from standing height. [[K7 s. 1562]]',
  });

  VIZ.rs01c_triyaj = el => decision(el, ['Has the number of casualties','exceeded capacity?'],
    [ ['Reassign','resources'], ['Triage','Refer to centres'] ],
    RS01C_OKUMA.triyaj.map(([ad,metin],i) => [ad,metin,i===1]));

  function bag(x,y,colour) {
    return `<g transform="translate(${x} ${y})"><path d="M-9 4 Q0 -4 9 4 L17 10 Q20 13 19 22 L17 58 Q16 65 7 67 L5 75 H0 V68 H-5 V73 H-10 V66 Q-17 65 -18 58 L-20 18 Q-20 9 -9 4Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.8"/><path d="M-16 24 Q-7 20 0 23 T16 23 L14 57 Q13 63 4 63 H-6 Q-14 62 -14 56Z" fill="${colour}"/><circle cy="7" r="2.5" fill="var(--muted)"/></g>`;
  }

  VIZ.rs01c_vaka = el => SEKIL.sahne(el, {
    ...size(190), baslik:'Unit ratio of blood components in the case',
    secenek:choice('Stage in the case',['Initial pack','After TEG/ROTEM']),
    ciz(S,t,p) {
      const n = p.durum === '0' ? 1 : 3;
      const centres = [S.w*.24, S.w*.59, S.w*.85];
      let svg = S.t(S.w/2,28,'Red cells / plasma / platelets',middle);
      ['crit','warn','basic'].forEach((colour,i) => {
        const units = i === 0 ? n : 1;
        for (let k=0; k<units; k++) svg += bag(centres[i]+(k-(units-1)/2)*42,51,S.renk(colour));
        svg += S.t(centres[i],153,['Red cells','Plasma','Platelets'][i],middle) +
          S.t(centres[i],176,units+' units',{a:'middle'});
      });
      return svg;
    },
    metin:p => p.durum === '0' ? 'In this case, equal numbers of units of red cells, fresh frozen plasma and platelets are given initially. [[K7 s. 1565–1566]]' :
      'When Hb 7.0 g/dL and a hypercoagulable pattern are found, the unit ratio in the case is changed to 3:1:1. [[K7 s. 1566]]',
  });
})();
