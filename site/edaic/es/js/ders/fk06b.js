(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = { vb: [600, 210], vbDar: [340, 210] };
  const orta = { a: 'middle', c: 'b' };
  const secim = (ad, adlar) => ({ id: 'kip', ad, liste: adlar.map(ad => ({ ad, d: ad })) });
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  const dalga = [ [0,.14],[.06,.12],[.12,.67],[.17,.94],[.22,1],[.27,.84],[.34,.71],
    [.39,.55],[.42,.61],[.47,.54],[.58,.38],[.72,.25],[.85,.18],[1,.12]];
  const iz = (S, veri) => veri.map(([x,y]) => [26+x*(S.w-52),160-104*y]);
  function eksen(S) {
    return S.t(22,23,'Presión') + S.ok([ [20,32],[20,174],[S.w-15,174]],{renk:'muted'}) +
      S.t(S.w-18,199,'Tiempo',{a:'end'});
  }

  VIZ.fk06b_dalga = el => SEKIL.sahne(el, { ...boyut, baslik:'Presión arterial en un ciclo cardíaco',
    secenek:secim('Mostrar en la onda',['Pico y valle','Media temporal','Ascenso','Área']),
    ciz(S,t,p) {
      const yol = iz(S, ornekle(u => nabiz(u), 180));
      let c = eksen(S);
      if (p.kip === 'Área') c += S.cizgi([...yol,[S.w-26,174],[26,174],yol[0]],{dolgu:'basic-soft',renk:'basic-soft'});
      c += S.cizgi(yol,{renk:'accent',w:3});
      if (p.kip === 'Pico y valle') {
        for (const [i,ad,ofset] of [ [4,'Sistólica',-12],[13,'Diastólica',-14]]) {
          const [x,y] = iz(S, [dalga[i]])[0];
          c += S.daire(x,y,4,{dolgu:'accent'}) + S.t(x,y+ofset,ad,{a:i===13?'end':'middle'});
        }
      } else if (p.kip === 'Media temporal') {
        const y = yol.slice(1).reduce((toplam,pt,i) => toplam+(pt[1]+yol[i][1])/2,0)/(yol.length-1);
        c += S.cizgi([ [26,y],[S.w-26,y]],{kesik:true,renk:'clin'}) + S.t(S.w-28,y-8,'PAM',{a:'end'});
      } else if (p.kip === 'Ascenso') c += S.cizgi(yol.slice(11,41),{renk:'clin',w:6});
      return c;
    },
    metin:p=>({
      'Pico y valle':FK06B_OKUMA.dalga[0],
      'Media temporal':FK06B_OKUMA.dalga[1],
      'Ascenso':FK06B_OKUMA.dalga[2],
      'Área':FK06B_OKUMA.dalga[3]
    })[p.kip],
  });

  VIZ.fk06b_manson = el => SEKIL.cizim(el,{baslik:'Esfigmomanómetro manual',giris:FK06B_OKUMA.manson[0],
    gorunumler:[{ad:'En planta',resim:'../img/fizik/06b-manson.webp',en:1024,boy:683,noktalar:[
      nokta(202,275,'Manguito braquial',FK06B_OKUMA.manson[1]),
      nokta(785,177,'Manómetro',FK06B_OKUMA.manson[2]),
      nokta(860,572,'Pera de inflado',FK06B_OKUMA.manson[3]),
      nokta(707,507,'Válvula de descarga',FK06B_OKUMA.manson[4]),
    ]}]});

  const sahneBoyu = { vb:[620,280], vbDar:[360,280] };
  const tau = 2*Math.PI;
  const ornekle = (fn, adet) => Array.from({length:adet+1}, (_,i) => [i/adet, fn(i/adet)]);
  function nabiz(u) {
    u = Math.min(1, Math.max(0,u));
    const i = dalga.findIndex(([x]) => x >= u);
    if (i === 0) return dalga[0][1];
    const [x0,y0] = dalga[i-1], [x1,y1] = dalga[i];
    const v = (u-x0)/(x1-x0);
    const egim = j => {
      if (j===0 || j===dalga.length-1) return 0;
      const [xa,ya]=dalga[j-1], [xb,yb]=dalga[j], [xc,yc]=dalga[j+1];
      const a=(yb-ya)/(xb-xa), b=(yc-yb)/(xc-xb);
      return a*b>0 ? 2*a*b/(a+b) : 0;
    };
    return y0+(y1-y0)*v*v*(3-2*v)+(x1-x0)*v*(1-v)*((1-v)*egim(i-1)-v*egim(i));
  }
  function yol(S,d,renk,dolgu='none',w=2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function izCiz(S,x,y,w,h,fn,renk,adet=160,kesik=false) {
    return S.cizgi(ornekle(fn,adet).map(([u,v]) => [x+u*w,y-v*h]),{renk,w:kesik?1.4:2.5,kesik});
  }
  const sesler = ['Golpeteo nítido','Soplo suave','Sonido nítido','Golpe sordo / soplo','Silencio'];
  VIZ.fk06b_ses = el => SEKIL.sahne(el,{...sahneBoyu,baslik:'Arteria braquial bajo el manguito',hareket:true,
    param:[{id:'evre',ad:'Fase de Korotkoff',min:1,max:5,adim:1,deger:1}],
    ciz(S,t,p) {
      const i=p.evre-1, m=S.w/2, kenar=S.w-18, y=145;
      const aciklik=Math.max(0, Math.min(1,(nabiz((t*.72+.22)%1)-[.78,.58,.32,.15,0][i])*[1,1,1.2,1.4,0][i]+(i===4?1:0)));
      const yari=1+23*aciklik;
      const profil = x => 24-(24-yari)*Math.exp(-Math.pow((x-m)/59,4));
      const kenarYolu = (yon,pay) => ornekle(u=>y+yon*(profil(18+(kenar-18)*u)+pay),80).map(([u,v])=>[18+(kenar-18)*u,v]);
      const ust=kenarYolu(-1,0), alt=kenarYolu(1,0);
      const disUst=kenarYolu(-1,7), disAlt=kenarYolu(1,7);
      let c=S.cizgi([...disUst,...disAlt.slice().reverse()],{renk:'none',dolgu:'crit-soft'})+
        S.cizgi([...ust,...alt.slice().reverse()],{dolgu:'paper',renk:'none'});
      for(const duvar of [disUst,ust,alt,disAlt]) c+=S.cizgi(duvar,{renk:'crit',w:1.5});
      // Kapalı evrede de manşonun iki yanında kan sütunu görünür.
      for(const yon of [-1,1]) for(let k=0;k<3;k++){
        const xx=m+yon*(84+(m-111)*k/2)+3*aciklik;
        const yy=y+(k%2?10:-9);
        c+=`<g transform="translate(${xx} ${yy}) rotate(${k%2?14:-16})">`+
          yol(S,'M-8 0C-8 -5 8 -5 8 0S-8 5 -8 0Z','crit','crit-soft',1.2)+
          yol(S,'M-3 0Q0 1.5 3 0','crit','none',1)+'</g>';
      }
      for(const yon of [-1,1]){
        const dis=y+yon*56, ic=y+yon*(yari+9);
        c+=yol(S,`M${m-71} ${dis} h142 q0 ${-yon*12} -12 ${-yon*17} Q${m} ${2*ic-dis+yon*17} ${m-59} ${dis-yon*17} Q${m-71} ${dis-yon*12} ${m-71} ${dis}Z`,'basic','basic-soft');
        c+=yol(S,`M${m-72} ${dis+yon*2}h144`,'basic','none',5);
      }
      if(aciklik>.02) for(const hat of [-.57,0,.57]){
        const pts=ornekle(u=>{
          const x=18+(kenar-18)*u;
          const jet=Math.exp(-Math.pow((x-m-68)/46,2))*(1-aciklik);
          return y+hat*profil(x)+6*jet*Math.sin(16*u-t*5+hat*2);
        },90).map(([u,v])=>[18+(kenar-18)*u,v]);
        c+=S.cizgi(pts,{renk:'clin',soluk:true,w:1})+S.akis(pts,t,{renk:'clin',n:6,r:2.8,hiz:.38});
      }
      return c+S.t(m,40,'Manguito',orta)+yol(S,`M${m} 49V78`,'muted','none',1)+
        S.t(m,248,sesler[i],orta);
    },metin:p=>FK06B_OKUMA.ses[p.evre-1]
  });

  const konumlar=['Sobre la sistólica','Inicio','Máxima amplitud','Nivel diastólico'];
  VIZ.fk06b_osil = el => SEKIL.sahne(el,{...sahneBoyu,baslik:'Presión del manguito y oscilaciones extraídas',hareket:true,
    secenek:secim('Nivel durante el desinflado',konumlar),
    ciz(S,t,p) {
      const i=konumlar.indexOf(p.kip), u=[.09,.26,.58,.88][i], x=24,w=S.w-48;
      const an=u+.029*Math.sin(t*1.8);
      const gen=v=>v<.2?0:v<=.58?Math.sin(Math.PI/2*(v-.2)/.38):.17+.83*Math.cos(Math.PI/2*(v-.58)/.42)**2;
      const sal=v=>gen(v)*Math.sin(tau*16*v);
      const a=x+w*u;
      return S.t(x,24,'Presión del manguito (mmHg)',{c:'b'})+
        S.cizgi([ [x,37],[x,128],[x+w,128]],{renk:'line',w:1.3})+
        izCiz(S,x,48,w,1,v=>-62*v,'muted',24,true)+
        izCiz(S,x,48,w,1,v=>-62*v+5*sal(v),'basic',420)+
        S.t(x,160,'Amplitud relativa de oscilación',{c:'b'})+
        yol(S,`M${x} 207h${w}`,'line','none',1)+
        izCiz(S,x,207,w,33,gen,'muted',120,true)+izCiz(S,x,207,w,33,v=>-gen(v),'muted',120,true)+
        izCiz(S,x,207,w,33,sal,'clin',420)+
        S.cizgi([ [a,37],[a,129]],{renk:'accent',kesik:true})+S.cizgi([ [a,170],[a,244]],{renk:'accent',kesik:true})+
        S.daire(x+w*an,48+62*an-5*sal(an),4,{dolgu:'accent'})+S.daire(x+w*an,207-33*sal(an),4,{dolgu:'clin'})+
        S.t(x+w,269,'Tiempo de desinflado →',{a:'end'});
    },metin:p=>FK06B_OKUMA.osil[konumlar.indexOf(p.kip)]
  });

  const ortalamaTahmini = (sistolik, diyastolik) => diyastolik + (sistolik-diyastolik)/3;
  VIZ.fk06b_baginti = el => SEKIL.grafik(el, {
    baslik:'PAM aproximada a partir de la presión sistólica y diastólica', vb:[600,265], vbDar:[340,260],
    x:{min:100,max:125,ad:'Presión sistólica (mmHg)',adimlar:[100,125]},
    y:{min:50,max:100,ad:'PAM aproximada (mmHg)',adimlar:[50,75,100]},
    param:[
      {id:'d',ad:'Presión diastólica',min:50,max:75,adim:25,deger:75,birim:'mmHg'},
      {id:'s',ad:'Presión sistólica',min:100,max:125,adim:25,deger:125,birim:'mmHg'},
    ],
    egriler:[{f:(x,p)=>ortalamaTahmini(x,p.d),renk:'accent'}],
    noktalar:p=>[{x:p.s,y:ortalamaTahmini(p.s,p.d)}],
    okuma:p=>`Con las presiones elegidas, PAM aproximada = ${p.d} + (${p.s} − ${p.d}) / 3 ≈ <b>${ortalamaTahmini(p.s,p.d).toLocaleString('es-ES',{maximumFractionDigits:1})} mmHg</b>. [[K6 s. 112]] [[K6 s. 114]]`,
  });

  VIZ.fk06b_parmak = el=>SEKIL.cizim(el,{baslik:'Manguito digital de Peñáz',giris:FK06B_OKUMA.parmak[0],
    gorunumler:[{ad:'Corte',resim:'../img/fizik/06b-parmak.webp',en:1024,boy:512,noktalar:[
      nokta(452,87,'Manguito del dedo',FK06B_OKUMA.parmak[1]),
      nokta(545,161,'Fuente de luz infrarroja',FK06B_OKUMA.parmak[2]),
      nokta(544,352,'Fotodetector',FK06B_OKUMA.parmak[3]),
    ]}]});

  const geriAdim=['Detectar volumen','Hallar el inicio','Fijar el volumen'];
  VIZ.fk06b_geri = el => SEKIL.sahne(el,{vb:[620,255],vbDar:[360,380],hareket:true,
    baslik:'Señal óptica y presión del manguito en la medición de Peñáz',secenek:secim('Fase de medición',geriAdim),
    ciz(S,t,p) {
      const i=geriAdim.indexOf(p.kip), v=(t*.15+.55)%1;
      const bas=u=>i===2?nabiz((u*4)%1):i===1?.14+.76*u:.16;
      const gen=u=>i===2?0:i===1?Math.exp(-13*(u-.55)**2):.78;
      const hac=u=>gen(u)*(nabiz((u*4)%1)-.42);
      const isik=u=>.58-.85*hac(u);
      const r=11+6*hac(v);
      const x=S.dar?180:145, y=S.dar?104:118;
      let c=`<g transform="translate(${x} ${y})">`;
      c+=S.daire(0,0,71,{dolgu:'basic-soft',renk:'basic',w:4})+
        S.daire(0,0,59,{dolgu:'warn-soft',renk:'warn'})+
        yol(S,'M-27 -12 Q-19 -27 -9 -17 Q0 -24 5 -16 Q15 -6 2 4 Q-10 12 -23 4Z','muted','paper')+
        S.daire(15,10,r,{dolgu:'crit-soft',renk:'crit',w:2.5});
      c+=yol(S,'M6 -69h18v13q-9 9 -18 0Z','clin','clin-soft')+
        yol(S,'M5 66h20v-12H5Z','basic','basic-soft');
      for(const dx of [-4,0,4]){
        c+=yol(S,`M${15+dx} -50V${10-r}`,'clin','none',1.4);
        c+=`<g opacity="${isik(v)}">`+yol(S,`M${15+dx} ${10+r}V52`,'clin','none',2.5)+'</g>';
      }
      c+='</g>'+S.t(x,y+94,'Corte transversal del dedo',orta);
      const sol=S.dar?24:286, w=S.dar?312:306, ust=S.dar?240:60;
      for(const [k,ad,fn,renk] of [ [0,'Luz que llega al detector',isik,'clin'],[1,'Presión del manguito',bas,'basic'] ]){
        const yy=ust+69*k, xx=sol+w*v;
        c+=S.t(sol,yy,ad,{c:'b'})+yol(S,`M${sol} ${yy+10}v41h${w}`,'line','none',1)+
          izCiz(S,sol,yy+49,w,36,fn,renk,240)+S.daire(xx,yy+49-36*fn(v),4,{renk,dolgu:renk});
      }
      return c;
    },metin:p=>FK06B_OKUMA.geri[geriAdim.indexOf(p.kip)]
  });

  VIZ.fk06b_transduser = el=>SEKIL.cizim(el,{baslik:'Transductor y válvula de lavado en la línea arterial',giris:FK06B_OKUMA.transduser[0],
    gorunumler:[{ad:'Lateral',resim:'../img/fizik/06b-transduser.webp',en:1024,boy:342,noktalar:[
      nokta(88,170,'Entrada de líquido',FK06B_OKUMA.transduser[1]),
      nokta(272,72,'Palanca de lavado rápido',FK06B_OKUMA.transduser[2]),
      nokta(457,127,'Cuerpo transparente',FK06B_OKUMA.transduser[3]),
      nokta(502,184,'Chip sensor',FK06B_OKUMA.transduser[4]),
      nokta(749,169,'Llave de tres vías',FK06B_OKUMA.transduser[5]),
      nokta(928,170,'Línea hacia el catéter',FK06B_OKUMA.transduser[6]),
    ]}]});

  VIZ.fk06b_kopru = el=>SEKIL.sahne(el,{vb:[620,280],vbDar:[360,425],hareket:true,
    baslik:'De la presión del líquido a la salida del puente',secenek:secim('Presión',['Inicio','Aumento de presión']),
    ciz(S,t,p) {
      const yuk=p.kip==='Aumento de presión'? .6+.4*nabiz((t*.72+.22)%1):0;
      const cx=S.dar?180:146, cy=S.dar?86:108, sark=23*yuk;
      let c=`<g transform="translate(${cx} ${cy})">`;
      c+=yol(S,'M-112 -14 H-74 L-61 -43 H60 Q70 -43 74 -32 L84 0 V14 H-79 V1 H-112Z','basic','basic-soft')+
        yol(S,`M-76 13 Q0 ${13+2*sark} 76 13`,'accent','none',4)+
        yol(S,'M-83 12v37h166V12','muted','none',3);
      for(const x of [-53,-23,23,53]){
        const y=16+sark*(1-(x/76)**2);
        c+=`<g transform="translate(${x} ${y}) rotate(${-2*sark*x/76**2*180/Math.PI})">`+
          yol(S,'M-8 4V0h3v5h3V0h3v5h3V0h3v4','clin','none',2)+'</g>';
      }
      c+=S.ok([ [0,-27],[0,6+sark]],{renk:'basic'})+'</g>'+
        S.t(cx,cy-55,'P del suero salino',orta)+S.t(cx,cy+73,'Membrana y cuatro galgas',orta);
      const x=S.dar?158:444,y=S.dar?294:126, dx=62,dy=59;
      const koseler=[ [0,-dy],[dx,0],[0,dy],[-dx,0],[0,-dy] ];
      c+=`<g transform="translate(${x} ${y})">`;
      for(let k=0;k<4;k++){
        const [a,b]=koseler[k],[d,e]=koseler[k+1], l=Math.hypot(d-a,e-b);
        const aci=Math.atan2(e-b,d-a)*180/Math.PI;
        c+=`<g transform="translate(${a} ${b}) rotate(${aci})">`+
          yol(S,`M0 0H${l/2-14}l3 -5 5 10 5 -10 5 10 5 -10 5 5H${l}`,'clin','none',2.6)+'</g>'+
          S.daire(a,b,2.8,{dolgu:'ink'});
      }
      c+=yol(S,'M0 -59V-75m0 134v16','muted')+S.t(8,-69,'+',{c:'b'})+S.t(8,80,'−',{c:'b'})+
        yol(S,'M-62 0h-14v91h61 M62 0h14v91H15','muted')+
        S.daire(0,91,15,{dolgu:'paper',renk:'clin'})+
        yol(S,`M0 99l${yuk*9} ${-17+3*yuk}`,'accent','none',2.5)+'</g>';
      return c+S.t(x,y+125,'Salida del puente',orta);
    },metin:p=>FK06B_OKUMA.kopru[p.kip==='Inicio'?0:1]
  });

  const muslukKonumlari=['Abrir al aire','Registrar el cero','Abrir al paciente'];
  VIZ.fk06b_sifir = el=>SEKIL.sahne(el,{...sahneBoyu,hareket:true,baslik:'Llave de tres vías y referencia de medición',
    secenek:secim('Llave y monitor',muslukKonumlari),
    ciz(S,t,p) {
      const hasta=p.kip==='Abrir al paciente', kayit=p.kip==='Registrar el cero', x=S.w/2,y=109;
      let c=`<g transform="translate(${x} ${y})">`;
      c+=yol(S,'M-130 -8H-20V-52H-9V-63H9V-52H20V-14H126V14H26Q0 47 -26 14H-130Z','muted','basic-soft')+
        yol(S,'M-18 -53h36M-18 -48h36M-18 -43h36 M98 -14v28m6 -28v28m6 -28v28','muted','none',1.5)+
        S.daire(0,0,26,{renk:'basic',dolgu:'paper',w:3})+
        `<g transform="rotate(${hasta?-90:0})">`+
        yol(S,'M7 -17 Q21 -14 42 -12 Q48 -12 48 -7 V4 Q48 8 41 8 L16 9Z','basic','basic-soft')+'</g>'+
        yol(S,hasta?'M-126 0H122':'M-126 0H-6Q0 0 0 -7V-56','clin','none',7)+
        yol(S,hasta?'M-8 -32h16':'M33 -8v16','crit','none',4)+
        yol(S,'M-142 -18h15v36h-15l-8 -7v-22Z','basic','basic-soft')+'</g>';
      c+=S.t(x,26,'Aire de la sala',orta)+S.t(x-147,y+47,'Sensor',{c:'b'})+S.t(x+145,y+47,'Paciente',{a:'end',c:'b'});
      const mx=x-112,my=177;
      c+=S.kutu(mx,my,224,77,{r:10,renk:'muted',dolgu:'basic-soft'})+
        S.kutu(mx+8,my+8,208,61,{r:5,renk:'line',dolgu:'paper'});
      if(hasta) c+=izCiz(S,mx+19,my+57,186,36,u=>nabiz((u*2+t*.65)%1),'clin');
      else c+=S.t(x,my+45,kayit?'0 mmHg':'Referencia atmosférica',orta);
      return c;
    },metin:p=>FK06B_OKUMA.sifir[muslukKonumlari.indexOf(p.kip)]
  });

  // Normalize edilmiş periyodik girişe ikinci dereceden mekanik sistem yanıtı.
  function yanit(sonum,frekans) {
    const n=640, veri=[];
    let konum=dalga[0][1], hiz=0;
    for(let k=0;k<8*n;k++){
      const hedef=nabiz((k%n)/n);
      hiz+=(frekans*frekans*(hedef-konum)-2*sonum*frekans*hiz)/n;
      konum+=hiz/n;
      if(k>=7*n) veri.push(konum);
    }
    return u=>veri[Math.floor((u%1)*n)];
  }
  const kayitlar={'Crítica':yanit(1,170),'Insuficiente':yanit(.09,39),'Excesiva':yanit(2.6,27)};
  const sonumTurleri=['Crítica','Insuficiente','Excesiva'];
  VIZ.fk06b_sonum = el=>SEKIL.grafik(el,{vb:[620,310],vbDar:[360,300],
    baslik:'Presión arterial real y respuesta del sistema de medición',secenek:secim('Amortiguación',sonumTurleri),
    x:{min:0,max:2,ad:'Tiempo →'},y:{min:-.15,max:1.5,ad:'Presión arterial (relativa)'},
    egriler:[
      {f:(u,p)=>kayitlar[p.kip](u),renk:'clin',w:3.4},
      {f:u=>nabiz(u%1),renk:'ink',kesik:true,w:1.6}
    ],
    ek(S,p,X,Y){
      let c='';
      for(const [v,ad] of [ [Math.max,'Pico'],[Math.min,'Valle'] ]){
        const iz=ornekle(kayitlar[p.kip],640), deger=v(...iz.map(q=>q[1]));
        const u=iz.find(q=>q[1]===deger)[0]+(ad==='Valle'?1:0);
        c+=S.daire(X(u),Y(deger),3.8,{dolgu:'clin',renk:'paper'})+
          S.t(X(u),Y(deger)+(ad==='Pico'?-11:19),ad,{a:u>1.8?'end':'middle',c:'b'});
      }
      return c;
    },okuma:p=>FK06B_OKUMA.sonum[sonumTurleri.indexOf(p.kip)]
  });

})();
