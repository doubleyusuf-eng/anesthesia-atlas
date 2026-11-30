(() => {
  'use strict';
  const VIZ = window.VIZ;
  const yaz = (n, basamak = 2) => n.toLocaleString('tr-TR', {maximumFractionDigits: basamak, useGrouping: false});
  const boyut = dar => [dar ? 320 : 550, 208];
  const ortala = {a: 'middle', c: 'b'};
  const param = (id, ad, min, max, adim, deger, birim) => ({id, ad, min, max, adim, deger, birim});
  const secim = (ad, liste) => ({id: 'secili', ad, liste: liste.map(d => ({d, ad: d}))});

  const sample = (count, fn) => Array.from({length:count+1}, (_,i) => fn(i/count));
  const oval = (S,x,y,rx,ry,color,fill='none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" style="fill:${S.renk(fill)};stroke:${S.renk(color)};stroke-width:1.6"/>`;

  // Her duvarı ayrı kalınlıkta çiz; lümenin üst ve alt sınırları aynı geometriden gelir.
  function lumen(S, top, bottom) {
    let svg = S.cizgi([...top,...bottom.slice().reverse(),top[0]],{renk:'none',dolgu:'basic-soft'});
    for (const edge of [top,bottom]) {
      const dy = edge === top ? -5 : 5;
      const outer = edge.map(([x,y]) => [x,y+dy]);
      svg += S.cizgi([...edge,...outer.reverse(),edge[0]],{renk:'muted',dolgu:'line',w:1.3});
    }
    return svg;
  }

  VIZ.fk08a_debi = el => SEKIL.sahne(el, {
    baslik:'Daralan kesitte akışın hızlanması', vb:boyut, hareket:true,
    param:[param('r','Çıkış yarıçapı',1,1.5,0.01,1,'cm')],
    ciz:(S,t,{r}) => {
      const x = u => 18+(S.w-36)*u;
      const radius = u => {
        const z = S.clamp((u-.28)/.43,0,1);
        return 49*(1+(r/1.5-1)*z*z*(3-2*z));
      };
      const path = level => sample(50,u => [x(u),100+level*radius(u)]);
      let svg = lumen(S,path(-1),path(1));
      for (const u of [0,1]) svg += oval(S,x(u),100,8,radius(u),'muted');
      // Eşit zaman aralıklı işaretler için geçiş süresi ∫A(x)dx / Q ile orantılıdır.
      const times = [0];
      for (let i=1;i<=60;i++) times.push(times[i-1]+(radius((i-.5)/60)/49)**2/60);
      for (const level of [-.56,.56]) {
        svg += S.cizgi(path(level),{renk:'basic',w:1,soluk:true});
        for (let i=0;i<8;i++) {
          const tau = (t*.12+i*times[60]/8)%times[60];
          const j = times.findIndex(a=>a>tau)-1;
          const u = (j+(tau-times[j])/(times[j+1]-times[j]))/60;
          svg += S.daire(x(u),100+level*radius(u),3,{dolgu:'basic',renk:'basic'});
        }
      }
      for (const [u,k] of [ [.1,1],[.67,(1.5/r)**2] ]) {
        svg += S.ok([ [x(u),100],[x(u+.12*k),100] ],{renk:'accent',w:3});
      }
      return svg+S.t(x(.2),28,'Giriş',ortala)+S.t(x(.8),28,'Çıkış',ortala)
        +S.t(x(.2),182,'r = 1,5 cm',ortala)+S.t(x(.8),182,'r = '+yaz(r)+' cm',ortala);
    },
    metin:({r})=>`Debi 6 L/dk iken çıkış alanı ${yaz(Math.PI*r*r)} cm², ortalama hız ${yaz(100/(Math.PI*r*r),1)} cm/s olur. Dar kesitte izler aynı sürede daha çok yol alır. [[K6 s. 137–138]]`
  });

  VIZ.fk08a_profil = el => SEKIL.sahne(el, {
    baslik:'Eşmerkezli tabakalar ve parabolik hız profili', vb:boyut, hareket:true,
    secenek:secim('İncelenen tabaka',['Merkez','Duvara yakın']),
    ciz:(S,t,{secili})=>{
      const cx=S.w*.16, cy=106, left=S.w*.36, right=S.w-14, R=47;
      const core=secili==='Merkez';
      let svg=lumen(S,[ [left,cy-R],[right,cy-R] ],[ [left,cy+R],[right,cy+R] ]);
      for(let i=4;i>=0;i--) {
        const selected=core ? i===0 : i===3;
        svg+=oval(S,cx,cy,(i+1)*R/5,(i+1)*R/5,selected?'accent':'muted',selected?'accent':'basic-soft');
      }
      const start=left+9, length=right-start-12;
      const point = level => [start+length*(1-level**2),cy+level*R];
      svg+=S.cizgi(sample(40,u=>point(2*u-1)),{renk:'muted',kesik:true,w:1.3});
      for(let i=-3;i<=3;i++) {
        const level=i*.26, y=cy+level*R;
        const color=(core?i===0:Math.abs(i)===3)?'accent':'basic';
        const line=[ [start,y],point(level) ];
        svg+=S.ok(line,{renk:color,w:2})+S.akis(line,t,{renk:color,n:2,hiz:.35,r:3});
      }
      return svg+S.t(cx,35,'Enine',ortala)+S.t((left+right)/2,35,'Boyuna',ortala)
        +S.t(S.w/2,185,core?'Merkez tabakası':'Duvara yakın tabaka',ortala);
    },
    metin:({secili})=>`${secili==='Merkez'?'Vurgulanan merkez tabakası aynı sürede en uzağa gider.':'Vurgulanan halkanın iki yanı boyuna kesitte eşit kısa oklarla görünür.'} Kesikli eğri hız oklarının uçlarını birleştirir. [[K6 s. 138–139]]`
  });

  VIZ.fk08a_tup = el => SEKIL.grafik(el, {
    baslik:'Tüp yarıçapı ile laminer debi arasındaki ilişki', vb: boyut,
    x:{min:1,max:2,ad:'Yarıçap / ilk yarıçap',adimlar:[1,1.5,2]},
    y:{min:0,max:16,ad:'Debi / ilk debi',adimlar:[0,4,8,12,16]},
    param:[param('r','Yarıçap oranı',1,2,0.01,2,'kat'),param('l','Uzunluk oranı',1,16,1,1,'kat')],
    egriler:[{f:(r,p) => r**4/p.l, renk:'accent'}],
    noktalar:p => [{x:p.r,y:p.r**4/p.l}],
    okuma:p => `Basınç farkı ve viskozite sabitken seçilen tüpün debisi başlangıcın ${yaz(p.r**4/p.l,3)} katı, direnci ${yaz(p.l/p.r**4,3)} katıdır. [[K6 s. 141–142]]`,
  });

  const re = v => 1000*.02*v/.00089;
  VIZ.fk08a_re = el => SEKIL.sahne(el, {
    baslik:'Duvar engelinin gerisinde değişen akım deseni', vb:boyut, hareket:true,
    param:[param('v','Ortalama hız',0.01,0.2,0.001,0.2,'m/s')],
    ciz:(S,t,{v})=>{
      const n=re(v), transition=n>=2000, turbulent=n>4000;
      const x=u=>12+(S.w-24)*u;
      const bump=u=>Math.max(0,1-Math.abs((u-.32)/.085))*24;
      const edge=sample(80,u=>[x(u),57+bump(u)]);
      let svg=lumen(S,edge,[ [12,154],[S.w-12,154] ]);
      for(let i=0;i<5;i++) {
        const level=(i+.7)/5.5;
        const flow=sample(64,u=>{
          const deflection=24*Math.exp(-(((u-.32)/.09)**2))*(1-level);
          const wave=turbulent?Math.min(1,Math.max(0,(u-.33)*6))*8*
            (Math.sin(32*u+2*i-t*1.8)+.42*Math.sin(49*u-i+t)):0;
          const wake=transition?12*(1-level)*Math.exp(-(((u-.48)/.12)**2)):0;
          return [x(u),57+97*level+deflection+wave+wake];
        });
        svg+=S.cizgi(flow,{renk:'basic',w:1.5})+S.akis(flow,t,{renk:'basic',r:2.6,n:4,hiz:v+.035});
      }
      if(transition) {
        const wake=sample(48,u=>[x(.44)+Math.cos(2*Math.PI*u)*S.w*.046,69+7*Math.sin(2*Math.PI*u)]);
        svg+=S.cizgi(wake,{renk:'accent',w:2})+S.akis(wake,t,{renk:'accent',r:3,n:2,hiz:.42,ters:true});
      }
      return svg+S.t(S.w/2,28,'Re ≈ '+yaz(n,0),ortala)+S.t(S.w/2,188,
        turbulent?'Türbülans baskın':transition?'Geçiş · yerel girdap':'Laminer baskın',ortala);
    },
    metin:({v})=>`Su örneğinde ${yaz(v,3)} m/s için Re ≈ ${yaz(re(v),0)}. Engel arkasındaki izler akım rejimini şematik olarak gösterir. [[K6 s. 142–144]]`
  });

  // Aynı kaydırıcı WebGL desteklenmediğinde boyuna kesiti günceller.
  function yedek(kutu, baslik, ciz) {
    const el=kutu.closest('.sk-uc'), input=el.querySelector('input[type=range]');
    el.querySelector('.btn-row')?.remove();
    function draw() {
      const S=SEKIL.yardim(true);
      kutu.innerHTML=`<svg class="sk-svg" viewBox="0 0 340 210" role="img" aria-label="${baslik}">${ciz(S,+input.value)}</svg>`;
    }
    input.addEventListener('input',draw);
    draw();
  }

  function izleyiciler(K,G,adet,renk,r) {
    const {THREE}=K;
    const mesh=new THREE.InstancedMesh(new THREE.SphereGeometry(r,8,6),K.std(renk,.45),adet);
    G.add(mesh);
    mesh.frustumCulled=false;
    const transform=new THREE.Matrix4();
    return (konum)=>{
      for(let i=0;i<adet;i++) {
        const [x,y,z]=konum(i);
        mesh.setMatrixAt(i,transform.makeTranslation(x,y,z));
      }
      mesh.instanceMatrix.needsUpdate=true;
    };
  }

  VIZ.fk08a_poiseuille3b = el => SEKIL.uc(el,{
    baslik:'Eşit uzunluktaki tüplerde laminer akım',
    gorus:{target:[0,.44,0],dist:2.2,theta:.32,phi:1.35,fitAspect:1.4},
    param:[param('r','Alt tüpün yarıçap oranı',1,2,.05,2,'kat')],
    kur(K,G,A) {
      const {THREE,put,cylG,glass,lathe,MAT}=K;
      const R=.079, length=1.3;
      const tubes=[.68,.28].map((y,j)=>{
        const color=j?0xcb661d:0x1564ad;
        const wall=put(G,new THREE.Mesh(cylG(1,1,length,48,true),glass(0xb5d8e6,.25)),0,y,0,0,0,-Math.PI/2);
        const rings=[-.65,.65].map(x=>put(G,new THREE.Mesh(new THREE.TorusGeometry(1,.045,8,48),MAT.metal),x,y,0,0,Math.PI/2));
        const profile=put(G,lathe(sample(18,u=>[u,1-u*u]),glass(color,.55)), -.4,y,0,0,0,-Math.PI/2);
        const particles=izleyiciler(K,G,95,color,.008);
        const positions=sample(94,i=>i*length);
        return (dt,k)=>{
          const radius=R*k;
          wall.scale.set(radius,1,radius);
          rings.forEach(r=>r.scale.setScalar(radius));
          profile.scale.set(radius,.16*k*k,radius);
          particles(i=>{
            const radial=Math.sqrt((i*.618034)%1)*.94, angle=i*2.4;
            positions[i]=(positions[i]+dt*.35*k*k*(1-radial**2))%length;
            return [positions[i]-length/2,y+radius*radial*Math.cos(angle),radius*radial*Math.sin(angle)];
          });
        };
      });
      A.etiket('Referans',[0,.84,0]);
      const label=A.etiket('',[0,.045,0]);
      return {upd(dt,t,{r}){
        tubes[0](dt,1); tubes[1](dt,r);
        label.el.textContent='Debi × '+yaz(r**4);
      }};
    },
    yedek:kutu=>yedek(kutu,'İki tüpte hız profili',(S,r)=>{
      let svg='';
      for(const [y,k] of [ [56,1],[146,r] ]) {
        const R=17*k;
        svg+=lumen(S,[ [24,y-R],[272,y-R] ],[ [24,y+R],[272,y+R] ]);
        svg+=S.cizgi(sample(32,u=>[60+40*k*k*(1-(2*u-1)**2),y+R*(2*u-1)]),{renk:'accent',w:3});
        svg+=S.t(280,y+5,'×'+yaz(k**4),{c:'b'});
      }
      return svg;
    }),
    metin:({r})=>`Basınç farkı, uzunluk ve viskozite eşit. Alt tüpün yarıçapı referansın ${yaz(r)} katı olduğunda debisi ${yaz(r**4)} katına çıkar. Renkli yüzeyler hız profillerini gösterir. [[K6 s. 139]] [[K6 s. 141–142]]`
  });

  VIZ.fk08a_thorpe3b = el => {
    const dispose = SEKIL.uc(el,{
      baslik:'Thorpe tüpünde şamandıra çevresindeki akım',
      gorus:{target:[0,.52,0],dist:2.65,theta:.26,phi:1.4,fitAspect:.95},
      param:[{id:'q',ad:'Gaz akımı',min:0,max:1,adim:1,deger:0}],
      kur(K,G,A) {
        const {THREE,put,cylG,glass,lathe,MAT}=K;
        const cyl=(top,bottom,h,mat,x,y,rz=0,open=false)=>
          put(G,new THREE.Mesh(cylG(top,bottom,h,48,open),mat),x,y,0,0,0,rz);
        const base=.14, height=.84, radius=u=>.076+.076*u;
        cyl(radius(1),radius(0),height,glass(0xc1e0ed,.3),0,base+height/2,0,true);
        cyl(.14,.15,.085,MAT.dark,0,.06);
        cyl(.089,.1,.075,MAT.metal,0,.12);
        cyl(.165,.165,.045,MAT.metal,0,1.005);
        cyl(.04,.04,.14,MAT.chrome,0,1.09);
        cyl(.035,.035,.22,MAT.chrome,-.19,.085,Math.PI/2);
        for(let i=1;i<=12;i++) {
          const u=i/13;
          put(G,new THREE.Mesh(new THREE.BoxGeometry(i%3?.022:.04,.005,.008),MAT.dark),radius(u)*.55,base+u*height,radius(u)*.86);
        }
        const bob=put(G,lathe([ [.001,-.065],[.054,-.043],[.073,-.018],[.073,.018],[.001,.018] ],MAT.metal));
        for(let i=0;i<8;i++){
          const a=i*Math.PI/4;
          put(bob,new THREE.Mesh(new THREE.BoxGeometry(.008,.026,.006),MAT.dark),.073*Math.sin(a),0,.073*Math.cos(a),0,a,.3);
        }
        const particles=izleyiciler(K,G,140,0x2379ac,.005);
        const label=A.etiket('',[.38,.3,0]);
        return {upd(dt,t,{q}){
          const pos=q?.79:.14, y=base+height*pos;
          bob.position.y=y; bob.rotation.y+=dt*(1+q*3);
          label.pos.y=y+.03;
          label.el.textContent=q?'Yüksek akım':'Düşük akım';
          particles(i=>{
            const u=(i*.618034+t*(q?.37:.14))%1;
            const z=base+u*height;
            const near=Math.max(0,1-Math.max(0,Math.abs(z-y+.018)-.052)/.11);
            const outer=radius(u)-.005, inner=Math.min(outer,.077)*near;
            const radial=inner+(outer-inner)*Math.sqrt((i*.754878)%1);
            const angle=i*1.731+q*(Math.sin(29*u+i+t)+.5*Math.sin(51*u-i))*Math.max(near,u>pos?.7:0);
            return [radial*Math.cos(angle),z,radial*Math.sin(angle)];
          });
        }};
      },
      yedek:kutu=>yedek(kutu,'Konik tüp ve şamandıra',(S,q)=>{
        const y=q?57:145;
        return S.cizgi([ [140,20],[158,183],[192,183],[211,20] ],{renk:'muted',dolgu:'basic-soft',w:3})
          +S.cizgi([ [160,y],[190,y],[189,y+7],[175,y+18],[161,y+7],[160,y] ],{renk:'ink',dolgu:'line'})
          +S.ok([ [175,204],[175,182] ],{renk:'accent'})+S.t(224,y+6,'Şamandıra',{c:'b'});
      }),
      metin:({q})=>q
        ? 'Yüksek akımda şamandıra yükselir; tüp yukarıda genişlediği için çevresindeki halka aralık büyür ve gaz şamandıranın yanından daha kolay kaçar. Parçacık izleri şematiktir. [[K6 s. 150–151]]'
        : 'Düşük akımda şamandıra tüpün dar alt bölümünde durur; gaz şamandıra çevresindeki dar aralıktan geçer. Parçacık izleri şematiktir. [[K6 s. 150–151]]'
    });
    const flow = el.querySelector('input[data-k="q"]');
    function showSetting() {
      const label = Number(flow.value) ? 'Yüksek' : 'Düşük';
      flow.setAttribute('aria-valuetext',label);
      el.querySelector('[data-o="q"]').textContent = label;
    }
    showSetting();
    el.addEventListener('input',showSetting);
    return () => {
      el.removeEventListener('input',showSetting);
      dispose();
    };
  };

  VIZ.fk08a_basinc = el => SEKIL.grafik(el, {
    baslik:'Başlangıç değerlerine göre laminer ve türbülanslı basınç–akım eğrileri', vb:boyut,
    x:{min:0,max:2,ad:'Debi / referans debi',adimlar:[0,1,2]},
    y:{min:0,max:4,ad:'ΔP / referans ΔP',adimlar:[0,1,2,4]},
    param:[param('q','Debi oranı',0,2,0.01,2,'kat')],
    egriler:[{f:q => q,renk:'basic',kesik:true},{f:q => q*q,renk:'accent'}],
    noktalar:({q}) => [{x:q,y:q,renk:'basic'},{x:q,y:q*q,renk:'accent'}],
    okuma:({q}) => `Her rejim kendi referans değerine göre gösterilir: ${yaz(q)} kat debide gereken basınç farkı laminer doğru üzerinde (kesikli) ${yaz(q)} kat, türbülans eğrisinde (sürekli) ${yaz(q*q,3)} kattır. [[K6 s. 140–141]] [[K6 s. 145]]`,
  });

  VIZ.fk08a_baglanti = el => SEKIL.cizim(el, {
    baslik:'Yumuşak kavisli ve keskin dirsekli solunum bağlantılarının kesiti',
    giris:'Gazın soldan girip aşağıya yöneldiği iki örnekte dönüşleri karşılaştırın. [[K6 s. 145–146]]',
    gorunumler:[{ad:'İç yol',resim:'img/fizik/08a-baglanti.webp',en:1024,boy:512,noktalar:[
      {x:355,y:168,ad:'Yumuşak kavis',metin:'İyi tasarlanmış bir kateter bağlantısında akımın laminer kalması beklenir. [[K6 s. 146]]'},
      {x:858,y:189,ad:'Keskin iç köşe',metin:'Dik açılı birleşimin köşesinde girdaplar oluşabilir ve devrenin direnci artabilir. [[K6 s. 145–146]]'},
    ]}],
  });
})();
