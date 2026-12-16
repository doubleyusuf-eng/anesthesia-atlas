(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = {a:'middle', c:'b'};
  const yol = (S,d,renk,dolgu='none',w=2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const grup = (donus, svg) => `<g transform="${donus}">${svg}</g>`;

  // Her iki dal görünür kalır. Seçilen örnek yalnız izlenen yolu vurgular.
  function karar(S, soru, eylemler, secili, ritim) {
    const x=S.w/2, y=ritim?62:69, kol=S.dar?85:140, yan=[x-kol,x+kol];
    let s=S.t(x,18,ritim?'Parada sin pulso · comprobación del ritmo':'Adulto que no responde · pedir ayuda',orta);
    s+=S.ok([ [x,24],[x,y-31] ],{renk:'muted'});
    s+=yol(S,`M${x-89} ${y} l89 -29 89 29 -89 29 Z`,'accent','accent-soft');
    s+=S.t(x,y+5,soru,orta);
    yan.forEach((a,i)=>{
      const renk=i===secili?'accent':'muted';
      const gen=S.dar?150:205;
      s+=S.ok([ [x+(i?45:-45),y+15],[a,y+33],[a,133] ],{renk,w:i===secili?3:1.5});
      s+=S.t(a+(i?12:-12),116,i?'No':'Sí',{a:i?'start':'end',renk});
      s+=S.kutu(a-gen/2,137,gen,54,{yazi:eylemler[i],renk,dolgu:i===secili?'accent-soft':'paper'});
      if(ritim) s+=S.ok([ [a,192],[a,213],[x+(i?55:-55),213] ],{renk});
    });
    if(ritim) {
      s+=S.t(x,218,'RCP 2 min',orta);
      s+=yol(S,`M${x} 227 v13 H${S.w-6} V62 H${x+98}`,'basic');
      s+=S.ok([ [x+101,62],[x+90,62] ],{renk:'basic'});
    }
    return s;
  }
  function algoritma(el,ad,baslik,secimler,ciz,yukseklik) {
    return SEKIL.adim(el,{baslik,vb:[540,yukseklik],vbDar:[360,yukseklik],oto:false,
      adimlar:secimler.map((etiket,i)=>({ad:etiket,metin:RS02A_OKUMA[ad][i],ciz:S=>ciz(S,i)}))});
  }
  VIZ.rs02a_ilk = el=>algoritma(el,'ilk','Primera decisión ante un adulto que no responde',
    ['Un testigo','Dos testigos','Sin pulso','Con pulso'],(S,i)=>i<2
      ? karar(S,'¿Hay un segundo testigo¹?', [ ['Uno comprime,','el otro ventila'],['Continuar las','compresiones torácicas']],i===1?0:1,false)
        + S.t(S.w/2,224,'¹ Reanimador capaz de ventilar con mascarilla.',{a:'middle'})
      : karar(S,'¿Hay pulso?', [ ['Vigilar respiración,','ventilar en apnea'],['Iniciar compresiones','antes de la primera ventilación']],i===3?0:1,false)
        + S.t(S.w/2,224,'Profesional sanitario · pulso carotídeo < 10 s',{a:'middle'}),246);
  VIZ.rs02a_ritim = el=>algoritma(el,'ritim','Comprobación del ritmo y ciclo de RCP',
    ['FV / TV sin pulso','AESP / asistolia'],(S,i)=>karar(S,'¿Desfibrilable?', [ ['Una descarga','Reanudar RCP'],['Iniciar la RCP','Adrenalina precoz']],i,true),253);

  function mekanizma(el,ad,baslik,secimler,ciz,yukseklik=256) {
    return SEKIL.sahne(el,{baslik,vb:[540,yukseklik],vbDar:[360,yukseklik],hareket:true,
      secenek:{id:'bulgu',ad:baslik,liste:secimler.map((ad,i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>grup(`translate(${(S.w-360)/2} 0)`,ciz(S,t,+p.bulgu)),
      metin:p=>RS02A_OKUMA[ad][+p.bulgu]});
  }

  function akciger(S,ayna,genislik) {
    const govde=yol(S,'M164 78 C157 56 146 51 134 64 C108 85 95 129 94 174 Q95 190 112 185 Q135 174 156 179 C169 173 169 144 165 132 Q157 118 164 100 Z','basic','basic-soft');
    const brons=yol(S,'M181 83 Q164 97 147 115 Q135 126 116 132 M148 114 Q143 143 124 163 M140 130 L153 148 M135 125 L128 104','basic','none',3);
    return grup(ayna?'translate(360 0) scale(-1 1)':'translate(0 0)',
      grup(`translate(180 76) scale(${genislik} ${genislik}) translate(-180 -76)`,govde+brons+
        yol(S,ayna?'M162 122 Q142 142 102 163':'M162 122 Q138 138 97 158 M160 124 Q138 121 105 116','basic','none',0.8)));
  }
  VIZ.rs02a_solunum = el=>mekanizma(el,'solunum','Vía aérea y movimiento torácico',
    ['Boqueo agónico','El tórax no se eleva','Ventilación con tubo'],(S,t,i)=>{
      const faz=(1-Math.cos(t*2))/2, gen=1+faz*[0.015,0,0.12][i];
      let s=yol(S,'M175 27 Q163 41 141 45 C99 48 86 90 79 132 Q71 179 80 199 M185 27 Q197 41 219 45 C261 48 274 90 281 132 Q289 179 280 199','muted','none',1.5);
      s+=akciger(S,false,gen)+akciger(S,true,gen);
      s+=yol(S,`M82 198 Q124 ${158+faz*(i===2?15:1)} 165 185 Q179 192 195 185 Q237 ${158+faz*(i===2?15:1)} 278 198`,'clin','none',2);
      s+=yol(S,'M174 35 V76 Q172 86 158 95 L163 103 L180 91 L197 103 L202 95 Q187 86 186 76 V35','basic','basic-soft');
      for(let y=41;y<78;y+=7) s+=yol(S,`M175 ${y} Q180 ${y+3} 185 ${y}`,'basic');
      if(i===1) s+=yol(S,'M172 39 Q177 29 187 37 L185 44 Q176 50 172 39Z','warn','warn-soft');
      if(i===2) s+=yol(S,'M160 15 Q180 14 180 38 V68','clin','none',6);
      if(i===2) for(const x of [124,236]) s+=S.akis([ [180,55],[180,81],[(180+x)/2,110],[x,149] ],t,{ters:Math.sin(t*2)<0,renk:'accent',n:3,r:3});
      s+=S.t(180,218,['Boqueo agónico · esfuerzo ineficaz','No se logra ventilar','Los pulmones se expanden y recuperan su volumen inicial'][i],orta);
      return s;
    },237);

  function kaynak(S,halka,t) {
    if(halka) {
      const esneme=(1+Math.sin(t*2))/2;
      let s=yol(S,`M27 104 C${12-8*esneme} 114 ${14-8*esneme} 152 28 170 Q39 182 47 167 C${55+8*esneme} 145 ${55+8*esneme} 112 42 104 L41 94 H28 Z`,'clin','clin-soft');
      s+=yol(S,'M35 99 V78 H70 Q89 78 99 94 T124 107','muted','none',12);
      for(let x=43;x<73;x+=5) s+=yol(S,`M${x} 72 v12`,'paper');
      return s;
    }
    let s=yol(S,'M24 87 Q22 74 33 69 V60 H44 V69 Q56 74 54 87 V163 Q54 171 46 171 H31 Q24 171 24 163 Z','basic','basic-soft');
    s+=yol(S,'M30 59 H47 M39 59 V50 H54 V62 H78','muted','none',5);
    s+=S.daire(77,49,15,{renk:'basic',dolgu:'paper'});
    s+=yol(S,'M67 49 Q76 33 87 47 M77 50 L81 41','basic');
    s+=yol(S,'M77 63 V90 L94 102 H124','muted','none',6);
    s+=yol(S,'M88 95 L97 87 L113 101 H125 V112 H107 L100 123 L95 119 L99 109 Z','clin','clin-soft');
    return s;
  }
  VIZ.rs02a_jet = el=>mekanizma(el,'jet','Flujo de gas en el circuito y en la punta del catéter',
    ['Circuito jet','Sistema circular','Catéter desplazado'],(S,t,i)=>{
      const disarida=i===2;
      let s=kaynak(S,i===1,t);
      s+=yol(S,'M312 33 Q292 48 275 62 Q253 79 250 109 L248 164 Q247 179 240 189 H315 V33 Z','muted','clin-soft');
      s+=yol(S,'M283 79 Q272 96 273 118 L273 185 H300 L300 100 Q300 81 307 64','basic','paper');
      for(let y=119;y<183;y+=13) s+=yol(S,`M271 ${y} l5 2 M298 ${y} l4 -1`,'basic','none',4);
      s+=yol(S,'M124 107 C145 107 134 146 160 146 C190 146 185 94 208 102 L223 109','basic','none',8);
      s+=yol(S,'M124 107 C145 107 134 146 160 146 C190 146 185 94 208 102 L223 109','paper','none',4);
      const fin=disarida?[265,131]:[286,145];
      s+=yol(S,`M220 106 L240 112 L${fin[0]} ${fin[1]} l-2 4 -${fin[0]-239} -${fin[1]-116} -21 -5 Z`,'clin','clin-soft');
      if(i!==1) {
        s+=S.akis([ [128,108],[139,122],[145,140],[159,146],[174,139],[188,113],[199,102],[209,103],[223,109],[240,115],fin ],t,{renk:'accent',n:7,r:3});
        if(disarida) {
          for(const [dx,dy] of [ [-9,13],[4,18],[-6,24] ]) s+=S.daire(fin[0]+dx,fin[1]+dy,3+(1+Math.sin(t*3+dx)),{renk:'accent',dolgu:'paper'});
        } else s+=S.akis([fin,[288,162],[287,183]],t,{renk:'accent',n:3,r:3});
      } else {
        s+=S.akis([ [50,78],[71,79],[86,84],[101,96],[121,106] ],t,{renk:'clin',n:3,r:3});
      }
      s+=S.t(80,207,i===1?'Bolsa y tubo corrugado':'O₂ y regulador',orta);
      s+=S.t(268,207,disarida?'Punta bajo la piel':'Luz traqueal',orta);
      return s;
    },227);

  VIZ.rs02a_pompa = el=>mekanizma(el,'pompa','Flujo anterógrado y retorno venoso en el corte torácico',
    ['Compresión · 50%','Relajación · 50%','RCP prolongada'],(S,t,i)=>{
      const dolus=i===1, ilerleme=(t%3)/3;
      const basinc=dolus?1-ilerleme:ilerleme;
      const ust=57+basinc*18;
      let s=yol(S,`M35 173 Q48 121 78 95 Q115 ${ust} 164 ${ust} C226 ${ust} 285 99 313 157 L310 187 Q249 202 177 195 Q92 200 35 184 Z`,'muted','basic-soft');
      // Ön duvarda sternum, arkada omur gövdesi. Kalp ikisinin arasında.
      s+=yol(S,`M135 ${ust+4} Q163 ${ust-3} 189 ${ust+5} L185 ${ust+14} Q161 ${ust+8} 137 ${ust+14} Z`,'muted','paper');
      s+=yol(S,'M142 181 Q145 168 157 167 H183 Q196 171 197 184 L190 192 H149 Z','muted','paper');
      s+=yol(S,'M68 164 Q100 144 140 148 L151 154 L144 159 Q98 155 70 175 Z','basic','basic-soft');
      s+=yol(S,'M172 114 C171 86 198 77 211 98 Q219 114 244 108 L246 116 Q215 127 202 105 Q191 89 184 117 Z','clin','clin-soft');
      const heart=yol(S,'M137 127 C129 115 141 102 155 106 Q164 106 168 115 C181 100 195 110 198 125 C202 143 188 163 178 171 Q149 165 137 145 Z','clin','clin-soft')
        +yol(S,'M144 120 Q157 112 162 125 Q163 140 177 159 M176 119 Q185 113 190 124 Q192 142 181 151','clin');
      s+=grup(`translate(0 ${168*(basinc*.21)}) scale(1 ${1-basinc*.21})`,heart);
      s+=S.t(25,33,'Esternón',{c:'k'});
      s+=yol(S,`M69 35 L122 42 L145 ${ust+8}`,'muted','none',1);
      if(dolus) s+=S.akis([ [70,169],[99,157],[121,153],[144,153],[154,142] ],t,{renk:'basic',n:4,r:4});
      else {
        s+=S.akis([ [177,122],[178,102],[186,93],[196,92],[205,103],[214,112],[241,113] ],t,{renk:'clin',n:4,r:3.5});
        for(const x of (i===2?[109,162,218]:[162])) s+=S.ok([ [x,27],[x,ust-4] ],{renk:'accent',w:3});
      }
      s+=S.t(180,224,['El esternón desciende · la sangre avanza','El tórax se expande de nuevo · retorno venoso','La presión intratorácica contribuye al flujo anterógrado'][i],orta);
      return s;
    },247);

  // K7 yalnız değişimin biçimini tarif eder. Düşey ölçek göreli, zaman nitelikseldir.
  VIZ.rs02a_izlem = el=>SEKIL.grafik(el,{
    baslik:'Duración del cambio del CO₂ al final de la espiración',vb:[540,242],vbDar:[360,242],
    secenek:{id:'seyir',ad:'Curso del CO₂',liste:[{d:'gecici',ad:'Aumento transitorio'},{d:'kalici',ad:'Aumento sostenido'}]},
    x:{min:0,max:12,ad:'Tiempo'},y:{min:0,max:1,ad:'CO₂ (nivel relativo)'},
    ek(S,p,X,Y) {
      const noktalar=[];
      let tepeler='';
      for(let n=0;n<12;n++) {
        const tepe=n<3?0.28:p.seyir==='kalici'?0.82:0.28+0.54*Math.max(0,1-(n-3)/4);
        for(const [z,h] of [ [0,0],[.15,.02],[.26,.71],[.40,.91],[.73,1],[.83,.08],[.90,0] ]) {
          noktalar.push([X(n+z),Y(.04+h*tepe)]);
        }
        tepeler+=S.daire(X(n+.73),Y(.04+tepe),2.4,{renk:'clin',dolgu:'clin'});
      }
      return S.cizgi(noktalar,{renk:'clin',w:2.3})+tepeler;
    },
    okuma:p=>(p.seyir==='gecici'?'Tras el bicarbonato, el aumento puede ser transitorio.':'Un aumento brusco y sostenido sugiere el retorno de la circulación espontánea.')+' Los puntos indican el final de cada espiración. La curva es esquemática. [[K7 s. 2392]]'
  });

  function resim(el, ad, baslik, dosya, boy, giris, noktalar) {
    return SEKIL.cizim(el,{baslik,giris,gorunumler:[{
      ad:baslik,resim:dosya,en:1024,boy,
      noktalar:noktalar.map(([x,y,etiket],i)=>({x,y,ad:etiket,metin:RS02A_OKUMA[ad][i]}))
    }]});
  }
  VIZ.rs02a_cene = el => resim(el,'cene','Tracción mandibular','../img/resus/02a-cene.webp',512,
    'Se elevan los ángulos de la mandíbula hacia delante; si se sospecha una lesión cervical, se evita la hiperextensión del cuello. [[K7 s. 2383]]', [
      [640,368,'Mano que sujeta el ángulo mandibular'],[734,398,'Posición del cuello']
    ]);
  VIZ.rs02a_maske = el => resim(el,'maske','Bolsa y mascarilla facial','../img/resus/02a-maske.webp',512,
    'Si la vía aérea está abierta pero la respiración es insuficiente, se apoya la ventilación con bolsa-mascarilla. [[K7 s. 2384]]', [
      [325,185,'Bolsa compresible'],[869,414,'Mascarilla facial']
    ]);
  VIZ.rs02a_boyun = el => resim(el,'boyun','Línea media cervical anterior','../img/resus/02a-boyun.webp',1121,
    'La línea media de la membrana cricotiroidea es el punto por el que el catéter entra en la tráquea. [[K7 s. 2385]]', [
      [512,591,'Membrana cricotiroidea'],[511,850,'Cara anterior traqueal']
    ]);
  VIZ.rs02a_basi = el => resim(el,'basi','Compresión torácica en adultos','../img/resus/02a-basi.webp',683,
    'En cada compresión, el peso de la parte superior del cuerpo se transmite a las manos a través de los brazos extendidos. [[K7 s. 2391]]', [
      [454,241,'Brazo extendido'],[542,489,'Manos sobre el esternón']
    ]);
})();
