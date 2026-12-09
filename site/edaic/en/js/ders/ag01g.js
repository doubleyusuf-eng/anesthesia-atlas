(() => {
  'use strict';
  const VIZ = window.VIZ;
  const pin = (x, y, ad, metin) => ({x, y, ad, metin});
  const view = (ad, resim, boy, noktalar, kirp) => ({
    ad, resim, en: 1024, boy, noktalar, kirp
  });
  function atlas(el, baslik, giris, ...gorunumler) {
    return SEKIL.cizim(el, {baslik, giris, gorunumler});
  }
  function existing(key, ad, crop, subset, extras = []) {
    const g = AG01G_RESIM[key];
    const points = subset.map(i => pin(...g.noktalar[i]));
    return view(ad, g.resim, g.boy, points.concat(extras), crop);
  }

  VIZ.ag01g_faset = el => atlas(el, 'Innervation of the facet joint',
    'Follow the fine branches from the levels above and below to the same joint space. [[K7 s. 2056]]',
    view('Posterior oblique', '../img/agri/01g-fasetdal.webp', 1024, [
      pin(382,400,'Branch from the level above','The medial branch of the adjacent upper spinal nerve contributes to sensation from the joint. [[K7 s. 2056]]'),
      pin(397,538,'Branch from the level below','Fibres from the adjacent lower spinal nerve also reach the same joint. [[K7 s. 2056]]'),
      pin(478,424,'Facet joint space','The medial branch itself and the inside of the facet joint are two separate injection targets. [[K7 s. 2056–2058]]')
    ]));
  VIZ.ag01g_fasetkemik = el => atlas(el, AG01G_RESIM.faset.baslik, AG01G_RESIM.faset.giris,
    existing('faset','The whole vertebra',null,[0,1,2,3]),
    existing('faset','Close-up of the needle tip',[520,125,440,345],[1,2,0]));
  VIZ.ag01g_sakrum = el => atlas(el, AG01G_RESIM.sakrum.baslik, AG01G_RESIM.sakrum.giris,
    existing('sakrum','Posterior surface',null,[0,1,2,3]),
    existing('sakrum','Caudal exit',[275,660,500,440],[1,2,3]));
  VIZ.ag01g_litotomi = el => atlas(el, AG01G_RESIM.litotomi.baslik, AG01G_RESIM.litotomi.giris,
    existing('litotomi','Patient and table',null,[0,1]),
    existing('litotomi','Leg positioning',[470,0,545,270],[1],[
      pin(718,54,'Knee in flexion','Lithotomy is the position used for the transperineal approach. [[K7 s. 2060]]'),
      pin(779,123,'Supported leg','Transperineal injection is performed percutaneously; the needle is aimed just behind the ischial spine. [[K7 s. 2060]]')
    ]));

  VIZ.ag01g_toraks = el => atlas(el,'Thoracic chain and splanchnic nerves',
    'Follow the fibres leaving the chain beside the vertebrae down to the coeliac ganglia. [[K7 s. 2064]]',
    view('Anterior view','../img/agri/01g-toraks.webp',1536,[
      pin(335,575,'Thoracic ganglion','The sympathetic ganglia lie lateral to the vertebral bodies and in front of the spinal roots. [[K7 s. 2064]]'),
      pin(749,965,'Splanchnic fibres','Fibres from the lower seven thoracic ganglia form the greater, lesser and least splanchnic nerves. [[K7 s. 2064]]'),
      pin(473,1398,'Coeliac ganglion','The splanchnic nerves descend and connect with the coeliac ganglia. [[K7 s. 2064]]')
    ]));
  const pelvicView = view('Aorta and plexus','../img/agri/01g-hipogastrik.webp',936,[
    pin(570,378,'Aortic bifurcation','The superior hypogastric plexus lies below the aortic bifurcation. [[K7 s. 2068–2069]]'),
    pin(542,467,'Superior hypogastric plexus','The plexus usually lies at the level of the L5 body, slightly to the left of the midline. [[K7 s. 2068–2069]]'),
    pin(556,589,'Branch descending to the pelvis','The right and left branches reach the pelvic organs via the inferior hypogastric and pelvic plexuses. [[K7 s. 2069]]')
  ]);
  VIZ.ag01g_hipogastrik = el => atlas(el,'Superior hypogastric plexus',
    'In the anterior view, find the nerve network below the aortic bifurcation and the two descending branches. [[K7 s. 2068–2069]]',pelvicView);
  VIZ.ag01g_pelvis = el => atlas(el,'Pelvic targets',
    'The lumbar vertebral body, the aortic bifurcation and the coccyx mark the positions of different targets. [[K7 s. 2067–2069]]',
    view('Lumbar chain','../img/agri/01g-hipogastrik.webp',936,[
      pin(390,263,'Lumbar vertebral body','The lumbar sympathetic chain lies more anteromedially on the vertebral bodies than the thoracic ganglia, in front of the psoas muscle and its fascia. Bone serves here as the level marker. [[K7 s. 2067]]')
    ],[190,25,650,430]),
    {...pelvicView,ad:'Pelvic viscera'},
    existing('sakrum','Perineum',[268,675,515,438],[3]));

  // Şemalar nitel değişimi gösterir. Çizim birimleri klinik ölçü değildir.
  function sahne(el, baslik, secimler, ciz, metin, hareket = true) {
    return SEKIL.sahne(el,{
      baslik, vb:[490,235], vbDar:[360,235], hareket, sure:6,
      secenek:{id:'durum',ad:baslik,liste:secimler.map((ad,i) => ({ad,d:String(i)}))},
      ciz(S,t,p) {
        return '<g transform="translate(' + ((S.w-360)/2) + ',0)">' + ciz(S,t,Number(p.durum)) + '</g>';
      },
      metin:p => metin[Number(p.durum)]
    });
  }
  function path(d,fill,stroke='line',width=2) {
    return '<path d="'+d+'" fill="'+SEKIL.renk(fill)+'" stroke="'+SEKIL.renk(stroke)+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  const label = (S,x,y,s) => S.t(x,y,s,{a:'middle',c:'b'});
  const ellipse = (x,y,rx,ry,fill) => '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+SEKIL.renk(fill)+'"/>';

  VIZ.ag01g_yayilim = el => sahne(el,'Cross-section of the joint capsule',['Limited filling','Overfilling'],(S,t,i) => {
    const u = i ? Math.min(1,t/2) : 0, lift = 17*u;
    const bone = 'M48 70 Q75 60 93 33 Q111 18 131 34 L214 84 Q232 96 217 110 Q199 123 181 116 L98 82 Q74 83 52 92 Z';
    let svg = path(bone,'warn-soft','warn');
    svg += path('M96 99 Q117 96 138 107 L196 132 Q215 135 233 116 L253 96 Q269 88 275 101 L261 164 Q257 182 231 188 L162 200 Q140 201 141 185 L143 151 Q139 136 119 130 L94 119 Z','warn-soft','warn');
    svg+='<g opacity=".55">'+path('M61 79 Q85 65 103 43 M77 78 l14 -5 5 -12 11 2 8 -13 M151 183 l10 -9 -1 -12 15 -3 7 -11 M210 176 l8 -12 13 1 9 -14','none','warn',2)+'</g>';
    const top='M88 85 Q116 '+(76-lift)+' 156 100 Q210 135 228 102';
    const bottom='Q250 '+(96-lift)+' 244 '+(115+lift)+' Q227 '+(153+lift)+' 194 140 L106 105 Q90 105 88 85 Z';
    svg += path(top+' '+bottom,'clin-soft','clin',3);
    if(u>.7) {
      svg += path('M240 120 l9 -2 -3 7 8 2','none','crit',4);
      for(let k=0;k<3;k++) svg+=ellipse(252+k*10,130+k*4,4+(k===0?2:0),3,'clin');
    }
    svg+=path('M318 45 L226 114 L231 106 Z','muted','ink',1);
    return svg+label(S,180,224,i?'Risk of stretching and rupture':'Filling of the joint space');
  },['In the small joint space, the total injected volume is ideally kept below 1 mL. [[K7 s. 2058]]',
    'Larger injection volumes can rupture the capsule. The change in the diagram is qualitative. [[K7 s. 2058]]']);

  VIZ.ag01g_tonus = el => sahne(el,'Skin blood flow',['Tone preserved','Sympathetic block'],(S,t,i) => {
    let svg=path('M18 58 Q57 45 94 55 T166 54 T242 52 T342 53 L342 175 Q287 185 228 175 T113 178 T18 176Z','warn-soft','warn');
    for (let x=28;x<320;x+=28) {
      svg+=path('M'+x+' 79 q7 -9 18 -3 m-12 88 q8 -7 18 -2','none','warn',1);
    }
    svg+=path('M18 66 Q57 53 94 63 T166 62 T242 60 T342 61','none','warn',3);
    const axis='M28 148 C80 146 81 108 139 115 S233 154 272 125 Q303 102 333 105';
    const w=i?25:14;
    svg+=path(axis,'none','crit',w+5)+path(axis,'none','crit-soft',w);
    for(let k=0;k<(i?9:5);k++) {
      const n=i?9:5, u=(t*(i ? .22 : .12)+k/n)%1;
      const pts=[ [28,148],[54,144],[79,131],[107,118],[139,115],[166,121],[198,133],[233,138],[254,135],[272,125],[302,109],[333,105] ];
      const [x,y]=S.boyunca(pts,u);
      svg+=ellipse(x,y,i?6:5,3,'crit');
    }
    return svg+label(S,180,27,'Skin cross-section')+label(S,180,214,i?'Flow ↑  ·  Temperature ↑':'Vascular tone preserved');
  },['The response to a sympathetic block is assessed from the change in skin blood flow and temperature. [[K7 s. 2062]]',
    'When sympathetic tone is lost, skin blood flow and temperature rise. Somatic sensation is preserved. [[K7 s. 2062]]']);

  VIZ.ag01g_stellat = el => sahne(el,'Unilateral Horner signs',['Before the block','After the block'],(S,t,i) => {
    const u=i?Math.min(1,.35+t/2):0;
    let svg='<g class="ag01g-goz">';
    for (const [x,v] of [ [93,u],[267,0] ]) {
      const lid=24*v;
      svg+='<g transform="translate('+x+' 113)">';
      svg+=path('M-64 -35 Q-23 -64 19 -53 Q44 -50 61 -37 Q16 -56 -19 -44 L-62 -28 Z','muted','none');
      svg+=path('M-65 1 Q-12 -62 63 -1 Q6 48 -65 1Z','paper','muted',3);
      svg+=ellipse(0,-2,21,21,'basic')+ellipse(0,-2,10-6*v,10-6*v,'ink')+ellipse(5,-8,3,3,'paper');
      svg+=path('M-65 1 Q-10 -70 63 -1 Q2 '+(-57+lid*2)+' -65 1Z','warn-soft','muted');
      svg+=path('M-65 1 Q2 '+(-57+lid*2)+' 63 -1','none','ink',3);
      svg+='</g>';
    }
    return svg+'</g>'+label(S,93,185,'Blocked side')+label(S,267,185,'Opposite side');
  },['After a stellate block, Horner syndrome appears on the side of the block (ipsilateral). [[K7 s. 2064]]',
    'In Horner syndrome, the upper eyelid droops and the pupil constricts on the side of the block. [[K7 s. 2064]]']);

  VIZ.ag01g_celyanetki = el => sahne(el,'Propagating contraction in the bowel',['Baseline','Increased motility'],(S,t,i) => {
    const top=[], bottom=[], middle=[];
    for (let x=21;x<=341;x+=4) {
      const y=115+17*Math.sin((x-35)/42);
      const phase=(x/320-t*(i ? .42 : .16))*Math.PI*2;
      const contraction=Math.pow((1+Math.cos(phase))/2,6);
      const radius=29-(i?20:10)*contraction;
      top.push([x,y-radius]);bottom.push([x,y+radius]);middle.push([x,y]);
    }
    const outline=S.d(top)+' '+S.d(bottom.slice().reverse()).replace('M','L')+' Z';
    let svg=path(outline,'warn-soft','clin',6);
    for(let j=2;j<top.length-3;j+=5) {
      const [x,y]=top[j], lo=bottom[j][1];
      svg+=path('M'+x+' '+(y+4)+' q5 5 3 11 M'+x+' '+(lo-4)+' q5 -5 3 -11','none','warn',2);
    }
    for(let k=0;k<6;k++){
      const [x,y]=S.boyunca(middle,(t*(i ? .39 : .14)+k/6)%1);
      svg+=ellipse(x,y,5,3,'warn');
    }
    return svg+label(S,180,41,'Bowel lumen')+label(S,180,206,i?'Increased propulsive movement':'Advancing contraction wave');
  },['In the diagram, follow the contracting bowel wall and the movement of the luminal contents. [[K7 s. 2066]]',
    'After a sympathetic block, parasympathetic activity may remain relatively dominant. Increased motility can cause diarrhoea. [[K7 s. 2066]]']);

  VIZ.ag01g_colyak = el => sahne(el,'Projection of the coeliac block target',['Lateral','Anteroposterior','Axial CT'],(S,t,i) => {
    let svg='';
    const body='M-40 -28 Q-55 -28 -52 -14 Q-48 1 -52 16 Q-55 30 -37 28 Q0 24 38 28 Q55 30 50 14 Q47 0 51 -14 Q55 -29 39 -28 Q0 -23 -40 -28Z';
    if(i<2) {
      for(let j=-1;j<=1;j++) {
        svg+='<g transform="translate(180 '+(116+59*j)+')">';
        if(i===0) svg+=path('M-44 -20 Q-59 -17 -72 -9 L-96 8 Q-112 19 -113 29 Q-89 28 -64 15 L-43 15Z','warn-soft','warn');
        else svg+=path('M-46 -9 L-84 -17 Q-94 -12 -83 -5 L-48 8 M46 -9 L84 -17 Q94 -12 83 -5 L48 8','warn-soft','warn');
        svg+=path(body,'warn-soft','warn');
        svg+=path('M-44 -19 Q0 -15 44 -19 M-43 20 Q0 15 43 20','none','warn',1);
        svg+='<g opacity=".32">'+path('M-40 -12 l9 7 -4 9 8 7 M-30 -7 l6 -5 8 6 M26 -12 l8 7 -5 9 6 7 M34 -5 l9 -3','none','warn',1.4)+'</g></g>';
      }
      svg+=label(S,153,118,'L1')+label(S,i?180:292,24,i?'Anterior view':'Anterior');
      const x=i?190:239;
      svg+=path('M'+(i?276:86)+' 154 L'+x+' 114','none','muted',3)+S.daire(x,114,6,{dolgu:'clin',renk:'paper'});
    } else {
      svg+=path('M106 143 Q103 103 145 98 Q181 91 214 99 Q250 106 251 139 Q247 164 214 167 L203 183 Q200 191 188 192 L183 212 L174 211 L170 191 Q153 189 147 169 Q113 167 106 143Z','warn-soft','warn');
      svg+=path('M155 164 Q177 148 205 164 Q197 180 180 181 Q164 180 155 164Z','paper','warn');
      svg+=S.t(237,86,'Aorta',{c:'k'})+S.t(114,86,'Inferior vena cava',{a:'end',c:'k'});
      svg+=ellipse(199,77,19,17,'crit')+ellipse(199,77,14,12,'crit-soft');
      svg+=ellipse(149,81,24,13,'basic')+ellipse(149,81,19,8,'basic-soft');
      svg+=S.daire(218,61,6,{dolgu:'clin',renk:'ink'})+label(S,180,27,'Anterior')+label(S,180,139,'L1');
    }
    return svg+label(S,180,231,i===2?'Anterolateral to the aorta':i===1?'Close to the midline':'In front of the L1 body');
  },AG01G_YOL.colyak.map(y=>y[3]),false);
})();
