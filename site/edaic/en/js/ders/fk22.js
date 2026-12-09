(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (id, ad, list) => ({ id, ad, liste: list.map(([d, l]) => ({ d, ad: l })) });
  const sayi = n => n.toLocaleString('en-GB', { maximumFractionDigits: 2 });
  const orta = { a: 'middle', c: 'k' };
  const yol = (S, d, renk, dolgu = 'none', w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const grup = (x, y, olcek, svg) => `<g transform="translate(${x} ${y}) scale(${olcek})">${svg}</g>`;
  const seri = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
  function nabiz(u) {
    const p = u - Math.floor(u);
    return Math.exp(-Math.pow((p - .23) / .085, 2)) + .42 * Math.exp(-Math.pow((p - .43) / .14, 2));
  }
  function monitor(S, iz = true) {
    return yol(S, 'M-31 -22 Q-34 -22 -34 -18 V15 Q-34 19 -30 19 H30 Q34 19 34 15 V-18 Q34 -22 30 -22 Z', 'muted', 'chip')
      + S.kutu(-29, -17, 58, 29, { r: 2, renk: 'line', dolgu: 'paper' })
      + yol(S, 'M-5 19 V25 L-17 28 H17 L5 25 V19', 'muted', 'chip')
      + (iz ? yol(S, 'M-24 2 H-14 L-11 -1 L-8 3 L-4 -10 L-1 7 L3 1 H9 Q13 -4 17 1 H24', 'basic') : '');
  }
  function islemci(S) {
    const bacak = seri(6, i => {
      const x = -20 + 8 * i;
      return yol(S, `M${x} -22 v-7 M${x} 22 v7 M-25 ${x} h-7 M25 ${x} h7`, 'muted', 'none', 3);
    }).join('');
    return bacak + S.kutu(-25, -23, 50, 46, { renk: 'basic', dolgu: 'basic-soft', r: 4 })
      + S.kutu(-15, -13, 30, 26, { renk: 'basic', dolgu: 'paper', r: 2 })
      + yol(S, 'M-9 6 V-5 H-3 V2 H4 V-5 H10', 'basic');
  }
  function iletim(S, hat, t, ters = false) {
    const rota = ters ? [...hat].reverse() : hat;
    return S.ok(rota, { renk: 'basic' }) + S.akis(rota, t, { n: 2, r: 4, hiz: .32 });
  }

  VIZ.fk22_kara = el => SEKIL.sahne(el, {
    baslik: 'The same pulse wave along the measurement chain', vb: [540, 290], vbDar: [360, 290], hareket: true,
    secenek: sec('parazit', 'Interference', [ ['var', 'Interference on'], ['yok', 'No interference'] ]),
    ciz(S, t, { parazit }) {
      const sol = S.dar ? 99 : 125, sag = S.w - 18;
      const ilkTepe = ((.23 - t * .4) % 1 + 1) % 1;
      const tepeX = i => sol + (sag - sol) * (ilkTepe + i) / 3;
      return ['Raw signal', 'Amplified', 'Filtered', 'A–D output'].map((ad, i) => {
        const y = 46 + i * 51;
        const iz = u => {
          const faz = u * 3 + t * .4;
          const gurultu = i < 2 && parazit === 'var' ? .14 * Math.sin(faz * 70) : 0;
          return [sol + u * (sag - sol), y - (i ? 29 : 10) * (nabiz(faz) + gurultu)];
        };
        return S.t(sol - 8, y, ad, { a: 'end', c: 'k' })
          + yol(S, `M${sol} ${y} H${sag}`, 'line', 'none', 1)
          + (i === 3 ? seri(56, j => {
            const [x, h] = iz(j / 55);
            return yol(S, `M${x} ${y} V${h}`, 'clin', 'none', 1) + S.daire(x,h,2,{renk:'clin',dolgu:'clin'});
          }).join('') : S.cizgi(seri(200, j => iz(j / 199)), { renk: i === 2 ? 'clin' : 'basic' }));
      }).join('')
        + S.t(sol - 8, 252, 'Beat interval', { a:'end', c:'k' })
        + [0, 1].map(i => yol(S, `M${tepeX(i)} 205 V255`, 'muted', 'none', 1)).join('')
        + S.ok([ [tepeX(0),247],[tepeX(1),247] ], { renk:'clin', cift:true })
        + S.t(sag, 277, 'Time →', { a:'end', c:'k' });
    },
    metin: p => (p.parazit === 'var' ? 'The amplifier also amplifies the oscillation in the input signal. The filter suppresses this component.' : 'When interference is removed, the amplified and filtered traces overlap.') + ' [[K6 s. 365–366]] [[K6 s. 369–370]] The algorithm can derive the heart rate from the digital pulse trace. [[K6 s. 366–367]]',
  });

  VIZ.fk22_transduser = el => SEKIL.sahne(el, {
    baslik: 'Pressure chamber and electrical output', vb: [500, 228], vbDar: [360, 228], hareket: true,
    secenek: sec('basinc', 'Pressure change', [ ['az', 'Small change'], ['cok', 'Large change'] ]),
    ciz(S, t, {basinc}) {
      const faz = t * .42, genlik = basinc === 'az' ? 9 : 24;
      const sehim = genlik * nabiz(faz);
      const yuzey = x => 113 - sehim * (1 - ((x - 97) / 57) ** 2);
      const iz = seri(94, i => [i, -genlik * nabiz(faz - (93 - i) / 55)]);
      const sag = S.w - 135;
      // Hazne, sabit kenarlar ve onlara tutunan esnek yüzey aynı kesitte.
      const hazne = yol(S, 'M8 142 H24 V99 H40 V146 Q40 156 50 156 H144 Q154 156 154 146 V99 H171 V151 Q171 172 147 172 H42 Q25 172 24 157 H8 Z', 'muted', 'chip')
        + yol(S, `M8 146 H38 V113 Q97 ${113-2*sehim} 156 113 V146 Q156 159 144 159 H48 Q35 159 35 153 H8 Z`, 'none', 'basic-soft')
        + S.cizgi([ [40,113],[154,113] ], {renk:'muted', kesik:true, w:1})
        + yol(S, `M40 113 Q97 ${113-2*sehim} 154 113`, 'basic', 'none', 4);
      const izgaralar = seri(13, i => {
        const x = 68 + 4.5*i;
        return [x, yuzey(x) - (i % 2 ? 3 : 9)];
      });
      const [ex, ey] = izgaralar[izgaralar.length-1];
      const bag = yol(S, `M68 ${yuzey(68)-9} Q54 69 74 62 H${sag-8} Q${sag+4} 62 ${sag+4} 75 V86 M${ex} ${ey} Q148 73 161 69 H${sag-11} Q${sag-2} 69 ${sag-2} 79 V90`, 'accent', 'none', 1.8);
      const ekran = S.kutu(sag-7,81,131,78,{r:7,renk:'muted',dolgu:'chip'})
        + S.kutu(sag,88,117,59,{r:3,renk:'line',dolgu:'paper'})
        + grup(sag+12,131,1,yol(S,'M0 -33 V3 H96','muted','none',1)
          + S.cizgi(iz,{renk:'accent',w:2.3}) + S.daire(93,iz[93][1],3,{renk:'accent',dolgu:'accent'}));
      return hazne + S.cizgi(izgaralar,{renk:'accent',w:2.5}) + bag
        + [66,97,128].map(x=>S.ok([ [x,149],[x,yuzey(x)+8] ],{renk:'basic'})).join('')
        + ekran + S.t(98,40,'Bonded strain gauge',orta)
        + yol(S,`M100 46 V${yuzey(100)-12}`,'muted','none',1)
        + S.t(96,201,'Pressure chamber',orta) + S.t(sag+57,201,'Electrical output',orta);
    },
    metin: ({basinc}) => (basinc === 'az' ? 'Small' : 'Large') + ' pressure change. Watch both the surface carrying the gauge and the right-hand end of the electrical trace. The bending in the cross-section is schematic. [[K6 s. 365–367]]',
  });

  VIZ.fk22_prob = (el) => SEKIL.cizim(el, {
    baslik: 'Transmittance photoplethysmography probe',
    giris: 'Select the numbers to find the two emitters and the photodiode. [[K6 s. 367]]',
    gorunumler: [{ ad: 'Open probe', resim: '../img/fizik/22-optik-prob.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 566, y: 190, ad: 'First emitter', metin: 'One of the two light-emitting elements of the probe. [[K6 s. 367]]' },
        { x: 723, y: 170, ad: 'Second emitter', metin: 'The second emitter also provides light for optical measurement. [[K6 s. 367]]' },
        { x: 627, y: 387, ad: 'Photodiode', metin: 'In a transmittance probe, the photodiode on the opposite side detects the transmitted light. [[K6 s. 367]]' },
      ] }],
  });

  VIZ.fk22_kazanc = el => SEKIL.grafik(el, {
    baslik:'Voltage transfer curve of the amplifier', vb:[560,265], vbDar:[360,265],
    x:{min:0,max:5,ad:'Input voltage (mV)',adimlar:[0,1,2,3,4,5]},
    y:{min:0,max:10,ad:'Output voltage',adimlar:[0,2,4,6,8,10]},
    secenek:sec('g','Voltage gain',[ ['2','Gain 2'],['1000','Gain 1000'] ]),
    param:[{id:'v',ad:'ECG input amplitude',min:.1,max:5,adim:.1,deger:1,birim:'mV'}],
    egriler:[{ f:(x,p)=>p.g==='2'?2*x:x, renk:'basic' }],
    ek(S,p,X,Y) {
      const y = p.g==='2'?2*p.v:p.v;
      return S.t(X(.2),Y(9),p.g==='2'?'Scale · mV':'Scale · V',{c:'b k'})
        + S.cizgi([ [X(0),Y(y)],[X(p.v),Y(y)],[X(p.v),Y(0)] ],{kesik:true,renk:'clin'})
        + S.daire(X(p.v),Y(y),5,{dolgu:'clin',renk:'paper'});
    },
    okuma: p => `Input ${sayi(p.v)} mV × ${p.g} = <b>${sayi(p.v*p.g)} mV</b>${p.g==='1000'?' ('+sayi(p.v)+' V)':''}. [[K6 s. 368–369]] The input range is for ECG. [[K6 s. 371]]`,
  });
  const bantlar = { emg: [7, 20], ekg: [0.5, 40], eeg: [1, 20] };
  VIZ.fk22_filtre = (el) => SEKIL.grafik(el, {
    baslik: 'Frequency response of an ideal band-pass filter',
    vb: [640, 268], vbDar: [360, 268],
    x: { min: 0, max: 60, ad: 'Frequency (Hz)', adimlar: [0, 7, 20, 40, 50, 60] },
    y: { min: 0, max: 1, ad: 'Gain', adimlar: [0, 1] },
    secenek: sec('sinyal', 'Biosignal', [ ['emg', 'EMG'], ['ekg', 'ECG'], ['eeg', 'EEG']]),
    param: [{ id: 'hz', ad: 'Test frequency', min: 0, max: 60, adim: 0.5, deger: 50, birim: 'Hz' }],
    ek(S, { sinyal, hz }, X, Y) {
      const [a, b] = bantlar[sinyal];
      return S.cizgi([ [0,0],[a,0],[a,1],[b,1],[b,0],[60,0]].map(([x,y]) => [X(x), Y(y)]), { renk: 'accent', w: 3 })
        + S.cizgi([ [X(hz), Y(0)], [X(hz), Y(1)]], { renk: 'muted', kesik: true })
        + S.daire(X(hz), Y(hz >= a && hz <= b ? 1 : 0), 6, { dolgu: 'clin' });
    },
    okuma: ({ sinyal, hz }) => {
      const [a, b] = bantlar[sinyal];
      return sinyal.toLocaleUpperCase('en-GB') + ' band ' + sayi(a) + '–' + b + ' Hz: ' + sayi(hz) + ' Hz ' +
        (hz >= a && hz <= b ? 'in the passband (gain 1)' : 'in the stopband (gain 0)') + '. [[K6 s. 370–371]]';
    },
  });

  VIZ.fk22_ad = el => SEKIL.sahne(el, {
    baslik:'From a continuous wave to binary code', vb:[510,235], vbDar:[360,235], hareket:true, sure:8,
    secenek:sec('kaynak','Analogue source',[ ['ppg','Optical pulse'],['ses','Microphone'] ]),
    ciz(S,t,{kaynak}) {
      const sol=22, gen=S.w-48, n=25;
      const deger=u=>kaynak==='ppg'?nabiz(u*2.2):.50+.33*Math.sin(14*u)+.13*Math.sin(37*u);
      const x=u=>sol+gen*u, y=v=>120-68*v;
      const i=Math.min(n-1, Math.floor(t/8*n)), u=i/(n-1);
      const kod=Math.round(7*deger(u)).toString(2).padStart(3,'0');
      return S.t(sol,25,kaynak==='ppg'?'Photoplethysmogram':'Microphone voltage',{c:'b'})
        + S.cizgi(seri(160,j=>[x(j/159),y(deger(j/159))]),{renk:'basic',w:3})
        + S.ok([ [sol,128],[S.w-12,128] ],{renk:'muted',w:1})
        + seri(n,j=>{
          const v=j/(n-1), h=y(deger(v));
          return yol(S,`M${x(v)} 128 V${h}`,j===i?'clin':'line','none',1)
            + S.daire(x(v),h,j===i?6:2.5,{renk:j===i?'clin':'basic',dolgu:j===i?'clin':'paper'});
        }).join('')
        + S.t(S.w-16,149,'Time',{a:'end',c:'k'})
        + S.t(sol,185,'Code of the selected sample',{c:'k'})
        + kod.split('').map((bit,j)=>S.kutu(S.w-144+j*39,160,32,36,{r:3,dolgu:bit==='1'?'clin-soft':'paper',renk:'clin'})
          + S.t(S.w-128+j*39,184,bit,{...orta,c:'b'})).join('');
    },
    metin:({kaynak})=>(kaynak==='ppg'?'The pulse oximeter calculates saturation from the digitised optical waveform. [[K6 s. 372]]':'The voltage waveform produced by the microphone can be stored as a sequence of binary numbers. [[K6 s. 371–372]]'),
  });

  VIZ.fk22_ekran = el => SEKIL.sahne(el, {
    baslik:'Cross-section of the pixel viewed from the side', vb:[410,245], vbDar:[360,245], hareket:true,
    param:[{id:'acik',ad:'Pixel drive voltage (off / on)',min:0,max:1,adim:1,deger:1}],
    secenek:sec('tip','Pixel type',[ ['lcd','LCD'],['led','LED'],['oled','OLED'],['plazma','Plasma'] ]),
    ciz(S,t,{tip,acik}) {
      const levha=(x,w,renk,dolgu)=>yol(S,`M${x} 58 l12 -9 h${w} v95 l-12 9 h-${w} Z M${x} 58 h${w} l12 -9 M${x+w} 58 v95`,renk,dolgu);
      const isin=(a,b,y,renk)=>yol(S,`M${a} ${y} H${b}`,renk,'none',1)
        + S.akis([ [a,y],[b,y] ],t,{renk,n:2,r:3});
      let s='', etiket='';
      if(tip==='lcd'){
        s+=levha(24,17,'warn','warn-soft')+levha(99,16,'basic','basic-soft')+levha(180,9,'muted','chip');
        ['crit','ok','basic'].forEach((c,i)=>{
          const y=77+i*27;
          s+=isin(56,98,y,'warn')+yol(S,`M181 ${y-9} v18`,c,'none',5);
          if (acik) s+=isin(126,179,y,'warn')+isin(200,302,y,c);
          s+=yol(S,acik ? `M104 ${y-5} v10 m5 -10 v10` : `M102 ${y-4} h10 m-10 7 h10`, 'basic','none',2);
        });
        s+=S.t(35,181,'Backlight',orta)+S.t(114,200,'Liquid crystal',orta)+S.t(188,181,'Filter',orta);
        etiket='Transmitted light';
      }else{
        s+=levha(95,13,'muted','chip');
        if(tip==='led') {
          ['crit','ok','basic'].forEach((c,i)=>{
            const y=75+28*i;
            s+=yol(S,`M118 ${y-8} h8 q17 8 0 16 h-8 Z`,c,c+'-soft')+(acik?isin(142,299,y,c):'');
          });
        }else if(tip==='oled'){
          s+=levha(118,4,'clin','clin-soft')+levha(130,4,'basic','basic-soft')+levha(142,4,'clin','clin-soft');
          [76,103,130].forEach(y=>{if(acik) s+=isin(158,299,y,'warn');});
        }else {
          [75,103,131].forEach(y=>{
            s+=yol(S,`M119 ${y-10} h47 q12 10 0 20 h-47 Z`,'basic','basic-soft')
              +(acik?yol(S,`M126 ${y} l8 -4 4 7 8 -5 8 3`,'clin')+isin(181,299,y,'warn'):'');
          });
        }
        s+=S.t(126,183,{led:'Semiconductor diodes',oled:'Organic thin films',plazma:'Gas cells'}[tip],orta);
        etiket='Emitted light';
      }
      return grup((S.w-332)/2,0,1,s+S.t(270,44,acik?etiket:'Dark pixel',orta));
    },
    metin:({tip,acik})=>(acik?'Pixel on. ':'Pixel off. ')+({
      lcd:'The backlight passes through the liquid crystal, which becomes transparent with voltage, and through the colour filter. [[K6 s. 374]]',
      led:'The electronic circuit switches the red, green and blue diodes of the pixel on and off; because the diodes can be made small, image quality is high. [[K6 s. 373]]',
      oled:'The light is produced by thin organic films. OLED gives deep contrast and low power consumption. [[K6 s. 374]]',
      plazma:'When sufficient voltage is applied, the gas-containing cells emit light. Its cost is relatively low; resolution is low, and weight and power consumption are high. [[K6 s. 373]]',
    })[tip],
  });

  function klavye(S) {
    return yol(S,'M-43 -18 H35 L46 17 Q46 20 42 20 H-46 Q-50 20 -49 16 Z','muted','chip')
      + seri(3,r=>seri(8,k=>S.kutu(-36+9*k-r,-12+r*8,6,5,{r:1,renk:'muted',dolgu:'paper',w:1})).join('')).join('')
      + yol(S,'M-18 13 H20','muted');
  }
  VIZ.fk22_bilgisayar = el => SEKIL.sahne(el, {
    baslik:'Data bus between a peripheral and the processing unit', vb:[470,235], vbDar:[360,235], hareket:true,
    secenek:sec('aygit','Peripheral',[ ['klavye','Keyboard'],['ekran','Monitor'],['dokun','Touch screen'] ]),
    ciz(S,t,{aygit}) {
      const klavyeMi = aygit === 'klavye', cikis = aygit === 'ekran' || (aygit === 'dokun' && t % 4 >= 2);
      const u = (t % 2) / 2, kart = S.w-153;
      const girisAygiti = klavyeMi ? klavye(S)
        + S.kutu(-10,-5,7,6,{r:1,renk:'accent',dolgu:u<.4?'accent':'accent-soft'})
        : monitor(S,false)
        + yol(S,'M-22 -1 H-14 L-10 2 L-5 -10 L0 7 L4 -1 H20','basic')
        + (aygit==='dokun' && !cikis ? yol(S,'M2 4 q-3 -6 1 -7 q2 -1 5 3 l8 9 q8 -4 12 2 l6 11 -10 7 -18 -10 Z','accent','accent-soft') : '');
      const port = klavyeMi ? 112 : 99;
      const veriYolu = [ [port,113],[kart-26,113],[kart-12,99],[kart+17,99],[kart+31,113],[kart+65,113] ];
      const konum = S.boyunca(veriYolu,cikis?1-u:u);
      const bellek = seri(3,i=>S.kutu(kart+67+i*17,52,12,14,{r:1,renk:'basic',dolgu:'basic-soft'})).join('');
      const plaket = yol(S,`M${kart} 38 h132 l7 8 v112 l-7 7 H${kart} Z`,'muted','chip')
        + S.kutu(kart+61,46,62,27,{r:2,renk:'basic',dolgu:'paper'}) + bellek
        + seri(3,i=>yol(S,`M${kart+90+i*6} 74 v${5+i*3} l-8 8 v11`,'basic','none',1)).join('')
        + grup(kart+92,113,.88,islemci(S));
      return plaket + S.cizgi(veriYolu,{renk:'muted',w:7}) + S.cizgi(veriYolu,{renk:'paper',w:3})
        + grup(60,111,1.13,girisAygiti) + S.kutu(port-7,105,14,15,{r:2,dolgu:'chip',renk:'muted'})
        + S.kutu(konum[0]-5,konum[1]-4,10,8,{r:1,renk:'accent',dolgu:'accent'})
        + S.ok(cikis?[ [kart-29,81],[123,81] ]:[ [123,81],[kart-29,81] ],{renk:'accent'})
        + S.t((kart+94)/2,64,cikis?'Output':'Input',orta)
        + S.t(kart+88,27,'Memory',orta) + S.t(kart+91,187,'Processor',orta)
        + S.t(64,187,{klavye:'Keyboard',ekran:'Monitor',dokun:'Touch screen'}[aygit],orta)
        + S.t((kart+89)/2,146,'Bus',orta);
    },
    metin:({aygit})=>({klavye:'Keystroke information goes to the processor via the bus.',ekran:'The signal from the processing unit becomes an image on the monitor.',dokun:'The touch screen uses both directions. Touch information goes to the processor, and the image signal comes to the screen.'})[aygit]+' [[K6 s. 372]]',
  });

  function telefon(S) {
    return S.kutu(-15,-28,30,56,{renk:'muted',dolgu:'chip',r:5})
      + S.kutu(-11,-20,22,39,{r:2,dolgu:'paper'})
      + yol(S,'M-4 -24 H4 M-3 23 H3','muted');
  }
  function yonlendirici(S,kablosuz) {
    return (kablosuz?yol(S,'M-20 2 L-24 -18 M20 2 L23 -18','muted','none',3):'')
      + yol(S,'M-28 2 L-22 -6 H21 L29 2 V15 H-28 Z M-28 2 H29','muted','chip')
      + seri(4,i=>yol(S,`M${-20+11*i} 9 h5`,'basic','none',3)).join('');
  }
  VIZ.fk22_ag = el => SEKIL.sahne(el,{
    baslik:'Packet transfer on a local network and between paired devices',vb:[430,285],vbDar:[360,285],hareket:true,
    secenek:sec('tur','Connection',[ ['eth','Ethernet'],['wifi','Wi-Fi'],['bt','Bluetooth'],['ble','Bluetooth LE'] ]),
    ciz(S,t,{tur}) {
      const ag=tur==='eth'||tur==='wifi', ble=tur==='ble';
      const a=53,b=S.w/2,c=S.w-52;
      const hat=(pts)=>S.cizgi(pts,{kesik:tur!=='eth',renk:'muted',w:tur==='eth'?3:1.5})
        + (ble&&t%4>1?'':S.akis(pts,ble?t%4:t,{n:ble?1:2,hiz:ble?1:.35,r:4,renk:'clin'}));
      // Her iki radyo bağlantısının tipik menzili aynı uzaklık ölçeğinde.
      const mesafe = tur==='wifi'?20:10, sol=38, boy=S.w-76;
      const cetvel = tur==='eth'||ble?'':yol(S,`M${sol} 242 h${boy}`,'line','none',3)
        +yol(S,`M${sol} 242 h${boy*mesafe/20}`,'clin','none',5)
        +[0,10,20].map(n=>yol(S,`M${sol+boy*n/20} 238 v9`,'muted')
          +S.t(sol+boy*n/20,268,n+' m',orta)).join('')
        +S.t(S.w/2,229,'Approximate range',orta);
      if(ag) return cetvel+hat([ [a+29,104],[b-27,104] ])+hat([ [b+26,104],[c-30,59] ])+hat([ [b+26,104],[c-30,151] ])
        +grup(a,103,.88,monitor(S))+grup(b,99,.97,yonlendirici(S,tur==='wifi'))
        +grup(c,56,.84,monitor(S))+grup(c,153,.84,monitor(S))
        +S.t(a,152,'Patient monitor',orta)+S.t(b,153,'Router',orta)+S.t(c,200,'Monitoring endpoints',orta);
      const sensor=yol(S,'M-28 -33 Q-7 -23 27 -30 M-28 29 Q0 20 27 28','muted')
        +yol(S,'M-23 0 Q-22 -18 0 -19 Q25 -18 23 0 Q21 16 0 18 Q-21 17 -23 0 Z','basic','basic-soft')
        +yol(S,'M-12 -2 Q-4 -10 12 -5','basic');
      return cetvel+hat([ [a+35,102],[c-23,102] ])+grup(a,102,1,ble?sensor:monitor(S))+grup(c,102,1,telefon(S))
        +S.t(a,168,ble?['Wearable','sensor']:'Monitor',orta)+S.t(c,168,'Paired device',orta)
        +S.t(b,75,ble?'Infrequent packets':'Direct connection',orta);
    },
    metin:({tur})=>({
      eth:'The wired local network carries data from the patient monitor to central monitoring. [[K6 s. 374]]',
      wifi:'Wi-Fi connects several devices. The frequency range in the book is 2–5 GHz and the typical range is about 20 m; shared frequencies can cause interference with Bluetooth, and a weak connection reduces signal quality and transfer rate. [[K6 s. 374–375]]',
      bt:'Bluetooth pairs two devices. The frequency range is 2.402–2.480 GHz and the typical range is about 10 m; a weak connection reduces signal quality and transfer rate. [[K6 s. 374–375]]',
      ble:'A wearable glucose monitor can save energy by sending small data packets infrequently; this transmission method is therefore unsuitable for audio. [[K6 s. 375]]',
    })[tur],
  });

  function kayitBelgesi(S,x,y,kilitli) {
    const sayfa = yol(S,'M-12 -16 H4 L12 -8 V16 H-12 Z M4 -16 V-8 H12','basic','paper')
      + yol(S,'M-7 -4 H4 M-7 1 H7 M-7 6 H3','basic','none',1.4);
    const kilit = yol(S,'M4 7 V4 a4 4 0 0 1 8 0 V7 M2 7 h12 v9 H2 Z','accent','accent-soft');
    return grup(x,y,1,sayfa+(kilitli?kilit:''));
  }
  function kurumKesiti(S,x,y,etkin) {
    const oda = yol(S,'M-50 35 V-19 L0 -46 L50 -19 V35 H-50 Z','muted','chip')
      + yol(S,'M-42 27 V-15 L0 -38 L42 -15 V27 Z','line','paper')
      + yol(S,'M-33 12 H34 M-29 13 V26 M29 13 V26','muted','none',3);
    return grup(x,y,1,oda + grup(5,-4,.55,monitor(S,false))
      + (etkin ? grup(6,-6,.39,kayitBelgesi(S,0,0,false)) : ''));
  }
  VIZ.fk22_kayit = el => SEKIL.sahne(el, {
    baslik:'Reading the patient record within and between institutions',vb:[480,265],vbDar:[360,265],hareket:true,
    secenek:sec('tip','Record type',[ ['emr','EMR'],['ehr','EHR'] ]),
    ciz(S,t,{tip}) {
      const paylas = tip === 'ehr', yerel = S.w*.45, dis = S.w-60;
      const yollar = [ [ [51,124],[51,90],[yerel-13,90],[yerel-13,100] ],
        [ [51,152],[51,190],[dis+5,190],[dis+5,111] ] ];
      const u = t*.30 % 1;
      const raf = S.kutu(22,111,58,49,{r:4,dolgu:'chip',renk:'muted'})
        + seri(3,i=>yol(S,`M28 ${119+14*i} h45 m-42 -3 v6 m5 -6 v6 m24 -3 h8`,'basic','none',1.8)).join('');
      const aktar = (pts,i) => {
        const konum = S.boyunca(pts,(u+i*.37)%1);
        return S.cizgi(pts,{renk:'basic',w:2,kesik:i===1})
          + grup(konum[0],konum[1],.54,kayitBelgesi(S,0,0,paylas));
      };
      return S.kutu(7,37,yerel+55,139,{r:12,renk:'basic',dolgu:'basic-soft',kesik:true})
        + S.t(18,23,'Hospital intranet',{c:'k b'})
        + aktar(yollar[0],0) + (paylas?aktar(yollar[1],1):'')
        + raf + kurumKesiti(S,yerel,111,true)
        + '<g opacity="'+(paylas?1:.58)+'">'+kurumKesiti(S,dis,111,paylas)+'</g>'
        + S.t(51,73,'Record',orta) + S.t(yerel,167,'Local unit',orta)
        + S.t(dis,paylas?214:167,'Other institution',orta)
        + (paylas?grup(51,192,.77,kayitBelgesi(S,0,0,true)):'')
        + S.t(S.w/2,235,paylas?'Shared access to the encrypted record':'Local access to the patient note',orta);
    },
    metin:({tip})=>tip==='emr'?'An authorised user opens the patient note from the hospital’s internal network. [[K6 s. 375]]':'Authorised users from different institutions can access the same personal health document. The record is encrypted and stored securely. This access supports collaboration between institutions. [[K6 s. 375–376]]',
  });

})();
