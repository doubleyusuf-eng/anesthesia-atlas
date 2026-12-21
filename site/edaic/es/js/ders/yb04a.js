(function () {
  'use strict';
  const VIZ = window.VIZ;
  const renk = ad => SEKIL.renk(ad);
  function yol(d, dolgu='none', kenar='ink', w=2) {
    return '<path d="'+d+'" fill="'+(dolgu==='none'?'none':renk(dolgu))+'" stroke="'+(kenar==='none'?'none':renk(kenar))+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  const grup = (transform, ic) => '<g transform="'+transform+'">'+ic+'</g>';
  const etiket = (S,x,y,ad,r='ink') => S.t(x,y,ad,{a:'middle',c:'b',renk:r});
  function akim(S,t,noktalar,ton='basic',n=3) {
    return S.ok(noktalar,{renk:ton,w:2}) + S.akis(noktalar,t,{renk:ton,n,r:3.4,hiz:.27});
  }
  function eritrosit(x,y,aci=0) {
    return grup('translate('+x+' '+y+') rotate('+aci+')',
      yol('M-11 0C-11 -7 6 -9 11 -3C17 5 2 10 -7 6Q-11 4 -11 0Z','crit-soft','crit',1.6)+
      yol('M-6 1Q0 -4 7 -1Q2 4 -6 1Z','crit','none'));
  }
  const dizi = (n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
  const soluk = t => (1-Math.cos(2*t))/2;
  const saydam = (a,s)=>'<g opacity="'+a+'">'+s+'</g>';
  function hucreler(S,t,rota,n,hiz) {
    return dizi(n,j=>{
      const [x,y]=S.boyunca(rota,(t*hiz+j/n)%1);
      return grup('translate('+x+' '+y+') scale(.68)',eritrosit(0,0,10*Math.sin(x)));
    });
  }
  function secim(el,id,adlar,ciz,metin,baslik,hareket=true) {
    return SEKIL.sahne(el,{vb:[460,238],vbDar:[360,238],baslik,hareket,
      secenek:{id:'kip',ad:baslik,liste:adlar.map((ad,i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>grup('translate('+((S.w-360)/2)+' 0)',ciz(S,t,+p.kip)),
      metin:p=>metin ? metin(+p.kip) : YB04A_DALLAR[id][+p.kip][4],
    });
  }

  // Distal hava yolu ve ona dıştan komşu kapiller, aynı kesitte.
  const kese = 'M143 34V55C143 71 116 67 101 88C84 112 96 140 121 150C137 158 151 155 162 150C177 158 199 154 209 142C231 138 241 119 236 102C231 78 207 72 184 65Q165 60 166 45V34';
  function alveol(S,t,{sivi=0,basik=1,skar=false,protein=false,yogunluk=5}={}) {
    let ic = yol(kese,'paper',skar?'warn':'basic',skar?7:3);
    // Komşu hava boşlukları ile ortak septalar.
    ic+=yol('M103 89Q119 76 132 86M113 82Q112 102 98 108M183 71Q173 88 191 94M213 80Q197 93 207 106M233 100Q217 98 213 114','none','basic',2);
    ic+=yol('M144 42Q149 50 143 61M165 44Q160 54 168 61','none','basic',1.5);
    if (sivi) {
      const y = 146-46*sivi+2*Math.sin(3*t);
      ic += '<g clip-path="url(#yb04a-kese-'+S.id+')">'+yol('M83 '+y+'Q119 '+(y-7)+' 157 '+y+'T243 '+y+'V166H83Z','accent-soft','accent')+'</g>';
    }
    if(protein) ic+=dizi(10,j=>grup('translate('+(115+j*10)+' '+(134+5*Math.sin(j*9+t))+') rotate('+j*30+')',
      yol('M-4 0Q-5 -4 -1 -3Q4 -5 4 0T0 2Q-4 4 -4 0Z','warn','none')));
    if(S.id!=='su' && sivi && basik>.7) ic+=etiket(S,158,92,protein?'Exudado':'Edema','accent');
    // Alveol epitelinin ince iç konturu ve yassı hücre çekirdekleri.
    ic+=yol('M100 118Q102 140 127 148Q146 154 161 145Q183 153 201 140M211 136Q229 129 231 112','none',skar?'warn':'basic',1);
    for(const [x,y,r] of [ [110,141,32],[169,152,5],[221,133,-31] ])
      ic+=grup('translate('+x+' '+y+') rotate('+r+')',yol('M-6 0Q-1 -4 6 0Q0 3 -6 0Z','basic','none'));
    if (skar) {
      ic+=dizi(6,j=>yol('M108 '+(114+j*4)+'q15 -9 32 1t40 0t39 -4','none','warn',1.7));
    }
    let s = '<defs><clipPath id="yb04a-kese-'+S.id+'"><path d="'+kese+'Z"/></clipPath></defs>'+
      grup('translate(0 '+(150*(1-basik))+') scale(1 '+basik+')',ic);
    // Kesit boyunca interstisyumun üst sınırı alveol epiteli, alt sınırı endoteldir.
    s=yol('M96 123C101 151 134 165 161 151Q191 162 210 142Q227 141 236 118L251 157C210 187 154 188 116 171Q97 164 83 150Z','chip','none')+s;
    s += yol('M48 124C70 137 81 161 116 171C161 186 214 181 248 161Q275 144 310 142L313 166C277 170 269 184 244 194C194 218 133 209 96 194C64 181 48 154 36 147Z','clin-soft','clin',2.6);
    s+=yol('M53 131Q85 167 118 176Q182 198 247 166Q276 150 308 147','none','clin',1);
    const rota=[ [48,138],[82,171],[117,186],[155,194],[199,194],[238,181],[272,163],[307,154] ];
    for (let i=0;i<yogunluk;i++) {
      const [x,y]=S.boyunca(rota,(t*.065+i/yogunluk+.07)%1);
      s+=eritrosit(x,y,x<105?27:x>218?-19:1);
    }
    s+=etiket(S,47,109,'Sangre','clin')+etiket(S,294,105,'Alvéolo','basic')+
      S.cizgi([ [261,101],[242,101],[224,150-59*basik] ],{renk:'basic'});
    if (protein) s+=akim(S,t,[ [194,186],[192,168],[190,155],[186,132] ],'warn',3);
    return s;
  }
  // Örüntüler yön gösterir. Ara noktalar ölçüm veya hasta tahmini değildir.
  const oruntu = [
    {ad:'Hipoxémica', renk:'basic', y:u=>40-10*u*u},
    {ad:'Mixto', renk:'warn', y:u=>40+44*u*u},
    {ad:'Ventilatorio puro', renk:'clin', y:u=>40+70*u},
  ];
  VIZ.yb04a_gaz = el => SEKIL.grafik(el,{
    vb:[540,300],vbDar:[360,272],baslik:'Patrones de gasometría arterial con aire ambiente',
    x:{min:0,max:100,ad:'PaO₂ (mmHg) →',adimlar:[]},
    y:{min:20,max:120,ad:'PaCO₂ (mmHg) →',adimlar:[]},
    secenek:{id:'tip',ad:'Patrón de insuficiencia',liste:oruntu.map((o,i)=>({ad:o.ad,d:String(i)}))},
    ek:(S,p,X,Y)=>{
      const sec=+p.tip;
      const bant=sec===2?yol('M'+X(0)+' '+Y(80)+'H'+X(100)+'V'+Y(75)+'H'+X(0)+'Z','clin-soft','none')+
        etiket(S,X(77),Y(85),'75–80 mmHg','clin'):'';
      return bant+[0,1,2].filter(i=>i!==sec).concat(sec).map(i=>{
        const o=oruntu[i];
        const pts=Array.from({length:49},(_,k)=>[X(96-75*k/48),Y(o.y(k/48))]);
        return S.cizgi(pts,{renk:i===sec?o.renk:'muted',kesik:i!==sec,soluk:false,w:i===sec?3.6:1.6})+
          (i===sec?S.ok(pts.slice(-5),{renk:o.renk,w:3.6}):'');
      }).join('')+S.daire(X(96),Y(40),4,{dolgu:'ink',renk:'paper'});
    },
    okuma:p=>[
      YB04A_DALLAR.gaz[0][4],
      'En el patrón mixto, la PaO₂ desciende mientras la PaCO₂ empieza a subir. [[K7 s. 2459–2460]]',
      YB04A_DALLAR.gaz[1][4],
    ][+p.tip]+' La flecha muestra de forma esquemática el sentido del cambio de las presiones de los gases con aire ambiente. [[K7 s. 2460]]',
  });

  VIZ.yb04a_odem = el => secim(el,'odem',['Hidrostático','Permeabilidad','Medición tardía'],(S,t,i)=>{
    S.id='odem';
    let s=alveol(S,t,{sivi:i===2?.94:.84+.31*((t*.22)%1),protein:i===1});
    if(i!==2) s+=akim(S,t,[ [143,192],[143,171],[144,144],[143,122] ],'accent');
    if(i===1) s+=etiket(S,286,131,'Albúmina','warn');
    return s+etiket(S,180,23,['Presión capilar ↑','Fuga de agua y albúmina','La presión puede normalizarse'][i])+
      etiket(S,180,229,['Líquido pobre en proteínas','Líquido rico en proteínas','Persiste el edema alveolar'][i]);
  },null,'Paso de líquido del capilar al alvéolo');

  VIZ.yb04a_ards = el => secim(el,'ards',['Daño de la barrera','Colapso','Fibrosis'],(S,t,i)=>{
    S.id='ards';
    return (i?yol(i===1?'M143 34V111M166 34V111':'M143 34V63M166 34V63','none','basic',3):'')+alveol(S,t,{sivi:i===2?0:1,basik:[1,.35+.03*soluk(t),.76][i],skar:i===2,protein:i===0})+
      etiket(S,180,23,['Fase exudativa','El espacio aéreo se reduce','Posible fase fibrótica'][i])+
      etiket(S,180,229,['El líquido con proteínas pasa al alvéolo','Pérdida de surfactante y shunt','La pared se engrosa y puede quedar una cicatriz'][i]);
  },null,'Estructura del alvéolo en el SDRA');

  VIZ.yb04a_su = el => secim(el,'su',['Sin aspiración','Agua dulce','Agua de mar'],(S,t,i)=>{
    S.id='su';
    const k=(t*.16)%1;
    let s=alveol(S,t,{yogunluk:[5,3,8][i],sivi:i===0?0:i===1?1.25-.95*k:.57+.68*k});
    const suYolu=[ [158,131],[158,157],[158,190] ];
    if(i) {
      s+=akim(S,t,i===1?suYolu:suYolu.reverse(),'accent',3);
      s+=etiket(S,158,89,'H₂O','accent');
    } else s+=yol('M144 53L165 42M144 42L165 53','none','crit',4);
    return s+etiket(S,180,23,['Asfixia sin aspiración','Líquido alveolar hipotónico','Líquido alveolar hipertónico'][i])+
      etiket(S,180,229,['No entra agua en el alvéolo','Movimiento neto de agua hacia la sangre','Movimiento neto de agua hacia el alvéolo'][i]);
  },null,'Agua entre el alvéolo y el capilar');

  // Önden akciğerler, proksimal hava yolu ve dallanan bronşlar.
  function toraks(S,kip) {
    const sol='M159 65C153 49 139 54 122 71C91 104 78 153 78 191Q79 199 88 198C116 192 139 190 154 173C166 153 160 124 165 107Z';
    const sag='M197 67C201 53 214 54 228 71C257 102 276 152 281 189Q282 199 273 198C239 193 223 185 211 172Q206 161 211 148C224 127 198 130 194 115Z';
    let s=yol(sol,'basic-soft','basic')+yol(sag,'basic-soft','basic');
    for(const d of ['M178 48V99Q176 109 148 126L127 144','M179 99Q183 112 212 122L242 149','M146 128L144 154L128 178','M143 157L153 168','M128 143L106 149','M123 145L108 170','M209 121L222 152L241 177','M222 151L218 167','M235 143L254 147']){
      const w=d.includes('99')?10:5;
      s+=yol(d,'none','basic',w)+yol(d,'none','paper',w*.48);
    }
    for(let i=0;i<6;i++) s+=yol('M173 '+(56+i*7)+'q5 3 10 0','none','basic',1.6);
    s+=yol('M165 29Q169 24 173 37L177 43L184 30Q190 23 191 30L187 48Q180 54 171 48Z',kip==='ust'?'crit-soft':'clin-soft',kip==='ust'?'crit':'clin');
    for(const d of ['M109 149l-9 -14m12 11l4 -17m12 14l-3 -20m18 7l-9 -24m5 15l9 -21m-33 59l-17 11m24 -7l2 18','M215 125l9 -24m-4 14l14 -5m2 32l8 -19m-3 23l14 -8m-25 23l20 2m-6 12l16 6'])
      s+=yol(d,'none','basic',2.3);
    s+=yol('M82 151Q111 151 135 164M94 116L153 174M251 110Q232 146 226 182','none','basic',1);
    return s;
  }
  VIZ.yb04a_ani = el => secim(el,'ani',['Glotis cerrada','Evento neurológico','Corazón izquierdo'],(S,t,i)=>{
    let s=toraks(S,i===0?'ust':'');
    const e=soluk(t);
    s+=yol('M67 '+(202+8*e)+'Q117 '+(169+24*e)+' 164 198M204 198Q242 '+(177+21*e)+' 294 '+(202+8*e),'none','clin',4);
    for(const x of [101,139,234,258]) s+=saydam(.3+.6*e,grup('translate('+x+' 179)',yol('M0 -13Q-14 3 0 6Q14 3 0 -13','accent','none')));
    if (i===0) {
      s+=yol('M171 40L178 45L186 40','none','crit',5);
      s+=akim(S,t,[ [105,130],[84,143],[64,159] ])+akim(S,t,[ [252,130],[273,145],[293,159] ]);
    } else if(i===1) {
      s+=yol('M70 52C57 48 58 36 65 30C63 18 76 14 84 17C90 8 102 11 106 16C119 13 127 26 124 35Q127 50 111 52L111 64L101 60L96 51Z','warn-soft','warn')+
        yol('M67 33q10 -13 17 -3m0 13q-4 -12 8 -17m5 -7q15 -4 15 7m-13 9q12 6 20 -2','none','warn')+
        akim(S,t,[ [109,58],[110,75],[127,99] ],'warn');
    } else {
      s+=yol('M177 139Q154 123 156 153Q157 177 204 193Q222 151 201 136Q188 128 177 139Z','clin-soft','clin')+
        yol('M182 151Q200 142 202 156L201 181Q184 168 182 151ZM162 147Q173 139 176 152L185 171Q163 164 162 147Z','paper','clin')+
        akim(S,t,[ [183,146],[159,137],[140,131],[116,126] ],'crit')+
        akim(S,t,[ [188,146],[209,139],[236,129] ],'crit');
    }
    return s+etiket(S,180,228,['Presión intersticial ↓','Descarga simpática ↑','Presión venosa pulmonar ↑'][i]);
  },null,'Evento que inicia el edema súbito');

  VIZ.yb04a_duman = el => secim(el,'duman',['Vía aérea superior','Vía aérea inferior','Respuesta tardía'],(S,t,i)=>{
    let s=toraks(S,i===0?'ust':'');
    // Büyütülmüş lümen kesiti. Ödem içe doğru ilerler.
    if(i<2) {
      const k=1-.72*soluk(t);
      s+=S.cizgi([ [i?228:185,i?140:39],[267,59] ],{renk:'muted',kesik:true})+
        grup('translate(302 61)',yol('M-37 1C-40 -48 36 -51 38 0C40 49 -37 53 -37 1Z','crit-soft','crit',3)+
          grup('scale('+k+')',yol('M-25 0Q-24 -16 -12 -18Q0 -32 12 -19Q28 -16 24 0Q25 19 10 20Q-6 29 -16 17Q-28 12 -25 0Z','paper','crit')+
          (i?yol('M-17 -15l9 17l-12 7M20 10l-14 -1l7 8','ink','ink'):'')));
      s+=etiket(S,303,119,i?'Bronquio':'Supraglótico');
    }
    if(i===0) s+=yol('M170 32Q177 34 178 46Q170 46 170 32ZM187 32Q181 33 180 46Q188 43 187 32Z','crit','crit');
    if(i===1) {
      for(const [x,y] of [ [130,142],[127,146],[142,151],[223,153],[236,147],[213,127] ])
        s+=yol('M'+x+' '+y+'l-4 -3l1 -4l6 2Z','ink','ink',1);
      s+=akim(S,t,[ [179,59],[179,99],[163,115],[133,138] ],'muted');
    }
    if(i===2) for(const [x,y] of [ [111,167],[135,159],[243,168],[253,157] ])
      s+=grup('translate('+x+' '+y+') scale('+(.55+.55*soluk(t))+')',yol('M-10 0Q-16 -8 -7 -10Q-1 -15 4 -9Q14 -12 15 -4Q21 4 11 7Q5 15 -2 8Q-12 12 -10 0Z','warn-soft','warn'));
    if(i===0) s+=akim(S,t,[ [133,30],[153,33],[168,38] ],'crit');
    return s+etiket(S,180,228,['Edema supraglótico · 12–18 h','Hipoxemia · 24–48 horas','SDRA · 2–3 días'][i]);
  },null,'Distribución del daño en la inhalación de humo');

  function asinüs(S,t,x,y,genis,ton) {
    const soluk=(1-Math.cos(t*2))/2, k=1+genis*soluk;
    const d='M-7 -37V-23Q-22 -35 -32 -22Q-43 -21 -41 -6Q-51 5 -40 16Q-41 30 -26 31Q-19 47 -4 41Q9 52 20 38Q37 41 40 25Q55 20 46 5Q54 -8 42 -16Q42 -29 28 -28Q21 -38 8 -24V-37';
    return grup('translate('+x+' '+y+') scale('+k+')',yol(d,ton+'-soft',ton,2.8)+
      dizi(7,j=>grup('rotate('+(60+j*40)+')',yol('M-12 -31Q-3 -39 10 -31M-11 -29L-8 -19','none',ton,1.3)))+
      yol('M-29 -8q7 5 6 13m-6 15q9 -5 15 0m23 8q-4 -8 2 -13m26 -3q-9 0 -11 -6','none',ton,1.8));
  }
  VIZ.yb04a_ventilator = el => secim(el,'ventilator',['6 mL/kg','12 mL/kg'],(S,t,i)=>{
    const ton=i?'crit':'basic';
    const inspirasyon=Math.sin(t*2)>=0;
    return yol('M20 105H82Q95 105 95 118V179H11V115Q11 105 20 105ZM21 179V190H84V179','chip','muted')+
      yol('M28 190V196M76 190V196','none','ink',6)+
      yol('M51 126V81Q51 61 74 61H192Q213 61 213 80V109','none','muted',12)+
      yol('M51 126V81Q51 61 74 61H192Q213 61 213 80V109','none','paper',7)+
      yol('M30 119Q26 119 26 126V160Q26 168 33 168H71Q77 168 77 160V126Q77 119 70 119Z','clin-soft','clin')+
      yol('M32 151h8l5 -11h10l5 11h11','none','clin')+
      dizi(11,j=>yol('M'+(74+j*11)+' 54v14','none','muted',1.2))+
      yol('M206 86V112H220V86','paper',ton)+
      saydam(.45,asinüs(S,0,213,142,0,'muted'))+
      asinüs(S,t,213,142,i?.49:.19,ton)+
      S.ok([ [287,149],[301+soluk(t)*(i?42:14),149] ],{renk:ton,w:3})+
      etiket(S,307,102,'Distensión',ton)+
      etiket(S,109,95,inspirasyon?'Inspiración':'Espiración')+
      akim(S,t,inspirasyon?[ [76,61],[132,61],[190,61] ]:[ [190,61],[132,61],[76,61] ],'basic')+
      etiket(S,180,23,i?'VT 12 ml/kg':'VT 6 ml/kg')+
      etiket(S,180,228,i?'Mayor distensión inspiratoria':'Presión meseta &lt;30 cmH₂O');
  },i=>i?'La mortalidad fue mayor en el grupo de 12 ml/kg. La expansión es esquemática. [[K7 s. 2465]]':'En el estudio, con 6 ml/kg la presión meseta se mantuvo por debajo de 30 cmH₂O. La expansión es esquemática. [[K7 s. 2465]]','Volumen corriente y distensión en el SDRA');

  VIZ.yb04a_gazlar = el => secim(el,'gazlar',['Monóxido de carbono','Cianuro'],(S,t,i)=>{
    let s=yol('M20 75Q62 65 108 75T173 73V160Q128 168 88 159T20 163Z','clin-soft','clin')+
      grup('translate(88 115) rotate(-14) scale(3.6)',eritrosit(0,0))+
      yol('M204 55Q253 39 291 55Q333 67 339 113Q346 167 307 184Q256 205 212 171Q176 135 188 91Z','basic-soft','basic')+
      yol('M210 119Q206 94 227 88Q246 81 263 95Q273 102 288 98Q310 92 316 114Q325 140 297 145Q271 154 246 145Q219 141 210 119Z','warn-soft','warn')+
      yol('M218 110Q227 94 232 105L237 127Q244 136 246 122L245 107Q250 100 255 114L260 133Q267 142 268 127L268 114Q273 105 278 120L282 131Q289 140 289 126L288 114Q294 103 300 120','none','warn',3);
    // Hücreye oksijen sunumu ile mitokondride kullanım ayrı basamaklar.
    s+=yol('M22 81Q80 73 113 81T173 79M21 155Q75 148 108 155T173 153','none','clin',1);
    s+=dizi(4,j=>grup('translate('+(79+j%2*16)+' '+(109+14*Math.floor(j/2))+') rotate('+90*j+')',
      yol('M-7 0Q-10 -8 0 -6Q9 -7 7 1Q6 8 0 6Q-8 6 -7 0Z',i?'basic':'crit-soft',i?'basic':'crit',1.4)));
    s+=akim(S,t,[ [122,115],[155,115],[i?207:165,115] ],'basic',i?5:1)+
      etiket(S,147,101,'O₂','basic')+etiket(S,270,172,i?'ATP ↓':'','warn');
    const stop=i?270:174;
    s+=yol('M'+(stop-6)+' 109l12 13m0 -13l-12 13','none','crit',3);
    const x=i?266:88;
    s+=akim(S,t,[ [x,37],[x,63],[x,i?109:98] ],'crit');
    return s+etiket(S,x,25,i?'Cianuro':'CO','crit')+etiket(S,91,187,'Eritrocito')+
      etiket(S,266,207,'Mitocondria')+etiket(S,180,233,i?'Inhibición del citocromo':'Hemoglobina · transporte de O₂ ↓');
  },null,'Dianas celulares de los gases tóxicos');

  VIZ.yb04a_co = el => SEKIL.grafik(el,{
    baslik:'Eliminación de la COHb',vb:[540,300],vbDar:[360,270],
    x:{min:0,max:300,ad:'Tiempo (min)',adimlar:[0,72,300]},
    y:{min:0,max:100,ad:'COHb inicial (%)',adimlar:[0,50,100]},
    secenek:{id:'gaz',ad:'Gas inspirado',liste:[{d:'hava',ad:'Aire ambiente'},{d:'oxígeno',ad:'Oxígeno al 100%'}]},
    egriler:[{f:(x,p)=>100*2**(-x/(p.gaz==='hava'?72:300)),renk:'muted',kesik:true,w:2},
      {f:(x,p)=>100*2**(-x/(p.gaz==='hava'?300:72)),renk:'clin',w:3.5}],
    yatay:()=>[{y:50}],noktalar:p=>[{x:p.gaz==='hava'?300:72,y:50}],
    okuma:p=>YB04A_DALLAR.co[p.gaz==='hava'?0:1][4]+' La línea discontinua muestra el otro gas. [[K7 s. 2470]] La curva se calcula a partir de la semivida indicada y se escala según la COHb inicial. [[K7 s. 2470]]',
  });

  // Orta ventrikül düzeyinde kısa eksen: önde sağ ventrikül hilali,
  // merkezde sol ventrikül boşluğu. Duvar renkleri bölgesel dağılımı gösterir.
  VIZ.yb04a_kalp = el => secim(el,'kalp',['Anterior / septal','Lateral','Derecha / inferior'],(S,t,i)=>{
    const sv='M151 64C174 37 222 40 246 65C280 99 276 145 245 169C216 191 173 182 151 158C129 133 128 93 151 64Z';
    const rv='M149 158C111 150 87 123 88 98C91 58 126 31 170 35Q191 36 202 45C165 42 143 63 138 88C130 118 137 141 149 158Z';
    const alan=[
      'M151 158C129 131 128 93 151 64Q169 43 201 44L198 84C174 83 157 105 171 132Z',
      'M240 61C274 83 281 137 248 168L224 140C243 126 241 101 223 90Z',
      'M151 158Q196 208 248 167L224 140Q198 157 171 132Z',
    ];
    let s=yol(sv,'clin-soft','clin')+yol(rv,i===2?'warn-soft':'clin-soft',i===2?'warn':'clin')+
      yol(alan[i],'warn-soft','warn',2.6)+
      yol('M176 93C190 75 217 78 229 98C244 125 222 149 199 148C174 145 161 116 176 93Z','paper','clin')+
      yol('M107 93Q116 57 154 51Q124 77 123 119Q110 112 107 93Z','paper','clin');
    const dallar=[
      [ [201,43],[179,49],[157,63],[143,90],[142,121] ],
      [ [225,49],[246,62],[261,83],[268,108],[262,144] ],
      [ [91,95],[99,126],[124,148],[160,165],[198,177],[228,173] ]
    ];
    s+=yol('M180 101q12 7 2 18q-12 1 -10 -7M226 121q-15 -5 -14 9q4 11 12 4','clin-soft','clin',1.5);
    dallar.forEach((r,j)=>{
      s+=S.cizgi(r,{renk:j===i?'warn':'clin',w:5})+S.akis(r,t,{renk:'paper',n:3,hiz:.28,r:1.6});
    });
    s+=saydam(.15+.42*soluk(t),yol(alan[i],'warn','none'));
    return s+etiket(S,180,21,'Anterior')+etiket(S,312,77,['LAD','Cx','RCA'][i],'warn')+etiket(S,183,203,'Inferior / posterior')+
      etiket(S,202,121,'VI')+etiket(S,54,104,'VD')+S.cizgi([ [78,99],[111,94] ],{renk:'muted'})+
      etiket(S,180,231,['Pared anterior y septo','Pared lateral','Ventrículo derecho y pared inferior'][i]);
  },i=>YB04A_DALLAR.kalp[i][4]+' El dibujo es un corte en eje corto a nivel del ventrículo medio. [[K7 s. 2472]]','Territorios de la circulación coronaria');

  VIZ.yb04a_tip = el => secim(el,'tip',['Rotura de la placa','Desequilibrio aporte–demanda'],(S,t,i)=>{
    let s=yol('M21 68Q103 61 170 70T337 69V153Q260 160 177 150T21 154Z','clin-soft','clin',3)+
      yol('M22 79Q108 72 172 81T337 80M21 142Q94 138 175 141T336 142','none','clin',1.4)+
      yol('M59 142Q91 141 117 121Q141 95 163 111Q187 126 202 134Q218 141 240 143Q152 138 59 142Z','warn-soft','warn',2.3);
    s+=yol('M101 137Q124 124 143 114Q161 111 190 134Q146 130 101 137Z','warn','none');
    s+=hucreler(S,t,i?[ [32,120],[85,115],[135,92],[193,103],[260,120],[321,114] ]:[ [32,120],[78,117],[111,102] ],i?6:3,.19);
    if(!i) {
      s+=yol('M136 115l6 -8l6 10l7 -6','none','crit',3)+
        yol('M127 114Q118 107 125 101Q120 94 131 91Q125 83 136 81Q141 74 150 81Q163 77 165 88Q173 95 166 102Q172 113 160 116L149 112L141 118Z','crit-soft','crit',2.8);
    }
    if(!i) s+=dizi(8,j=>grup('translate('+(131+j*4)+' '+(98+9*Math.sin(5*j))+') scale(.42)',eritrosit(0,0,j*30)));
    s+=dizi(5,j=>grup('translate('+(206+j*25)+' 171) scale('+(1-.09*soluk(t))+' 1)',
      yol('M-14 0Q-4 -10 13 -3Q5 6 -14 0Z','crit-soft','crit',1.3)));
    s+=akim(S,t,i?[ [34,105],[96,103],[137,94],[179,96],[239,106],[318,104] ]:[ [34,105],[85,104],[117,99] ],'basic',i?3:2);
    return s+etiket(S,180,35,i?'Tipo 2 · el aporte puede disminuir':'Tipo 1 · trombo')+
      etiket(S,180,197,i?'Aporte de O₂ &lt; demanda':'Trombosis sobre la placa · isquemia distal');
  },null,'Dos mecanismos de isquemia en un vaso coronario');

  VIZ.yb04a_bobrek = el => secim(el,'bobrek',['Prerrenal','Posrenal'],(S,t,i)=>{
    let s=yol('M172 39C141 12 94 37 83 79C64 136 84 180 121 181C153 185 168 159 159 141C154 127 158 116 175 107C191 99 196 64 172 39Z','clin-soft','clin',3)+
      yol('M159 48C127 35 108 52 97 83C80 130 97 166 120 166Q145 169 148 148Q129 115 155 99Q181 84 172 62Z','paper','clin',1.6);
    for(const d of ['M119 58Q131 48 146 53L145 84Z','M101 82Q105 67 112 64L138 92Z','M93 112Q92 98 98 89L132 103Z','M99 141Q93 131 94 120L131 116Z','M121 159Q109 157 102 149L136 127Z'])
      s+=yol(d,'clin-soft','clin',1.3);
    s+=yol('M146 81Q151 98 161 105Q178 114 175 136L177 201H168L165 143Q165 123 151 119Q143 117 134 126L141 112L130 105L144 106Z','warn-soft','warn');
    s+=yol('M257 78Q215 79 185 91L162 97M177 94L151 78M177 94L153 111','none','crit',10)+
      yol('M257 78Q215 79 185 91L162 97','none','crit-soft',5);
    // Arterin dalları piramitler arasından kortekse uzanır.
    for(const d of ['M158 83L148 55Q125 44 112 65','M155 92L119 79Q106 78 99 90','M151 104L107 115Q95 114 94 100','M154 112L124 144Q113 148 101 135'])
      s+=yol(d,'none','crit',3)+yol(d,'none','crit-soft',1);
    if(i) s+=yol('M140 89Q142 103 130 105L143 112L133 128Q153 116 161 134L164 164H181V131Q183 113 165 107Z','warn-soft','warn');
    s+=S.akis([ [172,94],[150,92],[118,79],[105,84] ],t,{renk:'crit',n:i?5:1,hiz:i?.4:.13});
    s+=akim(S,t,[ [249,78],[216,81],[187,89],[165,97] ],'crit',i?4:1)+
      akim(S,t,[ [169,127],[172,148],[173,i?158:194] ],'warn',i?2:4);
    if(i) s+=yol('M166 165l5 -5l7 4l1 7l-8 4l-5 -4Z','warn','ink');

    s+=S.cizgi([ [180,166],[210,158],[229,158] ],{renk:'muted'})+etiket(S,266,162,i?'Obstrucción':'Uréter');
    return s+etiket(S,267,55,'Entrada de sangre')+etiket(S,256,189,'Salida de orina')+
      etiket(S,180,229,i?'Obstrucción posrenal':'Hipoperfusión prerrenal');
  },i=>i?'Tras resolver la obstrucción urinaria se reevalúa la función renal. [[K7 s. 2474]]': 'Una perfusión renal insuficiente puede producir azoemia prerrenal. Antes de diagnosticar azoemia renal se descartan las causas prerrenales y posrenales. [[K7 s. 2474]]','Localización anatómica del trastorno en la azoemia');

  VIZ.yb04a_kurtarma = el => {
    const sorular=[
      {ad:'Zambullida previa',soru:['Se necesita intubación.', '¿Hubo zambullida previa?'],evet:['Fijar el cuello','en línea'],hayir:['Asegurar','la vía aérea'],metin:YB04A_DALLAR.kurtarma[1][4]},
      {ad:'Agua fría',soru:['Tras salir del agua fría,','¿hay hipotermia?'],evet:['Recalentar,','continuar la RCP'],hayir:['Apoyar la ventilación','y la perfusión'],metin:YB04A_DALLAR.kurtarma[2][4]},
    ];
    return SEKIL.adim(el,{vb:[460,245],vbDar:[360,245],baslik:'Dos decisiones clínicas tras el rescate del agua',oto:false,
      adimlar:sorular.map(q=>({ad:q.ad,metin:q.metin,ciz:S=>grup('translate('+((S.w-360)/2)+' 0)',
        yol('M180 16L307 78L180 137L53 78Z','basic-soft','basic')+
        etiket(S,180,73,q.soru)+
        S.ok([ [61,82],[82,102],[82,174] ],{renk:'clin'})+S.ok([ [299,82],[278,102],[278,174] ],{renk:'basic'})+
        etiket(S,112,149,'Sí','clin')+etiket(S,244,149,'No','basic')+
        S.kutu(4,180,157,57,{yazi:q.evet,renk:'clin',dolgu:'clin-soft'})+
        S.kutu(185,180,171,57,{yazi:q.hayir,renk:'basic',dolgu:'basic-soft'}))})),
    });
  };
  function resim(el,dosya,baslik,kirp,noktalar,giris) {
    return SEKIL.cizim(el,{baslik,giris,gorunumler:[{ad:baslik,resim:dosya,en:1024,boy:683,kirp,noktalar}]});
  }
  VIZ.yb04a_bronkoskop = el => resim(el,'../img/yogun/04a-bronkoskop.webp','Broncoscopio con tubo',[0,96,1024,410],[
    {x:69,y:225,ad:'Broncoscopio flexible',metin:'La vía aérea superior y el árbol traqueobronquial pueden examinarse con broncoscopia. [[K7 s. 2469]]'},
    {x:440,y:385,ad:'Tubo montado sobre el broncoscopio',metin:'En el paciente no intubado, el tubo traqueal puede montarse sobre el broncoscopio para poder avanzarlo con rapidez si el edema amenaza la vía aérea. [[K7 s. 2470]]'},
    {x:989,y:394,ad:'Extremo libre del broncoscopio',metin:'La broncoscopia ayuda a diagnosticar la lesión por inhalación y, si la permeabilidad de la vía aérea está amenazada, puede pasarse rápidamente a la intubación. [[K7 s. 2470]]'},
  ],'Localice el broncoscopio y el tubo traqueal montado sobre él. [[K7 s. 2470]]');
  VIZ.yb04a_pron = el => resim(el,'../img/yogun/04a-pron.webp','Ventilación en decúbito prono',[0,187,1024,345],[
    {x:352,y:291,ad:'Tronco en prono',metin:'En el SDRA, la ventilación en decúbito prono puede mejorar la oxigenación. [[K7 s. 2465]]'},
    {x:122,y:369,ad:'Conexión de la vía aérea',metin:'En el SDRA, la mayoría de los pacientes necesita intubación y ventilación mecánica. [[K7 s. 2465]]'},
  ],'Examine la posición en decúbito prono y la conexión de ventilación. [[K7 s. 2465]]');
})();
