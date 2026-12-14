(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (id, ad, list) => ({ id, ad, liste: list.map(([d, l]) => ({ d, ad: l })) });
  const sayi = n => n.toLocaleString('es-ES', { maximumFractionDigits: 2 });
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
    baslik: 'La misma onda de pulso a lo largo de la cadena de medida', vb: [540, 290], vbDar: [360, 290], hareket: true,
    secenek: sec('parazit', 'Interferencia', [ ['var', 'Con interferencia'], ['yok', 'Sin interferencia'] ]),
    ciz(S, t, { parazit }) {
      const sol = S.dar ? 99 : 125, sag = S.w - 18;
      const ilkTepe = ((.23 - t * .4) % 1 + 1) % 1;
      const tepeX = i => sol + (sag - sol) * (ilkTepe + i) / 3;
      return ['Señal bruta', 'Amplificada', 'Filtrada', 'Salida A–D'].map((ad, i) => {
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
        + S.t(sol - 8, 252, 'Intervalo entre latidos', { a:'end', c:'k' })
        + [0, 1].map(i => yol(S, `M${tepeX(i)} 205 V255`, 'muted', 'none', 1)).join('')
        + S.ok([ [tepeX(0),247],[tepeX(1),247] ], { renk:'clin', cift:true })
        + S.t(sag, 277, 'Tiempo →', { a:'end', c:'k' });
    },
    metin: p => (p.parazit === 'var' ? 'El amplificador también amplifica la oscilación presente en la entrada. El filtro suprime este componente.' : 'Al eliminar la interferencia, las trazas amplificada y filtrada se superponen.') + ' [[K6 s. 365–366]] [[K6 s. 369–370]] El algoritmo puede obtener la frecuencia cardiaca a partir de la traza digital del pulso. [[K6 s. 366–367]]',
  });

  VIZ.fk22_transduser = el => SEKIL.sahne(el, {
    baslik: 'Cámara de presión y salida eléctrica', vb: [500, 228], vbDar: [360, 228], hareket: true,
    secenek: sec('basinc', 'Cambio de presión', [ ['az', 'Cambio pequeño'], ['cok', 'Cambio grande'] ]),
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
        + ekran + S.t(98,40,'Galga adherida',orta)
        + yol(S,`M100 46 V${yuzey(100)-12}`,'muted','none',1)
        + S.t(96,201,'Cámara de presión',orta) + S.t(sag+57,201,'Salida eléctrica',orta);
    },
    metin: ({basinc}) => (basinc === 'az' ? 'Pequeño' : 'Grande') + ' cambio de presión: observe a la vez la superficie donde se encuentra la galga y el extremo derecho de la traza eléctrica. La flexión en el corte es esquemática. [[K6 s. 365–367]]',
  });

  VIZ.fk22_prob = (el) => SEKIL.cizim(el, {
    baslik: 'Sonda de fotopletismografía por transmisión',
    giris: 'Seleccione los números para localizar los dos emisores y el fotodiodo. [[K6 s. 367]]',
    gorunumler: [{ ad: 'Sonda abierta', resim: '../img/fizik/22-optik-prob.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 566, y: 190, ad: 'Primer emisor', metin: 'Es uno de los dos elementos de la sonda que emiten luz. [[K6 s. 367]]' },
        { x: 723, y: 170, ad: 'Segundo emisor', metin: 'El segundo emisor también aporta luz para la medida óptica. [[K6 s. 367]]' },
        { x: 627, y: 387, ad: 'Fotodiodo', metin: 'En la sonda por transmisión, el fotodiodo del lado opuesto detecta la luz transmitida. [[K6 s. 367]]' },
      ] }],
  });

  VIZ.fk22_kazanc = el => SEKIL.grafik(el, {
    baslik:'Curva de transferencia de tensión del amplificador', vb:[560,265], vbDar:[360,265],
    x:{min:0,max:5,ad:'Tensión de entrada (mV)',adimlar:[0,1,2,3,4,5]},
    y:{min:0,max:10,ad:'Tensión de salida',adimlar:[0,2,4,6,8,10]},
    secenek:sec('g','Ganancia de tensión',[ ['2','Ganancia 2'],['1000','Ganancia 1000'] ]),
    param:[{id:'v',ad:'Amplitud de entrada (ECG)',min:.1,max:5,adim:.1,deger:1,birim:'mV'}],
    egriler:[{ f:(x,p)=>p.g==='2'?2*x:x, renk:'basic' }],
    ek(S,p,X,Y) {
      const y = p.g==='2'?2*p.v:p.v;
      return S.t(X(.2),Y(9),p.g==='2'?'Escala · mV':'Escala · V',{c:'b k'})
        + S.cizgi([ [X(0),Y(y)],[X(p.v),Y(y)],[X(p.v),Y(0)] ],{kesik:true,renk:'clin'})
        + S.daire(X(p.v),Y(y),5,{dolgu:'clin',renk:'paper'});
    },
    okuma: p => `Entrada ${sayi(p.v)} mV × ${p.g} = <b>${sayi(p.v*p.g)} mV</b>${p.g==='1000'?' ('+sayi(p.v)+' V)':''}. [[K6 s. 368–369]] El intervalo de entrada corresponde al ECG. [[K6 s. 371]]`,
  });
  const bantlar = { emg: [7, 20], ekg: [0.5, 40], eeg: [1, 20] };
  VIZ.fk22_filtre = (el) => SEKIL.grafik(el, {
    baslik: 'Respuesta en frecuencia de un filtro paso banda ideal',
    vb: [640, 268], vbDar: [360, 268],
    x: { min: 0, max: 60, ad: 'Frecuencia (Hz)', adimlar: [0, 7, 20, 40, 50, 60] },
    y: { min: 0, max: 1, ad: 'Ganancia', adimlar: [0, 1] },
    secenek: sec('sinyal', 'Bioseñal', [ ['emg', 'EMG'], ['ekg', 'ECG'], ['eeg', 'EEG']]),
    param: [{ id: 'hz', ad: 'Frecuencia probada', min: 0, max: 60, adim: 0.5, deger: 50, birim: 'Hz' }],
    ek(S, { sinyal, hz }, X, Y) {
      const [a, b] = bantlar[sinyal];
      return S.cizgi([ [0,0],[a,0],[a,1],[b,1],[b,0],[60,0]].map(([x,y]) => [X(x), Y(y)]), { renk: 'accent', w: 3 })
        + S.cizgi([ [X(hz), Y(0)], [X(hz), Y(1)]], { renk: 'muted', kesik: true })
        + S.daire(X(hz), Y(hz >= a && hz <= b ? 1 : 0), 6, { dolgu: 'clin' });
    },
    okuma: ({ sinyal, hz }) => {
      const [a, b] = bantlar[sinyal];
      return sinyal.toLocaleUpperCase('es-ES') + ' · banda ' + sayi(a) + '–' + b + ' Hz: ' + sayi(hz) + ' Hz ' +
        (hz >= a && hz <= b ? 'en la banda de paso (ganancia 1)' : 'en la banda de rechazo (ganancia 0)') + '. [[K6 s. 370–371]]';
    },
  });

  VIZ.fk22_ad = el => SEKIL.sahne(el, {
    baslik:'De la onda continua al código binario', vb:[510,235], vbDar:[360,235], hareket:true, sure:8,
    secenek:sec('kaynak','Fuente analógica',[ ['ppg','Pulso óptico'],['ses','Micrófono'] ]),
    ciz(S,t,{kaynak}) {
      const sol=22, gen=S.w-48, n=25;
      const deger=u=>kaynak==='ppg'?nabiz(u*2.2):.50+.33*Math.sin(14*u)+.13*Math.sin(37*u);
      const x=u=>sol+gen*u, y=v=>120-68*v;
      const i=Math.min(n-1, Math.floor(t/8*n)), u=i/(n-1);
      const kod=Math.round(7*deger(u)).toString(2).padStart(3,'0');
      return S.t(sol,25,kaynak==='ppg'?'Fotopletismograma':'Tensión del micrófono',{c:'b'})
        + S.cizgi(seri(160,j=>[x(j/159),y(deger(j/159))]),{renk:'basic',w:3})
        + S.ok([ [sol,128],[S.w-12,128] ],{renk:'muted',w:1})
        + seri(n,j=>{
          const v=j/(n-1), h=y(deger(v));
          return yol(S,`M${x(v)} 128 V${h}`,j===i?'clin':'line','none',1)
            + S.daire(x(v),h,j===i?6:2.5,{renk:j===i?'clin':'basic',dolgu:j===i?'clin':'paper'});
        }).join('')
        + S.t(S.w-16,149,'Tiempo',{a:'end',c:'k'})
        + S.t(sol,185,'Código de muestra elegida',{c:'k'})
        + kod.split('').map((bit,j)=>S.kutu(S.w-144+j*39,160,32,36,{r:3,dolgu:bit==='1'?'clin-soft':'paper',renk:'clin'})
          + S.t(S.w-128+j*39,184,bit,{...orta,c:'b'})).join('');
    },
    metin:({kaynak})=>(kaynak==='ppg'?'El pulsioxímetro calcula la saturación a partir del equivalente digital de la onda óptica. [[K6 s. 372]]':'La onda de tensión generada por el micrófono puede almacenarse como una secuencia de números binarios. [[K6 s. 371–372]]'),
  });

  VIZ.fk22_ekran = el => SEKIL.sahne(el, {
    baslik:'Corte lateral del píxel', vb:[410,245], vbDar:[360,245], hareket:true,
    param:[{id:'acik',ad:'Tensión de excitación del píxel (apagado / encendido)',min:0,max:1,adim:1,deger:1}],
    secenek:sec('tip','Tipo de píxel',[ ['lcd','LCD'],['led','LED'],['oled','OLED'],['plazma','Plasma'] ]),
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
        s+=S.t(35,181,'Retroiluminación',orta)+S.t(114,200,'Cristal líquido',orta)+S.t(188,181,'Filtro',orta);
        etiket='Luz transmitida';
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
        s+=S.t(126,183,{led:'Diodos semiconductores',oled:'Películas orgánicas finas',plazma:'Celdas de gas'}[tip],orta);
        etiket='Luz emitida';
      }
      return grup((S.w-332)/2,0,1,s+S.t(270,44,acik?etiket:'Píxel oscuro',orta));
    },
    metin:({tip,acik})=>(acik?'Píxel encendido. ':'Píxel apagado. ')+({
      lcd:'La retroiluminación atraviesa el cristal líquido, que se vuelve transparente con la tensión, y el filtro de color. [[K6 s. 374]]',
      led:'Un circuito electrónico enciende y apaga los diodos rojo, verde y azul del píxel; como los diodos pueden fabricarse muy pequeños, la calidad de imagen es alta. [[K6 s. 373]]',
      oled:'La luz la producen películas orgánicas finas. El OLED ofrece un alto contraste y un bajo consumo de energía. [[K6 s. 374]]',
      plazma:'Al aplicar una tensión suficiente, las celdas que contienen gas emiten luz. Su coste es relativamente bajo; su resolución es baja, y su peso y su consumo de energía, altos. [[K6 s. 373]]',
    })[tip],
  });

  function klavye(S) {
    return yol(S,'M-43 -18 H35 L46 17 Q46 20 42 20 H-46 Q-50 20 -49 16 Z','muted','chip')
      + seri(3,r=>seri(8,k=>S.kutu(-36+9*k-r,-12+r*8,6,5,{r:1,renk:'muted',dolgu:'paper',w:1})).join('')).join('')
      + yol(S,'M-18 13 H20','muted');
  }
  VIZ.fk22_bilgisayar = el => SEKIL.sahne(el, {
    baslik:'Bus de datos entre el periférico y la unidad de procesamiento', vb:[470,235], vbDar:[360,235], hareket:true,
    secenek:sec('aygit','Periférico',[ ['klavye','Teclado'],['ekran','Monitor'],['dokun','Pantalla táctil'] ]),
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
        + S.t((kart+94)/2,64,cikis?'Salida':'Entrada',orta)
        + S.t(kart+88,27,'Memoria',orta) + S.t(kart+91,187,'Procesador',orta)
        + S.t(64,187,{klavye:'Teclado',ekran:'Monitor',dokun:'Pantalla táctil'}[aygit],orta)
        + S.t((kart+89)/2,146,'Bus de datos',orta);
    },
    metin:({aygit})=>({klavye:'La información de la tecla llega al procesador a través del bus de datos.',ekran:'La señal procedente de la unidad de procesamiento se convierte en imagen en el monitor.',dokun:'La pantalla táctil usa ambos sentidos. La información del toque llega al procesador y la señal de imagen llega a la pantalla.'})[aygit]+' [[K6 s. 372]]',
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
    baslik:'Transferencia de paquetes en la red local y entre dispositivos emparejados',vb:[430,285],vbDar:[360,285],hareket:true,
    secenek:sec('tur','Conexión',[ ['eth','Ethernet'],['wifi','Wi-Fi'],['bt','Bluetooth'],['ble','Bluetooth LE'] ]),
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
        +S.t(S.w/2,229,'Alcance aproximado',orta);
      if(ag) return cetvel+hat([ [a+29,104],[b-27,104] ])+hat([ [b+26,104],[c-30,59] ])+hat([ [b+26,104],[c-30,151] ])
        +grup(a,103,.88,monitor(S))+grup(b,99,.97,yonlendirici(S,tur==='wifi'))
        +grup(c,56,.84,monitor(S))+grup(c,153,.84,monitor(S))
        +S.t(a,152,'Monitor de paciente',orta)+S.t(b,153,'Enrutador',orta)+S.t(c,200,'Puntos de monitorización',orta);
      const sensor=yol(S,'M-28 -33 Q-7 -23 27 -30 M-28 29 Q0 20 27 28','muted')
        +yol(S,'M-23 0 Q-22 -18 0 -19 Q25 -18 23 0 Q21 16 0 18 Q-21 17 -23 0 Z','basic','basic-soft')
        +yol(S,'M-12 -2 Q-4 -10 12 -5','basic');
      return cetvel+hat([ [a+35,102],[c-23,102] ])+grup(a,102,1,ble?sensor:monitor(S))+grup(c,102,1,telefon(S))
        +S.t(a,168,ble?['Sensor','ponible']:'Monitor',orta)+S.t(c,168,'Equipo vinculado',orta)
        +S.t(b,75,ble?'Paquetes espaciados':'Conexión directa',orta);
    },
    metin:({tur})=>({
      eth:'La red local cableada lleva los datos del monitor del paciente hasta la monitorización central. [[K6 s. 374]]',
      wifi:'El Wi-Fi conecta varios dispositivos. En el libro, el intervalo de frecuencias es de 2–5 GHz y el alcance típico, de unos 20 m; las frecuencias compartidas pueden causar interferencia con el Bluetooth, y una conexión débil reduce la calidad de la señal y la velocidad de transmisión. [[K6 s. 374–375]]',
      bt:'El Bluetooth empareja dos dispositivos. Su intervalo de frecuencias es de 2,402–2,480 GHz y su alcance típico, de unos 10 m; una conexión débil reduce la calidad de la señal y la velocidad de transmisión. [[K6 s. 374–375]]',
      ble:'Un monitor de glucosa que se lleva en el cuerpo puede ahorrar energía enviando pequeños paquetes de datos con poca frecuencia. Por ello, este modo de transmisión no es adecuado para el audio. [[K6 s. 375]]',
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
    baslik:'Lectura del registro del paciente dentro de la institución y entre instituciones',vb:[480,265],vbDar:[360,265],hareket:true,
    secenek:sec('tip','Tipo de registro',[ ['emr','HCE'],['ehr','HSE'] ]),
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
        + S.t(18,23,'Intranet hospitalaria',{c:'k b'})
        + aktar(yollar[0],0) + (paylas?aktar(yollar[1],1):'')
        + raf + kurumKesiti(S,yerel,111,true)
        + '<g opacity="'+(paylas?1:.58)+'">'+kurumKesiti(S,dis,111,paylas)+'</g>'
        + S.t(51,73,'Registro',orta) + S.t(yerel,167,'Unidad local',orta)
        + S.t(dis,paylas?214:167,'Otra institución',orta)
        + (paylas?grup(51,192,.77,kayitBelgesi(S,0,0,true)):'')
        + S.t(S.w/2,235,paylas?'Acceso compartido a un registro cifrado':'Acceso local a la nota clínica',orta);
    },
    metin:({tip})=>tip==='emr'?'El usuario autorizado abre la nota del paciente desde la red interna del hospital. [[K6 s. 375]]':'Usuarios autorizados de distintas instituciones pueden acceder al mismo documento de salud personal. El registro se cifra y se almacena de forma segura. Este acceso favorece la colaboración entre instituciones. [[K6 s. 375–376]]',
  });

})();
