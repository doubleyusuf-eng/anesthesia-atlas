(function () {
  'use strict';
  const VIZ = window.VIZ;
  const mid = { a: 'middle', c: 'b' };
  const path = (S, d, fill, stroke, width = 2) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  function tube(S, d, color, width) {
    return path(S, d, 'none', color, width) + path(S, d, 'none', color + '-soft', width - 4);
  }

  VIZ.kl04c_induksiyon = (el) => SEKIL.adim(el, {
    baslik: 'Respuesta hemodinámica tras un estímulo', vb: [560, 336], vbDar: [360, 336], oto: false,
    ortak(S, i) {
      const x = S.w / 2, left = x - (S.dar ? 96 : 145), right = 2 * x - left;
      const decision = (cx, y, label, active) => path(S,
        `M${cx} ${y-33} l84 33 -84 33 -84 -33 Z`, active ? 'accent-soft' : 'paper', active ? 'accent' : 'muted')
        + S.t(cx, y-3, label, { ...mid, c:'k b', lh:15 });
      const edge = (points, selected) => S.ok(points, { renk: selected ? 'accent' : 'muted', w: selected ? 3 : 1.5 });
      const action = (cx,y,words,selected) => S.kutu(cx-76,y,152,43,{ yazi:words, yc:'k b', renk:selected?'accent':'line', dolgu:selected?'accent-soft':'paper' });
      return decision(x,42,['¿Subió la PA','o la FC de golpe?'],true)
        + edge([ [x-84,42],[left,42],[left,102] ], i===0)
        + edge([ [x+84,42],[right,42],[right,125] ], i!==0)
        + S.t(left+5,88,'Sí') + S.t(right-5,88,'No',{a:'end'})
        + action(left,104,['Dar más anestésico,','reevaluar'],i===0)
        + decision(right,160,['¿Caída de PA','>20%?'],i!==0)
        + edge([ [right,193],[right,254] ],i===1)
        + edge([ [right-84,160],[left,160],[left,254] ],i===2)
        + S.t(right-5,235,'Sí',{a:'end'}) + S.t(left+5,235,'No')
        + action(right,257,['En general','dar un vasopresor'],i===1)
        + action(left,257,['Evaluar el siguiente','estímulo'],i===2);
    },
    adimlar: [
      {ad:'Alza brusca', metin:'Un aumento brusco de la frecuencia cardiaca (FC) o de la presión arterial (PA) sugiere anestesia superficial. Puede ser necesario más anestésico antes del siguiente estímulo. [[K7 s. 841]]'},
      {ad:'Descenso marcado', metin:'Cuando la presión arterial cae más del 20%, suele ser necesario un vasopresor. [[K7 s. 841]]'},
      {ad:'Otra respuesta', metin:'Si los valores se mantienen estables o descienden en menor medida, sin aumentos bruscos, es posible que el paciente esté preparado para el siguiente estímulo. [[K7 s. 841]]'}
    ]
  });
  /* ---------- 2) Heparin doz-yanıt eğrisi (Şekil 22-14) ---------- */
  // Şekil 22–14'ün işaretleri eksenlerden yaklaşık okunmuştur.
  const bazalACT = 110, ilkACT = 410, ilkDoz = 3;
  const doz = act => ilkDoz * (act - bazalACT) / (ilkACT - bazalACT);
  const okunanACT = p => p.mod === 'kalan' ? p.act : p.hedef;
  VIZ.kl04c_heparin = (el) => SEKIL.grafik(el, {
    baslik: 'Recta dosis de heparina–ACT y lectura del eje vertical',
    vb: [620, 320], vbDar: [380, 350],
    x: {min:0, max:500, ad:'ACT (s)', adimlar:[0,100,200,300,400,500]},
    y: {min:0, max:4, ad:'Heparina total (mg/kg)', adimlar:[0,1,2,3,4]},
    secenek:{id:'mod',ad:'Lectura',liste:[{d:'kalan',ad:'Efecto residual'},{d:'ek',ad:'Dosis extra'}]},
    param:[{id:'act',ad:'Último ACT medido',min:110,max:410,adim:10,deger:350,birim:'s'},
      {id:'hedef',ad:'ACT objetivo',min:420,max:480,adim:10,deger:480,birim:'s'}],
    egriler:[{f:x=>x>=bazalACT ? doz(x) : NaN, renk:'basic'}],
    ek:(S,p,X,Y)=>{
      const c=okunanACT(p), d=doz(c);
      let s=S.cizgi([ [X(c),Y(0)],[X(c),Y(d)],[X(0),Y(d)] ],{renk:'clin',kesik:true});
      if(p.mod==='ek') {
        s+=S.cizgi([ [X(ilkACT),Y(ilkDoz)],[X(c),Y(ilkDoz)] ],{renk:'muted',kesik:true})
          + S.ok([ [X(c),Y(ilkDoz)],[X(c),Y(d)] ],{renk:'clin',cift:true});
      }
      return s+S.t(X(c)+7,Y(d)+19,'C',{c:'b',renk:'clin'});
    },
    noktalar:p=>[{x:bazalACT,y:0,ad:'A'},{x:ilkACT,y:ilkDoz,ad:'B'},{x:okunanACT(p),y:doz(okunanACT(p)),renk:'clin'}],
    okuma:p=>{
      const c=okunanACT(p), mg=value=>value.toFixed(1).replace('.',',');
      return p.mod==='kalan'
        ? `A muestra el ACT basal y B, la medición tras la primera dosis. Si el último ACT es ${c} s, leyendo hacia la izquierda desde C se estima que la actividad residual de heparina es de unos <b>${mg(doz(c))} mg/kg</b>. [[K7 s. 850–851]]`
        : `Para un ACT objetivo de ${c} s, la dosis total sobre la recta es de unos ${mg(doz(c))} mg/kg. La diferencia vertical entre C y B corresponde a una dosis adicional de <b>${mg(doz(c)-ilkDoz)} mg/kg</b>. [[K7 s. 851]]`;
    }
  });

  /* ---------- 3) KPB kanülasyon resmi (SEKIL.cizim) ---------- */
  VIZ.kl04c_kanulasyon = (el) => SEKIL.cizim(el, {
    baslik: 'Puntos de canulación de la CEC y conexiones del circuito',
    giris: 'Dibujo esquemático. Toque los puntos numerados para examinar la colocación de las cánulas, las pinzas y los componentes del circuito de CEC. [[K7 s. 847–852]]',
    gorunumler: [{
      ad: 'Corazón y circuito de CEC',
      resim: '../img/klinik/04c-kpb-devre.webp',
      en: 1024, boy: 765,
      noktalar: [
        { x: 343, y: 260, ad: 'Cánula arterial de entrada (aorta ascendente)', metin: 'Suele colocarse primero en la aorta ascendente; la presión arterial sistólica se baja a 90–100 mmHg, no debe quedar ninguna burbuja de aire y el chorro puede causar una disección o dirigir la sangre hacia la arteria innominada. [[K7 s. 847]]' },
        { x: 282, y: 294, ad: 'Pinza aórtica transversal', metin: 'Se coloca en la aorta ascendente, proximal a la cánula arterial de entrada; en la insuficiencia aórtica grave pueden ser necesarios el pinzamiento urgente y la cardioplejía. [[K7 s. 848]][[K7 s. 852]]' },
        { x: 277, y: 332, ad: 'Catéter de cardioplejía anterógrada', metin: 'Administra cardioplejía a la circulación coronaria desde la raíz aórtica, proximal a la pinza aórtica. [[K7 s. 852]]' },
        { x: 268, y: 456, ad: 'Cánula venosa de dos etapas (AD + VCI)', metin: 'Se coloca por la orejuela auricular derecha; un orificio queda en la aurícula derecha y la punta, en la vena cava inferior (suele bastar en la cirugía de derivación coronaria y de la válvula aórtica). [[K7 s. 847–848]]' },
        { x: 205, y: 460, ad: 'Catéter de cardioplejía retrógrada', metin: 'Se avanza desde la aurícula derecha hasta el seno coronario para administrar cardioplejía retrógrada al miocardio. [[K7 s. 852]]' },
        { x: 912, y: 650, ad: 'Reservorio venoso', metin: 'Al iniciar la CEC, el nivel debe subir y el flujo debe aumentarse; si el nivel baja, se revisan el sitio de la cánula, la pinza, los acodamientos o el bloqueo por aire. [[K7 s. 848]]' },
        { x: 912, y: 474, ad: 'Bomba principal', metin: 'En el adulto, el flujo se aumenta gradualmente hasta 2–2,5 L/min/m² (50–60 mL/kg/min); en hipotermia profunda a 20°C pueden bastar 1,2 L/min/m². [[K7 s. 849]][[K7 s. 851]]' },
        { x: 912, y: 336, ad: 'Oxigenador de membrana / intercambiador de calor', metin: 'Durante la CEC puede administrarse isoflurano al 0,5–0,75% por el oxigenador; en el recalentamiento, la sangre de entrada no debe estar más de 2°C por encima de la temperatura central. [[K7 s. 854]]' },
        { x: 925, y: 188, ad: 'Filtro de la línea arterial', metin: 'La presión de la línea de entrada debe mantenerse <300 mmHg; >300 mmHg puede indicar filtro obstruido, obstrucción de la línea o disección aórtica. [[K7 s. 850]]' }
      ]
    }]
  });


  VIZ.kl04c_baslatma = (el) => SEKIL.sahne(el, {
    baslik: 'Drenaje venoso y equilibrio del reservorio', vb:[540,256], vbDar:[360,256], hareket:true,
    secenek:{id:'donus',ad:'Retorno venoso',liste:[{d:'acik',ad:'Libre'},{d:'dar',ad:'Restringido'}]},
    ciz(S,t,p) {
      const open = p.donus==='acik', x=S.w/2-30, pump=S.w-60;
      const phase = Math.min(t/5,1);
      const level = 137 + (open ? -36 : 35)*phase;
      const inlet = `M18 83 H${x-45} Q${x-27} 83 ${x-27} 100 V119`;
      const out = `M${x} 195 V210 Q${x} 220 ${x+12} 220 H${pump-27} Q${pump-14} 220 ${pump-14} 203 V165`;
      let s=tube(S,inlet,'basic',14)+tube(S,out,'clin',14)
        +tube(S,`M${pump+18} 152 H${S.w-10}`,'clin',14);
      s+=path(S,`M${x-42} 66 h84 v93 q0 14 -17 21 l-20 14 h-10 l-20 -14 q-17 -7 -17 -21 Z`,'paper','basic',3);
      // Alt koni boşalsa bile çizilen serbest yüzey gövde sınırları içinde kalır.
      const z=Math.min(level,156);
      s+=path(S,`M${x-39} ${z} q20 -3 39 0 t39 0 V158 q0 12 -16 19 l-20 14 h-6 l-20 -14 q-16 -7 -16 -19 Z`,'clin-soft','clin');
      s+=tube(S,`M${x-44} 83 h11 q9 0 9 10 v9`,'basic',9)
        +S.akis([ [x-24,104],[x-24,z] ],t,{renk:'basic',r:2,n:open?3:1,hiz:open?.4:.1});
      for(let k=0;k<4;k++) s+=path(S,`M${x+28} ${88+k*17} h10`,'none','basic',1);
      s+=S.akis([ [18,83],[x-48,83] ],t,{renk:'basic',n:open?5:2,hiz:open?.35:.09,r:3})
        +S.akis([ [x+10,220],[pump-28,220] ],t,{renk:'clin',n:4,hiz:.3,r:3});
      if(!open) s+=path(S,`M${x-69} 68 l8 11 7 -11 M${x-69} 97 l8 -11 7 11`,'none','warn',4);
      s+=S.daire(pump,158,31,{renk:'clin',dolgu:'paper',w:3})
        +path(S,`M${pump-16} 177 a24 24 0 1 1 38 -24`,'none','clin',5)
        +`<g transform="rotate(${t*75} ${pump} 158)">`
        +path(S,`M${pump-14} 158 h28`,'none','muted',9)
        +S.daire(pump-14,158,7,{renk:'clin'})+S.daire(pump+14,158,7,{renk:'clin'})+'</g>';
      return s+S.t(15,54,'Línea venosa',{c:'b'})+S.t(x,42,'Reservorio',mid)
        +S.t(pump,103,'Bomba',mid)+S.t(x,248,open?'El nivel sube ↑':'El nivel baja ↓',mid);
    },
    metin:p=>p.donus==='acik'?'Una vez confirmada la entrada arterial y abierta la pinza venosa, el reservorio se llena. Con un retorno suficiente, el flujo de la bomba se aumenta de forma gradual. [[K7 s. 848]]':'Si el retorno venoso es inferior al caudal de la bomba, el nivel baja. Se reduce la velocidad de la bomba y se revisan la posición de la cánula, la pinza, los acodamientos y el bloqueo por aire. [[K7 s. 848]]'
  });

  VIZ.kl04c_gaz = (el) => SEKIL.sahne(el, {
    baslik:'Gases sanguíneos y flujo sanguíneo cerebral a la temperatura del paciente', vb:[540,220], vbDar:[360,220], hareket:true,
    secenek:{id:'mod',ad:'Temperatura y método',liste:[{d:'baz',ad:'37°C'},{d:'alfa',ad:'25°C · α-stat'},{d:'ph',ad:'25°C · pH-stat'}]},
    ciz(S,t,p) {
      const cold=p.mod==='alfa', extra=p.mod==='ph', x=S.w/2, w=S.w;
      const h=cold?11:extra?23:17;
      const trunk=`M24 114 C${x-34} 114 ${x-18} 125 ${x+10} 111`;
      const upper=`M${x} 115 Q${x+31} 107 ${x+50} 82 T${w-20} 65`;
      const lower=`M${x} 115 Q${x+28} 111 ${x+58} 131 T${w-20} 150`;
      let s=tube(S,upper,'clin',h*.78)+tube(S,lower,'clin',h*.85)+tube(S,trunk,'clin',h);
      for(const y of [65,150]) {
        const pts=[ [x,115],[x+25,y===65?102:118],[x+55,y===65?78:130],[w-65,y===65?65:148],[w-21,y] ];
        s+=S.akis(pts,t,{n:cold?3:extra?8:5,r:2.8,renk:'clin',hiz:cold?.13:extra?.33:.2});
      }
      s+=S.akis([ [24,114],[x-45,117],[x,115] ],t,{n:cold?3:extra?7:4,renk:'clin',r:3,hiz:cold?.14:extra?.34:.22});
      // Liflerin içinden gaz, çevresinden kan geçer. Kılıf ve iki gaz kolektörü kesitte görünür.
      const bx=26,bw=S.dar?80:106;
      s+=tube(S,`M${bx+bw/2} 56 V80`,'basic',10)
        +path(S,`M${bx} 89 Q${bx} 77 ${bx+13} 77 H${bx+bw-13} Q${bx+bw} 77 ${bx+bw} 89 V139 Q${bx+bw} 151 ${bx+bw-14} 151 H${bx+14} Q${bx} 151 ${bx} 139 Z`,'clin-soft','clin')
        +path(S,`M${bx+3} 90 h${bw-6} M${bx+3} 137 h${bw-6}`,'none','basic');
      for(let k=1;k<=7;k++) {
        const fx=bx+k*bw/8;
        s+=tube(S,`M${fx} 91 v45`,'basic',4);
      }
      if(extra) s+=S.akis([ [bx+bw/2,57],[bx+bw/2,134] ],t,{renk:'basic',n:4,r:3,hiz:.28});
      s+=S.t(bx+bw/2,172,'Oxigenador',{a:'middle',c:'k'});
      return s+S.t(14,36,extra?'Gas + CO₂':'Entrada de gas',{c:'b'})+S.t(w-16,37,'Circulación cerebral',{a:'end',c:'b'})
        +S.t(x,196,`PaCO₂ ${cold?'≈23':'40'} mmHg   ·   pH ${cold?'7,60':'7,40'}`,mid);
    },
    metin:p=>p.mod==='baz'?'En el ejemplo inicial, la temperatura del paciente es de 37°C, la PaCO₂ de 40 mmHg y el pH de 7,40. [[K7 s. 853]]':p.mod==='alfa'?'A 25°C, con el contenido total de CO₂ sin cambios, la PaCO₂ baja a unos 23 mmHg. El flujo cerebral sigue la disminución de la demanda metabólica y la autorregulación parece conservada. [[K7 s. 852–854]]':'A 25°C puede añadirse CO₂ para mantener los objetivos corregidos por temperatura. El flujo cerebral supera el necesario para cubrir la demanda de oxígeno y puede lograr un enfriamiento más uniforme del cerebro antes de la parada. [[K7 s. 853]]'
  });

  VIZ.kl04c_koruma = (el) => SEKIL.cizim(el,{
    baslik:'Evaluación del ateroma con ecografía epiaórtica',
    giris:'En el corte longitudinal de la aorta ascendente, examine la posición de la sonda y la relación del ateroma con la luz. [[K7 s. 855]]',
    gorunumler:[{ad:'Corte longitudinal',resim:'../img/klinik/04c-epiaortik.webp',en:1024,boy:683,noktalar:[
      {x:666,y:345,ad:'Sonda epiaórtica',metin:'La ecocardiografía epiaórtica es el método más sensible y específico para identificar a los pacientes de alto riesgo por ateroma aórtico en la derivación coronaria. [[K7 s. 855]]'},
      {x:340,y:312,ad:'Placa de ateroma',metin:'Reducir la manipulación de la aorta y el número de pinzamientos puede disminuir el riesgo de embolia ateromatosa. [[K7 s. 855]]'},
      {x:575,y:480,ad:'Pared aórtica asc.',metin:'Limitar el número de conexiones de injertos en la superficie aórtica y usar una anastomosis proximal sin sutura puede ayudar a reducir las embolias. [[K7 s. 855]]'}
    ]}]
  });

  VIZ.kl04c_ayrilma = (el) => SEKIL.sahne(el,{
    baslik:'Retorno venoso pulmonar durante la insuflación pulmonar',vb:[540,270],vbDar:[360,270],hareket:true,
    secenek:{id:'akc',ad:'Pulmón',liste:[{d:'once',ad:'Antes de insuflar'},{d:'sonra',ad:'Al insuflar'}]},
    ciz(S,t,p) {
      const inflated=p.akc==='sonra', x=S.w/2-165;
      const lungScale=inflated?1.06:.88;
      let s=`<g transform="translate(${x} 0)">`;
      s+=`<g transform="translate(126 116) scale(${lungScale}) translate(-126 -116)">`
        +path(S,'M107 40 C93 38 61 62 43 97 C28 127 19 176 25 205 Q65 197 107 203 C124 195 129 171 118 146 Q104 128 119 113 C135 91 127 46 107 40Z','basic-soft','basic',2.8)
        +path(S,'M37 167 Q72 149 112 88','none','basic',1.4)
        +tube(S,'M139 60 Q141 88 105 107 L77 139','basic',10)
        +tube(S,'M106 107 Q103 89 92 76','basic',6)
        +tube(S,'M92 125 Q79 129 61 127','basic',6)+'</g>';
      const vessel='M64 168 Q88 155 108 146 Q139 134 157 123 Q174 112 210 113';
      s+=tube(S,vessel,'clin',inflated?11:17)+tube(S,'M77 91 Q94 119 122 137','clin',8);
      s+=path(S,'M207 78 Q227 62 246 77 Q264 90 259 111 Q257 122 252 128 C286 128 292 149 284 175 Q274 214 246 235 Q216 210 202 181 Q188 155 211 131 Q193 117 194 102 Q193 89 207 78Z','clin-soft','clin',3)
        +path(S,'M209 132 Q219 139 227 149 L229 134 M250 129 Q245 144 238 148','none','clin',3)
        +path(S,'M260 146 Q281 161 249 214 Q221 188 213 165','none','clin',2);
      s+=S.akis([ [72,164],[111,145],[155,124],[180,115],[214,113] ],t,{n:inflated?6:2,hiz:inflated?.29:.09,r:3,renk:'clin'});
      for(let i=0;i<(inflated?2:6);i++){
        const bx=i<3?212+i*11:225+(i-3)*11, by=i<3?95+(i%2)*7:161+(i%2)*9;
        s+=S.daire(bx,by+Math.sin(t+i)*2,4,{dolgu:'paper',renk:'basic'});
      }
      return s+S.t(64,24,'Pulmón',mid)+S.t(247,48,'Aurícula izquierda',mid)
        +S.t(152,198,['Vena','pulmonar'],{a:'middle',c:'k'})+S.t(247,259,'Ventrículo izquierdo',mid)+'</g>';
    },
    metin:p=>p.akc==='once'?'Al retirar la pinza aórtica puede quedar aire en la aurícula y el ventrículo izquierdos. La ETE muestra el aire residual. [[K7 s. 855–856]]':'La insuflación de los pulmones comprime los vasos pulmonares. La sangre que vuelve al corazón izquierdo facilita la expulsión del aire. La primera insuflación se hace observando el campo quirúrgico; la distensión excesiva puede afectar al injerto de la arteria mamaria interna. [[K7 s. 856]]'
  });
})();
