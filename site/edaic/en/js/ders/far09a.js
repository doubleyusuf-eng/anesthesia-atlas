(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const secenek = (ad, adlar) => ({ id: 'secim', ad, liste: adlar.map(ad => ({ d: ad, ad })) });
  const grup = (x, y, ic) => `<g transform="translate(${x} ${y})">${ic}</g>`;
  const yol = (S, d, dolgu, kenar, w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Fosfolipit başları suya, iki kuyruk zarın merkezine bakar.
  function yaprak(S, en, kalinlik) {
    let svg = '';
    for (let x = -en; x <= en; x += 12) {
      for (const yon of [-1, 1]) {
        const y = yon * kalinlik;
        const uc = yon * 3;
        svg += yol(S, `M${x-2} ${y} Q${x-6} ${y*.52} ${x-2} ${uc} M${x+2} ${y} L${x+4} ${y*.59} l-2 ${-yon*4} L${x+5} ${uc}`, 'none', 'basic', 1.7);
        svg += S.daire(x, y, 5, { dolgu: 'basic-soft', renk: 'basic' });
      }
    }
    return svg;
  }

  const gozlemler = {
    'Correlation': 'With both axes on logarithmic scales, MAC falls as the oil:gas partition coefficient rises. [[K3 s. 106]]',
    'Temperature': 'A 1 °C rise in temperature and a volatile agent cause a similar thickening. As temperature rises, the anaesthetic effect weakens. [[K3 s. 106]]',
    'Isomers': 'R- and S-etomidate dissolve equally in lipid. Only the R isomer is anaesthetic. [[K3 s. 105]]',
  };

  function korelasyon(S) {
    const sol = 58, sag = S.w - 38, alt = 190;
    return S.ok([ [sol, alt], [sol, 22] ]) + S.ok([ [sol, alt], [sag, alt] ])
      + S.t(26, 110, 'log MAC', { ...orta, r: -90 })
      + S.t((sol + sag) / 2, 228, 'log oil:gas partition coefficient', orta)
      + S.cizgi([ [sol+20, 42], [sag-20, alt-20] ], { renk: 'clin', w: 4 })
      + S.t(sol+25, 30, 'N₂O', { c: 'b', renk: 'clin' })
      + S.t(sag-15, alt-76, 'Methoxyflurane', { a: 'end', c: 'b', renk: 'clin' });
  }

  function lipitKarsilastir(S, isi) {
    const en = S.dar ? 54 : 102;
    let svg = '';
    for (const i of [0, 1]) {
      const x = S.w * (i ? .75 : .25);
      const y = 119;
      svg += S.t(x, 42, (isi ? ['Volatile agent', 'Temperature +1 °C'] : ['R(+)-etomidate', 'S(−)-etomidate'])[i], orta);
      svg += grup(x, y, yaprak(S, en, isi ? 32 : 23));
      if (isi) {
        for (const yon of [-1, 1]) {
          svg += S.cizgi([ [x-en-6, y+yon*21], [x+en+6, y+yon*21] ], { renk: 'muted', kesik: true, w: 1.4 });
        }
      }
      if (!isi || i === 0) {
        for (const dx of [-32, 0, 32]) {
          const donus = !isi && i ? -1 : 1;
          svg += grup(x+dx,y,`<g transform="scale(${donus} 1)">${yol(S,'M-6 4 L-5 -3 L0 -7 L6 -3 L4 2 L0 1 Z','clin','clin')}</g>`);
        }
      }
      svg += S.t(x, 193, (isi ? ['Anaesthetic effect', 'Effect weakens'] : ['Anaesthetic', 'No clinical effect'])[i], orta);
    }
    return svg + S.t(S.w/2, 228, isi ? 'Dashed line · initial thickness' : 'Equal solubility in the membrane', { a:'middle', c:'k m' });
  }

  VIZ.a09a_lipit = el => SEKIL.sahne(el, {
    vb:[580,250], vbDar:[360,250], baslik:'Lipid solubility, membrane and anaesthetic effect',
    secenek:secenek('Observation', Object.keys(gozlemler)),
    ciz:(S,t,p) => p.secim === 'Correlation' ? korelasyon(S) : lipitKarsilastir(S, p.secim === 'Temperature'),
    metin:p => gozlemler[p.secim],
  });

  const kanalDurumlari = {
    'GABA': 'GABA binds to two sites associated with the α subunits and the chloride channel opens. [[K3 s. 106–108]]',
    'GABA + propofol': 'Propofol acts at a site associated with the β subunit to prolong the time the channel stays open. More Cl⁻ enters the cell and the membrane becomes hyperpolarised. [[K3 s. 106–108]]',
    'Benzodiazepine site': 'At the α/γ interface, diazepam acts as a positive allosteric modulator. Flumazenil is an antagonist at the same site. [[K3 s. 106]] [[K3 s. 108]]',
  };

  function pentamer(S, secim, acik) {
    let svg = '';
    ['β','α','β','α','γ'].forEach((ad,i) => {
      const renk = { α:'basic', β:'clin', γ:'warn' }[ad];
      const aci = i*72;
      svg += `<g transform="rotate(${aci}) translate(0 ${acik ? -4 : 2})">`;
      svg += yol(S,'M-13 -18 C-18 -26 -39 -27 -43 -46 C-44 -59 -34 -70 -20 -72 C-13 -80 7 -80 15 -73 C30 -77 45 -64 43 -51 C46 -41 34 -32 21 -30 Q13 -15 3 -16 Q-7 -12 -13 -18 Z',renk+'-soft',renk);
      svg += yol(S,'M-32 -51 Q-27 -65 -13 -60 T12 -61 M16 -40 Q28 -39 32 -51','none',renk,1.2);
      svg += '</g>';
      const rad = aci*Math.PI/180;
      svg += S.t(49*Math.sin(rad), -49*Math.cos(rad)+5, ad, orta);
    });
    for (const aci of [36,180]) {
      const r = aci*Math.PI/180;
      svg += grup(59*Math.sin(r),-59*Math.cos(r),yol(S,'M0 -6 L6 5 H-6 Z','accent','ink',1));
    }
    if (secim === 'GABA + propofol') svg += grup(33,49,yol(S,'M-6 -3 L0 -8 L7 -3 L5 6 L-3 7 Z','clin','ink'));
    if (secim === 'Benzodiazepine site') svg += S.daire(-64,21,7,{dolgu:'warn',renk:'ink'});
    return svg;
  }

  function kanalKesiti(S, t, acik) {
    let svg = grup(-70,0,yaprak(S,24,21)) + grup(70,0,yaprak(S,24,21));
    for (const yon of [-1,1]) {
      const ic = acik ? 12 : 1;
      const d = `M15 -51 C28 -64 53 -50 54 -34 C53 -18 43 -15 42 3 L44 31 Q44 47 31 44 Q22 40 20 25 L${ic} 9 Q${ic-2} 2 ${ic} -6 L18 -30 Q9 -42 15 -51 Z`;
      svg += `<g transform="scale(${yon} 1)">${yol(S,d,'clin-soft','clin')}${yol(S,'M35 -42 Q44 -34 34 -18 T34 29','none','clin',1.4)}</g>`;
    }
    if (acik) svg += S.akis([ [0,-68],[0,56] ],t,{n:4,renk:'basic',hiz:.45,r:4.5});
    svg += S.t(-15,-62,'Cl⁻',{a:'end',c:'b',renk:'basic'});
    return svg + S.t(0,80,acik ? 'Gate open' : 'Gate closed',orta);
  }

  VIZ.a09a_gaba = el => SEKIL.sahne(el, {
    vb:[610,270], vbDar:[360,478], hareket:true, sure:4, baslik:'Top and side views of the GABAₐ receptor',
    secenek:secenek('Binding',Object.keys(kanalDurumlari)),
    ciz:(S,t,p) => {
      const acik = t % 4 < (p.secim === 'GABA + propofol' ? 3.1 : 1.5);
      const x = S.dar ? 180 : 150;
      const y = S.dar ? 360 : 130;
      const kesitX = S.dar ? 180 : 450;
      const yer = {'GABA':'▲ GABA sites','GABA + propofol':'β · propofol site','Benzodiazepine site':'α/γ · diazepam site'}[p.secim];
      return S.t(x,25,'Top view',orta) + grup(x,127,pentamer(S,p.secim,acik))
        + S.t(x,228,yer,{a:'middle',c:'k b'})
        + S.t(kesitX,y-91,'Membrane section',orta) + grup(kesitX,y,kanalKesiti(S,t,acik))
        + S.t(kesitX,y+105,'Intracellular',{a:'middle',c:'k m'});
    },
    metin:p => kanalDurumlari[p.secim],
  });

  VIZ.a09a_profil = el => {
    const tablo = el.closest('section').querySelector('.a09a-profiller');
    const profiller = new Map(Array.from(tablo.tBodies[0].rows, satir => {
      const [ad,...isaretler] = Array.from(satir.cells,hucre => hucre.textContent);
      return [ad,isaretler];
    }));
    const hedefler = ['GABAₐ','Glycine','NMDA','Neuronal nACh'];
    return SEKIL.grafik(el,{
      vb:[580,245], vbDar:[370,245], baslik:'Direction and magnitude of the selected agent’s effect at each receptor',
      x:{min:-3.8,max:5.7,ad:'Change in neurotransmitter effect'}, y:{min:0,max:4,ad:''},
      secenek:secenek('Anaesthetic agent',Array.from(profiller.keys())),
      ek:(S,p,X,Y) => {
        let svg = S.cizgi([ [X(0),Y(0)], [X(0),Y(4)] ],{renk:'muted',w:1.5});
        svg += S.t(X(0),Y(0)+18,'0',{a:'middle',c:'k'});
        profiller.get(p.secim).forEach((isaret,i) => {
          const y = Y(3.5-i);
          svg += S.t(X(-1.35),y+5,hedefler[i],{a:'end',c:'k b'});
          if (isaret === '0') {
            svg += S.daire(X(0),y,5,{renk:'muted',dolgu:'paper'});
          } else {
            const azalma = isaret === '−';
            const derece = azalma ? -1 : isaret.length;
            const renk = azalma ? 'warn' : 'basic';
            svg += S.cizgi([ [X(0),y],[X(derece),y] ],{renk,w:5});
            for (let j=1;j<=Math.abs(derece);j++) {
              const x = X(azalma ? -j : j);
              svg += S.daire(x,y,8,{renk,dolgu:'paper'}) + S.t(x,y+4,azalma ? '−' : '+',{a:'middle',c:'k b',renk});
            }
          }
        });
        return svg;
      },
      okuma:p => p.secim+' · '+profiller.get(p.secim).map((v,i) => hedefler[i]+' '+v).join(', ')+'. [[K3 s. 107]]',
    });
  };

  VIZ.a09a_yer = el => SEKIL.cizim(el,{
    baslik:'Medial view of the brain and upper cervical spinal cord',
    giris:'Select a region to explore its relation to the anaesthetic effect. [[K3 s. 105]] [[K3 s. 107]]',
    gorunumler:[{
      ad:'Medial view', resim:'../img/farmakoloji/09a-beyin.webp', en:1024, boy:936,
      noktalar:[
        {x:506,y:345,ad:'Thalamus',metin:'Evoked potentials suggest the thalamus as the most likely primary target. [[K3 s. 105]]'},
        {x:482,y:188,ad:'Limbic system',metin:'The coloured arc shows one example from the limbic system. This memory-related system is among the secondary targets. [[K3 s. 105]]'},
        {x:289,y:122,ad:'Cerebral cortex',metin:'Specific areas of the cortex are secondary targets. [[K3 s. 105]]'},
        {x:561,y:830,ad:'Spinal cord',metin:'Anaesthetic action in the spinal cord is linked to immobility and appears more pronounced with halogenated volatile agents. [[K3 s. 105]] [[K3 s. 107]]'},
      ],
    }],
  });
})();
