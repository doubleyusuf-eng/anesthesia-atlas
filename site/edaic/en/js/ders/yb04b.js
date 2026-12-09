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

  VIZ.yb04b_per = el => scene(el,'Blood flow reaching the glomerulus',
    ['Preserved flow','Pressure gradient falls','Resistance rises'],(S,t,i)=>{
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
        label(S,201,28,'Glomerulus')+label(S,309,169,'Filtrate')+
        S.ok([ [292,131],[332,131] ],{renk:'warn'})+
        label(S,180,212,['Perfusion preserved','Perfusion pressure ↓','Renal vascular resistance rises'][i]);
    },i=>[
      'In the kidney, vasodilator prostaglandins, nitric oxide and intrarenal angiotensin II help to maintain filtration. [[K7 s. 2475]]',
      'Renal perfusion may fall when arterial pressure drops or venous pressure rises markedly. [[K7 s. 2474–2475]]',
      'Renal vasoconstriction can reduce blood flow by raising vascular resistance. [[K7 s. 2474–2475]]'
    ][i]);

  VIZ.yb04b_post = el => SEKIL.cizim(el,{
    baslik:'Bilateral ureteric stones and proximal dilatation',
    giris:'Find the stones, then compare the ureteric diameter above and below the stone on each side. [[K7 s. 2476]]',
    gorunumler:[{ad:'Coronal section',resim:'../img/yogun/04b-ureter.webp',en:1024,boy:1536,noktalar:[
      {x:337,y:836,ad:'Right ureteric stone',metin:'A stone can obstruct the ureteric lumen from within. [[K7 s. 2475–2476]]'},
      {x:668,y:836,ad:'Left ureteric stone',metin:'For postrenal oliguria and azotaemia, urine flow from both kidneys must generally be obstructed. [[K7 s. 2476]]'},
      {x:652,y:644,ad:'Dilatation above the obstruction',metin:'Showing dilatation proximal to the obstruction on imaging confirms the diagnosis. [[K7 s. 2476]]'},
      {x:491,y:1320,ad:'Bladder',metin:'In this example the obstructions lie above the bladder. Ureteric obstruction requires drainage with a stent or nephrostomy. [[K7 s. 2476]]'}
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
  VIZ.yb04b_fena = el => scene(el,'Fraction of filtered sodium excreted',
    ['Prerenal','Non-oliguric AKI','Oliguric AKI','Diuretic'],(S,t,i)=>{
      const retained='M50 107 C102 107 145 104 165 80 Q179 65 186 43';
      const excreted='M50 111 C137 110 222 116 329 108';
      return tubule(S,false)+label(S,178,25,'Reabsorbed Na⁺')+
        path(S,retained,'none','basic',i===0?6:3)+stream(S,retained,t,'paper',23)+
        path(S,excreted,'none','clin',i===0?2:5)+stream(S,excreted,t,'clin-soft',23)+
        S.ok([ [312,109],[332,108] ],{renk:'clin'})+
        S.t(18,185,'Filtered Na⁺')+S.t(343,185,'Na⁺ excreted in urine',{a:'end'})+
        label(S,180,218,['FENa &lt;1%','FENa may be 1–3%','FENa is typically &gt;3%','FENa cannot be used to assess tubular function'][i]);
    },i=>YB04B_YOLLAR.fena[i][4],232);

  VIZ.yb04b_hasar = el => scene(el,'Damage to the tubular epithelium',
    ['Epithelium intact','Lumen obstructed','Gap in the epithelium'],(S,t,i)=>{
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
      return svg+label(S,180,36,'Tubular epithelium')+
        label(S,180,216,['Filtrate flows along the lumen','Cell debris obstructs flow','Solutes leak back'][i]);
    },i=>[
      'The path of filtrate along the tubular lumen is shown to compare the effect of epithelial damage. [[K7 s. 2479]]',
      'Direct epithelial damage and tubular obstruction can reduce glomerular filtration. [[K7 s. 2479]]',
      YB04B_YOLLAR.hasar[2][4]
    ][i],232);

  VIZ.yb04b_hacim = el => scene(el,'Daily urine volume thresholds',
    ['Anuria','Oliguria','Non-oliguria'],(S,t,i)=>{
      const bottom=190,level=[178,126,56][i];
      let svg=path(S,'M101 28 L112 36 V181 Q112 191 123 191 H219 Q230 191 230 181 V28','paper','basic',3);
      svg+=path(S,`M115 ${level} Q171 ${level+5} 227 ${level} V181 Q227 188 219 188 H123 Q115 188 115 181 Z`,'warn-soft','warn',2);
      for(const [v,y] of [ [100,bottom-28],[400,bottom-112] ]) {
        svg+=S.cizgi([ [207,y],[242,y] ],{renk:'basic'})+S.t(250,y+5,v+' mL');
      }
      return svg+label(S,169,18,'Daily urine volume')+
        label(S,180,223,['Anuria · &lt;100 mL/day','Oliguria · &lt;400 mL/day','Non-oliguria · &gt;400 mL/day'][i]);
    },i=>YB04B_YOLLAR.hacim[i][4],238,false);

  VIZ.yb04b_destek = el => scene(el,'Water volume and sodium concentration',
    ['Water excess','Less water'],(S,t,i)=>{
      const surface=i===0?52:93;
      let svg=path(S,'M79 35 L90 43 V166 Q90 177 102 177 H260 Q271 177 271 166 V35','paper','basic',3);
      svg+=path(S,`M93 ${surface} Q180 ${surface+5} 268 ${surface} V166 Q268 174 259 174 H102 Q93 174 93 166 Z`,'basic-soft','basic');
      for(let k=0;k<18;k++) {
        const x=103+(k%6)*28+5*Math.sin(k),y=surface+15+Math.floor(k/6)*(162-surface-15)/2;
        svg+=S.t(x,y,'Na⁺',{c:'k',renk:'basic'});
      }
      return svg+label(S,180,24,'Extracellular fluid')+
        label(S,180,211,i?'Same sodium, less water':'Same sodium, more water');
    },i=>i?'In hyponatraemia, water restriction can help to correct the sodium concentration. [[K7 s. 2480]]':
      'The model shows how water volume affects sodium concentration. Daily weight is used to guide fluid therapy. [[K7 s. 2480]]',226,false);

  VIZ.yb04b_sepsis = el => scene(el,'Historical relationship between infection and SIRS',
    ['Overlap','Infection only','Sterile response'],(S,t,i)=>{
      const ellipse=(cx,fill,stroke)=>`<ellipse cx="${cx}" cy="110" rx="101" ry="73" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="2"/>`;
      return '<defs><clipPath id="yb04b-kesisim"><ellipse cx="115" cy="110" rx="101" ry="73"/></clipPath></defs>'+
        ellipse(115,i===1?'basic-soft':'paper','basic')+ellipse(245,i===2?'clin-soft':'paper','clin')+
        `<g clip-path="url(#yb04b-kesisim)">${ellipse(245,i===0?'warn-soft':'paper','clin')}</g>`+
        ellipse(115,'none','basic')+
        label(S,81,114,'Infection')+label(S,180,114,'Sepsis')+label(S,279,114,'SIRS')+
        label(S,180,208,'Historical SIRS classification');
    },i=>[
      'In the historical scheme, the overlap of infection and systemic inflammatory response is sepsis. [[K7 s. 2481–2482]]',
      'Part of the infection set lies outside the area of systemic inflammatory response. [[K7 s. 2482]]',
      'Non-infectious conditions can also produce a systemic inflammatory response. [[K7 s. 2481–2483]]'
    ][i],224,false);
  VIZ.yb04b_kateter = el => SEKIL.cizim(el,{
    baslik:'Double-lumen catheter for renal replacement therapy',
    giris:'A double-lumen venous catheter is usually used for renal replacement therapy. [[K7 s. 2480]]',
    gorunumler:[{ad:'Catheter',resim:'../img/yogun/04b-kateter.webp',en:1024,boy:342,noktalar:[
      {x:75,y:125,ad:'First lumen connection',metin:'This connection opens into one of the two channels of the double-lumen catheter. [[K7 s. 2480]]'},
      {x:75,y:227,ad:'Second lumen connection',metin:'The second connection opens into the other lumen of the same venous catheter. [[K7 s. 2480]]'},
      {x:605,y:173,ad:'Venous catheter',metin:'The internal jugular, subclavian or femoral vein can be used for a double-lumen catheter. [[K7 s. 2480]]'}
    ]}]
  });
})();
