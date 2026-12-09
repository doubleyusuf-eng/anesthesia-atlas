(function () {
  'use strict';
  const VIZ = window.VIZ;
  const label = (S,x,y,text) => S.t(x,y,text,{a:'middle',c:'b'});
  function path(S,d,fill,stroke,width=1.6) {
    return `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  function scene(el,title,options,draw,caption) {
    return SEKIL.sahne(el,{
      baslik:title, vb:[480,230], vbDar:[360,230], hareket:true,
      secenek:{id:'mode',ad:title,liste:options.map((ad,i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>`<g transform="translate(${(S.w-360)/2} 0)">${draw(S,t,+p.mode)}</g>`,
      metin:p=>caption(+p.mode)
    });
  }

  // Each examination has two explicit outcomes, kept visible together.
  function decision(el,title,steps) {
    return SEKIL.adim(el,{baslik:title,vb:[520,210],vbDar:[360,210],oto:false,
      adimlar:steps.map(step=>({ad:step.ad,metin:step.metin,ciz(S) {
        const mid=S.w/2, left=S.w/4, right=3*left, w=S.w/2-8;
        return path(S,`M${mid} 8 l96 45 -96 45 -96 -45 Z`,'basic-soft','basic') +
          label(S,mid,step.question.length===1?58:50,step.question) +
          S.ok([ [mid-96,53],[left,53],[left,139] ],{renk:'clin'}) +
          S.ok([ [mid+96,53],[right,53],[right,139] ],{renk:'basic'}) +
          label(S,left+21,119,'Yes') + label(S,right-24,119,'No') +
          S.kutu(left-w/2,145,w,54,{yazi:step.yes,dolgu:'clin-soft',renk:'clin'}) +
          S.kutu(right-w/2,145,w,54,{yazi:step.no,dolgu:'basic-soft',renk:'basic'});
      }}))
    });
  }
  VIZ.ag01h_epidural = el => decision(el,'Response to the first injection',[
    {ad:'Complete response',question:['Did the pain completely','resolve?'],yes:['Single injection','sufficient'],no:['The course of the response','should be assessed'],metin:AG01H_DALLAR.epidural[0][4]},
    {ad:'Temporary response',question:['Did the pain return','after a good response?'],yes:['After 2–4 weeks','a repeat injection may be considered'],no:['Routine repeat','not planned'],metin:AG01H_DALLAR.epidural[1][4]},
    {ad:'Early pain',question:['Did the pain increase','immediately?'],yes:['Temporary increase','possible'],no:['Steroid effect','within 12–48 h'],metin:AG01H_DALLAR.epidural[2][4]}
  ]);

  VIZ.ag01h_yayilim = el => scene(el,'Lumbar spread',['Transforaminal','Selective root'],(S,t,mode)=>{
    let svg='';
    for (const y of [14,72,130]) {
      svg+=`<g transform="translate(0 ${y})">`+
        path(S,'M132 8 Q156 0 184 8 L197 20 Q209 23 232 15 L239 21 Q217 41 192 37 Q179 53 150 48 Q136 51 123 37 Q103 40 80 22 L83 16 Q114 23 123 17 Z','warn-soft','muted')+
        path(S,'M126 22 Q120 29 128 36 L135 33 Q129 27 137 22 Z M186 21 Q198 28 188 36 L183 32 Q190 27 182 23 Z','paper','muted')+
        path(S,'M90 22 Q104 31 119 30 M201 30 Q216 28 228 22 M139 11 Q159 6 181 12 M141 43 Q163 47 182 41','none','muted',1)+'</g>';
    }
    svg+=path(S,'M143 9 Q137 125 145 190 L178 190 Q171 104 179 9','basic-soft','basic')+
      path(S,'M152 9 Q148 103 153 190 L168 190 Q165 107 169 9','paper','muted')+
      path(S,'M175 93 C197 101 203 121 228 128 S270 145 291 160 L287 166 Q255 147 226 139 C202 133 194 111 175 105','warn-soft','warn');
    const track=mode ? [ [219,128],[237,136],[257,144],[286,162] ] :
      [ [200,117],[181,100],[174,94],[173,73],[174,45],[174,23] ];
    const tip=track[0];
    svg+=path(S,`M314 67 L${tip[0]} ${tip[1]} l10 -1 L317 72 Z`,'line','ink')+
      S.cizgi(track,{renk:'clin',w:7,soluk:true})+S.akis(track,t,{n:6,renk:'clin',r:3.6})+
      label(S,75,211,'Epidural space')+S.cizgi([ [112,194],[146,176] ],{renk:'basic'})+
      label(S,264,211,'Nerve root')+S.cizgi([ [266,193],[278,157] ],{renk:'warn'});
    return svg;
  },i=>AG01H_DALLAR.yayilim[i][4]);

  VIZ.ag01h_termal = el => scene(el,'Tissue around the probe',['Thermal RFA','Cooled RFA','Cryoneurolysis'],(S,t,mode)=>{
    const cold=mode===2, tone=cold?'basic':'warn', phase=(1-Math.cos(t*1.6))/2;
    const rx=(mode===1?64:44)+(cold?17:6)*phase, ry=rx*0.61;
    let svg=path(S,'M13 122 C105 93 185 145 345 113 L345 140 C191 170 108 120 13 149 Z','warn-soft','warn');
    for(const y of [129,135,141]) svg+=path(S,`M16 ${y} C107 ${y-30} 191 ${y+24} 343 ${y-9}`,'none','warn',1);
    svg+=`<ellipse cx="140" cy="115" rx="${rx}" ry="${ry}" fill="${S.renk(tone+'-soft')}" fill-opacity=".78" stroke="${S.renk(tone)}" stroke-dasharray="4 3"/>`;
    svg+=path(S,'M40 100 L114 103 L117 114 L39 111 Z','muted','ink')+
      path(S,'M114 103 L162 107 Q168 111 163 115 L117 114 Z','line','ink');
    if(mode) svg+=S.akis([ [43,106],[113,108],[158,111] ],t,{renk:'basic',n:5,r:2.6});
    return svg+label(S,152,43,cold?'Freezing and thawing':'Oval heat lesion')+
      S.cizgi([ [150,51],[147,115-ry] ],{renk:tone})+
      label(S,272,163,'Nerve')+label(S,180,205,['60–90 °C · 1–3 min','Electrode cooled with sterile water','Probe tip · −50 to −70 °C'][mode]);
  },i=>AG01H_DALLAR.termal[i][4]);

  VIZ.ag01h_noroliz = el => scene(el,'Distribution in CSF',['Alcohol','Phenol in glycerin'],(S,t,mode)=>{
    const svg=path(S,'M204 32 C258 33 279 69 274 115 C270 154 244 175 199 175 C151 173 126 152 126 107 C125 61 154 32 204 32Z','basic-soft','basic',3)+
      path(S,'M201 74 C211 65 240 68 244 90 C251 115 230 135 205 135 L201 126 L197 135 C164 135 152 113 158 91 C162 70 188 65 201 74Z','paper','muted')+
      path(S,'M201 99 C189 98 185 87 174 82 Q169 89 184 106 Q165 129 181 120 Q193 108 201 110 Q213 111 222 120 Q235 125 220 105 Q236 82 229 82 Q218 98 201 99Z','line','muted');
    const sign=mode?1:-1;
    let plume='';
    for(let i=0;i<20;i++){
      const u=(t*0.21+i/20)%1;
      const x=142+46*u*u+Math.sin(i*3)*4;
      plume+=S.daire(x,104+sign*(56*u),2.6,{dolgu:'clin',renk:'clin'});
    }
    return svg+plume+label(S,204,55,'BOS')+S.ok([ [85,65],[85,144] ],{renk:'muted'})+
      label(S,68,171,'Gravity')+label(S,202,206,mode?'Hyperbaric · downward':'Hypobaric · upward');
  },i=>['Alcohol is hypobaric relative to CSF and tends towards the uppermost side. [[K7 s. 2078]]','Phenol in glycerin is hyperbaric relative to CSF and tends towards the dependent side. [[K7 s. 2078]]'][i]);

  VIZ.ag01h_ayrim = el => decision(el,'Pain response in differential block',[
    {ad:'Saline',question:['After saline, did the pain','resolve?'],yes:['The duration of the response','should be assessed'],no:['Sympathetic signs','should be assessed']},
    {ad:'Sympathetic',question:['Did the pain resolve','with sympathetic block alone?'],yes:['Sympathetic contribution','possible'],no:['With sensory block','assess pain']},
    {ad:'Somatic',question:['Did pain relief first occur','with sensory block?'],yes:['Somatic contribution','possible'],no:['With motor block','assess pain']},
    {ad:'Motor',question:['With motor block','does pain persist?'],yes:['Consider a central','or psychogenic source'],no:['Interpret together','with earlier responses']}
  ].map((s,i)=>({...s,metin:AG01H_DALLAR.ayrim[i][4]})));

  VIZ.ag01h_deneme = el => decision(el,'Assessing the SCS trial',[
    {ad:'Functional gain',question:['In CRPS, has tolerance','of physiotherapy improved?'],yes:['Trial duration','may be extended'],no:['Extension of trial','not justified'],metin:AG01H_DENEME[2].metin},
    {ad:'Implantation',question:['Was the response to the','external generator positive?'],yes:['A fully implanted system','may be used next'],no:['A fully implanted system','is not used next'],metin:AG01H_DENEME[3].metin}
  ]);

  VIZ.ag01h_rehab = el => scene(el,'Effect of superficial heat and cold',['Cold application','Heat application'],(S,t,mode)=>{
    const half=mode?21:9, tone=mode?'warn':'basic';
    let svg=path(S,'M16 76 Q59 71 100 76 T187 75 T280 76 Q312 72 344 76 V178 H16Z','warn-soft','muted')+
      path(S,'M16 84 Q59 79 100 84 T187 83 T280 84 Q312 80 344 84','none','warn')+
      path(S,'M99 70 Q90 61 99 47 Q103 41 117 43 Q179 49 239 43 Q254 42 258 51 Q263 64 254 70 Q175 79 99 70Z',tone+'-soft',tone,2);
    for(const x of [131,180,228]) svg+=path(S,`M${x} 52 q-6 5 0 9 t0 8`,'none',tone);
    svg+=path(S,`M16 109 C79 109 98 ${128-half} 148 ${128-half} H211 C268 ${128-half} 278 109 344 109 V148 C270 148 255 ${128+half} 211 ${128+half} H148 C94 ${128+half} 73 148 16 148Z`,'crit-soft','crit',3);
    for(let i=0;i<(mode ? 11 : 6);i++){
      const u=(t*(mode ? 0.18 : 0.095)+i/(mode ? 11 : 6))%1;
      svg+=`<ellipse cx="${20+320*u}" cy="${128+Math.sin(i*5)*half*.47}" rx="5" ry="2.5" fill="${S.renk('crit')}"/>`;
    }
    return svg+label(S,180,29,mode?'Hot pack':'Cold pack')+
      label(S,180,207,mode?'Blood flow increases':'Vasoconstriction');
  },i=>i?'Heat increases blood flow and may reduce joint stiffness. [[K7 s. 2088]]':'Cold constricts vessels and may reduce oedema in acute injury. [[K7 s. 2088]]');

  function resim(el, dosya, baslik, giris, noktalar) {
    return SEKIL.cizim(el, {baslik, giris, gorunumler:[{
      ad:baslik, resim:dosya, en:1024, boy:683,
      noktalar:noktalar.map(([x,y,ad,metin]) => ({x,y,ad,metin}))
    }]});
  }
  VIZ.ag01h_tens = el => resim(el, '../img/agri/01h-tens.webp', 'TENS generator and surface electrodes',
    AG01H_RESIM.tens.giris, AG01H_RESIM.tens.noktalar);
  VIZ.ag01h_scs = el => resim(el, '../img/agri/01h-scs.webp', 'Posterior epidural electrodes',
    AG01H_RESIM.scs.giris, AG01H_RESIM.scs.noktalar);
  VIZ.ag01h_balon = el => resim(el, '../img/agri/01h-kifoplasti.webp', 'Kyphoplasty balloon in the vertebral body',
    AG01H_RESIM.balon.giris, AG01H_RESIM.balon.noktalar);
})();
