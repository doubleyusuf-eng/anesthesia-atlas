(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, liste) => ({id:'dal', ad, liste:liste.map((ad,i)=>({ad,d:String(i)}))});
  const yol = (S, d, dolgu, kenar, w=1.5) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ortala = (S, x, y, ad, renk='ink') => S.t(x,y,ad,{a:'middle',c:'b',renk});
  function mekanizma(el, id, baslik, soru, secenekler, ciz, okuma) {
    return SEKIL.sahne(el,{baslik, vb:[520,280], vbDar:[360,250], hareket:true, sure:5,
      secenek:secim(soru,secenekler),
      ciz(S,t,p) {
        const scale = Math.min(S.w/360,S.h/250);
        return `<g transform="translate(${(S.w-360*scale)/2} 0) scale(${scale})">${ciz(S,t,Number(p.dal))}</g>`;
      },
      metin:p=>(okuma || AG01C_OKUMA[id])[Number(p.dal)]
    });
  }

  VIZ.ag01c_sinir = el => mekanizma(el,'sinir','Nervio comprimido en paso estrecho','Fibras afectadas',
    ['Sens.','Motor','Mixto'], (S,t,dal)=>{
      const pulse = (1-Math.cos(t*2*Math.PI/5))/2;
      const daralma = 6*pulse;
      let çizim = yol(S,`M15 96 C48 85 79 94 108 96 Q133 ${111+daralma} 155 100 C183 90 202 91 221 99 L221 117 C192 111 177 117 157 119 Q136 ${117-daralma/2} 109 120 C71 116 46 117 15 124Z`,'warn-soft','warn');
      for(let i=0;i<4;i++) {
        çizim += yol(S,`M17 ${100+i*6} C70 ${89+i*7} 99 ${99+i*5} 121 ${106+i*2+pulse*2} S148 ${108+i*2} 163 ${103+i*4} S200 ${96+i*4} 221 ${102+i*4}`,'none','warn',1);
      }
      çizim += yol(S,`M96 61 Q129 47 161 66 L153 93 Q139 ${112+daralma} 120 ${103+daralma} L105 94Z`,'basic-soft','basic') +
        yol(S,'M100 145 Q130 158 164 140 L155 122 Q139 113 119 120 L107 123Z','basic-soft','basic') +
        ortala(S,130,36,'Paso estrecho') + S.ok([ [131,42],[131,64] ],{renk:'basic'});
      // Distal uçlardan biri deri içinde dallanır, diğeri kas liflerinin üzerinde sonlanır.
      const duyu = dal!==1 ? 'clin' : 'muted', motor = dal!==0 ? 'clin' : 'muted';
      çizim += yol(S,'M241 64 Q264 56 282 62 T342 60 L342 82 Q310 89 283 82 T241 88Z','basic-soft','basic') +
        yol(S,'M241 67 Q264 59 282 65 T342 63','none','basic',2) +
        yol(S,'M221 103 C243 104 249 94 266 83 L276 75 M261 86 L260 76 M269 80 L288 73','none',duyu,3) +
        yol(S,'M216 110 Q240 113 256 144 L274 159 M249 133 Q269 134 288 155','none',motor,3) +
        yol(S,'M229 145 C253 150 268 137 294 146 S324 165 345 170 C323 167 310 184 285 177 S256 155 229 148Z','clin-soft',motor);
      for(let i=0;i<4;i++) çizim+=yol(S,`M247 150 Q275 ${142+i*4} 293 ${149+i*6} T331 169`,'none',motor,1);
      return çizim+ortala(S,291,43,'Piel',duyu)+ortala(S,288,204,'Músculo',motor)+
        ortala(S,121,201,'Nervio')+S.cizgi([ [119,185],[81,154],[67,119] ],{renk:'muted',w:1});
    });

  VIZ.ag01c_tetik = el => mekanizma(el,'tetik','Punto gatillo en banda muscular','Fase clínica',
    ['Lesión','Espasmo','Fase latente','Nuevo estrés'], (S,t,i)=>{
      const etkin=i!==2, dalga=(1-Math.cos(2*Math.PI*t/5))/2;
      const gerilim=etkin ? (i===1?12:7)*dalga : 0;
      let kas = yol(S,'M12 110 Q46 110 69 93 C105 64 150 65 186 77 C229 89 269 117 298 125 Q321 132 349 128 L349 142 Q316 142 298 148 C254 164 209 175 166 160 S82 122 56 125 L12 125Z','clin-soft','clin',2);
      for(let k=0;k<12;k++){
        const u=k/11;
        kas+=yol(S,`M19 ${113+u*9} Q52 ${115+u*9} 76 ${95+u*26} C113 ${65+u*63} 152 ${68+u*83-gerilim} 190 ${83+u*76} S261 ${153+u*22} 298 ${129+u*16} Q323 ${131+u*9} 345 ${131+u*8}`,'none','clin',1);
      }
      kas+=yol(S,`M66 110 C112 78 151 ${86-gerilim} 180 99 Q189 101 197 104 Q213 114 235 122 Q268 140 298 137 Q260 150 228 131 Q205 119 194 119 Q179 121 169 110 C140 91 108 89 66 113Z`,etkin?'warn-soft':'basic-soft',etkin?'warn':'basic',2);
      for(let k=0;k<5;k++) kas+=yol(S,`M${173+k*4} ${99+k*.7} q-3 5 -5 10`,'none',etkin?'warn':'basic',2);
      return kas+S.cizgi([ [190,102],[215,63],[267,63] ],{renk:'muted',w:1})+
        ortala(S,270,52,etkin?'Foco activo':'Foco latente')+S.cizgi([ [146,95],[110,182],[71,182] ],{renk:'muted',w:1})+
        ortala(S,77,207,'Banda tensa');
    });

  VIZ.ag01c_puan = el => SEKIL.grafik(el,{baslik:'Fibromialgia: umbral de puntos',vb:[520,250],vbDar:[360,250],
    x:{min:2.5,max:7.5,ad:'Índice de dolor generalizado (WPI)',adimlar:[3,4,5,6,7]},
    y:{min:4,max:10,ad:'Gravedad de síntomas (SS)',adimlar:[5,9]},
    param:[{id:'wpi',ad:'WPI',min:3,max:7,adim:1,deger:6},{id:'ss',ad:'SS',min:5,max:9,adim:1,deger:5}],
    ek(S,p,X,Y) {
      let s='';
      for(const wpi of [3,4,5,6,7]){
        const esik=wpi===7?5:9;
        s+=S.cizgi([ [X(wpi),Y(esik)],[X(wpi),Y(10)] ],{renk:'basic-soft',w:S.dar?14:22})+
          S.cizgi([ [X(wpi)-8,Y(esik)],[X(wpi)+8,Y(esik)] ],{renk:'basic',w:3});
      }
      return s+S.daire(X(p.wpi),Y(p.ss),6,{renk:'ink',dolgu:'accent'});
    },
    okuma:p=>`Las líneas muestran la SS mínima necesaria y el punto, su selección. El par de puntuaciones elegido ${p.ss>=(p.wpi===7?5:9)?'cumple':'no cumple'} el umbral. [[K7 s. 2003]] ${AG01C_OKUMA.puan[p.wpi===7?1:0]}`
  });
  function resim(el, ad, dosya, boy, koordinatlar, etiketler, metinler) {
    return SEKIL.cizim(el,{baslik:ad,giris:metinler[0],gorunumler:[{
      ad, resim:dosya,en:1024,boy,
      noktalar:koordinatlar.map(([x,y],i)=>({x,y,ad:etiketler[i],metin:metinler[i+1]}))
    }]});
  }
  VIZ.ag01c_patrick = el => resim(el,'Prueba de Patrick','../img/agri/01c-patrick.webp',512,
    [ [461,356],[448,55],[166,230] ],['Talón en rodilla opuesta','Presión en rodilla flex.','Cadera'],AG01C_OKUMA.patrick);
  VIZ.ag01c_bazivertebral = el => resim(el,'L4 · vista axial','../img/agri/01c-bazivertebral.webp',683,
    [ [260,354],[552,176],[510,251] ],['Trocar','Punta de sonda curva','Borde posterior del cuerpo'],AG01C_OKUMA.bazivertebral);
  VIZ.ag01c_bacak = el => resim(el,'Elevación de la pierna recta','../img/agri/01c-duz-bacak.webp',512,
    [ [449,221],[710,118],[508,374] ],['Rodilla en extensión','Tobillo','Pierna opuesta'],AG01C_OKUMA.bacak);

  // Disk hizasında aksiyel şema. Her iki posterior yarı aynı orta hattan yansıtılır.
  function aksiyel(S, kabari, lateral, hipertrofi) {
    const cisim='M88 86 C67 40 118 20 179 21 C244 19 292 47 272 86 ';
    const arka = lateral ?
      `Q${286+kabari} ${97+kabari*.5} 276 ${105+kabari*.38} Q262 112 246 106 Q220 98 199 101` :
      `Q261 111 231 104 Q220 103 211 ${108+kabari*.16} Q198 ${112+kabari} 184 ${105+kabari*.62} Q177 103 165 101`;
    let kesit = yol(S,'M141 107 Q179 98 219 108 L234 137 Q225 167 180 180 Q133 168 126 139Z','basic-soft','none');
    for(const ayna of [false,true]){
      kesit+=`<g${ayna?' transform="translate(360 0) scale(-1 1)"':''}>`+
        yol(S,'M117 90 Q108 108 109 122 L96 135 Q78 141 49 137 Q38 138 42 145 Q68 160 101 155 Q108 170 127 169 Q153 177 167 191 L173 208 Q176 215 180 214 L180 177 Q164 171 143 151 Q135 143 135 133 L142 106Z','warn-soft','warn',2)+
        yol(S,'M51 144 Q83 153 103 145 M114 118 Q120 115 124 104 M144 163 Q158 169 171 183','none','warn',1)+
        yol(S,`M101 143 C94 129 108 ${121-hipertrofi*.2} 121 ${124-hipertrofi*.35} Q${141+hipertrofi} 118 ${143+hipertrofi} 139 Q144 155 128 161 Q109 165 101 143Z`,'warn-soft','warn',2)+
        yol(S,`M128 153 Q149 ${151-hipertrofi} 180 ${167-hipertrofi*1.2} L180 177 Q153 169 128 157Z`,'clin-soft','clin',1.6)+
        yol(S,'M108 149 Q115 137 131 134','none','warn',2)+'</g>';
    }
    kesit+=yol(S,cisim+arka+' Q139 99 123 106 Q99 112 88 86Z','basic-soft','basic',2);
    for(const k of [0,1,2]) kesit+=yol(S,`M${95+k*5} ${82-k*3} C${80+k*4} ${35+k*3} ${147+k*3} ${23+k*4} 190 ${27+k*4} S${281-k*5} ${48+k*2} ${266-k*5} ${82-k*3}`,'none','basic',1);
    kesit+=yol(S,'M127 67 C122 50 148 45 177 47 S231 48 237 66 Q238 84 210 80 Q180 73 156 80 Q134 86 127 67Z','paper','basic');
    return kesit;
  }
  function kok(S,x,y,uzun,etkin) {
    const renk=etkin?'clin':'warn';
    const d=uzun?'M0 0 q10 -7 20 -1 l16 8 q-2 5 -8 4 l-20 -4 q-6 1 -8 -7Z':'M0 -6 Q10 -8 12 0 Q13 7 4 8 Q-5 9 -7 2 Q-8 -3 0 -6Z';
    return `<g transform="translate(${x} ${y})">`+yol(S,d,etkin?'clin-soft':'warn-soft',renk,2)+'</g>';
  }

  VIZ.ag01c_konum = el => mekanizma(el,'konum','Vista axial del disco L4–L5','Lugar de la hernia',
    ['Central','Lateral'],(S,t,i)=>{
      const tasma=12+13*(1-Math.cos(2*Math.PI*t/5))/2;
      return aksiyel(S,tasma,i===1,0)+kok(S,154,123,false,false)+'<g transform="translate(360 0) scale(-1 1)">'+kok(S,274,107,true,false)+'</g>'+
        kok(S,196,i===0?113+tasma*.64:125,false,i===0)+kok(S,274,i===1?109+tasma*.34:107,true,i===1)+
        S.cizgi([ [202,i===0?113+tasma*.64:125],[232,184],[271,184] ],{renk:'muted',w:1})+ortala(S,275,205,'L5 pasante')+
        S.cizgi([ [300,115],[326,95],[326,77] ],{renk:'muted',w:1})+ortala(S,312,64,'L4 saliente')+
        ortala(S,176,242,'L4–L5 · corte axial');
    });

  VIZ.ag01c_stenoz = el => mekanizma(el,'stenoz','Vista axial de la estenosis del canal','Compare el corte',
    ['Corte de referencia','Estenosis degenerativa'],(S,t,i)=>{
      const kalinlik=i ? 8+9*(1-Math.cos(2*Math.PI*t/5))/2 : 0;
      return aksiyel(S,0,false,kalinlik)+
        ortala(S,180,133,'Canal','basic')+
        S.cizgi([ [117,141],[75,186],[33,186] ],{renk:'muted',w:1})+ortala(S,53,209,'Faceta')+
        S.cizgi([ [194,168-kalinlik],[226,197],[304,197] ],{renk:'clin',w:1})+
        ortala(S,272,222,'Lig. amarillo','clin');
    },['En el corte, el ligamento amarillo se ve en la pared posterior del canal, por delante de las láminas. [[K7 s. 2004]] [[K7 s. 2013]]',
      'Cuanto más se engrosan las facetas y el ligamento amarillo, menos espacio queda en el canal para las raíces nerviosas. El corte es esquemático. [[K7 s. 2013]]']);

  VIZ.ag01c_enfeksiyon = el => SEKIL.adim(el,{baslik:'Decisión quirúrgica en la infección espinal aguda',vb:[520,280],vbDar:[360,275],oto:false,
    adimlar:['Consulta','Sin debilidad','Con debilidad aguda'].map((ad,i)=>({
      ad,metin:i===0?'Ante signos de infección espinal aguda, el antibiótico se inicia de inmediato. [[K7 s. 2015]]':AG01C_OKUMA.enfeksiyon[i],
      ciz(S){
        const x=S.w/2, sol=x-(S.dar?84:122), sag=2*x-sol;
        const dal=(hedef,yazi,secili)=>{
          const renk=secili?'clin':'muted';
          return S.ok([ [hedef<x?x-64:x+64,130],[hedef,130],[hedef,191] ],{renk})+
            ortala(S,hedef+(hedef<x?24:-21),172,yazi,renk);
        };
        return S.kutu(x-104,8,208,47,{yazi:['Infección aguda','Iniciar antibiótico'],dolgu:'basic-soft',renk:'basic'})+
          S.ok([ [x,55],[x,82] ],{renk:'basic'})+
          yol(S,`M${x} 84 l66 46 -66 46 -66 -46Z`,'warn-soft','warn',2)+
          S.t(x,126,['¿Debilidad','aguda?'],{a:'middle',c:'b'})+
          dal(sol,'No',i===1)+dal(sag,'Sí',i===2)+
          S.kutu(sol-77,194,154,49,{yazi:['Continuar','el antibiótico'],dolgu:i===1?'clin-soft':'paper',renk:i===1?'clin':'line'})+
          S.kutu(sag-77,194,154,49,{yazi:['Añadir','cirugía urgente'],dolgu:i===2?'clin-soft':'paper',renk:i===2?'clin':'line'});
      }
    }))
  });
})();
