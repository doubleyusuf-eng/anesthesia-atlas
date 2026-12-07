(function () {
  'use strict';
  const VIZ = window.VIZ;
  const label = (S,x,y,ad) => S.t(x,y,ad,{a:'middle',c:'b'});
  const path = (S,d,fill,stroke,width=2) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  function stream(S,d,t,color,speed) {
    return `<path d="${d}" fill="none" stroke="${S.renk(color)}" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 15" stroke-dashoffset="${-t*speed}"/>`;
  }
  function scene(el,title,options,draw,read,height=224,animate=true) {
    return SEKIL.sahne(el,{
      baslik:title,vb:[360,height],vbDar:[360,height],hareket:animate,
      secenek:{id:'durum',ad:title,liste:options.map((ad,i)=>({d:String(i),ad}))},
      ciz:(S,t,p)=>draw(S,t,Number(p.durum)),metin:p=>read(Number(p.durum))
    });
  }

  VIZ.yb04b_per = el => scene(el,'Glomerüle ulaşan kan akımı',
    ['Korunan akım','Basınç farkı azalır','Direnç artar'],(S,t,i)=>{
      const inlet = 'M15 108 C68 108 98 77 140 92';
      const outlet = 'M137 111 C96 121 71 152 18 150';
      const cap = 'M138 92 C167 55 226 56 220 82 C214 103 156 112 157 90 C158 67 243 66 248 96 C253 126 165 141 166 117 C166 93 253 86 249 118 C245 146 163 154 150 125 Q145 117 137 111';
      const width=i===2?10:22, speed=i===0?31:11;
      let svg=path(S,'M125 79 C167 31 237 35 263 69 Q280 89 276 106 Q273 118 294 119 L340 119 L340 142 L293 142 Q274 141 263 150 C223 188 158 172 129 136','warn-soft','warn');
      svg+=path(S,'M132 80 C175 42 228 44 252 72 Q284 110 251 143 Q184 182 138 132','paper','warn',1);
      for(const [d,w] of [ [inlet,width],[outlet,13],[cap,12] ]) {
        svg+=path(S,d,'none','clin',w)+path(S,d,'none','clin-soft',w-4)+stream(S,d,t,'clin',speed);
      }
      return svg+label(S,64,62,'Afferent')+label(S,63,181,'Efferent')+
        label(S,201,28,'Glomerül')+label(S,309,169,'Filtrat')+
        S.ok([ [292,131],[332,131] ],{renk:'warn'})+
        label(S,180,212,['Perfüzyon korunur','Perfüzyon basıncı ↓','Renal damar direnci artar'][i]);
    },i=>[
      'Böbrekte vazodilatör prostaglandinler, nitrik oksit ve intrarenal anjiyotensin II filtrasyonun sürmesine yardımcı olur. [[K7 s. 2475]]',
      'Arter basıncı düştüğünde veya venöz basınç belirgin arttığında böbrek perfüzyonu azalabilir. [[K7 s. 2474–2475]]',
      'Renal vazokonstriksiyon damar direncini artırarak kan akımını azaltabilir. [[K7 s. 2474–2475]]'
    ][i]);

  VIZ.yb04b_post = el => SEKIL.cizim(el,{
    baslik:'Bilateral üreter taşları ve proksimal genişleme',
    giris:'Taşları bulun, ardından her iki tarafta taşın üstündeki ve altındaki üreter çaplarını karşılaştırın. [[K7 s. 2476]]',
    gorunumler:[{ad:'Önden kesit',resim:'img/yogun/04b-ureter.webp',en:1024,boy:1536,noktalar:[
      {x:337,y:836,ad:'Sağ üreter taşı',metin:'Taş üreter lümenini içeriden tıkayabilir. [[K7 s. 2475–2476]]'},
      {x:668,y:836,ad:'Sol üreter taşı',metin:'Postrenal oligüri ve azotemi için genellikle her iki böbreğin idrar akımı engellenmelidir. [[K7 s. 2476]]'},
      {x:652,y:644,ad:'Engel üstünde genişleme',metin:'Görüntülemede tıkanıklığın proksimalinde genişleme gösterilmesi tanıyı kesinleştirir. [[K7 s. 2476]]'},
      {x:491,y:1320,ad:'Mesane',metin:'Bu örnekte engeller mesanenin üstündedir. Üreter düzeyinde drenaj için stent veya nefrostomi gerekir. [[K7 s. 2476]]'}
    ]}]
  });

  // Tübül kesitinin yüzeyinde ayrı epitel hücreleri ve bazal çekirdekleri.
  function tubule(S,gap) {
    let svg='';
    for(const top of [true,false]) {
      const y=top?62:159, direction=top?1:-1;
      for(let k=0;k<12;k++) {
        if(!top && gap && k===7) continue;
        const x=12+k*28, edge=direction*(23+3*Math.sin(k*2));
        svg+=`<g transform="translate(${x},${y})">`+
          path(S,`M0 0 Q13 ${-direction*3} 28 0 L26 ${edge} Q15 ${edge+direction*6} 2 ${edge+direction} Z`,'basic-soft','basic',1.2)+
          `<ellipse cx="14" cy="${8*direction}" rx="5" ry="3" fill="${S.renk('basic')}"/></g>`;
      }
    }
    return svg;
  }
  VIZ.yb04b_fena = el => scene(el,'Filtre edilen sodyumun atılan payı',
    ['Prerenal','Nonoligürik ABH','Oligürik ABH','Diüretik'],(S,t,i)=>{
      const retained='M50 107 C102 107 145 104 165 80 Q179 65 186 43';
      const excreted='M50 111 C137 110 222 116 329 108';
      return tubule(S,false)+label(S,178,25,'Geri emilen Na⁺')+
        path(S,retained,'none','basic',i===0?6:3)+stream(S,retained,t,'paper',23)+
        path(S,excreted,'none','clin',i===0?2:5)+stream(S,excreted,t,'clin-soft',23)+
        S.ok([ [312,109],[332,108] ],{renk:'clin'})+
        S.t(18,185,'Filtre edilen Na⁺')+S.t(343,185,'İdrara çıkan Na⁺',{a:'end'})+
        label(S,180,218,['FENa &lt;%1','FENa %1–3 olabilir','FENa tipik olarak &gt;%3','FENa ile tübül işlevi yorumlanamaz'][i]);
    },i=>YB04B_YOLLAR.fena[i][4],232);

  VIZ.yb04b_hasar = el => scene(el,'Tübül epitelinde hasar',
    ['Epitel bütün','Lümen tıkalı','Epitelde açıklık'],(S,t,i)=>{
      let svg=tubule(S,i===2);
      const lumen=i===1?'M20 110 H167':'M20 110 H336';
      svg+=stream(S,lumen,t,'warn',i===1?12:28);
      if(i===1) {
        for(let k=0;k<6;k++) {
          const x=172+(k%2)*18+4*Math.sin(k),y=91+Math.floor(k/2)*15;
          svg+=`<g transform="translate(${x},${y}) rotate(${k*22})">`+
            path(S,'M-10 -6 Q-3 -12 7 -7 L13 3 Q8 12 -5 8 Z','clin-soft','clin')+
            S.daire(1,0,2,{renk:'clin',dolgu:'clin'})+'</g>';
        }
      }
      if(i===2) {
        const leak='M155 110 Q213 106 219 140 T248 191';
        svg+=path(S,leak,'none','clin',2)+stream(S,leak,t,'clin',29)+
          S.ok([ [238,182],[248,191] ],{renk:'clin'});
      }
      return svg+label(S,180,36,'Tübül epiteli')+
        label(S,180,216,['Filtrat lümen boyunca ilerler','Hücre artıkları akımı engeller','Çözünmüş maddeler geri kaçar'][i]);
    },i=>[
      'Tübül lümenindeki filtratın izlediği yol, epitel hasarının etkisini karşılaştırmak için gösterilmiştir. [[K7 s. 2479]]',
      'Doğrudan epitel hasarı ve tübül tıkanması glomerüler filtrasyonu azaltabilir. [[K7 s. 2479]]',
      YB04B_YOLLAR.hasar[2][4]
    ][i],232);

  VIZ.yb04b_hacim = el => scene(el,'Günlük idrar hacminin eşikleri',
    ['Anüri','Oligüri','Nonoligüri'],(S,t,i)=>{
      const bottom=190,level=[178,126,56][i];
      let svg=path(S,'M101 28 L112 36 V181 Q112 191 123 191 H219 Q230 191 230 181 V28','paper','basic',3);
      svg+=path(S,`M115 ${level} Q171 ${level+5} 227 ${level} V181 Q227 188 219 188 H123 Q115 188 115 181 Z`,'warn-soft','warn',2);
      for(const [v,y] of [ [100,bottom-28],[400,bottom-112] ]) {
        svg+=S.cizgi([ [207,y],[242,y] ],{renk:'basic'})+S.t(250,y+5,v+' mL');
      }
      return svg+label(S,169,18,'Günlük idrar')+
        label(S,180,223,['Anüri · &lt;100 mL/gün','Oligüri · &lt;400 mL/gün','Nonoligüri · &gt;400 mL/gün'][i]);
    },i=>YB04B_YOLLAR.hacim[i][4],238,false);

  VIZ.yb04b_destek = el => scene(el,'Su miktarı ve sodyum yoğunluğu',
    ['Su fazlalığı','Daha az su'],(S,t,i)=>{
      const surface=i===0?52:93;
      let svg=path(S,'M79 35 L90 43 V166 Q90 177 102 177 H260 Q271 177 271 166 V35','paper','basic',3);
      svg+=path(S,`M93 ${surface} Q180 ${surface+5} 268 ${surface} V166 Q268 174 259 174 H102 Q93 174 93 166 Z`,'basic-soft','basic');
      for(let k=0;k<18;k++) {
        const x=103+(k%6)*28+5*Math.sin(k),y=surface+15+Math.floor(k/6)*(162-surface-15)/2;
        svg+=S.t(x,y,'Na⁺',{c:'k',renk:'basic'});
      }
      return svg+label(S,180,24,'Hücre dışı sıvı')+
        label(S,180,211,i?'Aynı sodyum, daha az su':'Aynı sodyum, daha fazla su');
    },i=>i?'Hiponatremide su kısıtlaması sodyum yoğunluğunun düzelmesine yardımcı olabilir. [[K7 s. 2480]]':
      'Model, su miktarının sodyum yoğunluğuna etkisini gösterir. Sıvı tedavisini yönlendirmede günlük ağırlık kullanılır. [[K7 s. 2480]]',226,false);

  VIZ.yb04b_sepsis = el => scene(el,'Enfeksiyon ve SIRS’in tarihsel ilişkisi',
    ['Kesişim','Yalnız enfeksiyon','Steril yanıt'],(S,t,i)=>{
      const ellipse=(cx,fill,stroke)=>`<ellipse cx="${cx}" cy="110" rx="101" ry="73" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="2"/>`;
      return '<defs><clipPath id="yb04b-kesisim"><ellipse cx="115" cy="110" rx="101" ry="73"/></clipPath></defs>'+
        ellipse(115,i===1?'basic-soft':'paper','basic')+ellipse(245,i===2?'clin-soft':'paper','clin')+
        `<g clip-path="url(#yb04b-kesisim)">${ellipse(245,i===0?'warn-soft':'paper','clin')}</g>`+
        ellipse(115,'none','basic')+
        label(S,81,114,'Enfeksiyon')+label(S,180,114,'Sepsis')+label(S,279,114,'SIRS')+
        label(S,180,208,'Tarihsel SIRS sınıflaması');
    },i=>[
      'Tarihsel şemada enfeksiyon ile sistemik inflamatuvar yanıtın kesişimi sepsistir. [[K7 s. 2481–2482]]',
      'Enfeksiyon kümesinin bir bölümü sistemik inflamatuvar yanıt alanının dışında kalır. [[K7 s. 2482]]',
      'Enfeksiyon dışı hastalıklar da sistemik inflamatuvar yanıt oluşturabilir. [[K7 s. 2481–2483]]'
    ][i],224,false);
  VIZ.yb04b_kateter = el => SEKIL.cizim(el,{
    baslik:'Çift lümenli renal replasman kateteri',
    giris:'Renal replasman için genellikle çift lümenli venöz kateter kullanılır. [[K7 s. 2480]]',
    gorunumler:[{ad:'Kateter',resim:'img/yogun/04b-kateter.webp',en:1024,boy:342,noktalar:[
      {x:75,y:125,ad:'Birinci lümen bağlantısı',metin:'Bu bağlantı çift lümenli kateterin iki yolundan birine açılır. [[K7 s. 2480]]'},
      {x:75,y:227,ad:'İkinci lümen bağlantısı',metin:'İkinci bağlantı aynı venöz kateterin diğer lümenine açılır. [[K7 s. 2480]]'},
      {x:605,y:173,ad:'Venöz kateter',metin:'Çift lümenli kateter için internal juguler, subklavyen veya femoral ven kullanılabilir. [[K7 s. 2480]]'}
    ]}]
  });
})();
