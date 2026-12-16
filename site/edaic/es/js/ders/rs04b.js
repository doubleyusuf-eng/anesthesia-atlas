(function () {
  'use strict';
  const { VIZ, SEKIL } = window;
  const { renk } = SEKIL;
  const n = x => Math.round(x * 10) / 10;
  const tekrar = (adet, fn) => Array.from({length: adet}, (_, i) => fn(i)).join('');
  const grup = (x, y, ic, s = 1, aci = 0) =>
    `<g transform="translate(${n(x)} ${n(y)}) rotate(${aci}) scale(${s})">${ic}</g>`;
  const boya = (dolgu, cizgi, w, alpha) =>
    `fill="${renk(dolgu)}" stroke="${renk(cizgi)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${alpha}"`;
  function yol(d, dolgu = 'none', cizgi = 'ink', w = 2, alpha = 1) {
    return `<path d="${d}" ${boya(dolgu,cizgi,w,alpha)}/>`;
  }
  function oval(x, y, rx, ry, dolgu, cizgi = 'none', w = 1.5, alpha = 1) {
    return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" ${boya(dolgu,cizgi,w,alpha)}/>`;
  }
  function yuzey(x, y, en, boy, r, dolgu, cizgi = 'none', w = 1.5) {
    return `<rect x="${x}" y="${y}" width="${en}" height="${boy}" rx="${r}" ${boya(dolgu,cizgi,w,1)}/>`;
  }
  function yazi(x, y, str, color = 'ink', anchor = 'middle', bold = false) {
    const safe = String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;');
    return `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${renk(color)}" font-size="${bold?17:16}" font-weight="${bold?700:550}">${safe}</text>`;
  }
  const bas = (s, c) => yazi(155, 20, s, c, 'middle', true);
  const alt = (s, c) => yazi(155, 243, s, c);
  const hat = (d,c='muted',w=1.6) => yol(d,'none',c,w);
  const cift = (d,dis,ic,w=10) => hat(d,dis,w)+hat(d,ic,w-4);
  const isaret = (x,y,d,c='accent') => hat('M'+x+' '+y+d,c,1.7)+oval(x,y,4,4,c,'paper');
  const damla = (x,y,s=1,c='basic') => grup(x,y,
    yol('M0 -12 C-2 -6 -9 0 -7 5 A7 7 0 0 0 7 5 C9 0 2 -6 0 -12Z',c,c,1)+
    hat('M-4 2 Q-5 6 -2 7','paper',1.7),s);
  // Panolarda tüm koordinatlar 310 × 252 yerel alanda. Dar düzende metinler küçülmez.
  function karsilastir(el, ad, sec, ciz, hareket = false) {
    return SEKIL.sahne(el, {
      baslik: ad, vb:[640,340], vbDar:[360,544], hareket, sure:6,
      secenek: {id:'kip',ad,liste:sec.map(([etiket],i)=>({d:String(i),ad:etiket}))},
      ciz(S,t,p) {
        const i = +p.kip;
        const [sol,sag] = ciz(i,t,S);
        if(S.dar) return grup(25,7,sol)+hat('M18 271 H342','line')+grup(25,282,sag);
        return grup(6,43,sol)+hat('M320 28 V312','line')+grup(324,43,sag)
          +hat('M12 25 H302 M338 25 H628 M12 315 H302 M338 315 H628','line',1.3);
      },
      metin: p => sec[+p.kip][1]
    });
  }

  function sedye(c) {
    const teker = x => grup(x,48,hat('M-4 -12 L1 0','ink',5)+
      oval(0,0,8,8,'paper','ink',3)+oval(0,0,3,3,c));
    return oval(0,59,87,5,'line')+
      cift('M-67 38 L49 0 M67 38 L-49 0','muted','paper',7)+
      hat('M-74 37 H74','muted',6)+teker(-64)+teker(64)+
      yuzey(-86,-7,172,10,4,'paper','ink',2)+
      yol('M-81 -9 V-16 L-48 -37 L-44 -29 L-73 -9Z',(c==='muted'?'chip':c+'-soft'),c)+
      yuzey(-53,-18,134,10,4,(c==='muted'?'chip':c+'-soft'),c)+
      hat('M-27 -7 V-28 H46 V-7 M-14 -26 V-9 M30 -26 V-9','muted',3)+
      oval(0,18,5,5,c,'paper');
  }
  function bina(x,y,c) {
    return grup(x,y,yuzey(-43,-22,86,49,2,(c==='muted'?'chip':c+'-soft'),c)+
      yuzey(-20,-44,40,71,2,'paper',c)+
      hat('M-7 -28 H7 M0 -35 V-21',c,6)+
      tekrar(2,j=>tekrar(3,k=>yuzey(j?25:-38,-16+k*13,13,7,1,c)))+
      yuzey(-11,2,22,25,1,(c==='muted'?'chip':c+'-soft'),c)+hat('M0 3 V27',c));
  }
  // Sedyenin başındaki izlem ekranı erken yaşam desteğini temsil eder.
  function sahaMonitoru() {
    const ayak = hat('M-30 24 H30 M-19 19 V24 M19 19 V24','muted',3);
    const tutamak = hat('M-18 -19 V-26 Q-18 -29 -14 -29 H14 Q18 -29 18 -25 V-19','ink',4);
    const govde = yuzey(-38,-20,76,40,6,'paper','ink',2);
    const ekran = yuzey(-33,-15,50,30,3,'clin-soft','muted');
    const iz = hat('M-30 3 h7 l3 -3 l3 3 h5 l3 -13 l4 20 l3 -7 h4 q4 -7 8 0 h4','clin',2);
    const tus = oval(27,7,5,5,'chip','ink',1.3)+
      yuzey(21,-13,11,5,2,'ok')+yuzey(21,-5,11,4,1,'muted');
    const kablo = hat('M38 4 Q50 7 47 21 T56 45 H83','muted',2.3)+
      oval(84,45,5,4,'paper','muted');
    return ayak+tutamak+govde+ekran+iz+tus+kablo;
  }
  VIZ.rs04b_alan = el => karsilastir(el,'Área de atención',[
    ['Lugar del incidente','La prioridad es proteger al personal, designar al responsable del mando y establecer la comunicación en todo el escenario. [[K8 C2 s. 625]]'],
    ['Descontaminación','El equipo protegido organiza en la zona de descontaminación el triaje, el soporte vital precoz y la administración de antídotos. [[K8 C2 s. 625]]'],
    ['Zona segura','Antes del traslado al quirófano hay que descontaminar al paciente y el lugar del incidente. [[K8 C2 s. 624]]']
  ],(i,t,S)=>{
    const c=['crit','warn','ok'][i];
    const merkez=51+i*104;
    const alan=bas('Flujo de pacientes')+
      tekrar(3,j=>yuzey(3+j*104,44,96,154,16,['crit-soft','warn-soft','ok-soft'][j],i===j?c:'line',i===j?3:1))+
      yol('M12 101 L40 67 L59 81 L78 61 L91 116 L62 127 L28 123Z','paper','crit')+
      hat('M26 106 L51 86 L77 114 M45 122 L62 105','crit',4)+
      yol('M118 127 V77 L155 49 L192 77 V127Z','paper','warn')+
      hat('M138 127 V84 H172 V127 M119 78 H191','warn',3)+
      bina(259,96,'ok')+
      hat('M18 165 H291 M281 157 L291 165 L281 173','muted',2)+
      S.akis([ [22,165],[merkez,165] ],t,{renk:c,n:3,r:3})+
      grup(merkez,160,sedye(c),.48)+
      yazi(51,222,'Caliente')+yazi(155,222,'Templada')+yazi(259,222,'Fría');
    const sinir=bas(['Protección','Soporte vital','Tras descontaminar'][i],c)+
      yuzey(23,41,264,170,14,'bg')+
      hat('M260 49 V104 M260 198 V204','ink',8)+
      hat(i===2?'M260 105 L302 68':'M260 105 V197',c,6)+
      grup(i===2?197:126,131,sedye(c),1.05)+
      (i===1?grup(146,68,sahaMonitoru(),.84):
       i===0?hat('M61 57 H213 M61 50 V64 M213 50 V64',c,3):hat('M142 71 H232 L220 62 M232 71 L220 80',c,4))+
      alt(['Controlar la entrada','Triaje y TOXALS','Hacia el quirófano'][i],c);
    return [alan,sinir];
  },true);

  function deri(kabarik) {
    const yay=kabarik?'C98 80 102 30 155 30 C208 30 212 80 230 80':'Q155 76 230 80';
    let s=yuzey(16,89,278,117,9,'warn-soft','warn')+
      tekrar(12,j=>oval(30+j*22,192+(j%2)*5,13,11,'paper','warn',1))+
      tekrar(11,j=>hat('M'+(25+j*24)+' 165 q-7 -32 4 -41 q9 -6 9 12 v29','crit',1.4))+
      cift('M24 171 Q92 160 150 171 T286 169','crit','crit-soft',6)+
      cift('M26 181 Q92 169 150 181 T285 180','basic','basic-soft',6);
    if(kabarik) s+=yol('M80 80 '+yay+' Q156 99 80 80Z','basic-soft','basic')+
      hat('M120 57 Q136 37 163 41','paper',5);
    s+=yol('M16 80 H80 Q155 86 230 80 H294 V101 '+tekrar(13,()=> 'q-5 9 -11 0 t-10 0 ')+' L16 100Z','warn-soft','warn')+
      hat('M16 80 H80 '+yay+' H294','crit',4)+
      tekrar(19,j=>oval(26+14*j,94+2*Math.cos(j),4,2,'warn'))+
      yol('M55 87 Q49 115 65 152 Q78 166 83 149 L64 88Z','paper','warn')+
      hat('M75 149 Q54 91 49 51','ink',3)+
      oval(75,148,5,7,'ink')+
      hat('M251 81 q-10 9 0 17 t0 17 t0 17 q19 22 -9 22 q-19 -4 -4 -17 q22 -10 27 4 q4 18 -23 19 q-19 -3 -12 -22','warn',3);
    return s;
  }
  function trakea(hasar) {
    let s=yol('M93 40 Q155 22 217 40 L211 203 Q155 221 99 203Z','clin-soft','clin')+
      tekrar(8,j=>grup(0,42+j*20,cift('M91 0 Q155 19 219 0','clin','paper',11)))+
      yol('M114 37 Q155 29 196 37 V205 Q155 213 114 205Z','crit-soft','crit')+
      yol('M127 36 H183 V206 H127Z','paper','none');
    for(let j=0;j<2;j++) {
      const x=j?183:127,d=j?-1:1;
      s+=tekrar(16,k=>oval(x,42+k*10,4,5,'crit-soft','crit',1));
      if(hasar) s+=tekrar(5,k=>grup(x,53+k*29+j*8,
        yol('M0 -7 q'+(d*12)+' 7 '+(d*(k===2?35:20))+' 15 l'+(-d*8)+' 6 L0 12Z','warn-soft','crit')));
    }
    return s;
  }
  VIZ.rs04b_vezikan = el => karsilastir(el,'Hallazgo superficial',[
    ['Comparación','Compare la integridad del epitelio en la vía aérea y la superficie de la piel. [[K8 C2 s. 621–622]]'],
    ['Vesícula cutánea','Tras la exposición a un vesicante pueden aparecer en la piel ampollas llenas de líquido. [[K8 C2 s. 621–622]]'],
    ['Descamación epitelial','El epitelio descamado y el tejido necrótico de la vía aérea pueden dificultar la visualización de las referencias anatómicas. [[K8 C2 s. 622]]']
  ],(i,t,S)=>{
    const sol=bas('Corte de piel')+deri(i===1)+
      (i===1?isaret(158,67,'l64 -23 h14','basic')+yazi(238,50,'Vesícula','basic','start'):
        isaret(140,78,'l30 -37 h24')+yazi(200,55,'Superficie','ink','start'))+
      alt(i===1?'Formación de ampollas':'Superficie cutánea',i===1?'basic':'muted');
    const sag=bas('Tráquea · eje largo')+trakea(i===2)+
      isaret(125,63,'L74 45 H67')+yazi(62,50,'Epitelio','ink','end')+
      isaret(i===2?167:154,i===2?134:129,'L230 145 V155',i===2?'crit':'basic')+
      yazi(257,175,i===2?'Tejido':'Luz',i===2?'crit':'basic')+
      (i===2?S.akis([ [141,94],[158,118],[148,151] ],t,{renk:'crit',n:3}):'')+
      alt(i===2?'Puede dificultar la visión':'Luz permeable',i===2?'crit':'muted');
    return [sol,sag];
  },true);

  function akciger(kip) {
    const c = kip===1?'crit':kip===2?'basic':'clin';
    const sag='M139 62 C132 37 112 34 91 49 C56 73 33 129 35 193 Q37 222 75 208 Q109 192 136 194 C156 189 145 154 144 124Z';
    const sol='M171 63 Q181 22 217 49 C255 75 282 140 274 197 Q272 221 239 209 L199 196 Q188 192 194 180 C220 145 165 152 167 120Z';
    let s=yol(sag,'crit-soft','crit',2.5)+yol(sol,'crit-soft','crit',2.5)+
      yol('M38 183 Q76 128 130 106 Q93 153 135 193 Q102 191 64 210 Q35 219 38 183Z','crit','none',0,.14)+
      yol('M272 180 Q245 170 185 120 Q225 146 195 183 Q217 202 258 211 Q275 213 272 180Z','crit','none',0,.15)+
      hat('M39 146 Q69 141 94 133 L136 85 M94 133 L134 190 M178 93 Q205 148 272 175','crit',1.8);
    for(const sign of [-1,1]) {
      function dal(x,y,X,Y,w) {
        const d='M'+(155+sign*x)+' '+y+' Q'+(155+sign*(x*.7+X*.3))+' '+((y+Y)/2)+' '+(155+sign*X)+' '+Y;
        return cift(d,c,'paper',w);
      }
      s+=dal(0,79,43,108,15)+dal(43,108,65,147,10)+dal(43,108,48,73,9)+
        dal(48,73,59,58,5)+dal(48,73,76,89,6)+dal(43,108,87,117,8)+
        dal(65,147,95,178,7)+(sign<0?dal(65,147,49,178,6):'')+dal(87,117,95,100,5)+dal(87,117,100,138,6);
      for(const [x,y] of [ [59,58],[76,89],[95,100],[100,138],[95,178],[49,178] ]) {
        if(sign===1&&x===49)continue;
        const X=155+sign*x;
        s+=hat('M'+X+' '+y+' l-6 6 m6 -6 l7 -3',c,2.5)+
          oval(X-6,y+6,4,4,kip===2?'basic':'paper',c,1)+oval(X+7,y-3,4,4,kip===2?'basic':'paper',c,1);
      }
    }
    s+=cift('M155 35 V83',c,'paper',19)+tekrar(6,j=>hat('M147 '+(39+j*7)+' q8 4 16 0',c,1.6));
    if(kip===1) s+=tekrar(5,j=>damla(126+j*14,86+Math.abs(j-2)*8,.45,'warn'));
    if(kip===2) s+=tekrar(2,j=>yol(j?'M213 180 Q234 172 273 180 Q277 222 244 208 L202 195Z':'M36 180 Q71 173 129 180 L132 192 Q95 195 58 211 Q35 216 36 180Z','basic','none',0,.46));
    return s;
  }
  function brons(kip,t) {
    const r=[62,30,57,55][kip];
    let s=oval(155,124,96,94,'crit-soft','crit',2)+
      tekrar(20,j=>grup(155,124,oval(0,-84,11,6,'paper','crit',1.4),1,j*18))+
      oval(155,124,75,74,'warn-soft','warn',2)+
      tekrar(28,j=>grup(155,124,oval(0,-(r+5),5,7,'crit-soft','crit',1),1,j*360/28))+
      oval(155,124,r,r,'paper','crit');
    if(kip===1) s+=tekrar(7,j=>grup(155,124,oval(0,-24,8,10,'warn-soft','warn'),1,j*51));
    if(kip===2) s+=yol('M99 132 Q119 121 146 132 T211 132 A57 57 0 0 1 99 132Z','basic-soft','basic')+
      tekrar(4,j=>damla(124+j*20,88+(t*25+17*j)%44,.5));
    return s;
  }
  VIZ.rs04b_brons = el => karsilastir(el,'Hallazgo',[
    ['Bronquio permeable','Relacione la zona abierta del corte con las ramas del árbol bronquial. [[K8 C2 s. 623]]'],
    ['Broncoespasmo','En el cuadro colinérgico, la secreción y el broncoespasmo juntos pueden obstruir la vía aérea. [[K8 C2 s. 622–623]]'],
    ['Fuga de líquido','Los agentes pulmonares pueden provocar fuga de líquido hacia las vías aéreas pequeñas y deterioro del intercambio gaseoso. [[K8 C2 s. 623]]']
  ],(i,t,S)=>{
    const sol=bas('Árbol bronquial')+akciger(i)+
      isaret(115,105,'L67 47 H22')+yazi(8,39,'Bronquio','ink','start')+
      alt(['Ramas permeables','Más secreciones','Vías aéreas pequeñas'][i]);
    const sag=bas('Corte transversal')+brons(i,t)+
      isaret(98,67,'L51 49 H18')+yazi(6,40,'Pared','ink','start')+
      isaret(155,i===2?165:121,'L260 182 H290')+
      yazi(302,203,i===2?'Líquido':'Luz','ink','end')+
      alt(['Luz permeable','Contracción y secreción','Estrechamiento por líquido'][i],i?'crit':'clin');
    return [sol,sag];
  },true);

  function termometre(ates) {
    const c=ates?'crit':'muted';
    return yuzey(50,41,36,142,18,'paper','muted',3)+
      oval(68,183,29,29,'paper','muted',3)+
      hat('M68 56 V172','line',11)+
      tekrar(8,j=>hat('M86 '+(60+j*12)+' h'+(j%2?8:15),'ink',1.6))+
      (ates?hat('M68 70 V184',c,10)+oval(68,183,21,21,c)+
        hat('M57 176 q-6 8 0 14','paper',3):'');
  }
  // Lif demeti, solunum kasının hareketi ve diyafram kubbesi.
  function kasLifleri(t) {
    let s=yol('M13 58 Q35 49 41 55 C81 34 122 37 180 48 L237 62 L271 60 L285 77 L243 88 Q164 130 66 103 L21 89Z',
      'crit-soft','crit',2.3);
    for(let j=0;j<6;j++){
      const y=57+j*7;
      s+=hat('M35 '+y+' Q97 '+(y-24+j*7)+' 221 '+(65+j*4),'crit',2.1);
    }
    s+=tekrar(14,j=>{
      const x=66+j*10,k=(x-125)/80;
      return hat('M'+x+' '+(45+8*k*k)+' q-6 30 3 '+(60-18*k*k),'paper',1.6);
    });
    return s+hat('M12 60 L37 61 M17 69 L42 66 M20 78 L48 74 M245 67 L271 64 M249 76 L278 71','warn',2)+
      oval(162,159,47,47,'paper','muted',3)+
      hat('M137 119 L111 76 M180 114 L151 75','muted',1.5)+
      tekrar(3,j=>grup(162,137+j*21,yuzey(-34,-8,68,16,8,'crit-soft','crit',1.5)+
        tekrar(7,k=>hat('M'+(-26+k*8)+' -6 v12','crit',1.5))+
        oval(26,1,5,3,'basic')))+
      isaret(129,154,'L85 132 H24');
  }
  VIZ.rs04b_biyo = el => karsilastir(el,'Cuadro clínico',[
    ['Carbunco','El inicio puede darse en 1–5 días con fiebre, escalofríos, cefalea y dolor muscular. [[K8 C2 s. 624]]'],
    ['Peste','A la fiebre y la taquicardia pueden seguir neumonía y hemorragias. [[K8 C2 s. 624]]'],
    ['Tularemia','Como en el carbunco, pueden aparecer fiebre, escalofríos y dolor muscular. [[K8 C2 s. 624]]'],
    ['Botulismo','La debilidad intensa y las molestias digestivas pueden preceder a la parálisis respiratoria. [[K8 C2 s. 624]]']
  ],(i,t,S)=>{
    const a=['Carbunco','Peste','Tularemia','Botulismo'];
    const aralik=[ [1,5],[2,3],[3,5],[2,26] ];
    let sol=bas('Inicio de síntomas');
    aralik.forEach(([u,v],j)=>{
      const y=54+j*48,x=d=>j===3?24+(d-2)*256/24:24+(d-1)*64;
      const c=j===i?'clin':'muted';
      sol+=yazi(12,y,a[j],c,'start',i===j)+yazi(297,y,u+'–'+v+(j===3?' sa':' días'),c,'end')+
        hat('M24 '+(y+15)+' H280','line',3)+
        hat('M'+x(u)+' '+(y+15)+' H'+x(v),c,j===i?10:4)+
        oval(x(u),y+15,5,5,'paper',c,2)+oval(x(v),y+15,5,5,'paper',c,2);
    });
    sol+=alt('Última fila en horas');
    let sag=bas(a[i]);
    if(i===0 || i===2) {
      sag+=grup(97,49,kasLifleri(t),.69)+yazi(149,159,'Fibra muscular','ink','end')+termometre(true)+
        isaret(68,90,'L125 47 H167','crit')+yazi(174,52,'Fiebre','crit','start')+
        alt(i===0?'Escalofríos y mialgia':'Cefalea y dolor muscular');
    } else if(i===1) {
      sag+=termometre(true)+grup(100,50,akciger(0),.67)+
        `<path d="M128 158 Q154 132 183 153 L185 179 Q154 178 130 188Z" fill="${renk('warn')}" opacity=".65"/>`+
        isaret(152,161,'L126 200 H101','warn')+
        yazi(109,218,'Neumonía','warn','start')+
        isaret(68,90,'L125 47 H167','crit')+yazi(174,52,'Fiebre','crit','start')+alt('Taquicardia y fiebre');
    } else {
      sag+=grup(19,18,akciger(0),.87)+
        yol('M37 208 Q76 164 151 191 Q226 161 276 208 L273 220 Q219 182 151 204 Q80 186 37 220Z','crit-soft','crit')+
        hat('M154 39 V72 M140 55 H168','crit',4)+
        isaret(218,187,'L269 131 H293','crit')+yazi(305,122,'Diafragma','crit','end')+
        alt('Riesgo de parálisis resp.');
    }
    return [sol,sag];
  });

  function eritrosit(x,y,a,s=1) {
    return grup(x,y,oval(0,0,15,9,'crit','crit',1)+
      oval(0,0,9,5,'crit-soft','none',0,.8)+oval(0,1,6,3,'crit','none',0,.45)+
      hat('M-10 -4 Q-6 -8 2 -6','paper',1.4),s,a);
  }
  function damar(kip,t) {
    const ust=kip?86:74, alt=kip?156:168;
    let s=yuzey(10,ust,290,alt-ust,4,'crit-soft');
    for(const y of [ust,alt]){
      const yon=y===ust?-1:1;
      s+=hat('M11 '+(y+yon*9)+' H299','crit',7)+
        hat('M11 '+(y+yon*9)+' H299','warn-soft',3)+
        tekrar(9,j=>grup(26+j*32,y,oval(0,0,kip===2?13:16,6,'paper','crit',1)+
          oval(2,0,6,3,'crit-soft','crit',1)));
    }
    s+=tekrar(kip?5:8,j=>{
      const x=24+(j*71+t*(kip?42:84))%252;
      return eritrosit(x,121+(j%3-1)*(kip?15:22),j%2?15:-18,.86);
    });
    return s;
  }
  function mide(kusma) {
    let s=yol('M127 31 L130 83 C118 98 128 123 145 137 Q160 158 133 164 L101 154 C64 145 44 173 64 211 L86 202 C73 177 91 169 109 183 C173 232 257 168 257 101 C257 56 214 38 178 70 Q155 91 151 55 L151 31Z','crit-soft','crit',3)+
      yol('M137 32 L138 89 Q127 106 150 132 Q183 182 122 171 Q179 212 223 161 Q265 112 234 77 C212 53 189 89 167 88 Q140 87 143 32Z','paper','crit',1.4)+
      hat('M233 91 Q248 140 189 174 M219 82 Q233 143 181 165 M205 91 Q220 122 178 153','crit',2)+
      hat('M74 206 Q55 160 98 167 L126 181','crit',3);
    if(kusma) s+=yol('M150 130 Q179 116 202 128 T239 126 Q205 202 141 176 Q175 163 150 130Z','warn-soft','warn')+
      hat('M190 144 Q134 120 140 48 L133 57 M140 48 L148 56','warn',4);
    return s;
  }
  VIZ.rs04b_isin = el => karsilastir(el,'Riesgo vía aérea',[
    ['Soporte','Tras una dosis alta de radiación puede hacer falta soporte para distintos sistemas de órganos. [[K8 C2 s. 623]]'],
    ['Vómitos marcados','Si las náuseas y los vómitos son marcados, puede ser necesaria la intubación para proteger la vía aérea. [[K8 C2 s. 623]]']
  ],(i,t,S)=>{
    const sol=bas('Hallazgos gastrointestinales')+mide(i)+
      isaret(137,55,'L94 47 H26')+yazi(12,70,'Esófago','ink','start')+
      isaret(218,160,'L263 196 h28')+yazi(293,216,'Estómago','ink','end')+
      (i?S.akis([ [188,143],[148,109],[140,78],[140,35] ],t,{renk:'warn',n:4}):'')+
      alt(i?'Vómitos marcados':'Evaluar los sistemas',i?'warn':'clin');
    const sag=bas('Proteger la vía aérea')+akciger(0)+
      (i?cift('M225 41 H162 Q155 41 155 52 V74','basic','paper',9)+
        oval(155,68,9,5,'basic-soft','basic')+
        isaret(188,41,'L238 65 H273','basic')+yazi(294,87,'Tubo','basic','end'):
        isaret(154,65,'L111 36 H69')+yazi(64,41,'Tráquea','ink','end'))+
      alt(i?'Puede requerir intubación':'Intervención urgente rara',i?'warn':'clin');
    return [sol,sag];
  },true);

  // Koruyucu donanım parçaları, yüz veya insan silüeti olmadan.
  function maske(filtre) {
    let s=hat('M-62 -47 Q0 -112 62 -47 M-68 -22 Q0 -78 68 -22','muted',9)+
      yol('M-64 -45 Q-57 -77 0 -76 T64 -45 L57 17 Q33 78 0 83 Q-33 78 -57 17Z','clin-soft','ink',5)+
      yol('M-54 -39 Q-51 -66 0 -65 Q56 -66 54 -35 L51 4 Q48 21 29 18 L0 4 L-29 18 Q-52 20 -51 4Z','basic-soft','clin',3)+
      hat('M-38 -19 L-18 -49 M-25 -14 L-4 -48','paper',5)+
      yol('M-39 35 L-12 -1 Q0 -12 12 -1 L39 35 L19 65 H-19Z','paper','muted',3)+
      oval(0,40,20,19,'chip','ink',3)+oval(0,40,13,13,'paper','muted',2)+
      tekrar(4,j=>hat('M-7 '+(34+j*4)+' h14','muted',2));
    for(const d of [-1,1]){
      s+=grup(d*52,1,yuzey(-13,-10,26,18,4,'muted','ink'));
      if(filtre) s+=grup(d*56,42,yuzey(-20,-26,40,49,7,'chip','ink',3)+
        oval(0,18,20,11,'paper','ink',2)+tekrar(5,k=>hat('M-17 '+(-16+5*k)+' H17','muted',2)),1,-d*30);
    }
    return s;
  }
  function basincGostergesi(){
    // Şematik, sayısal bir basınç ölçeği yoktur.
    return oval(0,0,17,17,'chip','ink',2)+
      oval(0,0,14,14,'paper','muted',1)+
      tekrar(7,j=>grup(0,0,hat('M0 -10 V-12','muted',1.2),1,30*j-90))+
      hat('M-2 4 L6 -8','clin',2.1)+oval(0,0,2.6,2.6,'ink');
  }
  function silindir() {
    return yuzey(-28,-72,56,142,26,'warn-soft','ink',3)+
      yuzey(-28,-39,56,13,2,'warn','ink')+yuzey(-28,32,56,13,2,'warn','ink')+
      hat('M-14 -21 V24','paper',7)+yuzey(-10,-82,20,13,2,'chip','ink',2)+
      hat('M0 -81 V-92 H20 M0 -91 H-18','ink',6)+grup(-29,-90,basincGostergesi(),.94)+oval(23,-92,8,9,'clin','ink',2);
  }
  function eldiven(c) {
    return yol('M-30 70 L-26 31 Q-44 11 -46 -4 L-53 -29 Q-53 -39 -44 -35 L-29 -15 L-31 -62 Q-27 -73 -19 -64 L-14 -26 L-14 -78 Q-8 -88 -1 -78 L2 -27 L6 -71 Q13 -80 19 -68 L17 -22 L25 -52 Q32 -60 36 -49 L32 -4 Q32 14 25 30 L32 70Z',(c==='muted'?'chip':c+'-soft'),c,3)+
      hat('M-24 34 Q0 40 24 34 M-25 42 Q0 48 25 42 M-29 63 H30',c,2);
  }
  function bot(c){
    return yol('M-35 -76 H24 L21 13 Q24 31 57 37 Q73 40 71 60 L69 69 H-38 Q-43 49 -35 29Z',(c==='muted'?'chip':c+'-soft'),c,3)+
      yol('M-39 57 H71 L69 69 H-38Z',c,c)+
      hat('M-33 -68 H23 M-34 -61 H23 M-31 28 Q0 22 5 55 M20 18 L6 24 M29 26 L16 34',c,3)+
      tekrar(7,j=>hat('M'+(-32+15*j)+' 68 v4',c,4));
  }
  function bilekKesiti(i) {
    // Eldiven ve kolun birleşim yerini büyüt. Kat sayısı yalnız tabloda belirtilen donanımı yansıtır.
    const c=i===0?'clin':i===1?'basic':'warn';
    let s=hat('M-28 -3 H28','muted',1.2)+
      yol('M-30 -14 H4 V13 H-30Z','chip','muted',1.4)+
      yol('M28 -10 H-6 V10 H28Z',c+'-soft',c,2)+
      hat('M-30 -10 H-10 V10 H-30',c,2);
    if(i<2) s+=hat('M26 -6 H-3 V6 H26',c,2);
    if(i===0) s+=yuzey(-11,-17,12,34,2,'clin','ink',1.3)+hat('M-6 -13 V13','paper',1.4);
    return s;
  }
  VIZ.rs04b_duzey = el => karsilastir(el,'Nivel de protección',[
    ['A','Se utiliza un ERA de presión positiva con un traje que cubre todo el cuerpo. [[K8 C2 s. 625]] Las uniones de guantes y botas son herméticas. [[K8 C2 s. 625]]'],
    ['B','Se mantiene el ERA de presión positiva y se usan un traje de manga larga resistente a productos químicos y guantes dobles. [[K8 C2 s. 625]]'],
    ['C','Se emplean juntos un respirador purificador de aire de máscara completa, un traje resistente a productos químicos, guantes exteriores y botas. [[K8 C2 s. 625]]'],
    ['D','La ropa de trabajo habitual no proporciona protección cutánea ni respiratoria específica. [[K8 C2 s. 625]]']
  ],i=>{
    const c=['clin','basic','warn','muted'][i];
    const sol=bas('Protección respiratoria')+
      (i<2?grup(62,137,silindir(),.94)+
        cift('M84 50 Q120 38 114 120 T189 164','ink','muted',11)+
        grup(191,123,maske(false),.97)+isaret(54,148,'L14 171 V194')+yazi(7,215,'ERA','ink','start'):
       i===2?grup(155,122,maske(true),1.08)+isaret(222,169,'L276 189 v10')+yazi(300,216,'Filtro','ink','end'):
       grup(155,122,maske(false),1)+hat('M71 48 L238 202','crit',7))+
      alt(i<2?'Presión positiva':i===2?'Máscara integral filtrante':'Sin protección especial',c);
    const sag=bas('Protección manos y pies')+
      (i<2?grup(62,117,eldiven('muted'),.91):'')+
      grup(96,138,eldiven(c),.91)+grup(210,134,bot(c),.91)+
      (i<3?`<ellipse cx="147" cy="52" rx="39" ry="23" fill="${renk('paper')}" stroke="${renk(c)}" stroke-width="2"/>`+
        grup(147,52,bilekKesiti(i))+
        isaret(111,186,'L144 139 L147 76',c)+
        (i===0?hat('M70 190 H121 M180 76 H231','clin',9):''):
       i===3?hat('M38 60 L267 208','crit',7):'')+
      alt(['Unión hermética','Guantes dobles y botas','Guantes exteriores y botas','Sin protección especial'][i],c);
    return [sol,sag];
  });

  function tup(x,c,acik=false){
    return grup(x,41,yuzey(-21,14,42,155,20,'paper','muted',2.5)+
      (acik?'':yol('M-16 74 Q0 79 16 74 V146 A16 16 0 0 1 -16 146Z',c,c))+
      yuzey(-25,2,50,28,5,c,'ink',2)+
      tekrar(8,j=>hat('M'+(-18+j*5)+' 7 v17','paper',1.2))+
      yuzey(-19,46,37,53,1,'paper','line')+
      tekrar(9,j=>hat('M'+(-14+j*3.5)+' 57 v31','ink',j%3===0?2.4:1))+
      hat('M-11 106 V144','paper',2));
  }
  function kagitSerit() {
    // Yalnız incelemenin türünü gösterir, ölçüm veya kalibrasyon değeri içermez.
    const kontur='M40 173 H210 L229 204 L217 201 L204 205 L188 202 L171 206 L157 202 L141 204 L125 202 L110 207 L90 203 L73 206 L58 202Z';
    let s=yol(kontur,'paper','muted',1.6);
    s+=tekrar(12,j=>hat('M'+(49+j*13)+' 175 l13 24','line',.9))+
      tekrar(4,j=>hat('M'+(46+j*4)+' '+(178+j*6)+' H'+(210+j*3),'line',.8));
    s+=hat('M55 189 h12 q5 -6 10 0 h5 l-1 -11 l9 16 l1 -5 h5 q5 -9 12 0 h16 q5 -6 10 0 h5 l-1 -11 l9 16 l1 -5 h9 q5 -9 12 0 h33','crit',1.6);
    return s;
  }

  function monitor(curve){
    let s=yuzey(17,48,276,146,14,'chip','ink',3)+
      yuzey(27,59,218,122,6,'paper','muted',2)+
      tekrar(9,j=>hat('M'+(39+24*j)+' 62 V177','line',.6))+
      tekrar(5,j=>hat('M30 '+(72+j*24)+' H241','line',.6))+
      oval(269,152,13,13,'paper','muted',2)+
      hat('M269 152 l4 -7','ink',3)+
      tekrar(3,j=>yuzey(257,68+j*20,24,12,3,j?'muted':'clin'))+
      hat('M126 196 V208 H181 V196 M98 210 H207','muted',6)+kagitSerit();
    if(curve) s+=hat('M31 126 '+tekrar(3,()=> 'h9 q4 -10 9 0 h5 l4 7 l5 -43 l5 56 l5 -20 h6 q8 -21 16 0 h5 '),'clin',2.5);
    return s;
  }
  function toraksFilm() {
    // Projeksiyon görünümünde kaburgalar, klavikulalar ve iki akciğer alanı.
    let s=yuzey(39,37,232,181,7,'ink','muted',2)+
      yuzey(47,43,216,169,4,'muted')+
      yol('M150 69 C114 35 71 99 70 179 Q107 165 143 188Z','ink','paper',1.3)+
      yol('M161 69 C200 33 240 117 241 184 Q203 169 170 192Z','ink','paper',1.3)+
      tekrar(12,j=>yuzey(146,48+j*13,18,11,3,'chip','muted',1))+
      cift('M155 41 V98 L127 123 M155 98 L177 122','muted','ink',9);
    for(const d of [-1,1]){
      const x=j=>155+j*d;
      s+=hat('M'+x(8)+' 77 Q'+x(42)+' 69 '+x(77)+' 55','paper',4);
      s+=tekrar(8,j=>{
        const y=62+j*15,u=Math.min(90,57+j*8);
        return yol('M'+x(12)+' '+y+' Q'+x(u)+' '+(y-16)+' '+x(u)+' '+(y+18)+' Q'+x(u-2)+' '+(y+30)+' '+x(26)+' '+(y+35),'none','paper',2,.53);
      });
    }
    return s+hat('M65 188 Q108 153 151 190 Q206 168 246 191','paper',3)+
      hat('M49 48 H67 M253 48 H263','chip',2);
  }
  VIZ.rs04b_destek = el => karsilastir(el,'Evaluación',[
    ['Triaje','En la zona de descontaminación se valoran juntos el soporte vital precoz y la necesidad de antídoto. [[K8 C2 s. 625]]'],
    ['Sangre y orina','Reserve muestras de sangre y orina para examinarlas más tarde. [[K8 C2 s. 625]] Las muestras de sangre deben guardarse en un lugar seguro que proteja al personal. [[K8 C2 s. 625]]'],
    ['ECG y radiografía','Si no se conoce el agente, las pruebas del herido grave incluyen también ECG y radiografía de tórax. [[K8 C2 s. 625]]']
  ],i=>{
    let sol,sag;
    if(i===0) {
      sol=bas('Vía aérea y respiración')+akciger(0)+isaret(158,65,'L206 39 H239')+
        yazi(305,45,'Tráquea','ink','end')+alt('TOXALS');
      sag=bas('Circulación')+damar(0,0)+isaret(215,77,'L255 44 H295')+
        yazi(14,45,'Pared vascular','ink','start')+hat('M147 40 H254 V44','accent')+alt('Fármacos y antídoto');
    } else if(i===1){
      sol=bas('Muestras')+tup(62,'crit')+tup(141,'basic')+
        yuzey(192,107,100,102,18,'paper','muted',3)+
        yuzey(198,150,88,53,12,'warn-soft','warn')+yuzey(187,91,110,27,5,'warn','ink')+
        yazi(238,72,'Orina')+alt('Reservar para más estudios');
      sag=bas('Custodia segura')+
        yuzey(28,80,254,125,12,'clin-soft','clin',3)+
        hat('M108 70 V46 H202 V70','muted',10)+yuzey(21,69,268,40,8,'paper','clin',3)+
        tekrar(2,j=>yuzey(54+170*j,96,32,30,3,'muted','ink'))+
        hat('M155 137 V181 M133 159 H177','clin',14)+alt('Proteger al personal');
    } else {
      sol=bas('Electrocardiograma')+monitor(true)+alt('Trazado esquemático');
      sag=bas('Radiografía de tórax')+toraksFilm()+
        `<path d="M43 40 h12 M255 40 h12" stroke="${renk('paper')}" stroke-width="2"/>`+
        alt('Vista torácica esquemática');
    }
    return [sol,sag];
  });

  function yuzMaskesi(n95) {
    let s=n95?hat('M-82 -29 C-122 -106 122 -106 82 -29 M-76 29 C-113 96 113 96 76 29','muted',4):hat('M-71 -29 C-147 -80 -149 77 -70 30 M71 -29 C147 -80 149 77 70 30','muted',4);
    if(!n95) s+=yol('M-84 -45 Q0 -34 84 -45 V43 Q0 63 -84 43Z','basic-soft','basic',3)+
      tekrar(3,j=>grup(0,-22+j*19,yol('M-77 0 Q0 17 77 0 Q0 34 -77 0Z','paper','basic',1.5)))+
      hat('M-75 -39 V39 M75 -39 V39 M-39 -33 Q0 -28 39 -33','basic',3);
    else s+=yol('M-89 -18 Q-82 -49 -13 -70 Q0 -77 13 -70 Q82 -49 89 -18 L76 35 Q0 104 -76 35Z','chip','muted',3)+
      yol('M-76 -11 Q-56 -46 0 -61 Q56 -46 76 -11 L62 31 Q0 83 -62 31Z','paper','clin',2)+
      hat('M-43 -47 Q0 -81 43 -47','ink',5)+
      hat('M0 -59 Q-13 0 0 59 M-68 -18 Q-28 -4 -25 39 M68 -18 Q28 -4 25 39','line',3)+
      tekrar(12,j=>oval(-55+j*10,45-Math.abs(j-5.5)*3,1.8,1.8,'muted'));
    return s;
  }
  VIZ.rs04b_grip = el => karsilastir(el,'Momento de atención',[
    ['Atención cercana','En la transmisión natural de la gripe predominan las gotitas a corta distancia y el contacto. [[K8 C2 s. 627]] Para entrar en la habitación se requiere al menos una mascarilla facial. [[K8 C2 s. 631]]'],
    ['Broncoscopia','Durante el procedimiento pueden formarse aerosoles. [[K8 C2 s. 627]] Parece razonable usar una protección más alta, como la N95. [[K8 C2 s. 627]]'],
    ['Traslado','Si es médicamente seguro, se coloca una mascarilla al paciente durante todo el traslado, incluidos el trayecto al quirófano y el regreso. [[K8 C2 s. 631]]']
  ],(i,t,S)=>{
    let sol=bas(i===2?'Traslado intrahospitalario':'Vía aérea');
    if(i===2) sol+=bina(246,100,'clin')+grup(101,132,sedye('basic'))+
      S.akis([ [98,67],[162,67],[196,97] ],t,{renk:'clin',n:5})+
      alt('Hacia el quirófano');
    else {
      sol+=grup(-16,70,akciger(0),.69)+cift('M91 99 V65 Q91 51 106 51 H151','muted','paper',13);
      if(i===1) sol+=hat('M91 129 V61 Q91 51 100 51 H163 Q193 51 194 31','ink',4)+
        tekrar(22,j=>oval(164+(j*21+t*23)%130,103+44*Math.sin(j*5+t),2+j%3,2+j%3,'basic','none',0,.78));
      else sol+=tekrar(5,j=>{
        const u=(t*.5+j*.2)%1;
        return damla(161+126*u,53+143*u*u,.65);
      });
      sol+=alt(i?'Posible aerosol':'Gotitas grandes');
    }
    const sag=bas(i===2?'Mascarilla del paciente':'Mascarilla del trabajador')+
      grup(155,125,yuzMaskesi(i===1),1.07)+
      (i===1?isaret(154,58,'L231 40 H286')+yazi(302,63,'N95','ink','end'):
        isaret(122,117,'L64 53 H27')+yazi(6,45,'Mascarilla','ink','start'))+
      alt(['Entrada a la habitación','Protección respiratoria extra','Si es médicamente adecuado'][i],'clin');
    return [sol,sag];
  },true);

  // Sınır bildirilen gruplarda nokta tahmini yerine açık işaret ve yön.
  VIZ.rs04b_sars = el => karsilastir(el,'SRAS · edad',[
    ['&lt;24','La mortalidad notificada por debajo de los 24 años es inferior al 1%. [[K8 C2 s. 627]]'],
    ['24–44','La letalidad en el grupo de 24–44 años es del 6%. [[K8 C2 s. 627]]'],
    ['45–64','En el grupo de 45–64 años se ha notificado una mortalidad del 15%. [[K8 C2 s. 627]]'],
    ['&gt;65','Por encima de los 65 años, la mortalidad notificada supera el 50%. [[K8 C2 s. 627]]']
  ],i=>{
    const yas=['<24','24–44','45–64','>65'];
    const oran=['<1%','6%','15%','>50%'];
    const deger=[1,6,15,50];
    let sol=bas('Letalidad');
    for(let j=0;j<4;j++){
      const y=57+44*j,c=i===j?'crit':'muted',x=68+deger[j]*2.9;
      sol+=yazi(58,y+5,yas[j],c,'end',i===j)+hat('M68 '+y+' H227','line',2)+
        hat('M68 '+y+' H'+x,c,j===i?8:4)+
        oval(x,y,5,5,j===0||j===3?'paper':c,c,2)+
        yazi(301,y+5,oran[j],c,'end',i===j);
      if(j===3) sol+=hat('M219 189 H235 l-6 -6 M235 189 l-6 6',c,2.5);
      if(j===0) sol+=hat('M78 46 h-12 l5 -5 M66 46 l5 5',c,1.7);
    }
    sol+=alt('Edad (años) · extremo abierto = límite');
    const sag=bas('SRAS ·'+yas[i]+' años')+
      oval(155,125,89,89,'paper','line',10)+
      tekrar(4,j=>{
        const u=deger[j]*Math.PI/50;
        return oval(155+89*Math.sin(u),125-89*Math.cos(u),5,5,'paper','muted');
      })+
      `<path d="M155 36 A89 89 0 0 1 ${n(155+89*Math.sin(deger[i]*Math.PI/50))} ${n(125-89*Math.cos(deger[i]*Math.PI/50))}" stroke="${renk('crit')}" stroke-width="10" fill="none"/>`+
      yazi(155,121,oran[i],'crit','middle',true)+
      yazi(155,146,['Límite superior','Notificada','Notificada','Límite inferior'][i])+
      alt('Tabla 68.8 · por edad');
    return [sol,sag];
  });

  function hilusDallari() {
    // Kortikomedüller birleşime yönelen şematik damar dalları.
    const dallar = [
      'M151 110 Q139 106 132 85 T126 57',
      'M150 114 Q123 107 105 84 L94 79',
      'M146 122 Q123 132 90 124',
      'M150 132 Q131 142 113 170',
      'M158 132 Q145 150 149 179'
    ];
    return dallar.map(d=>hat(d,'crit',1.7)).join('')+
      hat('M113 57 Q124 53 143 57 M88 88 L99 70 M89 114 Q87 124 92 139 M102 163 Q111 175 123 178 M137 181 L159 178','crit',1.8);
  }
  function bobrek(kritik){
    const c=kritik?'warn':'crit';
    return yol('M189 62 C156 7 65 31 55 114 C43 211 135 243 180 193 C210 161 147 142 171 116 C185 103 212 93 189 62Z',(c==='muted'?'chip':c+'-soft'),c,3)+
      yol('M174 65 C145 30 78 47 70 120 C65 187 134 218 168 184 Q178 170 154 151 C126 112 184 96 174 65Z','warn-soft',c,2)+
      tekrar(6,j=>grup(147,125,yol('M-12 -10 L-53 -22 Q-68 0 -53 20Z',(c==='muted'?'chip':c+'-soft'),c,1.5)+
        hat('M-47 -10 L-21 -4 M-44 8 L-19 3',c,1),1,j*37-92))+
      hilusDallari()+yol('M130 106 L155 115 L176 101 L168 124 L184 144 L156 134 L133 149 L144 125Z','paper','warn',2)+
      cift('M160 130 Q203 130 212 171 V212','warn','paper',11)+
      cift('M152 110 Q180 118 219 90 H275','crit','crit-soft',12)+
      cift('M165 123 Q209 108 235 118 H275','basic','basic-soft',11);
  }
  VIZ.rs04b_ebola = el => karsilastir(el,'Fase clínica',[
    ['Inicio','La fiebre y la fatiga pueden acompañarse de molestias digestivas. [[K8 C2 s. 630]]'],
    ['Pérdida de líquido','Tras la diarrea y los vómitos pueden aparecer deshidratación, hipoperfusión y lesión renal aguda. [[K8 C2 s. 630]]'],
    ['Fase tardía','La fuga capilar puede agravarse y el fallo multiorgánico puede ser refractario al soporte. [[K8 C2 s. 630]]']
  ],(i,t,S)=>{
    const sol=bas('Lecho capilar')+damar(i,t)+
      isaret(90,i?86:74,'L147 40 H285')+yazi(12,45,'Pared vascular','ink','start')+
      (i===2?tekrar(4,j=>{
        const x=42+64*j;
        return S.akis([ [x,138],[x,185],[x,215] ],t,{n:2,renk:'basic'})+damla(x,206,.65);
      }):'')+
      alt(['Volumen intravascular','Pérdida de volumen','Fuga fuera del vaso'][i],i?'crit':'clin');
    const sag=bas('Perfusión renal')+bobrek(i!==0)+
      S.akis([ [272,90],[217,90],[173,109] ],t,{renk:'crit',n:i?2:5,hiz:i ? .25 : .5})+
      isaret(239,89,'L259 62 H287')+yazi(305,54,'Flujo','ink','end')+
      alt(i?'Riesgo de lesión renal':'Planificar soporte de órganos');
    return [sol,sag];
  },true);

  function oranCubuklari(ad,veri,c){
    let s=bas(ad);
    veri.forEach(([etiket,sayi],j)=>{
      const y=50+j*(veri.length>3?47:63);
      s+=yazi(12,y,etiket,'ink','start')+yazi(296,y,String(sayi).replace('.',',')+'\x25',c,'end',true)+
        yuzey(13,y+8,280,10,5,'chip')+yuzey(13,y+8,2.8*sayi,10,5,c);
    });
    return s;
  }
  VIZ.rs04b_seri = el => karsilastir(el,'Curso del ingreso',[
    ['Respiratorio','Se ha notificado necesidad de oxígeno suplementario en el 70% e insuficiencia respiratoria en el 33%. [[K8 C2 s. 630]]'],
    ['Catéteres','Las tasas de uso del catéter venoso central, la sonda urinaria y el tubo rectal difieren. [[K8 C2 s. 630]]'],
    ['Sistémico','Se ha notificado diarrea en todos los pacientes y fiebre en el 93%. [[K8 C2 s. 630]]'],
    ['Otros','Se registró exudación por el punto de acceso en el 52% y alteración del ECG en el 41%. [[K8 C2 s. 630]]']
  ],i=>{
    const veri=[
      [ ['Oxígeno extra',70],['Hipoxemia',52],['Edema pulmonar',44],['Insuficiencia respiratoria',33] ],
      [ ['Catéter venoso central',67],['Sonda urinaria permanente',63],['Tubo rectal',44] ],
      [ ['Diarrea',100],['Fiebre',93],['Vómitos',74],['SRIS',59] ],
      [ ['Exudación por el acceso vascular',52],['Alteración del ECG',41] ]
    ];
    const sol=bas(['Edema pulmonar','Acceso vascular','Hallazgos digestivos','Monitorización ECG'][i])+
      (i===0?akciger(2):i===1?damar(0,0)+
        cift('M26 39 Q122 36 138 88 T262 118','basic','paper',9)+
        isaret(163,116,'L235 191 H274')+yazi(300,212,'Catéter','ink','end'):
       i===2?mide(true):monitor(true))+alt(i===3?'Trazado esquemático':'Vista esquemática');
    const sag=oranCubuklari('Curso del ingreso · 27 pacientes',veri[i],i===1?'basic':'clin')+
      `<path d="M12 222 H294" stroke="${renk('line')}"/>`+
      alt('EE. UU. y Europa · EVE');
    return [sol,sag];
  });

  // Ünite planı: odalar, kapı açıklıkları ve sabit donanım.
  function otoklav(){
    const kapak=oval(0,0,14,14,'chip','ink',1.5)+oval(0,0,10,10,'basic-soft','basic',1.4);
    const mandal=hat('M-6 0 H6 M0 -6 V6','muted',2.6)+oval(0,0,2.6,2.6,'paper','ink',1);
    return yuzey(-21,-23,42,47,4,'paper','muted',2)+
      yuzey(-16,-19,19,3,1,'ink')+oval(13,-18,2,2,'ok')+
      grup(0,1,kapak+mandal)+
      hat('M-13 19 H13','line',2);
  }
  function istasyon() {
    return yol('M142 86 H200 Q211 86 211 96 V135 H199 V121 H142Z','paper','clin',1.6)+
      yuzey(154,74,40,22,2,'ink','muted',1.5)+
      yuzey(157,77,34,15,1,'clin-soft')+
      hat('M159 86 H166 L169 82 L171 90 L174 85 H190','clin',1.5)+
      hat('M169 99 H180 M174 96 V99','muted',2)+
      oval(173,140,13,10,'paper','muted')+
      hat('M161 146 Q173 158 185 146','clin',3)+
      yazi(172,117,'Mostrador');
  }
  function yatak(x,y){
    return grup(x,y,yuzey(0,0,89,42,6,'paper','muted',2)+
      yuzey(5,4,21,34,6,'chip','muted')+yuzey(34,3,51,36,3,'basic-soft','basic')+
      hat('M44 4 V38 M-2 -3 V45 M91 -3 V45','muted',2.5));
  }
  function dolap(x,y,c){
    return grup(x,y,yuzey(0,0,64,39,3,'paper',c,2)+
      hat('M32 0 V39 M25 13 V25 M39 13 V25',c,2)+
      tekrar(3,j=>hat('M6 '+(7+j*4)+' h11',c,1)));
  }
  VIZ.rs04b_unite = el => karsilastir(el,'Elección de área',[
    ['Personal','La entrada y salida del personal y el vestuario están en el lado limpio. [[K8 C2 s. 631]]'],
    ['Material','La sala de material limpio está separada de la de material sucio. [[K8 C2 s. 631]]'],
    ['Atención al paciente','En el área de las habitaciones de los pacientes, el equipo se considera contaminado. [[K8 C2 s. 631]]']
  ],(i,t,S)=>{
    const temiz=bas('Zona limpia','clin')+
      yuzey(10,39,288,172,2,'clin-soft')+
      hat('M10 96 V39 H190 M190 39 V94 H204 M228 94 H235 M235 39 H298 V211 H231 M197 211 H135 M103 211 H10 V147 M103 39 V98 H73 M10 98 H33 M103 211 V153 H74 M10 153 H33 M235 39 V94 H298 M238 211 V151 H298','clin',4)+
      dolap(24,48,'clin')+dolap(24,161,'clin')+
      grup(-27,0,istasyon())+grup(268,181,otoklav())+
      yazi(212,67,'Esclusa')+
      (i===0?S.akis([ [4,123],[55,123],[55,93] ],t,{renk:'clin',n:5}):
       i===1?S.akis([ [48,153],[48,129],[117,129],[117,201] ],t,{renk:'basic',n:6}):
       S.akis([ [216,32],[216,49],[230,49],[230,78],[216,89],[222,105],[222,205] ],t,{renk:'warn',n:6}))+
      alt(['Entrada de personal a la izquierda','Material limpio abajo a la izquierda','Entrada de pacientes arriba'][i]);
    const kirli=bas('Zona sucia','crit')+
      yuzey(10,39,288,172,2,'crit-soft')+
      hat('M10 39 H129 M175 39 H298 V211 H10 V39 M10 123 H123 M184 123 H298 M123 39 V69 M123 103 V152 M123 181 V211 M184 39 V69 M184 103 V152 M184 181 V211','crit',4)+
      yatak(195,59)+yatak(195,145)+dolap(33,145,'crit')+
      yuzey(22,50,89,54,3,'paper','muted')+grup(22,44,tup(74,'crit')+tup(146,'basic'),.27)+
      (i===2?S.akis([ [152,45],[152,87],[191,87] ],t,{n:5,renk:'crit'}):
        i===1?isaret(62,163,'H143 V122','crit'):isaret(87,77,'H154 V47','clin'))+
      alt(['Laboratorio arriba a la izquierda','Material sucio abajo a la izquierda','Habitaciones de pacientes a la derecha'][i]);
    return [temiz,kirli];
  },true);

  VIZ.rs04b_kke = el => SEKIL.cizim(el,{
    baslik:'Equipo de protección individual en la atención a pacientes con ébola',
    giris:'Localice la capucha, la protección respiratoria y las piezas que impiden el paso de líquidos. [[K8 C2 s. 632]]',
    gorunumler:[{
      ad:'Vista completa y detalle de la cabeza',resim:'../img/resus/04b-kke.webp',en:1024,boy:1024,
      noktalar:[
        {x:218,y:288,ad:'Mono',metin:'El mono desechable debe ser resistente al agua. [[K8 C2 s. 632]]'},
        {x:662,y:170,ad:'Capucha',metin:'La capucha forma parte de la prenda de protección. [[K8 C2 s. 632]]'},
        {x:769,y:447,ad:'N95',metin:'Miller indica la mascarilla N95 como protección respiratoria mínima en la atención a pacientes con ébola. [[K8 C2 s. 632]]'},
        {x:888,y:486,ad:'Pantalla facial',metin:'La pantalla desechable cubre toda la cara. [[K8 C2 s. 632]]'},
        {x:374,y:468,ad:'Guantes dobles',metin:'Se usan dos capas de guantes herméticos. [[K8 C2 s. 632]]'},
        {x:134,y:873,ad:'Cubiertas de piernas y pies',metin:'La capa que cubre los pies y las piernas debe ser impermeable. [[K8 C2 s. 632]]'}
      ]
    }]
  });
})();

