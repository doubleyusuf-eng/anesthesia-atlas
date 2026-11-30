(() => {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, liste) => ({id:'kip', ad, liste:liste.map(d => ({d, ad:d}))});
  const sayi = (n,hane=2) => n.toLocaleString('tr-TR',{maximumFractionDigits:hane});
  const hiz = {'Ortalama doku':1540, Hava:330, Su:1480, Kan:1570, Kemik:4000};
  const derinlik = (sure, ortam) => hiz[ortam]*sure/2000; // µs ve m/s → mm; gidiş-dönüş.
  VIZ.fk23_yanki = el => SEKIL.grafik(el,{
    baslik:'Gidiş-dönüş süresi ile derinlik', vb:[640,300], vbDar:[360,275],
    secenek:sec('Ortam',Object.keys(hiz)),
    x:{min:0,max:2,ad:'Gidiş-dönüş süresi (µs)',adimlar:[0,1,2]},
    y:{min:0,max:4,ad:'Derinlik (mm)',adimlar:[0,2,4]},
    param:[{id:'sure',ad:'Örnek dönüş süresi',min:0,max:2,adim:0.1,deger:2,birim:'µs'}],
    egriler:[{f:(t,p)=>derinlik(t,p.kip),renk:'accent'}],
    noktalar:p=>[{x:p.sure,y:derinlik(p.sure,p.kip)}],
    dikey:p=>[{x:p.sure}],
    okuma:p=>`<b>${p.kip}</b> için ses hızı ${sayi(hiz[p.kip])} m/s alındığında, seçtiğiniz ${sayi(p.sure)} µs sürenin karşılığı ${sayi(derinlik(p.sure,p.kip),3)} mm derinliktir. [[K6 s. 378]] [[K6 s. 387]]`
  });

  VIZ.fk23_prob = el => SEKIL.cizim(el,{
    baslik:'Doğrusal ultrason probunun kesiti',
    giris:'Önce seramik sırayı, ardından dokuyla temas eden yüzeyi seçin. [[K6 s. 380]]',
    gorunumler:[{ad:'Başlık kesiti',resim:'img/fizik/23-prob.webp',en:1024,boy:936,kirp:[0,545,1024,391],noktalar:[
      {x:125,y:846,ad:'Seramik eleman',metin:'İnce piezoelektrik dilimin kalınlığı hedef rezonans frekansında yarım dalga boyuna karşılık gelir. [[K6 s. 380]]'},
      {x:575,y:846,ad:'Doğrusal dizi',metin:'Yan yana yerleştirilen dönüştürücülerin her biri bağımsız uyarılabilir ve yankı alabilir. [[K6 s. 380]]'},
      {x:742,y:886,ad:'Dokuya bakan kaplama',metin:'Silikon kauçuk veya benzeri kaplama dokuyla akustik uyum sağlayarak sesin iletimini artırır. [[K6 s. 380]]'}
    ]}]
  });

  const scene = {vb:[500,240],vbDar:[360,240],hareket:true,sure:4};
  const path = (S,d,fill,stroke='none',width=1) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linejoin="round"/>`;
  const group = (transform,shape) => `<g transform="${transform}">${shape}</g>`;
  const samples = (n,fn) => Array.from({length:n},(_,i)=>fn(i/(n-1)));
  const label = (S,x,y,text) => S.t(x,y,text,{a:'middle',c:'b'});
  const faded = (shape,opacity) => `<g opacity="${opacity}">${shape}</g>`;
  function head(S,x,y,scale=1,angle=0) {
    let shape=path(S,'M-12 -49 H12 Q12 -29 26 -24 L43 -19 Q49 -17 49 -10 V-2 H-49 V-10 Q-49 -17 -43 -19 L-26 -24 Q-12 -29 -12 -49Z','chip','muted',1.5);
    for(let i=0;i<12;i++) shape+=path(S,`M${i*8-47} -13 h6 v10 h-6Z`,'warn','muted',0.6);
    shape+=path(S,'M-49 -3 Q0 -1 49 -3 L48 2 Q0 5 -48 2Z','basic','muted');
    return group(`translate(${x} ${y}) rotate(${angle}) scale(${scale})`,shape);
  }
  function tissue(S,x,y,w,h) {
    let marks='';
    for(let i=0;i<9;i++){
      const v=h*(i+.5)/9;
      marks+=path(S,`M0 ${v} q${w*.23} -7 ${w*.5} 0 t${w*.5} 0`,'none','clin',1);
    }
    return group(`translate(${x} ${y})`,path(S,`M0 0h${w}v${h}H0Z`,'clin-soft')+faded(marks,.22));
  }
  VIZ.fk23_dizi = el => SEKIL.sahne(el,{
    ...scene,baslik:'Kristal dizisinde dalga cephelerinin birleşmesi',
    secenek:sec('Uyarı zamanlaması',['Eşzamanlı','Kısa gecikme','Uzun gecikme']),
    ciz(S,t,p){
      const x=S.w/2, slope={'Eşzamanlı':0,'Kısa gecikme':.23,'Uzun gecikme':.43}[p.kip];
      const normal=Math.sqrt(1-slope*slope), base=20+103*((t/4+.32)%1);
      let s=tissue(S,12,65,S.w-24,153)+head(S,x,60,1.32), tangent=[];
      for(let i=0;i<12;i++){
        const dx=(i-5.5)*10.56, r=base-dx*slope;
        if(r<=0) continue;
        const cx=x+dx, y=65;
        s+=faded(path(S,`M${cx-r} ${y} a${r} ${r} 0 0 0 ${2*r} 0`,'none','basic',1.3),.46);
        tangent.push([cx+r*slope,y+r*normal]);
      }
      const px=x+base*slope, py=65+base*normal;
      return s+S.cizgi(tangent,{renk:'accent',w:3.5})+S.ok([ [px,py],[px+21*slope,py+21*normal] ],{renk:'accent'})+label(S,x,237,'Birleşik dalga cephesi');
    },metin:p=>p.kip==='Eşzamanlı'?'Birlikte uyarılan kristallerin ortak cephesi prob yüzüne paraleldir. [[K6 s. 380–381]]':'Elemanlar arasındaki ardışık gecikme ortak cepheyi eğer. Gecikme büyüdükçe ışın daha eğik ilerler. [[K6 s. 380–381]]'
  });

  // Aynı iki sınır, üç ekranın da sinyal kaynağıdır.
  const boundary=(u,t)=>.58+.1*Math.cos(2*Math.PI*t/4)+.07*Math.sin(2*Math.PI*(u-.5));
  VIZ.fk23_goruntu = el => SEKIL.sahne(el,{
    ...scene,baslik:'Hareketli doku sınırının üç kaydı',secenek:sec('Görüntü kipi',['A-modu','B-modu','M-modu']),
    ciz(S,t,p){
      const x=44,y=29,w=S.w-69,h=162, a=p.kip==='A-modu',m=p.kip==='M-modu';
      const Y=v=>y+v*h, X=u=>x+u*w;
      let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgb(21 28 33)"/>`;
      if(a){
        const pulse=(u,c)=>Math.exp(-((u-c)**2)/.00013);
        s+=S.cizgi(samples(320,u=>[X(u),Y(.92-.33*pulse(u,.25)-.73*pulse(u,boundary(.5,t)))]),{renk:'#95e2dc',w:2.7});
      }else{
        s+=`<defs><pattern id="fk23-speckle" width="41" height="29" patternUnits="userSpaceOnUse">`;
        for(let k=0;k<54;k++){
          const v=Math.sin(k*12.73)*7843, brightness=.12+.37*(.5+.5*Math.cos(k*1.8));
          s+=`<ellipse cx="${41*(v-Math.floor(v))}" cy="${(k*17)%29}" rx="1.4" ry=".7" fill="white" opacity="${brightness}"/>`;
        }
        s+=`</pattern></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#fk23-speckle)"/>`;
        for(let k=0;k<12;k++){
          const depth=k/13+.035;
          s+=faded(S.cizgi(samples(70,u=>[X(u),Y(depth+.012*Math.sin(u*32+k))]),{renk:'#b8c0c5',kesik:true,w:1}),.24);
        }
        for(const v of [0,1]){
          const curve=samples(130,u=>[X(u),Y(v?(m?boundary(.5,t+(u-1)*6):boundary(u,t)):.25+(m?0:.035*Math.sin((u-.5)*4)))]);
          s+=faded(S.cizgi(curve,{renk:'#e8eef0',w:v?6:3}),v?.29:.23)+S.cizgi(curve,{renk:v?'#f5f7f7':'#aab4b8',w:v?2.6:1.5});
        }
        if(!m) s+=S.cizgi([ [X(.5),y],[X(.5),Y(1)] ],{renk:'#8fd6d2',kesik:true,w:1.4});
      }
      return s+label(S,x+w/2,222,a?'Derinlik →':m?'Zaman →':'Lateral konum →')+S.t(16,112,a?'Genlik':'Derinlik',{a:'middle',r:-90})+S.ok(a?[ [30,Y(1)],[30,y] ]:[ [30,y],[30,Y(1)] ],{renk:'muted',w:1});
    },metin:p=>({'A-modu':'Sabit sınırın küçük tepesi yerinde kalır. Hareketli sınırın güçlü yankısı derinlik ekseninde yer değiştirir. [[K6 s. 382]]','B-modu':'Sınırın konumu kesitteki derinliğini, parlaklığı yankı şiddetini verir. Kesikli çizgi tek örnekleme hattıdır. [[K6 s. 381–382]]','M-modu':'Aynı hattın ardışık kayıtlarında sabit sınır düz, hareketli sınır dalgalı iz bırakır. En yeni kayıt sağdadır. [[K6 s. 382]]'})[p.kip]
  });

  VIZ.fk23_doppler = el => SEKIL.sahne(el,{
    ...scene,baslik:'İki damarı kesen Doppler ışını',secenek:sec('Örnekleme',['Sürekli dalga','Atımlı · yüzeysel','Atımlı · derin']),
    ciz(S,t,p){
      const x=S.w/2, w=S.w-40;
      let s=tissue(S,20,57,w,155);
      for(const [i,y] of [103,169].entries()){
        let lumen=path(S,`M${-w/2} -10 Q0 -14 ${w/2} -10 V10 Q0 7 ${-w/2} 10Z`,'clin-soft','clin',3);
        lumen+=path(S,`M${-w/2} -7 Q0 -11 ${w/2} -7 M${-w/2} 7 Q0 4 ${w/2} 7`,'none','clin',.9);
        for(let j=0;j<15;j++){
          const u=(j/15+(i?-1:1)*t*(i?.14:.22)+2)%1;
          lumen+=`<ellipse cx="${(u-.5)*(w-12)}" cy="${3*Math.sin(j)}" rx="5.8" ry="3.2" fill="${S.renk('clin')}"/>`;
          lumen+=`<ellipse cx="${(u-.5)*(w-12)}" cy="${3*Math.sin(j)-.2}" rx="2.8" ry="1.1" fill="${S.renk('clin-soft')}" opacity=".65"/>`;
        }
        s+=group(`translate(${x} ${y}) rotate(-9)`,lumen);
      }
      s+=head(S,x,52,.83)+S.cizgi([ [x,56],[x,211] ],{renk:'muted',kesik:true});
      const cw=p.kip==='Sürekli dalga', mid=p.kip==='Atımlı · derin'?169:103;
      const lo=cw?57:mid-8,hi=cw?210:mid+8;
      return s+S.cizgi([ [x,lo],[x,hi] ],{renk:'accent',w:4})+path(S,`M${x-10} ${lo}h20 M${x-10} ${hi}h20`,'none','accent',2)+label(S,x,236,cw?'Tüm hat':'Seçilen hacim');
    },metin:p=>p.kip==='Sürekli dalga'?'Işının kestiği iki damarın akımı aynı kayda girer. [[K6 s. 383]]':`Örnekleme kapısı ${p.kip.includes('derin')?'derindeki':'yüzeydeki'} damara yerleşir. Hız bilgisi yalnız bu hacimden gelir. [[K6 s. 383]] Şekildeki damar açısı şematiktir. Akım ışına dik olursa Doppler etkisi kaybolur. [[K6 s. 392]]`
  });

  VIZ.fk23_zayiflama = el => SEKIL.sahne(el,{
    ...scene,baslik:'Dokuda ilerleyen dalganın zayıflaması',param:[{id:'f',ad:'Prob frekansı',min:2,max:19,adim:1,deger:8,birim:'MHz'}],
    ciz(S,t,p){
      const l=34,w=S.w-65,y=119;
      const amp=u=>57*Math.exp(-u*(.6+p.f/4)), Y=(u,sign)=>y+sign*amp(u);
      let s=tissue(S,l,50,w,139);
      for(const sign of [-1,1]) s+=S.cizgi(samples(90,u=>[l+w*u,Y(u,sign)]),{renk:'muted',kesik:true,w:1.4});
      return s+S.cizgi(samples(450,u=>[l+w*u,y+amp(u)*Math.sin(2*Math.PI*(u*p.f*1.3-t))]),{renk:'basic',w:2.4})+label(S,S.w/2,218,'Dokuda ilerleme →')+S.t(l,31,'Genlik zarfı',{c:'b'});
    },metin:p=>`${p.f} MHz · Frekans yükseldikçe dalga boyu kısalır ve aynı yol boyunca genlik daha fazla azalır. Zarf nitel bir karşılaştırmadır. [[K6 s. 384–385]]`
  });
  const z={Hava:0.0004,Yağ:1.38,Su:1.48,Kan:1.65,Kas:1.70,Kemik:7.80};
  const reflection=material=>((z[material]-z.Kas)/(z[material]+z.Kas))**2;
  VIZ.fk23_yansima = el => SEKIL.sahne(el,{
    ...scene,baslik:'Doku sınırında şiddetin paylaşılması',secenek:sec('İkinci ortam',['Kemik','Kas','Kan','Yağ','Su','Hava']),
    ciz(S,t,p){
      const mid=S.w/2,w=mid-20,r=reflection(p.kip),y=116;
      let s=tissue(S,20,55,w,118)+path(S,`M${mid} 55h${w}v118h-${w}Z`,'basic-soft');
      s+=label(S,mid-w/2,36,'Kas')+label(S,mid+w/2,36,p.kip);
      s+=path(S,`M${mid} 54v121`,'none','muted',2);
      const phase=(t/4+.32)%1;
      function packet(cx,amp,col){
        return S.cizgi(samples(80,u=>[cx+(u-.5)*40,y+amp*Math.sin(4*Math.PI*u)*Math.sin(Math.PI*u)**2]),{renk:col,w:2.8});
      }
      if(phase<.5) s+=packet(mid-(w-22)*(1-2*phase),28,'accent');
      else{
        const d=(phase*2-1)*(w-22);
        if(r>0) s+=packet(mid-d,28*Math.sqrt(r),'clin');
        if(r<1) s+=packet(mid+d,28*Math.sqrt(1-r),'basic');
      }
      return s+label(S,mid-w/2,201,'← Yansıyan')+label(S,mid+w/2,201,'Geçen →')+label(S,mid-w/2,226,'%'+sayi(r*100,3))+label(S,mid+w/2,226,'%'+sayi((1-r)*100,3));
    },metin:p=>`Kasın empedansı 1,70 MRayl, ikinci ortamınki ${sayi(z[p.kip],4)} MRayl. Sınır gelen şiddetin %${sayi(100*reflection(p.kip),3)} kadarını yansıtır. [[K6 s. 386–387]]`
  });

  VIZ.fk23_cozunurluk = el => SEKIL.sahne(el,{
    ...scene,baslik:'Hedefleri ayıran atım ve ışın',secenek:sec('İncele',['Aksiyal','Lateral','Yakın alan · dar prob','Yakın alan · geniş prob']),
    param:[{id:'f',ad:'Frekans',min:2,max:19,deger:8,adim:1,birim:'MHz'}],
    ciz(S,t,p){
      const wide=p.kip==='Yakın alan · geniş prob', aperture=wide?34:24;
      const x=S.w*.37, near=79+p.f*3.7+(wide?32:0),ax=p.kip==='Aksiyal',lat=p.kip==='Lateral',far=!ax&&!lat;
      const width=y=>y<near?aperture-(aperture-9)*(y-47)/(near-47):9+(y-near)*.34;
      let s=tissue(S,12,47,S.w-24,161)+head(S,x,45,aperture/48);
      const ys=[47,near,207];
      s+=S.cizgi([...ys.map(y=>[x-width(y),y]),...ys.slice().reverse().map(y=>[x+width(y),y]),[x-width(47),47]],{renk:'basic',dolgu:'basic-soft',w:1.7});
      if(far){
        s+=path(S,`M${x+10} ${near}H${S.w-26}`,'none','muted');
        return s+S.t(x+49,(near+51)/2,'Fresnel',{c:'b'})+S.t(x+49,(near+213)/2,'Fraunhofer',{c:'b'});
      }
      const targets=ax?[ [x,106],[x,130] ]:[ [x-11,131],[x+11,131] ];
      for(const [cx,cy] of targets) s+=path(S,`M${cx-5} ${cy}q3 -5 9 -2l2 4q-7 3 -11 -2Z`,'warn','ink',1);
      const center=77+(t/4)*88, length=13+40*(19-p.f)/17;
      s+=S.cizgi(samples(66,u=>[x+8*Math.sin(u*4*Math.PI)*Math.sin(Math.PI*u),center+length*(u-.5)]),{renk:'accent',w:2});
      const lx=x+57;
      const traceWidth=S.w-lx-28;
      const spread=ax?.055+.13*(19-p.f)/17:width(131)/95;
      const echo=(u,c)=>Math.exp(-.5*((u-c)/spread)**2);
      const trace=samples(100,u=>[lx+u*traceWidth,165-34*(echo(u,.35)+echo(u,.65))]);
      return s+S.t(lx,85,ax?'Atım uzunluğu':'Işın genişliği',{c:'b'})+S.t(lx,111,ax?'Eksenel yankılar':'Yanal yankılar')+S.cizgi(trace,{renk:'accent',w:2.4})+label(S,S.w/2,233,ax?'Hedefler aynı ışın ekseninde':'Hedefler aynı derinlikte');
    },metin:p=>p.kip==='Aksiyal'?'Yüksek frekansta aynı sayıda çevrim daha kısa yer kaplar. Art arda iki hedeften gelen yankılar daha kolay ayrılır. [[K6 s. 388]]':p.kip==='Lateral'?'Yan yana hedeflerin ayrımını, bulundukları derinlikteki ışın genişliği belirler. [[K6 s. 388]]':'Aynı frekansta geniş probun yakın alanı daha derindir. Aynı probda frekans yükseldikçe yakın alan uzar. Uzak alanda ışın açılır. [[K6 s. 389]]'
  });

  const focalOptions=sec('Odak konumu',['Yüzeysel','Derin']);
  const deep=p=>p.kip==='Derin';
  const beamText=p=>`${deep(p)?'Derin':'Yüzeysel'} odakta ışın daralır. ${p.f} MHz seçili. Frekans arttıkça ilerleyen atım daha çok zayıflar, sınırdan yansıyan kısım kristal dizisine geri döner. [[K6 s. 380]] [[K6 s. 384–386]] [[K6 s. 388–389]]`;
  VIZ.fk23_transduser3b = el => SEKIL.uc(el,{
    baslik:'Prob kesiti, ışın odağı ve yankı',secenek:focalOptions,
    param:[{id:'f',ad:'Prob frekansı',min:2,max:19,adim:1,deger:8,birim:'MHz'}],
    gorus:{target:[0,.82,0],dist:3.55,theta:.35,phi:1.37,fov:32,fitAspect:1.15,groundR:1.0},
    kur(K,G,A){
      const {THREE:T,put,std}=K;
      const mesh=(geo,mat,x,y,z)=>put(G,new T.Mesh(geo,mat),x,y,z);
      const block=(w,h,d,mat,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),mat,x,y,z);
      const tint=(color,opacity)=>new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide});
      const casing=new T.Shape();
      casing.moveTo(-.31,0);casing.lineTo(.31,0);casing.quadraticCurveTo(.33,.1,.23,.15);
      casing.quadraticCurveTo(.11,.21,.105,.41);casing.lineTo(-.105,.41);
      casing.quadraticCurveTo(-.11,.21,-.23,.15);casing.quadraticCurveTo(-.33,.1,-.31,0);
      mesh(new T.ExtrudeGeometry(casing,{depth:.14,bevelSize:.015,bevelThickness:.012,bevelSegments:3,steps:1}),std(0xdbdfde,.42),0,1.13,-.07);
      block(.17,.065,.12,std(0x77858b,.6),0,1.57,0);
      const wire=new T.CatmullRomCurve3([new T.Vector3(0,1.59,0),new T.Vector3(.025,1.65,0),new T.Vector3(.14,1.69,0)]);
      mesh(new T.TubeGeometry(wire,18,.031,10,false),std(0x667782,.65),0,0,0);
      const gold=std(0xe6a242,.42);
      for(let i=0;i<16;i++) block(.034,.055,.165,gold,(i-7.5)*.039,1.089,0);
      block(.65,.02,.17,std(0x529da7,.37),0,1.052,0);
      block(1.05,.89,.52,tint(0xe6ad97,.10),0,.595,0);
      block(1.05,.11,.52,std(0xbe9284,.72),0,.09,0);
      block(1.05,.016,.52,tint(0xd9a28d,.7),0,.15,0);
      const beamMat=tint(0x1688b8,.38);
      const segment=(top,bottom)=>mesh(new T.CylinderGeometry(top,bottom,1,48,1,true),beamMat,0,0,0);
      const above=segment(.31,.055), below=segment(.055,.18);
      const rings=[0,1,2].map(()=>mesh(new T.TorusGeometry(1,.056,8,48),tint(0x007bb5,.93),0,0,0));
      const echo=mesh(new T.TorusGeometry(1,.095,8,48),tint(0xe77f25,.95),0,0,0);
      const mark=A.etiket('Odak',[.12,.75,0]);
      A.etiket('Kristal dizisi',[-.24,1.09,.10]);
      A.etiket('Doku sınırı',[.37,.17,.17]);
      const top=1.043,end=.157;
      function placeRing(obj,y,f){
        const r=y>f?.055+(.31-.055)*(y-f)/(top-f):.055+(.18-.055)*(f-y)/(f-end);
        obj.position.y=y;obj.rotation.x=Math.PI/2;obj.scale.set(r,r*.42,r);
      }
      return {upd(dt,t,p){
        const f=deep(p)?.47:.77;
        for(const [obj,hi,lo] of [ [above,top,f],[below,f,end] ]){
          obj.position.y=(hi+lo)/2;obj.scale.set(1,hi-lo,.42);
        }
        mark.pos.y=f;
        const phase=(t*.34+.2)%1;
        rings.forEach((ring,i)=>{
          const u=phase*2-i*.035;
          ring.visible=u>=0&&u<=1;
          if(ring.visible){placeRing(ring,top-(top-end)*u,f);ring.material.opacity=.98*Math.exp(-u*(.35+p.f/13));}
        });
        echo.visible=phase>=.5;
        if(echo.visible){const u=phase*2-1;placeRing(echo,end+(top-end)*u,f);echo.material.opacity=.88*Math.exp(-(1+u)*(.35+p.f/13));}
      }};
    },metin:beamText,
    yedek(kutu){
      // Aynı denetimleri kullanarak WebGL olmadan bir kesit çiz.
      const host=kutu.closest('.sk-uc');
      const oynat=host.querySelector('.sk-oyn');
      if(oynat) oynat.hidden=true;
      const draw=()=>{
        const S=SEKIL.yardim(true), x=145;
        const f=host.querySelector('[data-s][aria-pressed="true"]').dataset.s==='Derin'?150:100;
        const freq=Number(host.querySelector('input[data-k="f"]').value);
        const body=tissue(S,15,58,330,141)+head(S,x,55,.8)
          +path(S,`M${x-37} 59 L${x-5} ${f} L${x-22} 194 H${x+22} L${x+5} ${f} L${x+37} 59Z`,'basic-soft','basic',2)
          +faded(S.ok([ [x,192],[x,71] ],{renk:'warn',w:3}),Math.exp(-freq/20))
          +S.t(x+46,f,'Odak')+S.t(x+45,196,'Doku sınırı');
        kutu.innerHTML=`<svg viewBox="0 0 360 218" role="img" aria-label="Prob, odak ve yansıyan atım">${body}</svg>`;
      };
      host.addEventListener('input',draw);
      host.addEventListener('click',draw);
      draw();
    }
  });

  VIZ.fk23_kavitasyon = el => SEKIL.sahne(el,{
    ...scene,baslik:'Sıvıdaki kabarcıktan taş yüzeyine şok dalgası',
    ciz(S,t){
      const u=(t/4+.16)%1, x=S.w*.48, y=124;
      const grow=u<.58,collapse=u>=.58&&u<.68;
      const r=grow?3+28*u/.58:collapse?31*(.68-u)/.1:0;
      let s=path(S,`M15 48H${S.w-15}v155H15Z`,'basic-soft');
      for(let i=0;i<8;i++)s+=faded(path(S,`M16 ${65+i*17}q35 -6 71 0t71 0t71 0t71 0`,'none','basic'),.20);
      if(r>0) s+=group(`translate(${x} ${y}) scale(${r/30})`,path(S,'M-30 0C-31 -17 -17 -32 1 -30C19 -31 31 -15 30 1C30 19 17 31 -1 30C-18 30 -29 17 -30 0Z','paper','basic',2)+path(S,'M-21 -5Q-18 -20 -3 -22','none','basic',3));
      if(!grow&&!collapse){
        const front=(u-.68)/.32*100;
        for(const offset of [0,7,14]) if(front>offset)s+=faded(path(S,`M${x} ${y-front+offset}a${front-offset} ${front-offset} 0 0 1 0 ${2*(front-offset)}`,'none','accent',2),.84);
      }
      let grain='';
      for(let i=0;i<62;i++){
        const a=i*2.4, radius=Math.sqrt((i+.5)/62);
        const dx=6+31*radius*Math.cos(a),dy=46*radius*Math.sin(a);
        grain+=path(S,`M${dx} ${dy}l2 -1.3l2 .8`,'none','warn',1);
      }
      const stone=path(S,'M-18 -51Q2 -69 24 -53L42 -37L48 -12L41 16L44 37L20 58L-6 55L-27 38L-34 15L-29 0L-35 -19Z','warn-soft','warn',2.8)
        +path(S,'M-18 -51L-6 -25L17 -12L24 -53 M-29 0L-6 -25 M17 -12L6 15L20 58 M6 15L-27 38 M6 15L41 16','none','warn',1.4)+faded(grain,.45);
      return s+group(`translate(${x+88} ${y})`,stone)+label(S,S.w/2,31,grow?'Düşük basınç · büyüme':collapse?'Basınç artışı · çökme':'Şok dalgası')+label(S,x+86,228,'Taş')+label(S,x-34,228,'Sıvı');
    },metin:()=> 'Yerel basınç buhar basıncının altına düşünce kabarcık büyür. Basınç yeniden yükseldiğinde çöker. Taş yakınındaki çökme yüzeye ulaşan bir şok dalgası üretebilir. [[K6 s. 390–391]]'
  });
  const heart={resim:'img/fizik/23-kalp.webp',en:1024,boy:683};
  VIZ.fk23_kalp = el => SEKIL.cizim(el,{
    baslik:'Toraks modelinde transtorasik ve transözofageal pencereler',
    giris:'Ön göğüs duvarı solda, omurga sağda. Pencereyi seçip probun kalple ilişkisini inceleyin. [[K6 s. 390]]',
    gorunumler:[
      {...heart,ad:'TTE',noktalar:[
        {x:166,y:293,ad:'Göğüs duvarındaki prob',metin:'Dışarıdaki başlık göğüs kafesinin dış yüzüne yerleştirilir. [[K6 s. 390]]'},
        {x:238,y:342,ad:'Kaburga',metin:'Kemik görüşü sınırlar. Göğüs duvarından yaklaşım ön kalp yapılarının değerlendirilmesine elverişlidir. [[K6 s. 390]]'}
      ]},
      {...heart,ad:'TOE',noktalar:[
        {x:677,y:303,ad:'Özofagustaki prob ucu',metin:'Özofagustaki başlık sol atriyumun hemen arkasındadır. [[K6 s. 390]]'},
        {x:584,y:274,ad:'Sol atriyum',metin:'Bu odacığın proba yakınlığı, sol atriyum ve apendiksinin ayrıntılı incelenmesini sağlar. [[K6 s. 390]]'},
        {x:561,y:351,ad:'Mitral kapak',metin:'Özofagustan yaklaşım mitral kapak için yakın bir pencere sunar. [[K6 s. 390]]'}
      ]}
    ]
  });
})();
