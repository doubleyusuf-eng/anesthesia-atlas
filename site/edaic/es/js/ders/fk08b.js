(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortala = { a: 'middle', c: 'b' };
  const sayi = n => n.toLocaleString('es-ES', { maximumFractionDigits: 2 });
  const secim = (id, ad, adlar) => ({ id, ad, liste: adlar.map(ad => ({ d: ad, ad })) });
  const boyut = { vb:[360,212], vbDar:[360,212], hareket:true };
  function parca(S, d, dolgu='chip', renk='muted', w=2) {
    return '<path d="'+d+'" fill="'+S.renk(dolgu)+'" stroke="'+S.renk(renk)+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function iz(S, yol, t, renk, n=5, hiz=.35) {
    return S.cizgi(yol,{renk,soluk:true,w:3}) + S.akis(yol,t,{renk,n,hiz,r:3});
  }
  const kesit = {id:'alan', ad:'Área garganta / área entrada', min:.25,max:1,adim:.05,deger:.5};
  function boruKesiti(S,t,alan) {
    const yaricap = x => {
      const u=Math.min(1,Math.abs(x-180)/106);
      return 36*(Math.sqrt(alan)+(1-Math.sqrt(alan))*u*u*(3-2*u));
    };
    const xs=Array.from({length:81},(_,i)=>20+i*4);
    const hat=k=>xs.map(x=>[x,123+k*yaricap(x)]);
    let res=S.cizgi([...hat(-1),...hat(1).reverse()],{dolgu:'basic-soft',renk:'none'});
    for (const taraf of [-1,1]) {
      const ic=hat(taraf);
      res+=S.cizgi([...ic,...ic.map(([x,y])=>[x,y+taraf*5]).reverse(),ic[0]],{dolgu:'chip',renk:'muted'});
    }
    // Eşit zaman aralıkları eşit hacim taşır. Konumu alanın uzunluk integralinden bul.
    const sure=[0];
    for(let i=1;i<xs.length;i++) sure.push(sure[i-1]+(yaricap(xs[i]-2)/36)**2);
    for(const k of [-.57,0,.57]) {
      res+=S.cizgi(hat(k),{renk:'basic',soluk:true,w:1});
      for(let j=0;j<9;j++) {
        const gecis=sure.at(-1);
        const hedef=(t*9.6+(j/9+(k+1)*.08)*gecis)%gecis;
        const i=Math.max(1,sure.findIndex(v=>v>=hedef));
        const x=xs[i-1]+4*(hedef-sure[i-1])/(sure[i]-sure[i-1]);
        res+=S.daire(x,123+k*yaricap(x),2.6,{dolgu:'basic',renk:'basic'});
      }
    }
    for(const [x,ust] of [ [58,40],[180,40+61*(1/alan**2-1)/15] ]) {
      const alt=123-yaricap(x);
      res+=parca(S,'M'+(x-5)+' 31 V'+alt+' H'+(x+5)+' V31','paper')+
        S.cizgi([ [x,alt],[x,ust] ],{renk:'clin',w:6});
    }
    // Uç flanşları ve menisküsler, boru duvarı ile basınç okumalarını ayırır.
    for (const x of [21, 337]) {
      for (const y of [81, 159]) {
        res+=parca(S,`M${x-4} ${y-5} h8 v10 h-8 Z`);
      }
    }
    res+=S.cizgi([ [64,40],[173,40] ],{renk:'muted',kesik:true,w:1});
    for (const [x,oran,ad] of [ [78,1,'Entrada'],[222,alan,'Garganta'] ]) {
      const r=24*Math.sqrt(oran);
      res+=S.daire(x,213,r+3,{dolgu:'chip',renk:'muted'})+
        S.daire(x,213,r,{dolgu:'basic-soft',renk:'basic',w:1});
      for (const [dx,dy] of [ [0,0],[-.52,0],[.52,0],[0,-.52],[0,.52] ]) {
        res+=S.daire(x+dx*r,213+dy*r,1.8,{dolgu:'basic',renk:'basic'});
      }
      res+=S.t(x,258,ad+' (secc.)',ortala);
    }
    return res+S.t(58,22,'Entrada',ortala)+S.t(180,22,'Garganta',ortala)+
      S.t(335,47,'Presión',{a:'end'})+S.t(335,66,'en pared',{a:'end'})+
      S.t(180,287,'v garganta / v entrada = '+sayi(1/alan),ortala);
  }
  VIZ.fk08b_darlik = el => SEKIL.sahne(el,{
    ...boyut, vb:[360,300], vbDar:[360,300], baslik:'Secciones del tubo y presiones sobre la pared con flujo constante',param:[kesit],
    ciz:(S,t,p)=>boruKesiti(S,t,p.alan),
    metin:p=>p.alan===1?'Con secciones iguales, las velocidades y los niveles de las columnas de presión son iguales. [[K6 s. 146–148]]':
      'En la sección que se estrecha, los trazadores se aceleran. La menor presión sobre la pared en la garganta se indica con el nivel más bajo de la columna. [[K6 s. 146–148]]'
  });

  const valfler = { mavi:[2,24,'Azul','blue'], beyaz:[4,28,'Blanco','white'], turuncu:[6,31,'Naranja','darkorange'], sari:[8,35,'Amarillo','gold'], kirmizi:[10,40,'Rojo','firebrick'], yesil:[15,60,'Verde','seagreen'] };
  VIZ.fk08b_valf = el => SEKIL.sahne(el,{
    ...boyut,baslik:'Sección longitudinal de una válvula Venturi',secenek:{ id:'valf', ad:'Color válv.', liste:Object.entries(valfler).map(([d,v])=>({ d, ad:v[2] })) },
    ciz(S,t,p) {
      const [q,o]=valfler[p.valf], bit=145+18+(60-o)*.7;
      let res='';
      for(const yon of [1,-1]) {
        const y=h=>106+yon*h;
        res+=parca(S,`M12 ${y(23)} H84 Q99 ${y(23)} 115 ${y(12)} L146 ${y(6)} V${y(12)} L116 ${y(21)} Q98 ${y(36)} 84 ${y(36)} H12 Z`,'chip')+
          parca(S,`M88 ${y(36)} L123 ${y(44)} H145 V${y(52)} H121 L88 ${y(44)} Z M${bit} ${y(44)} Q234 ${y(46)} 262 ${y(26)} H347 V${y(33)} H265 Q235 ${y(53)} ${bit} ${y(52)} Z`,'chip');
        const x=(145+bit)/2;
        res+=iz(S,[ [x,y(76)],[x,y(46)],[x+6,y(29)],[198,y(13)],[244,y(8)],[338,y(10)] ],t,'clin',6);
      }
      res+='<path d="M82 73 L91 76 V84 L82 82 Z M82 139 L91 136 V128 L82 130 Z" fill="'+valfler[p.valf][3]+'" stroke="'+S.renk('muted')+'" stroke-width="1"/>';
      res+=iz(S,[ [15,106],[135,106],[205,106],[341,106] ],t,'basic',9);
      return res+S.t(17,60,'O₂ puro')+S.t(174,22,'Aire ambiente',ortala)+S.t(343,62,'A la mascarilla',{a:'end'})+
        S.t(20,193,q+' L/min O₂')+S.t(340,193,'Mezcla (% O₂): '+o,{a:'end',c:'b'});
    },
    metin:p=>valfler[p.valf][2]+' · Con un flujo de suministro de '+valfler[p.valf][0]+' L/min, la mezcla con el aire que entra por las aberturas laterales da una concentración de oxígeno del '+valfler[p.valf][1]+'%. Las aberturas son esquemáticas. [[K6 s. 148–149]]'
  });

  VIZ.fk08b_coanda = el => SEKIL.sahne(el,{
    ...boyut,baslik:'Chorro que sigue una superficie y cambio de dirección en la válvula',secenek:secim('faz','Vista',['Cuchara','Inspiración','Espiración']),
    ciz(S,t,p) {
      if(p.faz==='Cuchara') {
        const yol=[ [147,32],[147,80],[148,105],[152,123],[162,142],[180,163],[218,199] ];
        return parca(S,'M75 9 H148 Q158 9 158 20 V32 H135 V26 H75 Z')+
          parca(S,'M240 18 Q232 11 226 21 L193 77 C169 76 151 90 151 111 C151 135 173 155 195 168 Q207 171 199 160 C178 139 178 114 194 91 Z','chip')+
          S.cizgi(yol,{renk:'basic',w:8})+S.akis(yol,t,{renk:'accent',n:8,r:2.7})+
          S.t(32,100,'Chorro de agua')+S.t(239,122,'Superficie')+S.t(239,142,'convexa');
      }
      const ileri=p.faz==='Inspiración';
      const duvar=parca(S,'M12 79 H108 C134 79 152 57 185 57 H347 V66 H185 C153 66 137 88 110 88 H12 Z M12 117 H110 Q141 117 156 148 L172 183 L163 186 L147 152 Q136 126 109 126 H12 Z M347 105 H239 Q213 105 204 139 L190 186 L182 183 L196 135 Q207 96 239 96 H347 Z');
      const yol=ileri?[ [19,97],[109,95],[132,88],[157,76],[180,70],[337,70] ]:
        [ [337,87],[241,88],[223,97],[209,111],[197,135],[181,178] ];
      return duvar+iz(S,yol,t,ileri?'basic':'clin',10)+S.ok(yol.slice(-2),{renk:ileri?'basic':'clin',w:2})+
        (ileri?'':iz(S,[ [18,97],[111,97],[150,102],[173,119] ],t,'basic',4))+
        S.t(12,55,'Fuente')+S.t(347,40,'Paciente',{a:'end'})+S.t(239,194,'Salida abierta',ortala);
    },
    metin:p=>({'Cuchara':'Cuando el agua llega tangente a la superficie convexa de la cuchara, se desvía hacia ella. [[K6 s. 149–150]]','Inspiración':'El chorro de suministro sigue la pared, pasa junto al orificio de salida abierto y llega al paciente. [[K6 s. 150]]','Espiración':'El chorro de suministro dirige el gas que vuelve del paciente hacia la pared opuesta y la salida abierta. [[K6 s. 150]]'})[p.faz]
  });
  VIZ.fk08b_venturi3b = el => {
    const besleme={id:'akis',ad:'Flujo de aporte (relativo)',min:1,max:3,adim:.1,deger:2};
    function yedek(kutu) {
      const S=SEKIL.yardim(true);
      // Ortak 3B kaydırıcısını kullan. Yedekte ayrıca animasyon zamanlayıcısı gerekmez.
      const ciz=()=>{
        const q=Number(el.querySelector('[data-k="akis"]').value);
        const hava=[ [173,178],[173,120],[196,101],[270,100],[327,100] ];
        kutu.innerHTML='<svg class="sk-svg" viewBox="0 0 360 210" role="img" aria-label="Sección de Venturi y entrada lateral de aire">'+
          parca(S,'M18 56 H75 C119 56 132 83 169 83 C209 83 234 56 271 56 H341 V63 H271 C234 63 207 90 169 90 C133 90 116 63 75 63 H18 Z M18 137 H75 Q107 137 148 113 L167 108 V172 H160 V119 Q110 145 75 145 H18 Z M180 108 Q205 110 239 129 Q254 138 272 138 H341 V145 H272 Q247 145 224 133 L187 119 V172 H180 Z')+
          S.cizgi([ [64,64],[64,27] ],{renk:'clin',w:5})+S.cizgi([ [165,87],[165,27+5*q*q] ],{renk:'clin',w:5})+S.ok([ [22,100],[335,100] ],{renk:'basic',w:q+1})+S.ok(hava,{renk:'clin',w:q})+
          S.t(15,158,'Oxígeno')+S.t(193,193,'Entrada lat. de aire',ortala)+S.t(339,39,'Mezcla',{a:'end'})+'</svg>';
      };
      el.querySelector('.sk-oyn')?.parentElement.remove();
      el.addEventListener('input',ciz);
      ciz();
    }
    return SEKIL.uc(el,{
      baslik:'Efectos de Bernoulli y Venturi en un tubo que se estrecha',param:[besleme],yedek,
      gorus:{target:[0,.48,0],dist:2.45,theta:.19,phi:1.34,groundR:1.35},
      kur(K,G,A) {
        const {THREE:T,put,cylG,glass,std,lathe,MAT}=K;
        const yc=.48, cam=glass(0xBDDEEB,.27);
        const r=x=>{
          const u=Math.min(1,Math.abs(x)/.46);
          return .057+.075*u*u*(3-2*u);
        };
        const profil=Array.from({length:73},(_,i)=>{const x=-.83+1.66*i/72;return [r(x),x];});
        put(G,lathe(profil,cam,48),0,yc,0,0,0,-Math.PI/2);
        for(const x of [-.83,.83]) put(G,new T.Mesh(new T.TorusGeometry(r(x),.009,10,48),MAT.metal),x,yc,0,0,Math.PI/2);
        function dikTup(x,y,h,radius,mat,acik=false) {
          return put(G,new T.Mesh(cylG(radius,radius,h,24,acik),mat),x,y,0);
        }
        const mavi=std(0x2779CA,.35),yesil=std(0x198765,.4);
        const sensor=[-.61,0].map(x=>{
          const alt=yc+r(x);
          dikTup(x,alt+.182,.365,.024,cam,true);
          return dikTup(x,alt,1,.015,mavi);
        });
        dikTup(0,yc-r(0)-.15,.30,.039,cam,true);
        put(G,new T.Mesh(new T.TorusGeometry(.039,.004,8,32),MAT.metal),0,yc-r(0)-.30,0,Math.PI/2);
        for(const x of [-.62,.62]){
          const h=yc-r(x);
          dikTup(x,h/2,h,.022,MAT.metal);
          put(G,new T.Mesh(new T.TorusGeometry(r(x)+.003,.006,8,40),MAT.metal),x,yc,0,0,Math.PI/2);
          put(G,new T.Mesh(cylG(.082,.096,.028,32),MAT.dark),x,.014,0);
        }
        A.etiket('Entrada',[-.62,.99,0]);
        A.etiket('Garganta',[.03,.94,0]);
        A.etiket('Aire lat.',[.14,.12,0]);
        const nokta=new T.SphereGeometry(.011,10,8), konum=new T.Object3D();
        function bulut(n,mat) {
          const m=new T.InstancedMesh(nokta,mat,n);
          m.frustumCulled=false;
          G.add(m);
          return m;
        }
        const ana=bulut(82,mavi),yan=bulut(24,yesil);
        const xx=Array.from({length:82},(_,i)=>-.83+1.66*(i+.5)/82);
        const uu=Array.from({length:24},(_,i)=>i/24);
        function yerlestir(m,i,x,y,z) {
          konum.position.set(x,y,z); konum.updateMatrix(); m.setMatrixAt(i,konum.matrix);
        }
        return {upd(dt,t,p) {
          const q=p.akis;
          sensor.forEach((m,i)=>{
            const h=i ? .31-.028*q*q:.31;
            m.scale.y=h; m.position.y=yc+r(i?0:-.61)+h/2;
          });
          xx.forEach((x,i)=>{
            x+=dt*.1*q*(.132/r(x))**2;
            if(x>.83) x-=1.66;
            xx[i]=x;
            const a=i*2.4,rad=r(x)*.78*Math.sqrt((i*.618)%1);
            yerlestir(ana,i,x,yc+rad*Math.cos(a),rad*Math.sin(a));
          });
          uu.forEach((u,i)=>{
            u=(u+dt*.21*q)%1; uu[i]=u;
            const x=Math.max(0,(u-.35)/.65)*.83;
            const y=u<.35?yc-.35+u:yc+Math.sin(i*2.4)*r(x)*.52*Math.min(1,x*10);
            yerlestir(yan,i,x,y,Math.cos(i*2.4)*.018);
          });
          ana.instanceMatrix.needsUpdate=true; yan.instanceMatrix.needsUpdate=true;
        }};
      },
      metin:p=>'Los trazadores azules se aceleran en la sección estrecha. Al aumentar el suministro, crece la diferencia de presión entre la entrada y la garganta. Los trazadores verdes muestran el aire que se incorpora al chorro cuando la presión en la garganta es inferior a la atmosférica. [[K6 s. 146–148]]'
    });
  };
  VIZ.fk08b_soluk = el => SEKIL.sahne(el, {
    vb:[500,292], vbDar:[360,292], baslik:'Pendiente de la curva de volumen y área bajo la curva de flujo en el mismo instante',
    param:[{id:'zaman', ad:'Progreso del ciclo simulado', min:0,max:100,adim:1,deger:25,birim:'%'}],
    ciz(S,t,p) {
      const u = p.zaman / 100, X = z => 26 + (S.w-54)*z;
      // Örnek akım sinyalinin analitik integrali. İki panel kendi ölçeğinde.
      const q = z => Math.sin(2*Math.PI*z);
      const v = z => (1-Math.cos(2*Math.PI*z))/(2*Math.PI);
      const Yv = z => 109 - 210*v(z), Yq = z => 209 - 42*q(z);
      const egri = (y,son) => Array.from({length:101},(_,i) => [X(son*i/100),y(son*i/100)]);
      const alan = son => S.cizgi([ [X(0),209],...egri(Yq,son),[X(son),209]],{dolgu:'accent-soft',renk:'none'});
      const y = Yv(u), bas = Math.max(0,u-.075), bit = Math.min(1,u+.075);
      return S.t(22,25,'Cambio de volumen') + S.t(22,154,'Flujo') + alan(Math.min(.5,u)) +
        (u>.5 ? S.cizgi([ [X(.5),209],...Array.from({length:51},(_,i)=>{const z=.5+(u-.5)*i/50;return [X(z),Yq(z)];}),[X(u),209]],{dolgu:'clin-soft',renk:'none'}) : '') +
        S.cizgi([ [X(0),109],[X(1),109]],{renk:'line'}) + S.cizgi([ [X(0),209],[X(1),209]],{renk:'line'}) +
        S.cizgi(egri(Yv,1),{renk:'basic'}) + S.cizgi(egri(Yq,1),{renk:'clin'}) + S.cizgi([ [X(u),35],[X(u),254]],{renk:'muted',kesik:true}) +
        S.cizgi([ [X(bas),y-210*q(u)*(bas-u)],[X(bit),y-210*q(u)*(bit-u)]],{renk:'accent',w:4}) +
        S.daire(X(u),y,5,{dolgu:'accent'}) + S.daire(X(u),Yq(u),5,{dolgu:'clin'}) +
        S.t(X(.25),278,'Inspiración',ortala) + S.t(X(.75),278,'Espiración',ortala);
    },
    metin(p) {
      if (p.zaman === 50) return 'Con el volumen en su máximo, la tangente es horizontal y el flujo pasa por cero para cambiar de sentido. [[K6 s. 152–153]]';
      if (p.zaman === 0 || p.zaman === 100) return 'La tangente horizontal de esta respiración de ejemplo indica que el flujo es cero en ese instante. [[K6 s. 152]]';
      return p.zaman < 50 ? 'Una tangente ascendente corresponde a un flujo positivo; el área sombreada es el volumen que ha entrado hasta ese momento. [[K6 s. 152]]' :
        'Una tangente descendente corresponde a un flujo negativo; el tamaño del área bajo el eje es el volumen que ha salido. [[K6 s. 152]]';
    }
  });

  VIZ.fk08b_pitot = el => SEKIL.grafik(el, {
    vb:[520,290],vbDar:[360,290],baslik:'Variación de la diferencia de presión de Pitot con la velocidad',
    x:{min:0,max:2,ad:'v local / v de referencia',adimlar:[0,1,2]},y:{min:0,max:4,ad:'ΔP / ΔP de referencia',adimlar:[0,1,2,3,4]},
    param:[{id:'hiz',ad:'Velocidad relativa',min:0,max:2,adim:.1,deger:1}],
    egriler:[{f:x=>x*x,renk:'accent'}], noktalar:p=>[{x:p.hiz,y:p.hiz**2}],
    dikey:p=>[{x:p.hiz}],yatay:p=>[{y:p.hiz**2}],
    okuma:p=>'Con una velocidad local de '+sayi(p.hiz)+'× la de referencia, la diferencia de presión es '+sayi(p.hiz**2)+'× la de referencia. [[K6 s. 155]]'
  });

  VIZ.fk08b_wright = el => SEKIL.sahne(el,{
    ...boyut,vb:[360,242],vbDar:[360,242],baslik:'Registro del pico en el flujómetro de Wright',
    param:[{id:'faz',ad:'Fase del soplido',min:0,max:100,adim:1,deger:65,birim:'%'}],
    ciz(S,t,p) {
      const faz=p.faz/100, itme=Math.sin(Math.PI*faz);
      const x=103+126*itme, tepe=faz>.5?229:x;
      let res=parca(S,'M12 108 H44 L75 79 Q83 74 94 74 H310 Q337 74 337 98 V137 Q337 155 317 155 H241 V147 H316 Q327 147 327 135 V98 Q327 84 310 84 H94 Q85 84 79 87 L48 116 H12 Z M12 134 H47 L78 148 H102 V156 H77 L44 142 H12 Z');
      // Kılavuz rayındaki işaretçiyi diyafram iter. Yay yalnız diyaframa bağlıdır.
      res+=parca(S,'M96 63 H241 V69 H96 Z')+
        parca(S,`M${tepe-6} 62 v-6 l6 -9 6 9 v6 Z`,'clin','clin')+
        parca(S,`M${x-4} 80 v-15 h4 v15 Z`,'muted')+
        parca(S,`M${x-5} 84 Q${x+6} 115 ${x+1} 147 H${x-5} Q${x-1} 117 ${x-11} 84 Z`,'basic','ink')+
        parca(S,`M${x} 146 H241 V154 H${x} Z`);
      for(let i=0;i<14;i++) res+=S.cizgi([ [103+10*i,39],[103+10*i,i%2?43:47] ],{renk:'muted',w:1});
      const bobin=Array.from({length:137},(_,i)=>{
        const u=i/136, aci=u*16*Math.PI;
        return [x+9+(304-x)*u+4*(Math.cos(aci)-1),115-13*Math.sin(aci)];
      });
      res+=S.cizgi([ [x,115],[x+9,115] ],{renk:'muted',w:3})+
        S.cizgi(bobin,{renk:'muted',w:3})+S.cizgi([ [313,115],[327,115] ],{renk:'muted',w:3});
      if(itme>.01){
        const cikis=(102+x)/2;
        const yol=[ [14,124],[54,124],[82,120],[cikis-5,124],[cikis,143],[cikis,178] ];
        res+=iz(S,yol,t,'basic',6,.3*itme)+S.ok(yol.slice(-2),{renk:'basic'});
      }
      return res+S.t(170,25,'Indicador de pico',ortala)+
        S.t(290,185,'Muelle',ortala)+S.t(160,211,'Ranura de salida',ortala)+
        S.cizgi([ [287,168],[286,132] ],{renk:'muted',w:1})+
        S.cizgi([ [154,193],[105,159] ],{renk:'muted',w:1});
    },
    metin:p=>p.faz===100?'Al terminar la espiración, el indicador queda en el punto más lejano hasta el que lo impulsó el diafragma, que corresponde al flujo máximo. El retorno del diafragma se ha añadido al esquema con fines didácticos. [[K6 s. 155–156]]':
      p.faz>50?'Cuando la fuerza del muelle supera la presión del aire, el diafragma deja de avanzar. El indicador queda en la posición de pico. [[K6 s. 155–156]]':
      'El aire empuja el diafragma en el sentido del flujo y el muelle se opone. A medida que el diafragma avanza, se abre una estrecha hendidura por la que escapa el aire. [[K6 s. 155–156]]'
  });

  VIZ.fk08b_turbin = el => SEKIL.sahne(el,{
    ...boyut,baslik:'Vista de la turbina por el extremo e interrupciones ópticas',secenek:secim('akis','Flujo respiratorio',['Flujo bajo','Flujo alto']),
    ciz(S,t,p) {
      const hz=p.akis==='Flujo bajo'?.18:.4, tur=t*hz, cx=100,cy=112;
      // Optik eksen sayfaya diktir. Sabit ışık noktası kanat ucundaki opak sektörün ortasından geçer.
      const acik=z=>((z*4%1)+1)%1>.24;
      const isik=acik(tur);
      let res=S.daire(cx,cy,74,{dolgu:'chip',renk:'muted'})+S.daire(cx,cy,65,{dolgu:'basic-soft',renk:'muted'});
      for(let i=0;i<4;i++) {
        res+='<g transform="translate(100 112) rotate('+(tur*360+i*90)+')">'+
          parca(S,'M-6 -10 Q-17 -28 -21 -53 Q-12 -60 0 -59 Q8 -43 8 -19 L5 -9 Z','basic','basic')+'</g>';
      }
      res+=S.daire(cx,cy,12,{dolgu:'chip',renk:'muted',w:3})+
        S.daire(cx,cy-53,4,{dolgu:isik?'warn':'ink',renk:'ink'})+S.t(100,20,'Haz de luz',ortala)+
        S.cizgi([ [100,26],[100,49] ],{renk:'muted',w:1})+S.t(100,204,'Turbina · axial',ortala);
      const sinyal=[];
      for(let i=0;i<=138;i++){
        const y=acik(tur-(138-i)/90*hz)?89:136;
        if(i) sinyal.push([199+i,sinyal.at(-1)[1]]);
        sinyal.push([199+i,y]);
      }
      return res+S.t(271,49,'Detector',ortala)+S.cizgi([ [198,71],[198,153],[343,153] ],{renk:'muted'})+
        S.cizgi(sinyal,{renk:'clin'})+S.t(338,178,'Tiempo →',{a:'end'});
    },
    metin:p=>(p.akis==='Flujo bajo'?'Con flujo bajo, los intervalos entre las interrupciones ópticas son más largos.':'Al aumentar el flujo, las aspas cruzan el haz de luz con más frecuencia.')+' La traza muestra de forma esquemática la luz que llega al detector. [[K6 s. 153]]'
  });
  function cihaz(el, ad, dosya, boy, giris, noktalar) {
    return SEKIL.cizim(el,{baslik:ad,giris,gorunumler:[{ad:'Sección',resim:'../img/fizik/08b-'+dosya+'.webp',en:1024,boy,noktalar:noktalar.map(([x,y,ad,metin])=>({x,y,ad,metin}))}]});
  }

  const pnomotakografResmi = el => cihaz(el,'Neumotacógrafo','pnomotakograf',512,'Localice la malla por la que pasa el gas y las dos vías de presión independientes. [[K6 s. 153–154]]',[
    [491,341,'Malla metálica','La fina red que cubre la sección del tubo opone una pequeña resistencia al paso del gas. [[K6 s. 153]]'],
    [382,229,'Primera toma de presión','El orificio de la pared transmite al tubo fino la presión de un lado de la malla. [[K6 s. 153]]'],
    [643,229,'Segunda toma de presión','La presión del lado opuesto se muestrea por una toma distinta. [[K6 s. 153]]'],
    [688,43,'Sensor de presión','Los dos sensores permiten medir la pequeña diferencia de presión entre ambos lados de la malla. [[K6 s. 153]]'],
    [555,354,'Calentador','Un calentador eléctrico alrededor de la malla evita la condensación. [[K6 s. 154]]']
  ]);

  const rotametreResmi = el => cihaz(el,'Flujómetro de orificio variable','rotametre',1536,'Siga el recorrido desde la entrada de gas hasta la salida superior y después elija el nivel de lectura. [[K6 s. 150–151]]',[
    [118,1236,'Entrada de gas','El flujo de gas que entra por abajo empuja el flotador hacia arriba. [[K6 s. 150–151]]'],
    [817,1222,'Mando de ajuste','El mando regula el flujo mediante la válvula de aguja. [[K6 s. 150]]'],
    [538,1237,'Válvula de aguja','El flujo de gas que va al tubo de vidrio se regula con precisión mediante la abertura de la válvula. [[K6 s. 150]]'],
    [617,303,'Tubo de vidrio cónico','El ensanchamiento del tubo hacia arriba facilita que el gas pase alrededor del flotador que asciende. [[K6 s. 150–151]]'],
    [511,744,'Borde superior de lectura','En un flotador de cara superior plana, lea la escala a la altura del borde superior. [[K6 s. 151]]'],
    [512,819,'Estrías','Las estrías hacen girar el flotador y reducen la probabilidad de que se adhiera a la pared. [[K6 s. 151]]']
  ]);
  const spirometreResmi = el => cihaz(el,'Espirómetro de Benedict–Roth','spirometre',936,'Localice la campana donde se recoge el gas y las piezas que le permiten moverse libremente. [[K6 s. 156–157]]',[
    [511,306,'Campana móvil','El desplazamiento de la campana rígida es proporcional al cambio de volumen del espirómetro. [[K6 s. 156]]'],
    [932,542,'Contrapeso','La campana, equilibrada estáticamente, puede subir y bajar libremente. [[K6 s. 156]]'],
    [293,667,'Sello de agua','El agua mantiene la estanqueidad entre la campana y la base fija durante el movimiento de la campana. [[K6 s. 156]]'],
    [769,890,'Base fija','La base de la cámara cuyo volumen cambia es fija. [[K6 s. 156]]'],
    [511,521,'Entrada de gas','El gas que procede de la abertura de la vía aérea se recoge en la cámara para medir directamente el volumen. [[K6 s. 156]]']
  ]);

  // Her görünüm kendi kit öğesini alır. Görünüm değişince önceki çizimin gözlemcileri kapatılır.
  function cihazGorunumu(el,sahne,resim) {
    const grup=document.createElement('div'), alan=document.createElement('div');
    grup.className='seg fk08b-gorunum';
    grup.setAttribute('role','group'); grup.setAttribute('aria-label','Vista del equipo');
    el.append(grup,alan);
    let temizle;
    const dugmeler=['Funcionamiento','Identificar piezas'].map((ad,i)=>{
      const b=document.createElement('button');
      b.type='button'; b.textContent=ad; grup.append(b);
      b.onclick=()=>goster(i);
      return b;
    });
    function goster(i) {
      temizle?.();
      const kutu=document.createElement('div');
      alan.replaceChildren(kutu);
      dugmeler.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
      temizle=i?resim(kutu):SEKIL.sahne(kutu,sahne);
    }
    goster(0);
    return ()=>temizle?.();
  }

  VIZ.fk08b_rotametre = el => cihazGorunumu(el,{
    ...boyut,vb:[360,282],vbDar:[360,282],baslik:'Nivel de lectura del flotador en el tubo de vidrio cónico',
    param:[{id:'akis',ad:'Flujo de gas (rel.)',min:1,max:5,adim:.1,deger:3}],
    secenek:secim('bicim','Flotador',['Cara sup. plana','Esférico']),
    ciz(S,t,p) {
      const u=(p.akis-1)/4, y=173-98*u, kure=p.bicim==='Esférico';
      const igne=145+8*u;
      let res=parca(S,'M93 37 L109 205 H157 L174 37 Z','basic-soft')+
        parca(S,'M91 37 V29 H119 V13 H126 V37 Z M140 37 V13 H147 V29 H176 V37 Z')+
        parca(S,'M107 205 H159 V217 H190 V213 H201 V250 H187 V243 H44 V218 H107 Z')+
        parca(S,'M44 225 H115 V205 H149 V232 H122 V237 H44 Z','basic-soft','none')+
        parca(S,`M${igne-17} 230 L${igne+7} 224 H203 V236 H${igne+7} Z`,'muted','ink')+
        S.kutu(196+7*u,212,22,36,{r:5,dolgu:'chip',renk:'muted'});
      for(let i=0;i<3;i++) res+=S.cizgi([ [201+7*u+5*i,216],[201+7*u+5*i,244] ],{renk:'muted',w:1});
      for(const taraf of [-1,1]){
        const kenar=133+taraf*(22+4*u);
        res+=iz(S,[ [52,231],[113,231],[130+taraf*4,206],[kenar,y+12],[kenar,y-7],[133+taraf*9,42],[133+taraf*3,18] ],t,'basic',6,.18+.18*u);
      }
      if(kure){
        res+=S.daire(133,y,18,{dolgu:'muted',renk:'ink'})+
          parca(S,`M119 ${y-4} q2 -9 10 -10`,'none','paper',2);
      } else {
        res+=parca(S,`M113 ${y} H153 L145 ${y+22} Q133 ${y+28} 121 ${y+22} Z`,'muted','ink');
        for(let i=0;i<4;i++){
          const dx=(i*9+t*12)%36;
          res+=S.cizgi([ [115+dx,y+3],[124+dx*.52,y+20] ],{renk:'paper',w:1.4});
        }
      }
      for(let i=0;i<15;i++) res+=S.cizgi([ [180,45+i*10],[i%2?186:192,45+i*10] ],{renk:'muted',w:1.4});
      return res+S.cizgi([ [113,y],[202,y] ],{renk:'clin',kesik:true,w:2})+
        S.t(206,y+5,kure?'Centro':'Borde superior')+S.t(160,21,'Salida')+
        S.t(224,235,'Válvula de aguja')+S.t(42,261,'Entrada de gas');
    },
    metin:p=>'Al aumentar el flujo, el flotador asciende y el área de paso a su alrededor se ensancha. '+
      (p.bicim==='Esférico'?'Lea el flotador esférico por su centro.':'Lea el flotador de cara superior plana por su borde superior.')+' [[K6 s. 150–151]]'
  },rotametreResmi);

  VIZ.fk08b_pnomotakograf = el => cihazGorunumu(el,{
    ...boyut,baslik:'Sentido del flujo y diferencia de presión a través de la malla',secenek:secim('yon','Sentido',['A la derecha','A la izquierda']),
    ciz(S,t,p) {
      const saga=p.yon==='A la derecha';
      let res='';
      for(const [x,yuksek] of [ [124,saga],[237,!saga] ]) {
        res+=parca(S,`M${x-3} 93 V62 H${x+3} V93 Z`,'basic-soft')+
          S.daire(x,49,16,{dolgu:'chip',renk:'muted'})+
          S.cizgi([ [x-10,52],[x-4,52],[x-1,yuksek?39:47],[x+3,52],[x+10,52] ],{renk:'clin'});
      }
      res+=S.t(124,21,saga?'P alta':'P baja',ortala)+S.t(237,21,saga?'P baja':'P alta',ortala);
      for(const yon of [-1,1]){
        const y=h=>129+yon*h;
        res+=parca(S,`M14 ${y(14)} H59 Q70 ${y(14)} 81 ${y(30)} Q87 ${y(37)} 98 ${y(37)} H261 Q274 ${y(37)} 280 ${y(29)} L300 ${y(14)} H346 V${y(21)} H303 L287 ${y(36)} Q276 ${y(44)} 262 ${y(44)} H98 Q82 ${y(44)} 75 ${y(35)} L56 ${y(21)} H14 Z`);
      }
      for(const d of [-1,0,1]){
        const yol=[ [18,129+d*8],[59,129+d*8],[94,129+d*22],[262,129+d*22],[302,129+d*8],[342,129+d*8] ];
        res+=iz(S,saga?yol:yol.reverse(),t,'basic',8);
      }
      res+='<ellipse cx="180" cy="129" rx="10" ry="38" fill="'+S.renk('paper')+'" stroke="'+S.renk('warn')+'" stroke-width="4"/>';
      for(let j=-3;j<=3;j++) {
        const dx=j*2.4,h=36*Math.sqrt(1-(dx/10)**2);
        res+=S.cizgi([ [180+dx,129-h],[180+dx,129+h] ],{renk:'muted',w:.9});
      }
      for(let j=-4;j<=4;j++) {
        const dy=j*8,w=9*Math.sqrt(1-(dy/37)**2);
        res+=S.cizgi([ [180-w,129+dy],[180+w,129+dy] ],{renk:'muted',w:1});
      }
      return res+S.t(180,199,'Malla metálica',ortala);
    },metin:p=>(p.yon==='A la derecha'?'Toma izquierda':'Toma derecha')+' muestrea el lado de alta presión de la malla. Si el flujo cambia de sentido, cambia el signo de la diferencia de presión. [[K6 s. 153–154]]'
  },pnomotakografResmi);

  VIZ.fk08b_spirometre = el => cihazGorunumu(el,{
    ...boyut,vb:[360,250],vbDar:[360,250],baslik:'Medición directa del volumen con una campana de sello de agua',hareket:false,
    param:[{id:'hacim',ad:'Gas en la campana (relativo)',min:0,max:100,adim:1,deger:45,birim:'%'}],
    ciz(S,t,p) {
      const yuk=p.hacim*.47, ust=119-yuk, agirlik=81+yuk;
      let res=parca(S,'M62 135 V218 Q62 226 70 226 H205 Q213 226 213 218 V135','basic-soft','none')+
        parca(S,'M58 123 V220 Q58 231 70 231 H206 Q218 231 218 220 V123 H212 V219 Q212 225 205 225 H70 Q64 225 64 219 V123 Z')+
        S.cizgi([ [64,138],[212,138] ],{renk:'basic'})+
        parca(S,`M78 ${ust+86} V${ust+8} Q78 ${ust} 87 ${ust} H189 Q198 ${ust} 198 ${ust+8} V${ust+86} H192 V${ust+9} Q192 ${ust+6} 186 ${ust+6} H90 Q84 ${ust+6} 84 ${ust+10} V${ust+86} Z`,'chip')+
        parca(S,'M18 206 H129 V133 H139 V211 Q139 217 132 217 H18 Z','basic-soft')+
        S.cizgi([ [138,ust],[138,35],[142,29],[148,26],[267,26],[274,30],[278,36],[278,agirlik] ],{renk:'muted'})+
        S.daire(147,35,8,{dolgu:'chip',renk:'muted'})+S.daire(269,35,8,{dolgu:'chip',renk:'muted'})+
        parca(S,`M270 ${agirlik} Q278 ${agirlik-5} 286 ${agirlik} L289 ${agirlik+27} Q278 ${agirlik+34} 267 ${agirlik+27} Z`,'muted','ink');
      return res+S.t(19,193,'Gas')+S.t(279,182,'Contrapeso',ortala)+S.t(131,ust-10,'Campana',{a:'end'});
    },metin:p=>'A medida que se acumula gas en la campana, esta sube y el contrapeso baja. El borde de la campana sumergido en el agua mantiene la estanqueidad durante todo el movimiento. [[K6 s. 156–157]]'
  },spirometreResmi);
})();
