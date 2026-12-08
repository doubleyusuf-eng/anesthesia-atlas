(function () {
  'use strict';
  const VIZ = window.VIZ;
  const alan = { vb: [680, 208], vbDar: [340, 402], hareket: true };
  const sec = (ad, adlar) => ({
    id: 'secim', ad, liste: adlar.map(ad => ({ ad, d: ad })),
  });
  const goreli = ad => [{
    id: 'oran', ad, min: 0, max: 1, deger: 0.5, adim: 0.01,
  }];
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  VIZ.fk11b_terazi = el => SEKIL.cizim(el, {
    baslik: 'Torsion balance of the null-deflection analyser',
    giris: 'Without oxygen, the two spheres sit over the magnet poles. [[K6 s. 200]]',
    gorunumler: [{ ad: 'Sample chamber', resim: '../img/fizik/11b-terazi.webp', en: 1024, boy: 683,
      noktalar: [
        nokta(512, 199, 'Torsion suspension', 'The suspension carries the arm joining the spheres and allows the arm to rotate. [[K6 s. 200]]'),
        nokta(289, 309, 'Nitrogen-filled sphere', 'The spheres at the two ends of the arm contain weakly diamagnetic nitrogen. [[K6 s. 200]]'),
        nokta(400, 313, 'Connecting arm', 'The arm rotates when the spheres move away from the poles. [[K6 s. 200]]'),
        nokta(512, 311, 'Mirror', 'When the mirror attached to the arm rotates, the spot of reflected light moves along the scale. [[K6 s. 200]]'),
        nokta(736, 400, 'Magnetic pole', 'Oxygen is drawn into the field of the strong magnet. [[K6 s. 199–200]]'),
      ] }],
  });

  VIZ.fk11b_yakit = el => SEKIL.cizim(el, {
    baslik: 'Cross-section of the galvanic fuel cell',
    giris: 'Find the electrolyte through which hydroxide ions travel from the cathode to the anode. [[K6 s. 202–203]]',
    gorunumler: [{ ad: 'Cross-section', resim: '../img/fizik/11b-yakit.webp', en: 1024, boy: 512,
      noktalar: [
        nokta(381, 214, 'Gold mesh cathode', 'Oxygen reacts at the cathode, producing hydroxide ions. [[K6 s. 202]]'),
        nokta(493, 315, 'Potassium hydroxide', 'The electrolyte solution separates the cathode from the anode, and hydroxide ions move through it to the anode. [[K6 s. 202–203]]'),
        nokta(604, 405, 'Lead anode', 'The anode is gradually consumed as electrons flow. [[K6 s. 203]]'),
      ] }],
  });

  // İki görünüm aynı ölçekte kalır; telefonda ikinci görünüm alta geçer.
  function ikili(S, ilk, ikinci, yukseklik = 198) {
    const tasima = S.dar ? '0 ' + yukseklik : '344 0';
    const ayir = S.dar ? 'M18 ' + (yukseklik - 1) + 'H322' : 'M339 16V' + (yukseklik - 13);
    return ilk + yol(ayir, 'line') + '<g transform="translate(' + tasima + ')">' + ikinci + '</g>';
  }
  function yol(d, kenar = 'muted', ic = 'none', kalin = 2) {
    const boya = c => c === 'none' ? c : 'var(--' + (['basic','basic-soft','clin','clin-soft'].includes(c) ? 'c-' : '') + c + ')';
    return '<path d="' + d + '" fill="' + boya(ic) + '" stroke="' + boya(kenar) + '" stroke-width="' + kalin + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  const bas = (S, ad) => S.t(14, 23, ad, { c: 'b' });
  const et = (S, x, y, ad) => S.t(x, y, ad, { a: 'middle' });
  const tekrar = (n, f) => Array.from({length:n}, (_, i) => f(i)).join('');
  const ak = (S, pts, t, renk, n = 4) => S.akis(pts, t, {renk, n, hiz:0.22, r:3.5});
  const dalga = (x, y, boy, genlik, periyot, faz) => Array.from({length:101}, (_, i) => {
    const dx = boy * i / 100;
    return [x + dx, y - genlik * Math.sin(dx / periyot * 2 * Math.PI - faz)];
  });

  const kesit = { vb: [680, 255], vbDar: [340, 508], hareket: true };
  const boru = d => yol(d, 'muted', 'none', 14) + yol(d, 'basic-soft', 'none', 10);

  VIZ.fk11b_darbe = el => SEKIL.sahne(el, {
    ...kesit, baslik: 'Pulsed field, diaphragm and pressure trace',
    secenek: sec('Magnetic field', ['Pulsed', 'Off']),
    param: goreli('Sample O₂ excess over reference (relative units)'),
    metin: p => {
      if (p.secim === 'Off') return 'With the field off, no pulse-related pressure difference arises. [[K6 s. 201]]';
      if (!p.oran) return 'When the oxygen partial pressures are equal, no pressure difference arises between sample and reference even when the field is switched. [[K6 s. 201]]';
      return 'When the field is switched on, oxygen is drawn between the poles. The pressure difference bends the diaphragm. The cycle of about 100 Hz is slowed down here. [[K6 s. 201]]';
    },
    ciz: (S, t, p) => {
      const darbeli = p.secim === 'Pulsed';
      const faz = t * 2.4 + Math.PI / 2;
      const alanAcik = darbeli && Math.sin(faz) >= 0;
      const sinyal = a => darbeli ? p.oran * (0.5 + 0.5 * Math.tanh(3 * Math.sin(a))) : 0;
      const iz = Array.from({length: 161}, (_, i) => [36 + i * 1.7, 189 - 56 * sinyal(faz - (160 - i) * Math.PI / 32)]);
      const ornek = [ [22,130],[133,130],[160,148],[184,130],[311,130] ];
      const referans = [ [22,185],[130,185],[160,148],[184,130],[311,130] ];
      const gaz = bas(S, 'Sample and reference paths')
        + boru('M20 130H131Q144 130 160 148Q175 130 187 130H310')
        + boru('M20 185H126Q141 185 160 148')
        + boru('M66 130V78H143M88 185V100H192V78H181')
        + yol('M142 63Q161 53 181 63V90Q162 100 142 90Z', 'muted', 'paper')
        + yol('M161 60Q' + (161 + 18 * sinyal(faz)) + ' 77 161 93', 'clin', 'none', 3)
        + et(S, 161, 47, 'Double-sided diaphragm')
        + ak(S, ornek, t, 'basic') + ak(S, referans, t, 'clin')
        + yol('M148 128V111H220V176H174V159', 'muted', 'none', 9)
        + tekrar(7, i => yol('M214 ' + (118+i*8) + 'l12 4', 'warn', 'none', 4))
        + (alanAcik ? tekrar(4, i => yol('M' + (144+i*3) + ' 132q4 15 26 25', 'accent', 'none', 1)) : '')
        + S.t(14, 117, 'Sample') + S.t(14, 214, 'Reference')
        + et(S, 273, 114, 'Mixture') + et(S, 223, 211, 'Electromagnet');
      const anahtar = Array.from({length: 241}, (_, i) => {
        const a = faz - (240-i)*Math.PI/48;
        return [36 + i*272/240, darbeli && Math.sin(a)>=0 ? 65 : 87];
      });
      const son = iz[iz.length-1];
      return ikili(S, gaz, bas(S, 'On the same time axis')
        + S.t(20, 50, 'Magnetic field') + S.cizgi(anahtar, {renk:'accent', w:2.5})
        + S.t(20, 122, 'Pressure difference (relative)')
        + yol('M36 134V189H310', 'muted') + S.cizgi(iz, {renk:'clin', w:3})
        + S.daire(son[0], son[1], 4, {renk:'clin', dolgu:'clin'})
        + et(S, 252, 220, 'Time →'), 251);
    },
  });

  VIZ.fk11b_devre = el => SEKIL.sahne(el, {
    ...alan, baslik:'Electrochemical cell', secenek:sec('Path to follow',['Current in the external circuit','Cation in the electrolyte']),
    metin:p => p.secim === 'Current in the external circuit' ? 'Conventional current flows from the cathode through the bulb to the anode. [[K6 s. 201]]'
      : 'Metal atoms that lose electrons at the anode enter the solution as cations and move towards the cathode. [[K6 s. 201]]',
    ciz:(S,t,p) => {
      const dis = p.secim === 'Current in the external circuit';
      const tel = [ [261,110],[261,56],[76,56],[76,110] ];
      return ikili(S, bas(S,'Closed circuit') + S.cizgi(tel,{renk:'muted'})
        + yol('M35 88V154Q35 166 48 166H287Q300 166 300 154V88','muted')
        + yol('M38 110Q73 105 107 110T177 110T246 110T297 110V153Q297 163 286 163H49Q38 163 38 153Z','basic','basic-soft',1)
        + yol('M70 87H82V148H70Z','muted','line') + yol('M254 87H268V148H254Z','accent','accent-soft')
        + S.daire(168,55,18,{dolgu:'warn-soft',renk:'warn'}) + yol('M151 56L160 59L164 48L171 61L176 51L185 55','warn')
        + (dis ? ak(S,tel,t,'clin',7) : ak(S,[ [84,133],[247,133] ],t,'basic',5))
        + et(S,76,189,'Anode') + et(S,262,189,'Cathode'),
        bas(S,dis?'Conventional current':'Anode surface') + (dis ?
          yol('M38 134H88V95H243V134H296','muted','none',4)
          + S.daire(165,94,29,{dolgu:'warn-soft',renk:'warn'}) + yol('M139 95L152 102L158 84L167 104L175 84L183 98L192 95','warn')
          + S.ok([ [245,65],[204,65] ],{renk:'clin'}) + ak(S,[ [296,134],[243,134],[243,95],[88,95],[88,134],[38,134] ],t,'clin')
          + et(S,60,167,'To the anode') + et(S,264,167,'From the cathode') :
          yol('M30 58H97L91 77L99 98L90 121L96 146H30Z','muted','line')
          + tekrar(6,i=>S.daire(47+i%2*22,76+Math.floor(i/2)*25,8,{dolgu:'paper',renk:'muted'}))
          + tekrar(3,i=>{const x=104+((t*24+i*61)%183);return S.daire(x,96,12,{renk:'basic',dolgu:'basic-soft'})+et(S,x,101,'+');})
          + S.ok([ [118,135],[288,135] ],{renk:'basic'}) + et(S,205,168,'Towards the cathode in the solution')));
    },
  });

  VIZ.fk11b_ornek = el => SEKIL.sahne(el, {
    ...alan,baslik:'Sources of error in the blood pathway',secenek:sec('Source of error',['Bubble','Clot','Membrane']),
    metin:p=>({'Bubble':'Blood gases equilibrate with the air in the bubble. The sample should be drawn without bubbles and analysed immediately. [[K6 s. 204]]',
      'Clot':'The anticoagulant prevents the formation of clots that could block the narrow flow path of the analyser. [[K6 s. 204]]',
      'Membrane':'Blood proteins accumulating on the membrane can distort the measurement. The membrane is replaced regularly. [[K6 s. 204]]'})[p.secim],
    ciz:(S,t,p)=>{
      const kab=p.secim==='Bubble', pi=p.secim==='Clot';
      const pihti='M148 87Q157 74 166 84T187 84Q201 91 190 103T170 107Q152 115 148 100Z';
      return ikili(S,bas(S,'From sample to analyser')
        + yol('M10 78V124M10 100H46M45 83V118','muted','none',5)
        + yol('M42 73H194L210 90H230V110H210L194 126H42Z','muted','paper')
        + yol('M59 78H192L208 94H228V106H208L192 121H59Z','none','crit-soft')
        + yol('M50 78H60V121H50Z','muted','line')
        + tekrar(8,i=>yol('M'+(77+i*14)+' 75v'+(i%2?6:10),'muted', 'none',1))
        + yol('M231 95H309M231 105H309','muted')
        + (kab?S.daire(169,98,14,{renk:'basic',dolgu:'paper'}):'')
        + S.ok([ [90,146],[299,146] ],{renk:'crit'}) + et(S,165,174,'Syringe → sample channel'),
        bas(S,kab?'Blood–air interface':pi?'Narrow sample channel':'Sensor surface')
        + (kab? yol('M22 62H311V146H22Z','line','crit-soft')+S.daire(172,104,35,{renk:'basic',dolgu:'paper'})
          + ak(S,[ [94,96],[168,96] ],t,'basic')+ak(S,[ [166,118],[91,118] ],t,'clin')
          +et(S,170,177,'Gas exchange') :
          pi?yol('M20 60H110L145 82H315V109H145L110 137H20Z','muted','crit-soft')+yol(pihti,'crit','crit')
          +ak(S,[ [30,97],[135,97] ],t,'crit')+et(S,171,177,'Clot blocks the lumen') :
          yol('M28 71H308V121H28Z','line','crit-soft')+yol('M28 122H308V129H28Z','basic','basic-soft')
          +yol('M103 131H232L216 154H119Z','muted','line')
          +tekrar(12,i=>{const y=117-((i%3===0)?(1-(t*0.32+i/12)%1)*34:0);return yol('M'+(53+i*19)+' '+y+'q3 -9 7 -2t6 -2','clin','none',4);})
          +et(S,169,180,'Membrane coated with protein')));
    },
  });

  VIZ.fk11b_akim = el => SEKIL.sahne(el,{
    ...alan,baslik:'Oxygen reaching the cathode',secenek:sec('Cell',['Clark','Fuel cell']),
    param:goreli('Relative oxygen partial pressure'),
    metin:p=>p.secim==='Clark'?'O₂ crossing the membrane is reduced at the platinum cathode. The current measured at a constant voltage of about 0.6 V reflects the oxygen partial pressure of the sample. [[K6 s. 204–205]]'
      :'As oxygen uptake at the gold mesh increases, the current produced by the cell rises in direct proportion. No external voltage source is needed. [[K6 s. 202–203]]',
    ciz:(S,t,p)=>{
      const cl=p.secim==='Clark', adet=Math.ceil(p.oran*7);
      const x=43+251*p.oran,y=155-96*p.oran;
      return ikili(S,bas(S,cl?'Clark electrode':'Galvanic cell')
        +yol('M49 86H286V151Q286 160 276 160H59Q49 160 49 151Z','muted','basic-soft')
        +(cl?yol('M54 147H282V157H54Z','basic','paper')
          +yol('M93 86V123Q93 129 103 129H121V119H104V86Z','muted','line')
          +yol('M215 86H225V146H215Z','muted','line') :
          yol('M56 146H280V152H56Z','warn','warn-soft')+tekrar(26,i=>yol('M'+(58+i*8.5)+' 151l5 -5','warn','none',1))
          +yol('M57 87H279V99H57Z','muted','line'))
        +yol(cl?'M99 85V53H145M186 53H220V85':'M65 87V53H145M186 53H301V148H282','muted')
        + (cl?yol('M154 43V64M163 48V59M145 53H154M163 53H186','muted'):S.daire(166,53,19,{renk:'accent',dolgu:'paper'})+et(S,166,59,'A'))
        +(cl?et(S,213,43,'≈ 0,6 V'):'')
        +et(S,cl?99:165,cl?144:139,cl?'Ag/AgCl':'Lead anode')+et(S,cl?251:250,cl?131:78,cl?'Pt':'Gold mesh')
        +et(S,164,115,cl?'KCl':'KOH')
        +tekrar(adet,i=>{const xx=cl?206+(i%4)*7:81+i*24;const yy=cl?181-((t*12+i*6)%34):73+((t*10+i*5)%12);return S.daire(xx,yy,3,{dolgu:'basic',renk:'basic'});})
        +(cl?et(S,92,186,'O₂ in blood'):et(S,92,68,'O₂ in gas')),
        bas(S,'Current (relative)')+yol('M43 47V155H302','muted')+yol('M43 155L294 59','accent','none',3)
        +S.cizgi([ [43,y],[x,y],[x,155] ],{renk:'muted',kesik:true})+S.daire(x,y,6,{dolgu:'accent',renk:'accent'})
        +et(S,182,183,'O₂ partial pressure (relative)'));
    },
  });

  VIZ.fk11b_cam = el => SEKIL.sahne(el,{
    ...alan,baslik:'Ion-sensitive surface and reference',secenek:sec('Measurement',['Sanz','Severinghaus','Other ions']),
    metin:p=>({'Sanz':'With the internal buffer held constant, the measured potential depends on the H⁺ concentration at the glass surface in contact with the sample. [[K6 s. 205–206]]',
      'Severinghaus':'CO₂ crosses the membrane. H⁺ formed in the bicarbonate buffer is sensed at the glass surface. [[K6 s. 206–207]]',
      'Other ions':'The reference electrode is retained. The measuring surface can be selective for K⁺, Ca²⁺ or Na⁺. [[K6 s. 207]]'})[p.secim],
    ciz:(S,t,p)=>{
      const co=p.secim==='Severinghaus', dig=p.secim==='Other ions';
      return ikili(S,bas(S,'Cross-section of the electrodes')
        +yol('M94 76V52H146M184 52H251V76','muted')+S.daire(165,52,18,{renk:'accent',dolgu:'paper'})+et(S,165,58,'V')
        +yol('M63 75H125V123Q125 153 94 155Q63 153 63 123Z','basic','basic-soft')
        +yol('M228 75H274V142L258 150V158H244V150L228 142Z','muted','basic-soft')
        +yol('M94 74V126M251 74V128','muted','none',4)
        +S.t(266,68,'Ag/AgCl')+et(S,251,143,'KCl')
        +yol('M29 155H300V181H29Z','line',co?'basic-soft':'crit-soft')
        +(co?yol('M29 183H300V193H29Z','none','crit-soft')+yol('M29 181H300','basic','none',3):'')
        +et(S,166,174,co?'Bicarbonate buffer':'Blood sample'),
        bas(S,co?'From membrane to glass':dig?'Selective surface':'Glass–blood contact')
        +yol('M26 62H307V98H26Z','line','basic-soft')
        +yol('M26 99Q165 110 307 99','basic','none',5)
        +et(S,165,86,dig?'Measuring electrode':'Internal buffer')
        +(co?yol('M26 113H307V155H26Z','none','basic-soft')
          +yol('M26 157H307','basic','none',3)+et(S,221,143,'HCO₃⁻ + H⁺')
          +ak(S,[ [83,177],[83,133],[142,133] ],t,'clin')+et(S,131,185,'CO₂ in blood') :
          tekrar(5,i=>{const x=52+i*56, y=124+7*Math.sin(t+i);return et(S,x,y,dig?'K⁺':'H⁺');})
          +et(S,167,170,dig?'Blood sample':'Blood sample')));
    },
  });

  VIZ.fk11b_kolon = el => SEKIL.sahne(el,{
    ...alan,baslik:'Separation in the column and chromatogram',secenek:sec('Affinity of the monitored compound for the stationary phase',['Lower','Higher']),
    param:goreli('Relative concentration of the monitored compound'),
    metin:p=>(p.secim==='Lower'?'A compound with low affinity for the stationary phase elutes first.':'A compound with high affinity for the stationary phase leaves the column later.')+' Peak height depends on concentration. [[K6 s. 208]]',
    ciz:(S,t,p)=>{
      const gec=p.secim==='Higher', sure=gec?7:3, zaman=(t+1.5)%9;
      const bant=(cikis,renk,n)=>zaman>=cikis?'':tekrar(n,i=>{
        const x=48+232*zaman/cikis+(i%4-1.5)*4;
        return S.daire(x,103+(i%3-1)*6,2.8,{renk,dolgu:renk});});
      const egri=(merkez,h,renk)=>S.cizgi(Array.from({length:141},(_,i)=>{
        const s=i*9/140;return [37+i*1.92,150-h*Math.exp(-Math.pow((s-merkez)/0.48,2)/2)];}),{renk,w:3});
      return ikili(S,bas(S,'Section of a capillary column')
        +yol('M24 83H288V122H24','muted','basic-soft')
        +yol('M24 89H288M24 116H288','warn','none',4)
        +yol('M40 49L52 45L69 76L61 81Z','muted','paper')+yol('M63 78L70 91','muted')
        +yol('M288 79H307L318 89V116L307 125H288Z','muted','line')
        +bant(5,'basic',9)+bant(sure,'clin',Math.ceil(p.oran*18))
        +et(S,199,69,'Stationary phase film')+S.ok([ [32,148],[135,148] ],{renk:'basic'})
        +et(S,87,177,'Carrier gas')+et(S,286,154,'Detector'),
        bas(S,'Detector signal (schematic)')+yol('M37 48V150H310','muted')
        +egri(5,56,'basic')+egri(sure,p.oran*90,'clin')
        +yol('M'+(37+zaman/9*269)+' 53V148','line')
        +S.daire(46,181,4,{renk:'clin',dolgu:'clin'})+S.t(57,186,'Monitored compound')+et(S,263,185,'Time →'));
    },
  });

  VIZ.fk11b_sapma = el => SEKIL.sahne(el, {
    ...kesit, baslik: 'Path through the mass spectrometer from ionisation to the collector',
    secenek: sec('Ion mass', ['Lighter', 'Heavier']),
    metin: p => (p.secim === 'Lighter' ? 'The light ion follows a narrower arc and reaches the collector near the entrance.' : 'The heavy ion follows a wider arc and reaches the distant collector.')
      + ' Deflection depends on the charge-to-mass ratio of the ion. [[K6 s. 208]]',
    ciz: (S, t, p) => {
      const hafif = p.secim === 'Lighter';
      const kaynak = bas(S, 'Section of the ion source')
        + yol('M15 124H66L84 88H161Q175 88 175 102V172Q175 184 162 184H84L65 151H15', 'muted', 'basic-soft', 3)
        + yol('M92 79V62H102L108 70L114 60L120 70L126 60L132 68H142V79', 'warn', 'none', 3)
        + et(S, 117, 48, 'Electron source')
        + ak(S, [ [118,74],[118,133] ], t, 'basic', 3)
        + et(S, 39, 118, 'Gas') + et(S, 145, 111, 'e⁻')
        + yol('M170 131H308V144H170Z', 'line', 'basic-soft')
        + tekrar(3, i => {
          const x = 201+i*34;
          return yol('M'+x+' 96h7v34h-7ZM'+x+' 145h7v32h-7Z','muted','line');
        })
        + S.ok([ [121,138],[307,138] ], {renk:'clin'})
        + ak(S, [ [124,138],[310,138] ], t, 'clin')
        + et(S, 112, 210, 'Ionisation') + et(S, 239, 210, 'Acceleration');
      // İyonlar aynı doğrultuda girer. Yarım turdan sonra giriş düzlemine geri döner.
      const sektor = bas(S, 'Separation in a constant magnetic field')
        + yol('M37 74Q37 55 54 55H287Q305 55 305 74V172H37Z', 'muted', 'basic-soft')
        + tekrar(20, i => {
          const x=57+(i%5)*55, y=74+Math.floor(i/5)*26;
          return S.daire(x, y, 2.5, {renk:'muted', dolgu:'paper', w:1})
            + S.daire(x, y, 0.8, {renk:'muted', dolgu:'muted', w:0.5});
        })
        + S.ok([ [61,208],[61,174] ], {renk:'clin'})
        + [58,102].map((r, i) => {
          const secili = i === (hafif ? 0 : 1);
          const renk = secili ? 'clin' : 'muted';
          const yay = Array.from({length: 51}, (_, j) => {
            const a = j*Math.PI/50;
            return [61 + r*(1-Math.cos(a)), 172-r*Math.sin(a)];
          });
          const x = 61+2*r;
          return S.cizgi(yay, {renk, kesik:!secili, w:secili ? 3 : 1.5})
            + (secili ? ak(S, yay, t, renk, 5) : '')
            + yol('M'+(x-10)+' 171v13q10 9 20 0v-13', renk, 'none', 4)
            + et(S,x,214,i ? 'Heavy ion' : 'Light ion');
        }).join('')
        + et(S, 57, 233, 'Entrance');
      return ikili(S, kaynak, sektor, 251);
    },
  });

  VIZ.fk11b_raman = el => SEKIL.sahne(el, {
    ...kesit, baslik: 'Gas chamber and wavelength of the scattered photon',
    secenek: sec('Scattering', ['Raman', 'Elastic']),
    metin: p => p.secim === 'Raman'
      ? 'In Raman scattering the energy of the photon changes. Here a photon leaving with a longer wavelength is shown. About one in ten million photons undergoes Raman scattering. [[K6 s. 209]]'
      : 'In elastic scattering the energy and wavelength of the emerging photon are unchanged. [[K6 s. 209]]',
    ciz: (S, t, p) => {
      const raman = p.secim === 'Raman', renk = raman ? 'clin' : 'basic';
      // Fotonun örneğe varışı ile dik yöndeki saçılmayı aynı çevrimde göster.
      const evre = (t * 0.85 + 0.24) % 1;
      const gelen = evre < 0.55;
      const merkez = gelen ? (evre / 0.55) * 86 : ((evre - 0.55) / 0.45) * 82;
      const paket = Array.from({length: 53}, (_, i) => {
        const dx = (i - 26) / 2;
        const uzaklik = S.clamp(merkez + dx, 0, gelen ? 86 : 82);
        const zarf = Math.exp(-(dx * dx) / 58);
        const genlik = 7 * zarf * Math.cos(dx * 2 * Math.PI / (!gelen && raman ? 12 : 7));
        return gelen ? [98 + uzaklik, 161 + genlik] : [184 + genlik, 161 - uzaklik];
      });
      const optik = bas(S, 'Light collection at right angles')
        + yol('M125 132l12 -12h98l12 12v58l-12 12h-98l-12 -12Z', 'muted', 'line')
        + yol('M138 134h96v54h-96Z', 'basic', 'basic-soft')
        + yol('M16 144h66l16 9v16l-16 9H16Z','muted','line')
        + tekrar(8,i=>yol('M'+(24+i*7)+' 148v25','muted','none',1))
        + yol('M98 161H311','basic','none',3)
        + yol('M184 161V78',renk,'none',3)
        + yol('M162 104Q183 92 206 104Q184 116 162 104Z','basic','basic-soft')
        + yol('M158 48h52v22l-11 9h-30l-11 -9Z','muted','line')
        + yol('M171 71h26','accent','none',3)
        + S.cizgi(paket, {renk:gelen ? 'basic' : renk, w:3})
        + yol('M185 149h12v12','muted','none',1)
        + S.t(215,68,'Detector') + et(S,60,207,'Argon laser') + et(S,185,228,'Gas chamber');
      const periyot = raman ? 47 : 29;
      const iz = (y, aralik, c) => {
        const baslangic=33, son=303;
        const noktalar=dalga(baslangic,y,son-baslangic,14,aralik,t*85/aralik);
        return yol('M33 '+y+'H304','line') + S.cizgi(noktalar,{renk:c,w:2.5})
          + S.ok([ [91,y+26],[91+aralik,y+26] ],{renk:c,cift:true,w:1.5});
      };
      return ikili(S,optik,bas(S,'On the same spatial scale')
        + S.t(22,57,'Light entering the chamber') + iz(85,29,'basic')
        + S.t(22,153,'Light going to the detector') + iz(181,periyot,renk)
        + et(S,167,236,raman?'Wavelength changes':'Wavelength preserved'),251);
    },
  });
})();
