(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ort = {a:'middle', c:'b'};
  function yol(S, d, ic='none', kenar='basic', w=2) {
    return `<path d="${d}" fill="${S.renk(ic)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  function grup(x,y,icerik,olcek=1) {
    return `<g transform="translate(${x} ${y}) scale(${olcek})">${icerik}</g>`;
  }
  function sahne(el,ad,baslik,yukseklik,ciz,hareket=false) {
    const satir=KL22B_DALLAR[ad];
    return SEKIL.sahne(el,{vb:[520,yukseklik],vbDar:[360,yukseklik],baslik,hareket,sure:8,
      secenek:{id:'dal',ad:baslik,liste:satir.map(([ad],i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>ciz(S,+p.dal,t),metin:p=>satir[+p.dal][2]});
  }
  VIZ.kl22b_lif = el => sahne(el,'lif','Límites superiores del bloqueo',240,(S,i)=>{
    const x=S.w*.32, ilk=[0,2,5];
    let svg=yol(S,'M-9 16 Q-15 64 -11 120 L-8 195 Q-5 209 0 220 Q7 207 9 193 L12 75 Q14 42 9 16Z','basic-soft');
    for(let n=0;n<9;n++){
      const y=34+n*20, etkin=n>=ilk[i], renk=etkin?'clin':'muted';
      for(const yon of [-1,1]) {
        svg+=`<g transform="scale(${yon} 1)">`+yol(S,`M9 ${y-5} Q15 ${y-4} 22 ${y+2} Q30 ${y+7} 47 ${y+9} M10 ${y+1} Q18 ${y+2} 23 ${y+6} T47 ${y+11}`,'none',renk,etkin?2.6:1.3)+'</g>';
      }
    }
    svg+=yol(S,'M0 18 C-3 58 3 91 0 124 S2 182 0 203','none','basic',1);
    return grup(x,0,svg)+ilk.map((n,k)=>{
      const y=42+n*20, renk=i===k?'clin':'muted';
      return S.cizgi([ [x+50,y],[x+80,y] ],{renk,kesik:i!==k})+S.t(x+86,y+5,KL22B_DALLAR.lif[k][0],{renk,c:i===k?'b':'m'});
    }).join('')+S.t(x,237,'Raíces nerviosas',ort);
  });
  function kalp(S) {
    return yol(S,'M-6 -21 Q-12 -35 -8 -41 L0 -42 L3 -25 Q8 -33 11 -42 L19 -39 L14 -20 C36 -14 23 15 6 31 C-2 33 -30 8 -26 -11 Q-22 -28 -6 -21Z','clin-soft','clin',2.5)
      +yol(S,'M-15 -16 Q2 -12 8 -2 Q11 10 6 24 M8 -2 Q13 -10 22 -11','none','clin');
  }
  VIZ.kl22b_dolasim = el => sahne(el,'dolasim','Lecho vascular y bloqueo alto',205,(S,i,t)=>{
    const w=S.w, gen=i===1?24:38, a=20,b=w-108,y=103;
    const duvar=d=>`M${a} ${y-14-d} C${a+60} ${y-14-d} ${a+58} ${y-gen-d} ${(a+b)/2} ${y-gen-d} S${b-45} ${y-14-d} ${b} ${y-14-d} L${b} ${y+14+d} C${b-48} ${y+14+d} ${b-52} ${y+gen+d} ${(a+b)/2} ${y+gen+d} S${a+48} ${y+14+d} ${a} ${y+14+d}Z`;
    let svg=yol(S,duvar(i===1?8:3),'basic-soft','basic')+yol(S,duvar(0),'paper','basic',1);
    const n=i===1?7:15;
    for(let k=0;k<n;k++){
      const u=(k/n+t*(i===1?.16:.055))%1, pos=i===1?1-u:u;
      const dy=Math.sin(k*5)*(6+(gen-11)*Math.sin(Math.PI*pos)**2);
      svg+=grup(a+10+(b-a-20)*pos,y+dy,yol(S,'M-7 0 C-7 -5 6 -6 8 -1 S-2 6 -7 0Z M-3 0 Q0 2 4 -1','clin-soft','clin',1.3));
    }
    return svg+grup(w-53,y,kalp(S),1+.065*Math.cos(t*Math.PI*(i===2?1:2)))+
      S.t(18,29,i===1?'Dilatación arterial':'Aumento de la capacitancia venosa',{c:'b'})+
      S.ok(i===1?[ [b,159],[a,159] ]:[ [a,159],[b,159] ],{renk:'basic'})+
      S.t((a+b)/2,187,i===1?'Resistencia sistémica ↓':'Menor retorno venoso',ort)+
      S.t(w-53,167,i===2?'FC ↓':'Corazón',ort);
  },true);
  VIZ.kl22b_organ = el => sahne(el,'organ','Función orgánica durante el bloqueo',205,(S,i,t)=>{
    const faz=Math.sin(t*Math.PI), renk='basic-soft';
    let svg,ad;
    if(i===0) {
      ad='Respiración corriente conservada';
      const taban=50+faz*4;
      svg=yol(S,`M-10 -66 C-36 -61 -57 -21 -62 ${taban} Q-39 ${taban-10} -12 ${taban-6} Q-7 25 -8 -7Z M10 -66 C41 -49 62 4 62 ${taban} Q36 ${taban-9} 18 ${taban-4} Q3 20 12 3Z`,renk)
        +yol(S,'M-4 -77 V-39 L-33 -8 M4 -77 V-39 L33 -8 M-24 -17 L-37 -15 M22 -19 L37 -17','none','basic',4)
        +yol(S,`M-70 63 Q-42 ${34+faz*5} 0 53 Q38 ${34+faz*5} 69 63`,'none','clin',4);
    } else if(i===1) {
      ad='Onda peristáltica';
      const d='M-67 -52 H44 C75 -52 76 -16 44 -16 H-43 C-76 -16 -75 19 -43 19 H46 C80 19 78 55 45 55 H-63';
      svg=yol(S,d,'none','basic',21)+yol(S,d,'none',renk,16);
      for(let k=0;k<4;k++){const x=-55+((t*22+k*24)%97);svg+=yol(S,`M${x} -61 Q${x+8} -52 ${x} -43`,'none','clin',3);}
    } else if(i===2) {
      ad='Retraso del vaciado vesical';
      svg=yol(S,'M-60 -73 Q-52 -64 -45 -31 M60 -73 Q52 -64 45 -31','none','basic',5)
        +yol(S,'M-52 -35 C-70 -61 68 -63 56 -26 Q55 6 28 20 Q9 29 6 40 V62 H-6 V40 Q-9 28 -30 19 Q-52 7 -52 -35Z',renk)
        +yol(S,`M-47 -17 Q-21 ${-23+faz*2} 0 -17 T49 -17 Q43 4 23 14 Q5 23 0 32 Q-8 22 -25 14 Q-41 6 -47 -17Z`,'clin-soft','clin',1.4);
    } else {
      ad='Conducción aferente interrumpida';
      svg=yol(S,'M-85 38 Q-61 17 -32 12 T42 -12 L81 -38 M-83 53 L-60 25 M-86 17 L-61 19 M40 -12 L73 -15','none','basic',5)
        +S.akis([ [-78,34],[-58,21],[-32,12],[-5,6] ],t,{renk:'accent',n:3})
        +yol(S,'M-4 -12 L6 19 M3 -14 L13 17','none','clin',4);
    }
    return grup(S.w/2,93,svg)+S.t(S.w/2,192,ad,ort);
  },true);
  VIZ.kl22b_konum = el => SEKIL.cizim(el,{
    baslik:'Paciente en una mesa inclinada en Trendelenburg',
    giris:'La posición de cabeza abajo puede proporcionar autotransfusión frente a la acumulación venosa. [[K7 s. 1803]]',
    gorunumler:[{ad:'Lateral',resim:'../img/klinik/22b-bas-asagi.webp',en:1024,boy:512,noktalar:[
      {x:115,y:184,ad:'Cabecera',metin:'Bajar la cabeza en la hipotensión puede proporcionar autotransfusión. [[K7 s. 1803]]'},
      {x:820,y:147,ad:'Miembro inferior',metin:'En el bloqueo simpático, la dilatación de los vasos de capacitancia venosa provoca acumulación de sangre en las extremidades inferiores y en el lecho visceral. [[K7 s. 1802]]'}
    ]}]
  });
  VIZ.kl22b_secim = el => SEKIL.cizim(el,{
    baslik:'Exploración de la espalda antes del procedimiento',
    giris:'En la exploración, valore la línea media, las lesiones cutáneas y las cicatrices quirúrgicas antiguas. [[K7 s. 1806–1807]]',
    gorunumler:[{ad:'Por detrás',resim:'../img/klinik/22b-sirt.webp',en:1024,boy:683,noktalar:[
      {x:518,y:340,ad:'Apófisis espinosas',metin:'La inspección y la palpación ayudan a valorar si se distinguen la línea media y las apófisis espinosas. [[K7 s. 1806]]'},
      {x:446,y:487,ad:'Cicatriz curada',metin:'La cirugía previa de la espalda al nivel previsto para la punción figura entre las contraindicaciones controvertidas. [[K7 s. 1807]]'},
      {x:687,y:444,ad:'Lesión cutánea',metin:'Se explora la lesión cutánea. Si hay infección en el sitio previsto para la punción, no se realiza el bloqueo neuroaxial. [[K7 s. 1806]]'}
    ]}]});
  VIZ.kl22b_uyanik = el => SEKIL.cizim(el,{
    baslik:'Vigilia según el sitio del procedimiento',giris:'Seleccione la región para comparar el papel de la respuesta del paciente. [[K7 s. 1815]]',
    gorunumler:[{ad:'Lateral',resim:'../img/klinik/22b-omurga.webp',en:1024,boy:1536,kirp:[250,0,480,1536],noktalar:[
      {x:410,y:125,ad:'Cervical',metin:KL22B_DALLAR.uyanik[1][2]},
      {x:502,y:525,ad:'Torácico',metin:KL22B_DALLAR.uyanik[1][2]},
      {x:399,y:1011,ad:'Lumbar',metin:KL22B_DALLAR.uyanik[0][2]},
      {x:539,y:1360,ad:'Región sacra',metin:'En los niños, sobre todo los procedimientos caudales y epidurales suelen realizarse bajo anestesia general. [[K7 s. 1815]]'}
    ]}]});
  // Her satır kendi başlangıç olayından ölçülür; yatay ölçek ortaktır.
  function araliklar(S,ust,azami,isaretler,satirlar) {
    const sol=22,sag=S.w-28, X=h=>sol+(sag-sol)*h/azami, alt=S.h-43;
    let svg=S.t(sol,22,ust,{c:'b'});
    for(const h of isaretler){
      svg+=S.cizgi([ [X(h),41],[X(h),alt] ],{renk:'line',w:1,kesik:true})+S.t(X(h),alt+18,String(h),{a:'middle',c:'m'});
    }
    satirlar.forEach(([ad,min,max,etiket],i)=>{
      const y=66+i*62;
      svg+=S.t(sol,y-9,ad)+S.t(sag,y-9,etiket,{a:'end',renk:'clin',c:'b'})
        +S.cizgi([ [sol,y+7],[X(min),y+7] ],{renk:'basic',w:4});
      if(max>min) svg+=S.cizgi([ [X(min),y+7],[X(max),y+7] ],{renk:'clin',w:9});
      svg+=S.daire(X(min),y+7,4.5,{dolgu:'paper',renk:'clin'});
    });
    return svg+S.cizgi([ [sol,alt],[sag,alt] ],{renk:'muted',w:1})+S.t(S.w/2,alt+39,'Tiempo transcurrido (h)',ort);
  }
  VIZ.kl22b_oral = el => sahne(el,'oral','Inhibidores orales del factor Xa',266,(S,i)=>{
    const [a,b]=[ [22,26],[26,30],[20,28],[72,72] ][i], son=i===3?5:6;
    return araliklar(S,'Evento inicial y final',72,[0,24,48,72],[
      ['Última dosis → bloqueo',72,72,i===3?'3 días':'72 h'],
      ['Retirada → primera dosis',son,son,son+' h'],
      ['Dosis accidental → retirada',a,b,a===b?'72 h':a+'–'+b+' h']
    ]);
  });
  VIZ.kl22b_klirens = el => {
    const dal=KL22B_DALLAR.klirens, sure=[72,96,120];
    return SEKIL.grafik(el,{baslik:'Tiempo de interrupción del dabigatrán',vb:[520,258],vbDar:[365,258],
      x:{min:0,max:4,ad:'Aclaramiento de creatinina (mL/min)'},
      y:{min:0,max:144,ad:'Interrupción (h)',adimlar:[0,72,96,120]},
      secenek:{id:'dal',ad:'Aclaramiento',liste:dal.map(([ad],i)=>({ad,d:String(i)}))},
      ek:(S,p,X,Y)=>dal.map(([ad],i)=>{
        const x=X(i+.5),renk=+p.dal===i?'clin':'muted';
        let svg=S.t(x,Y(0)+20,S.esc(ad),{a:'middle',renk});
        if(i===3) return svg+S.t(x,Y(72),['Bloqueo','no recomendado'],{a:'middle',renk});
        return svg+S.cizgi([ [x,Y(0)-1],[x,Y(sure[i])] ],{renk,w:5})+
          S.daire(x,Y(sure[i]),6,{renk,dolgu:'paper'})+S.t(x,Y(sure[i])-11,String(sure[i]),{a:'middle',renk,c:'b'});
      }).join(''),okuma:p=>dal[+p.dal][2]});
  };
  VIZ.kl22b_trombosit = el => sahne(el,'trombosit','Retorno al tratamiento antiagregante',205,(S,i)=>{
    if(i===2) return araliklar(S,'Dipiridamol',24,[0,6,12,24],[
      ['Última dosis → bloqueo',24,24,'24 h'],['Retirada → dosis',6,6,'6 h']
    ]);
    return araliklar(S,'Desde el momento de la retirada del catéter',6,[0,6],[
      [i===0?'● Dosis de mantenimiento':'Dosis de mantenimiento',0,0,'Retirada'],
      [i===1?'● Dosis de carga':'Dosis de carga',6,6,'6 h']
    ]);
  });
  VIZ.kl22b_heparin = el => sahne(el,'heparin','Intervalo HNF–procedimiento',205,(S,i)=>{
    if(i!==2) return araliklar(S,i?'HNF sistémica intraoperatoria':'HNF subcutánea · 5000 U',6,[0,1,2,4,6],i?[
      ['Bloqueo → heparina',1,1,'≥1 h']
    ]:[['Dosis → bloqueo',4,6,'4–6 h'],['Dosis → retirada',4,6,'4–6 h']]);
    const set=yol(S,'M-28 -60 Q-30 -70 -18 -70 H15 Q26 -69 27 -57 L24 -9 Q23 -3 7 0 L4 9 H-4 L-6 0 Q-22 -2 -25 -11Z','basic-soft')+
      yol(S,'M-19 -35 Q-8 -41 0 -36 T20 -35 L17 -11 Q0 -6 -18 -13Z','basic','basic')+
      yol(S,'M0 9 V42 Q0 64 30 56 T72 50','none','basic',4)+yol(S,'M-9 24 L10 15 L12 21 L-8 31Z','clin-soft','clin');
    return grup(S.w*.26,94,set)+S.t(S.w*.54,77,['Interrumpir','la infusión'],{c:'b'})+S.t(S.w*.54,133,['Antes de retirar,','evaluar la coagulación']);
  });
  VIZ.kl22b_dmah = el => sahne(el,'dmah','Intervalos con HBPM',205,(S,i)=>{
    const satirlar=[
      [ ['Bloqueo → primera dosis',12,12,'≥12 h'],['Retirada → primera dosis',4,4,'≥4 h'] ],
      [ ['Aguja → primera dosis',12,12,'≥12 h'],['Primera dosis → segunda dosis',24,24,'≥24 h'] ],
      [ ['Última dosis → retirada',12,12,'12 h'],['Retirada → dosis',4,4,'≥4 h'] ]
    ];
    return araliklar(S,'Cada intervalo empieza con el evento de la izquierda',24,[0,4,12,24],satirlar[i]);
  });
  VIZ.kl22b_hedef = el => sahne(el,'hedef','Dianas farmacológicas en la coagulación',280,(S,i,t)=>{
    const x=S.w*.49, sol=32, sag=S.w-30, etkin= i===0?'clin':'muted';
    let svg=S.t(sol,30,'VII',{c:'b',renk:etkin})+S.t(sag,30,'IX',{a:'end',c:'b',renk:etkin})
      +S.ok([ [sol+15,33],[x-30,65] ],{renk:'basic'})+S.ok([ [sag-15,33],[x+30,65] ],{renk:'basic'})
      +S.t(x,75,'X → Xa',{...ort,renk:i===0?'clin':'ink'});
    const addu=[['Protrombina','Trombina'],['Fibrinógeno','Fibrina']];
    for(let k=0;k<2;k++) {
      const y=139+85*k,engelli=k===0?(i===1||i===2):(i===2||i===3);
      const pts=[ [x,y-52],[x,y-10] ];
      svg+=S.ok(pts,{renk:'basic'})+S.akis([ [x,y-52],[x,y-(engelli?36:12)] ],t,{renk:'basic',n:2,r:3});
      if(engelli) svg+=yol(S,`M${x-11} ${y-33}h22`,'none','clin',5);
      svg+=S.t(sol,y+5,addu[k][0],{c:'b',renk:k===0&&i===0?'clin':'ink'})
        +S.ok([ [sol+92,y],[sag-68,y] ],{renk:'basic'})
        +S.t(sag,y+5,addu[k][1],{a:'end',c:'b'});
      if(k===0) svg+=yol(S,`M${sag-25} ${y+11} Q${sag-26} ${y+30} ${x} ${y+33}`,'none','basic');
    }
    return svg+S.t(S.w/2,267,i===0?'Producción de VII, IX, X y protrombina ↓':i===1?'Inhibición de Xa':i===2?'Inhibición de Xa y trombina':'Inhibición de la trombina',ort);
  },true);
  const dozlar = [
    ['HNF · dosis baja','Más de 4–6 h'],['HNF · dosis intermedia','Al menos 12 h'],['HNF · dosis alta','Al menos 24 h'],
    ['HBPM · dosis baja','Al menos 12 h'],['HBPM · dosis intermedia','Sin plazo definido'],['HBPM · dosis alta','Al menos 24 h']
  ];
  const dusuk='Riesgo probablemente bajo', tart='Sopesar los riesgos individuales', kacin='Considerar evitar el procedimiento', belirsiz='No puede recomendarse un intervalo concreto';
  function karar(grup, sureDoldu, testUygun) {
    if(grup===4) return belirsiz;
    if(grup>=3) return sureDoldu ? dusuk : kacin;
    if(grup===0) return sureDoldu || testUygun ? dusuk : tart;
    if(grup===2) return sureDoldu && testUygun ? dusuk : kacin;
    if(sureDoldu) return testUygun ? dusuk : tart;
    return testUygun ? tart : kacin;
  }
  function kararDugumu(S,x,y,soru) {
    return yol(S,`M${x} ${y-32} l87 32 -87 32 -87 -32Z`,'basic-soft','basic')+S.t(x,y+5,soru,ort);
  }
  function sonucDugumu(S,x,y,sonuc) {
    const renk=sonuc===dusuk?'ok':sonuc===tart?'warn':'crit';
    const satir=sonuc===dusuk?['Riesgo probablemente','bajo']:sonuc===tart?['Sopesar los riesgos','individuales']:['Considerar evitar','el procedimiento'];
    return S.kutu(x-77,y,154,52,{yazi:satir,dolgu:renk+'-soft',renk});
  }
  function dallanma(S,y,secili) {
    const xs=[S.w*.25,S.w*.75],x=S.w/2;
    return xs.map((kol,i)=>{
      const renk=secili===null||secili===i?'basic':'muted';
      return S.ok([ [x,y],[x,y+8],[kol,y+8],[kol,y+42] ],{renk,kesik:secili!==null&&secili!==i})+
        S.t(kol+(i?-8:8),y+31,i?'Sí':'No',{a:i?'end':'start',renk,c:'b'});
    }).join('');
  }
  VIZ.kl22b_soap = el => {
    el.innerHTML='<div class="kl22b-kontroller"><label>Grupo de dosis obstétrica<select></select></label></div><div class="kl22b-karar"></div>';
    const sec=el.querySelector('select'),alan=el.querySelector('.kl22b-karar');
    dozlar.forEach(([ad],i)=>sec.add(new Option(ad,i)));
    let kapat;
    function yenile(){
      if(kapat) kapat();
      // Kiti yeni köke kur: önceki doz grubunun düğme dinleyicileri taşınmaz.
      const kok=document.createElement('div');
      alan.replaceChildren(kok);
      const i=Number(sec.value);
      if(i===4) {
        kapat=SEKIL.sahne(kok,{vb:[520,155],vbDar:[360,155],baslik:'Intervalo de incertidumbre de la HBPM a dosis intermedia',
          ciz:S=>araliklar(S,'HBPM a dosis intermedia',24,[0,12,24],[['Intervalo incierto',12,24,'12–24 h']]),
          metin:()=> 'En este intervalo los datos son insuficientes para recomendar un retraso concreto. [[K7 s. 1814]]'});
        return;
      }
      const kosul=i===0?'¿Han pasado más de 4–6 h?':(i===1||i===3?'12':'24')+' h: ¿han pasado ya?';
      kapat=SEKIL.adim(kok,{vb:[520,345],vbDar:[360,345],oto:false,baslik:'Tiempo desde la última dosis y coagulación',
        adimlar:[false,true].map((doldu,k)=>{
          const hayir=karar(i,doldu,false), evet=karar(i,doldu,true), test=hayir!==evet;
          return {ad:doldu?'Intervalo cumplido':'Intervalo no cumplido',
            metin:(test?'Si el TTPa es normal o la actividad anti-Xa es indetectable, siga la rama Sí. Si no se pudo demostrar el criterio, siga la rama No.':hayir+'.')+' [[K7 s. 1814]]',
            ciz:S=>{
              const x=S.w/2,kol=S.w*(doldu?.75:.25),diger=S.w-kol;
              let svg=kararDugumu(S,x,39,kosul)+dallanma(S,71,k);
              const digerHayir=karar(i,!doldu,false), digerEvet=karar(i,!doldu,true);
              if(digerHayir===digerEvet) svg+=sonucDugumu(S,diger,120,digerHayir);
              else svg+=S.t(diger,134,['Evaluar la','coagulación'],{a:'middle',c:'m'});
              if(!test) return svg+sonucDugumu(S,kol,120,hayir);
              svg+=S.ok([ [kol,116],[kol,126],[x,126],[x,179] ],{renk:'basic'})
                +kararDugumu(S,x,214,'¿Cumple el criterio?')+dallanma(S,246,null)
                +sonucDugumu(S,S.w*.25,290,hayir)+sonucDugumu(S,S.w*.75,290,evet);
              return svg;
            }};
        })});
    }
    sec.addEventListener('change',yenile); yenile();
    return ()=>{sec.removeEventListener('change',yenile); kapat();};
  };
})();
