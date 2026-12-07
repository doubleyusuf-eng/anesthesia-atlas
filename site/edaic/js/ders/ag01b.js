(() => {
  'use strict';
  const path = (S, d, stroke, fill = 'none', width = 2) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const dot = (S,x,y,r,color) => S.daire(x,y,r,{renk:color,dolgu:color});
  const label = (S,x,y,s,renk='ink') => S.t(x,y,s,{a:'middle',renk,c:'b'});
  const choices = (ad,...names) => ({id:'tip',ad,liste:names.map(name=>({d:name,ad:name}))});
  const scene = (el,h,cfg) => SEKIL.sahne(el,{vb:[520,h],vbDar:[360,h],...cfg});

  // A paired outline keeps the axon visible even in the gaps between myelin segments.
  function fiber(S,y,left,right,{sheaths=false,gap=false}={}) {
    let svg = path(S,`M${left} ${y-3} H${right} v6 H${left} Z`,'basic','basic-soft');
    if (sheaths) {
      const step=(right-left)/6;
      for(let i=0;i<6;i++) {
        if(gap && (i===2 || i===3)) continue;
        const x=left+i*step+2, w=step-6;
        svg+=path(S,`M${x} ${y-5} q3 -8 10 -7 h${w-16} q7 1 6 12 q0 13 -7 13 h-${w-16} q-10 0 -9 -18 Z`,'basic','basic-soft')
          +path(S,`M${x+9} ${y-9} q-5 8 -1 18`,'basic');
      }
    }
    return svg;
  }

  VIZ.ag01b_uc = el => scene(el,210,{
    baslik:'Bir iğne uyarısından sonra Aδ ve C lifinde iletim',hareket:true,sure:5,
    ciz(S,t) {
      const end=S.w-28;
      let svg=path(S,'M12 43 Q23 37 32 43 T54 43 V178 Q33 183 12 177 Z','clin','clin-soft')
        +path(S,'M27 8 l9 1 -4 35 Z','muted','paper')
        +S.t(12,202,'Deri');
      for(const [y,name,speed,myelin] of [ [83,'Aδ · ilk ağrı',.60,true],[151,'C · ikinci ağrı',.24,false] ]) {
        svg+=path(S,`M31 ${y-28} Q30 ${y-9} 59 ${y} M20 ${y-12} Q36 ${y-7} 45 ${y-3} M26 ${y+15} Q38 ${y+2} 57 ${y}`,'basic')
          +fiber(S,y,56,end,{sheaths:myelin})+S.t(70,y-21,name,{c:'b'})
          +dot(S,56+(end-56)*Math.min(1,t*speed),y,5,'accent');
      }
      return svg+S.t(end,202,'Merkeze doğru →',{a:'end',c:'m'});
    },
    metin:()=> 'Aynı iğne uyarısının keskin, iyi yerleşen ilk ağrısı Aδ lifiyle yaklaşık 0,1 saniye gecikmeyle gelir. C lifinin taşıdığı künt ağrı daha geç hissedilir. Hareket şematiktir. [[K7 s. 1984–1985]]'
  });

  VIZ.ag01b_kimya = el => scene(el,205,{
    baslik:'Dorsal boynuzda P maddesinin sinaptik salımı',hareket:true,sure:5,
    ciz(S,t) {
      const m=S.w/2;
      let svg=path(S,`M10 65 H${m-78} C${m-42} 65 ${m-55} 33 ${m-19} 44 Q${m+7} 57 ${m-10} 109 Q${m-20} 135 ${m-49} 117 Q${m-68} 91 ${m-84} 92 H10 Z`,'basic','basic-soft')
        +path(S,`M${m+59} 35 Q${m+34} 95 ${m+57} 146 L${S.w-12} 159 V27 Z`,'clin','clin-soft');
      for(const [dx,y] of [ [-43,69],[-48,94],[-27,85] ]) {
        svg+=S.daire(m+dx,y,8,{renk:'basic',dolgu:'paper'})+dot(S,m+dx-2,y,2,'accent')+dot(S,m+dx+2,y+3,2,'accent');
      }
      svg+=path(S,`M${m+51} 79 l-12 -8 -6 5 13 13 -10 10 5 5 13 -11`,'clin','paper',3)
        +S.akis([ [m-12,90],[m+7,86],[m+38,89] ],t,{renk:'accent',n:3,r:3.6})
        +S.t(13,25,'Primer afferent',{c:'b'})+S.t(S.w-13,184,'Dorsal boynuz nöronu',{a:'end',c:'b'})
        +label(S,m-35,155,'P maddesi','accent')+label(S,m+85,105,'NK-1','clin');
      return svg;
    },
    metin:()=> 'Primer afferentin ucundan salınan P maddesi sinaps aralığını geçer. NK-1 reseptörünü etkinleştirerek dorsal boynuzdaki iletimi kolaylaştırır. [[K7 s. 1987–1988]]'
  });

  VIZ.ag01b_cevre = el => scene(el,250,{
    baslik:'Membrandaki fosfolipazların ürünleri',hareket:true,sure:4,
    secenek:choices('Fosfolipaz','PLA₂','PLC'),
    ciz(S,t,p) {
      const m=S.w/2, plc=p.tip==='PLC';
      let svg='';
      for(let x=14;x<S.w-8;x+=12) {
        const focus=Math.abs(x-m)<16, c=focus?'accent':'basic';
        for(const [y,dir] of [ [51,1],[92,-1] ]) {
          svg+=path(S,`M${x-2} ${y} l-2 ${7*dir} 3 ${10*dir} m3 0 l-2 ${-10*dir} 2 ${-7*dir}`,c,'none',1.4)
            +dot(S,x,y,4,c);
        }
      }
      svg+=label(S,m,29,plc?'PIP₂':'Fosfatidilkolin')
        +path(S,`M${m-32} 112 q4 -17 15 -14 q9 13 20 0 q16 -5 23 9 q8 18 -11 26 q-26 12 -43 -3 Z`,'clin','clin-soft')
        +label(S,m,124,p.tip,'clin');
      if(plc) {
        const dag=m-83, ip=m+78;
        // DAG remains in the bilayer while the soluble head group enters the cytosol.
        svg+=path(S,`M${dag-3} 89 l-2 -9 3 -9 M${dag+3} 89 l2 -9 -2 -9`,'accent','none',3)
          +S.ok([ [m-28,115],[dag+8,99] ],{renk:'accent'})
          +label(S,dag,128,'DAG')+S.ok([ [dag,136],[dag,167] ],{renk:'muted'})
          +label(S,dag,191,'PKC')
          +S.ok([ [m+25,135],[ip,159] ],{renk:'accent'})
          +S.akis([ [m+25,135],[ip,159] ],t,{n:2,r:3})
          +label(S,ip,182,'IP₃')+S.ok([ [ip,188],[ip,201] ],{renk:'muted'})
          +label(S,ip,225,'Ca²⁺ salımı');
      } else {
        const pts=[ [m,140],[m,166] ];
        svg+=S.ok(pts,{renk:'accent'})+S.akis(pts,t,{n:2,r:3})
          +label(S,m,188,'Araşidonik asit');
        for(const [offset,name] of [ [-78,'COX'],[78,'Lipooksijenaz'] ]) {
          svg+=S.ok([ [m,195],[m+offset,212] ],{renk:'muted'})+label(S,m+offset,235,name);
        }
      }
      return svg;
    },
    metin:p=>p.tip==='PLC'?'PLC, PIP₂’yi iki ürüne ayırır. Membranda kalan DAG protein kinaz C yolunu etkinleştirir. IP₃ hücre içi depolardan kalsiyum salınmasını sağlar. [[K7 s. 1989]]':'PLA₂, membran fosfatidilkolininden araşidonik asit açığa çıkarır. Bu yağ asidi COX ve lipooksijenaz yollarının ortak başlangıç maddesidir. [[K7 s. 1989]]'
  });

  VIZ.ag01b_merkez = el => scene(el,210,{
    baslik:'C girdisi ve WDR deşarjının ortak zaman ekseni',hareket:true,sure:6,
    secenek:choices('C lifi uyarısı','Yinelenen uyarı','Tek uyarı'),
    ciz(S,t,p) {
      const x=u=>18+(S.w-36)*u, repeated=p.tip==='Yinelenen uyarı';
      const events=repeated?[.12,.34,.56]:[.12];
      const out=repeated?[.15,.37,.39,.59,.61,.63,.65,.69,.76,.85]:[.15];
      const trace=(y,positions,color)=>{
        const points=[ [x(0),y] ];
        for(const u of positions) points.push([x(u)-2,y],[x(u),y-24],[x(u)+2,y+4],[x(u)+4,y]);
        points.push([x(1),y]);return S.cizgi(points,{renk:color,w:2.4});
      };
      const last=x(events[events.length-1])+4;
      return S.kutu(last,95,x(1)-last,70,{r:0,dolgu:'accent-soft',renk:'none'})
        +S.t(18,26,'C lifi girdisi',{c:'b'})+trace(73,events,'basic')
        +S.t(18,112,'WDR yanıtı',{c:'b'})+trace(154,out,'accent')
        +S.cizgi([ [last,43],[last,168] ],{kesik:true,renk:'muted'})
        +S.cizgi([ [x(t/6),44],[x(t/6),166] ],{renk:'clin',w:1})
        +S.t(x(1),192,'Zaman →',{a:'end'});
    },
    metin:p=>p.tip==='Tek uyarı'?'Tek C lifi girdisini ve onu izleyen ikinci sıra nöron yanıtını karşılaştırın. İzler şematiktir. [[K7 s. 1990]]':'Girdiler eşit kalırken WDR nöronunun deşarjı sıklaşır. Renkli alan son girdiden sonra süren ateşlemeyi gösterir. İzler şematiktir. [[K7 s. 1990]]'
  });

  VIZ.ag01b_kronik = el => scene(el,210,{
    baslik:'Komşu duyu lifinden nosiseptif life efaptik iletim',hareket:true,sure:5,
    secenek:choices('Miyelin durumu','Miyelin kaybı','Sağlam miyelin'),
    ciz(S,t,p) {
      const gap=p.tip==='Miyelin kaybı', left=17,right=S.w-17,m=S.w/2;
      let svg=S.t(left,30,'Dokunma lifi',{c:'b'})+fiber(S,70,left,right,{sheaths:true,gap})
        +fiber(S,142,left,right)+S.t(left,187,'Nosiseptif lif',{c:'b'});
      const pulse=Math.min(1,t/3);
      svg+=dot(S,left+(right-left)*pulse,70,5,'accent');
      if(gap) {
        const cross=[ [m,74],[m-5,93],[m+5,103],[m-3,117],[m,138] ];
        svg+=S.ok(cross,{renk:'clin'})+S.t(m+17,108,'Efaptik geçiş',{renk:'clin'});
        if(t>=1.5) svg+=dot(S,m+(right-m)*Math.min(1,(t-1.5)/2),142,5,'clin');
      }
      return svg;
    },
    metin:p=>p.tip==='Miyelin kaybı'?'Yaralanma bölgesinde yalıtım kaybolduğunda komşu lifteki zararsız uyarı nosiseptif lifi de etkinleştirebilir. [[K7 s. 1993]]':'Sağlam yalıtım görünümünde dokunma girdisi kendi lifinde ilerler. Karşılaştırma, miyelin kaybıyla gelişebilen kısa devreyi yerelleştirir. [[K7 s. 1993]]'
  });

  function clinicalImage(el,resim,baslik,giris,noktalar) {
    return SEKIL.cizim(el,{baslik,giris,gorunumler:[{
      ad:baslik,resim,en:1024,boy:683,noktalar
    }]});
  }

  VIZ.ag01b_stres = el => clinicalImage(el,'img/agri/01b-stres.webp','Abdominal kesi ağrısının solunuma etkisi',
    'Kesi bölgesini ve hareketi kısıtlanan göğüs duvarını bulun. [[K7 s. 1995]]',[
      {x:506,y:354,ad:'Abdominal kesi bölgesi',metin:'Kesi ağrısıyla hasta gövdesini korur ve solunum hareketini sınırlar. [[K7 s. 1995]]'},
      {x:621,y:281,ad:'Göğüs duvarı',metin:'Göğüs duvarı daha az hareket ettiğinde tidal hacim ve fonksiyonel rezidüel kapasite düşer. Atelektazi ve şant kolaylaşır. [[K7 s. 1995]]'}
    ]);
  VIZ.ag01b_psiko = el => clinicalImage(el,'img/agri/01b-psiko.webp','Kronik ağrıda psikososyal görüşme',
    'Hasta anlatımı, klinik görüşme ve ölçeklerin neyi değerlendirdiğini inceleyin. [[K7 s. 1996–1998]]',[
      {x:238,y:197,ad:'Hasta anlatımı',metin:'Ağrının özellikleriyle birlikte duygusal sıkıntıyı ve günlük yaşama etkisini araştırın. [[K7 s. 1996–1998]]'},
      {x:808,y:204,ad:'Klinik görüşme',metin:'Psikososyal değerlendirme davranışsal etkenlerin katkısını aydınlatır. MMPI bu katkıya ilişkin klinik izlenimi sınamaya yardımcı olur. [[K7 s. 1998]]'},
      {x:685,y:296,ad:'Değerlendirme formu',metin:'Araç klinik soruya göre seçilir. Beck envanteri majör depresyonu, PDI ve ODI gibi araçlar işlev kaybını değerlendirmeye yardım eder. [[K7 s. 1998]]'}
    ]);

  const groups=[
    {name:'Duyusal',count:10,color:'basic'}, {name:'Duygulanımsal',count:5,color:'clin'},
    {name:'Değerlendirici',count:1,color:'accent'}, {name:'Diğer',count:4,color:'muted'}
  ];
  VIZ.ag01b_olcum = el => scene(el,218,{
    baslik:'McGill anketindeki 20 sözcük kümesi',secenek:choices('Sözcük grubu',...groups.map(g=>g.name)),
    ciz(S,t,p) {
      let svg='';
      const step=(S.w-185)/10;
      groups.forEach((g,i)=>{
        const y=34+45*i;
        svg+=S.t(12,y+4,g.name,{c:g.name===p.tip?'b':''});
        for(let j=0;j<g.count;j++) {
          const x=137+j*step;
          svg+=path(S,`M${x} ${y-11} h10 l4 4 v19 h-14 Z m10 0 v4 h4`,g.color,g.name===p.tip?g.color:'paper',1.5);
        }
        svg+=S.t(S.w-15,y+4,String(g.count),{a:'end',c:'b',renk:g.color});
      });
      return svg+S.t(12,211,'Her yaprak bir sözcük kümesi',{c:'m'});
    },
    metin:p=>`McGill Ağrı Anketi’ndeki 20 kümenin ${groups.find(g=>g.name===p.tip).count} tanesi “${p.tip}” grubundadır. Hasta ağrısını en iyi anlatan sözcükleri seçer. [[K7 s. 1997]]`
  });

  VIZ.ag01b_vas = el => scene(el,192,{
    baslik:'VAS üzerinde hasta işareti ve cetvelle ölçüm',
    secenek:choices('Görünüm','Cetvelle ölç','Hasta işareti'),
    param:[{id:'mesafe',ad:'İşaretin konumu',min:0,max:10,adim:0.1,deger:5,birim:'cm'}],
    ciz(S,t,p) {
      const a=24,b=S.w-24,step=(b-a)/10,x=a+p.mesafe*step,read=p.tip==='Cetvelle ölç';
      let svg=S.t(a,36,'Ağrı yok',{c:'b'})+S.t(b,36,'En kötü ağrı',{a:'end',c:'b'})
        +path(S,`M${a} 73 v9 H${b} v-9`,'ink')
        +path(S,`M${x-4} 89 l8 -17`,'accent','none',3);
      if(!read) {
        const sign=x>S.w-65?-1:1;
        svg+=`<g transform="translate(${x} 71) scale(${sign} 1)">`
          +path(S,'M0 0 l4 -17 30 -33 8 7 -31 34 Z','ink','warn-soft')
          +path(S,'M0 0 l2 -7 4 4 Z','ink','ink')+'</g>';
        return svg;
      }
      svg+=S.kutu(a-7,101,b-a+14,48,{r:3,renk:'basic',dolgu:'basic-soft'});
      for(let i=0;i<=100;i++) {
        const tick=a+i*step/10, major=i%10===0;
        svg+=path(S,`M${tick} 102 v${major?15:i%5===0?10:5}`,'basic','none',1);
        if(major) svg+=label(S,tick,139,String(i/10),'basic');
      }
      svg+=S.cizgi([ [x,90],[x,118] ],{renk:'accent',kesik:true})
        +label(S,S.w/2,179,`${p.mesafe.toFixed(1).replace('.',',')} cm`,'accent');
      return svg;
    },
    metin:p=>p.tip==='Cetvelle ölç'?`Ağrısız uç ile işaret arasındaki uzaklık ${p.mesafe.toFixed(1).replace('.',',')} cm. Çizgi gerçek uygulamada 10 cm’dir. [[K7 s. 1997]]`:'Hasta ağrı şiddetini iki uç arasındaki derecesiz çizgi üzerinde işaretler. [[K7 s. 1997]]'
  });

  const readings={
    Latans:'Uyaran ile yanıt başlangıcı arasındaki zaman en hızlı motor liflerin iletimi hakkında bilgi verir.',
    Genlik:'Başlangıç çizgisinden tepeye ölçülen genlik işlevsel motor ünite sayısını yansıtır.',
    Süre:'Yanıtın süresi liflerin iletim hızlarının dağılımını yansıtır.',
    'İki yerden uyarı':'Aynı kasın kaydında proksimal uyarının latansı daha uzundur. İki uyarı yeri arasındaki mesafe ve latans farkıyla iletim hızı bulunur.'
  };
  VIZ.ag01b_motor = el => scene(el,285,{
    baslik:'Motor sinirin uyarılması ve bileşik kas yanıtı',secenek:choices('Ölçüm',...Object.keys(readings)),
    ciz(S,t,p) {
      const w=S.w,muscle=w-75, distal=w*.44,prox=45,two=p.tip==='İki yerden uyarı';
      let svg=S.t(12,21,'Motor sinir',{c:'b'})+S.t(w-12,21,'Kastan kayıt',{a:'end',c:'b'})
        +fiber(S,66,12,muscle-16,{sheaths:true})
        +path(S,`M${muscle-26} 67 q22 -27 52 -15 q16 9 34 10 v6 q-20 1 -37 12 q-29 10 -49 -13 Z`,'clin','clin-soft');
      for(const dy of [-7,0,7]) svg+=path(S,`M${muscle-18} 67 q22 ${dy*1.8} 48 ${dy*.6}`,'clin','none',1);
      svg+=path(S,`M${muscle+1} 50 v-8 h14 v9 Z M${muscle+7} 41 Q${muscle+9} 28 ${muscle+27} 31`,'ink','paper');
      for(const [x,name,color] of [ [prox,'Proksimal','clin'],[distal,'Distal','basic'] ]) {
        svg+=S.t(x,105,name,{a:'middle',renk:color});
        if(two || x===distal) svg+=path(S,`M${x-5} 35 h10 l-6 9 h6 l-11 13 3 -11 h-5 Z`,color,color);
      }
      const X=u=>17+(w-34)*u,y=185;
      const wave=(start,c,dashed)=>{
        const dx=(w-34)*.34,x=X(start),end=x+dx;
        const d=`M${X(0)} ${y} H${x} C${x+dx*.12} ${y} ${x+dx*.16} ${y-49} ${x+dx*.30} ${y-49} S${x+dx*.56} ${y+27} ${x+dx*.69} ${y+21} S${x+dx*.89} ${y} ${end} ${y} H${X(1)}`;
        return dashed?`<g stroke-dasharray="6 4">${path(S,d,c)}</g>`:path(S,d,c,'none',2.8);
      };
      svg+=wave(.26,'basic',false);
      if(two) svg+=wave(.51,'clin',true);
      svg+=S.t(X(0),144,'Uyarı',{c:'m'})+S.ok([ [X(.04),150],[X(.04),181] ],{renk:'muted'});
      if(p.tip==='Genlik') {
        svg+=S.cizgi([ [X(.26),y],[X(.43),y] ],{kesik:true,renk:'muted'})
          +S.ok([ [X(.362),y],[X(.362),y-49] ],{renk:'accent',cift:true});
      } else {
        const start=p.tip==='Latans'?.04:.26,end=two?.51:p.tip==='Süre'?.60:.26;
        for(const u of [start,end]) svg+=S.cizgi([ [X(u),y+1],[X(u),237] ],{kesik:true,renk:'muted'});
        svg+=S.ok([ [X(start),231],[X(end),231] ],{renk:'accent',cift:true});
      }
      return svg+S.t(15,267,two?'Latans farkı':p.tip,{renk:'accent',c:'b'})+S.t(w-15,267,'Zaman →',{a:'end'});
    },
    metin:p=>`${readings[p.tip]} İzler şematiktir. [[K7 s. 2000]]`
  });
  VIZ.ag01b_emg = el => SEKIL.cizim(el,{
    baslik:'İğne elektrodun kas içindeki kayıt yeri',
    giris:'İğne elektrotla seçilen kasın elektriksel etkinliği kaydedilir. [[K7 s. 2000]]',
    gorunumler:[{ad:'Kasta kayıt',resim:'img/agri/01b-emg.webp',en:1024,boy:683,
      noktalar:[
        {x:511,y:184,ad:'İğne elektrot',metin:'İğne EMG’sinde elektrot tek bir kastaki potansiyelleri kaydeder. [[K7 s. 2000]]'},
        {x:511,y:464,ad:'Kas içindeki uç',metin:'Elektrodun bulunduğu kas önce istirahatte, sonra hasta kası hareket ettirirken değerlendirilir. [[K7 s. 2000]]'},
        {x:710,y:530,ad:'İncelenen kas',metin:'Kas bozukluğunda genlik ve süre değişiklikleri ile polifazik potansiyeller görülebilir. [[K7 s. 2000]]'}
      ]}]
  });
})();
