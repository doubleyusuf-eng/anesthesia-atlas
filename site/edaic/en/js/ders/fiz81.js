/* Bölüm 81 · Şematik, kaynak tarifine bağlı SEKIL bileşenleri. */
(function () {
  'use strict';
  const D81_VIZ = window.VIZ;
  const D81_ref = (s, p) => `${s} [[K1 s. ${p}]]`;
  const D81_sec = (id, ad, pairs) => ({id, ad, liste:pairs.map(([d, ad]) => ({d, ad}))});
  const D81_wrap = (s, n) => {
    const out = []; let line = '';
    String(s).split(/\s+/).forEach(w => { if (line && (line + ' ' + w).length > n) { out.push(line); line = w; } else line += (line ? ' ' : '') + w; });
    if (line) out.push(line); return out;
  };
  const D81_card = (S, x, y, w, title, body, color = 'line', h) => {
    const lines = (Array.isArray(body) ? body : [body]).flatMap(s => D81_wrap(s, Math.floor((w - 24) / (S.dar ? 8.5 : 7.5))));
    const heads = D81_wrap(title, Math.floor((w - 24) / (S.dar ? 9 : 8)));
    const height = h || 24 + (heads.length + lines.length) * 21;
    return S.kutu(x,y,w,height,{renk:color,dolgu:color === 'line' ? 'paper' : color + '-soft'}) + S.t(x+12,y+23,heads,{c:'b',lh:21}) + S.t(x+12,y+23+heads.length*21,lines,{c:'k',lh:21});
  };
  const D81_flow = (S, pts, t, color = 'accent', n = 3, w = 2) => S.ok(pts,{renk:color,w}) + S.akis(pts,t,{renk:color,n,r:3});
  const D81_hit = (key, label, svg) => `<g data-f81="${key}" role="button" tabindex="0" aria-label="${label}" style="cursor:pointer">${svg}</g>`;
  const D81_cross = (S,x,y) => S.cizgi([[x-9,y-9],[x+9,y+9]],{renk:'crit',w:3}) + S.cizgi([[x+9,y-9],[x-9,y+9]],{renk:'crit',w:3});
  const D81_thyroid = (S,x,y,dim=false) => S.kutu(x-28,y-18,22,42,{renk:'accent',dolgu:'accent-soft',soluk:dim}) + S.kutu(x+6,y-18,22,42,{renk:'accent',dolgu:'accent-soft',soluk:dim}) + S.kutu(x-6,y-3,12,12,{renk:'accent',dolgu:'accent-soft',soluk:dim});
  // Ek SVG seçimleri, aynı seçimi yapan yerel HTML düğmeleriyle erişilebilirdir.
  const D81_scene = (el,cfg,extra) => {
    let value = extra ? extra.items[0][0] : '', state, stop = () => {};
    const mount = () => {
      stop();
      const c = {...cfg,ciz:(S,t,p) => { state = p; return cfg.ciz(S,t,p,value); },metin:cfg.metin ? (p,t) => cfg.metin(p,t,value) : undefined};
      if (state && cfg.secenek) { const id=cfg.secenek.id; c.secenek={...cfg.secenek,liste:[...cfg.secenek.liste].sort((a,b)=>(b.d===state[id])-(a.d===state[id]))}; }
      const host=document.createElement('div'); el.replaceChildren(host);
      stop = SEKIL.sahne(host,c);
      if (extra) {
        const bar=document.createElement('div'); bar.className='seg'; bar.setAttribute('role','group'); bar.setAttribute('aria-label',extra.ad);
        extra.items.forEach(([key,label]) => { const b=document.createElement('button'); b.type='button'; b.dataset.f81=key; b.textContent=label; b.setAttribute('aria-pressed',String(value===key)); bar.appendChild(b); });
        el.querySelector('.sk-ust').appendChild(bar);
      }
    };
    const pick=e=>{ const node=e.target.closest('[data-f81]'); if(!node || !extra) return; if(e.type==='keydown' && e.key!=='Enter' && e.key!==' ') return; e.preventDefault(); value=node.dataset.f81; mount(); const b=el.querySelector(`button[data-f81="${value}"]`); if(e.type==='keydown' && b)b.focus(); };
    el.addEventListener('click',pick); el.addEventListener('keydown',pick); mount();
    return ()=>{ stop(); el.removeEventListener('click',pick); el.removeEventListener('keydown',pick); };
  };

  const D81_organs = [
    ['Metabolism','BMR ↑; lipolysis and gluconeogenesis ↑; fatty acids and glucose ↑','BMR ↓; metabolic effects reversed.'],
    ['Growth / CNS','T3 stimulates myelination and axon growth.','Growth retardation in children.'],
    ['Respiration','O₂ consumption ↑; CO₂ production ↑; ventilation ↑','O₂ consumption, CO₂ production and ventilation ↓'],
    ['Heart','β-receptors ↑; rate and contractility ↑; output ↑','Heart rate, contractility and output ↓'],
    ['Mood','Anxiety','Depression, psychosis'],
    ['Musculoskeletal system','Protein catabolism → proximal myopathy','— (not given in the book)']
  ];
  D81_VIZ.f81_etki = el => D81_scene(el,{
    baslik:'Organ effects of thyroid hormones',vb:[640,580],vbDar:[360,710],
    secenek:D81_sec('d','Condition',[['hiper','Hyperthyroidism'],['hipo','Hypothyroidism']]),
    ciz:(S,t,p,v)=>{
      const x=S.w/2, y=S.dar?42:180, high=p.d==='hiper';
      let s=S.daire(x,y,17,{renk:'muted'})+S.kutu(x-17,y+25,34,70,{renk:'muted'})+S.cizgi([[x-38,y+75],[x-20,y+35],[x+20,y+35],[x+38,y+75]],{renk:'muted'})+D81_thyroid(S,x,y+29)+S.rozet(x,S.dar?148:320,high?'T3 ↑':'T3 ↓',{renk:high?'crit':'basic'});
      D81_organs.forEach((a,i)=>{const cx=S.dar?8+(i%2)*176:(i<3?8:422), cy=S.dar?180+Math.floor(i/2)*157:20+(i%3)*168; s+=D81_hit(String(i),a[0],D81_card(S,cx,cy,S.dar?168:210,a[0],a[high?1:2],v===String(i)?'accent':'line',150));});
      return s+S.t(x,S.dar?674:547,['Except the spleen and the thyroid itself','almost every tissue'],{a:'middle',c:'k'});
    },metin:(p,t,v)=>D81_ref(`<b>${D81_organs[+v][0]}.</b> ${D81_organs[+v][p.d==='hiper'?1:2]}${p.d==='hipo'?' The store of bound hormone delays the onset of symptoms.':''}`,'396')
  },{ad:'Organ',items:D81_organs.map((a,i)=>[String(i),a[0]])});

  const D81_synth = [
    ['Iodide uptake','I⁻ is taken up by secondary active transport via the Na⁺/I⁻ symporter; 25% of the body\'s iodide is concentrated in the thyroid. TSH stimulates uptake; I⁻ passes into the lumen by diffusion.','396–397'],
    ['Oxidation','Thyroid peroxidase and H₂O₂ oxidise I⁻ to reactive I₂. TSH stimulates this step. Carbimazole and propylthiouracil (PTU) inhibit it.','397–398'],
    ['Iodination','Adding one iodine atom to a tyrosine residue in thyroglobulin forms MIT. Adding two forms DIT.','397'],
    ['Coupling','DIT + DIT → T4; MIT + DIT → T3. The hormones stay on thyroglobulin. TSH stimulates coupling; the store covers the requirement for 1–3 months.','397'],
    ['Release','TSH stimulates the uptake of thyroglobulin into the cell by endocytosis. T3 and T4 are separated from the protein and released into the capillary.','397']
  ];
  D81_VIZ.f81_sentez = el => SEKIL.adim(el,{
    baslik:'The five steps of thyroid hormone synthesis',vb:[640,390],vbDar:[360,580],hareket:true,
    adimlar:D81_synth.map(([ad,metin,page],i)=>({ad,metin:D81_ref(metin,page),ciz:(S,t)=>{
      const boxes=S.dar?[[20,20,320,72],[20,145,320,140],[20,350,320,190]]:[[12,30,144,300],[200,30,190,300],[434,30,194,300]];
      let s=''; ['Capillary','Follicular cell','Follicular lumen'].forEach((label,j)=>{const [x,y,w,h]=boxes[j];s+=S.kutu(x,y,w,h,{renk:j===2?'warn':'line',dolgu:j===0?'crit-soft':j===2?'warn-soft':'paper'})+S.t(x+w/2,y+25,label,{a:'middle',c:'b'});});
      const a=S.dar?[[180,92],[180,145]]:[[156,160],[200,160]], b=S.dar?[[180,285],[180,350]]:[[390,160],[434,160]];
      if(i===0) s+=D81_flow(S,a,t)+D81_flow(S,b,t)+S.t(S.dar?25:218,S.dar?190:205,['Na⁺/I⁻ symporter','TSH +'],{c:'k'})+S.t(S.dar?200:394,S.dar?320:142,'I⁻',{c:'b'});
      if(i===1) { s+=D81_card(S,S.dar?42:210,S.dar?195:115,S.dar?276:170,'I⁻ → I₂',['Peroxidase + H₂O₂','TSH +'],'accent'); s+=S.ok(S.dar?[[65,320],[65,280]]:[[260,295],[260,250]],{kesik:true,renk:'crit'})+S.t(S.dar?83:213,S.dar?326:315,'− carbimazole, PTU',{c:'k'}); }
      const [lx,ly,lw]=boxes[2];
      s+=S.t(lx+lw/2,ly+53,['Thyroglobulin','(colloid)'],{a:'middle',c:'k'});
      const pts=Array.from({length:6},(_,k)=>[lx+20+k*(lw-40)/5,ly+102+(k%2)*12]);s+=S.cizgi(pts,{renk:'warn'});
      pts.forEach(([x,y],k)=>{s+=S.daire(x,y,6,{renk:i===2?'accent':'warn',dolgu:i===2?'accent-soft':'paper'}); if(i===2)s+=S.t(x,y+28,k%2?'2 I':'1 I',{a:'middle',c:'k'});});
      if(i===2)s+=S.t(lx+lw/2,ly+162,'MIT (1 I) · DIT (2 I)',{a:'middle',c:'k'});
      if(i===3)s+=S.t(lx+lw/2,ly+145,['DIT + DIT → T4','MIT + DIT → T3','TSH + · store 1–3 months'],{a:'middle',c:'k'});
      if(i===4){s+=D81_flow(S,[...b].reverse(),t)+D81_flow(S,[...a].reverse(),t)+D81_card(S,S.dar?42:210,S.dar?193:110,S.dar?276:170,'Endocytosis',['Thyroglobulin taken up','T3 + T4 freed from thyroglobulin','TSH +'],'accent');}
      return s;
    }}))
  });

  D81_VIZ.f81_eksen = el => SEKIL.sahne(el,{
    baslik:'TRH TSH thyroid axis',vb:[640,560],vbDar:[360,640],hareket:true,sure:6,
    secenek:D81_sec('d','Condition',[['normal','Normal'],['hashi','Hashimoto'],['graves','Graves']]),
    ciz:(S,t,p)=>{
      const lev=p.d==='normal'?[0,0,0]:p.d==='hashi'?[1,1,-1]:[-1,-1,1], x=S.dar?45:90,w=S.dar?190:245;
      let s=''; ['Hypothalamus','Anterior pituitary','Thyroid','Circulation'].forEach((a,i)=>{s+=S.kutu(x,20+i*95,w,48,{yazi:a});if(i<3){const color=lev[i]>0?'crit':lev[i]<0?'basic':'ok';s+=D81_flow(S,[[x+w/2,68+i*95],[x+w/2,115+i*95]],t,color,lev[i]+2,lev[i]+2)+S.t(x+8,96+i*95,['TRH','TSH','T3, T4'][i],{c:'k'});}});
      s+=S.ok([[x,338],[20,338],[20,44],[x,44]],{kesik:true,renk:'basic',w:lev[2]+2,soluk:p.d==='hashi'})+S.t(27,32,'−',{c:'b'});
      s+=S.t(x,386,['99.7% bound','Feedback: free T3'],{c:'k'});
      const bx=S.dar?278:425;
      lev.forEach((v,i)=>{const y=45+i*95;s+=S.kutu(bx,y,22,54,{dolgu:'paper'})+S.kutu(bx,y+27-v*18,22,27+v*18,{dolgu:v>0?'crit':v<0?'basic':'ok'})+S.cizgi([[bx-4,y+27],[bx+26,y+27]],{renk:'ink'})+S.t(bx+11,y-8,['TRH','TSH','T3/T4'][i]+(v>0?' ↑':v<0?' ↓':' ='),{a:'middle',c:'k'});});
      s+=S.t(S.dar?267:425,355,['Line:','normal'],{c:'k'});
      if(p.d!=='normal')s+=D81_card(S,30,425,S.w-60,p.d==='hashi'?'Hashimoto':'Graves',p.d==='hashi'?['Anti-TPO / anti-thyroglobulin','T3/T4 ↓ → TRH and TSH ↑']:['Antibody stimulating the TSH receptor','T3/T4 ↑ → TRH and TSH ↓'],'accent',S.dar?130:110);
      return s;
    },metin:p=>D81_ref(p.d==='normal'?'TRH → TSH → T3/T4; free T3 suppresses the hypothalamus.':p.d==='hashi'?'Anti-TPO or anti-thyroglobulin antibodies reduce hormone production; feedback weakens. A high TSH usually indicates hypothyroidism.':'Antibodies stimulating the TSH receptor increase hormone production. The strengthened feedback reduces TRH and TSH; a low TSH usually indicates hyperthyroidism.','397–398')
  });

  const D81_gravesText={ilac:'Carbimazole and propylthiouracil inhibit thyroid peroxidase, preventing the oxidation of I⁻ to I₂ and thus blocking iodination.',rai:'¹³¹I is actively concentrated in the thyroid. β-radiation causes tissue damage and necrosis.',cerrahi:'Total thyroidectomy is a permanent solution, but there is a risk of recurrent laryngeal nerve injury, parathyroid damage and an airway-obstructing haematoma.'};
  D81_VIZ.f81_graves = el => SEKIL.sahne(el,{
    baslik:'Two targets and three treatments in Graves\' disease',vb:[640,530],vbDar:[360,790],
    secenek:D81_sec('t','Treatment',[['ilac','Antithyroid drug'],['rai','Radioiodine (¹³¹I)'],['cerrahi','Thyroidectomy']]),
    ciz:(S,t,p)=>{
      const w=S.dar?320:290,x=S.dar?20:335,y=S.dar?410:120;
      let s=D81_card(S,20,10,S.w-40,'TSH receptor autoantibody','Two separate targets','crit',80)+S.ok([ [S.w/2,90],[S.w/2,104],[165,104],[165,120]],{renk:'crit'})+S.ok(S.dar?[[345,70],[345,435],[340,435]]:[[320,104],[480,104],[480,120]],{renk:'crit'});
      s+=D81_card(S,20,120,w,'Thyroid',['T3, T4 ↑ → hyperthyroidism'],'warn',270)+D81_thyroid(S,165,220,p.t==='cerrahi');
      if(p.t==='ilac')s+=S.t(36,285,['I⁻ → I₂ · peroxidase','Carbimazole / PTU'],{c:'k'})+D81_cross(S,170,275);
      if(p.t==='rai')s+=S.t(36,280,['¹³¹I · Na⁺/I⁻ symporter','β-radiation','Damage → necrosis'],{c:'k'});
      if(p.t==='cerrahi')s+=D81_cross(S,165,220)+S.t(36,275,['Risk of recurrent laryngeal nerve injury','Parathyroid damage','Haematoma → airway'],{c:'k'});
      s+=D81_card(S,x,y,w,'Extraocular muscle fibroblasts',['Inflammation → proptosis,','exophthalmos, conjunctivitis','','Eye disease not affected','(by these three thyroid treatments)','','Eye treatment: corticosteroids,','surgical debulking'],'line',270);
      return s+D81_card(S,20,S.dar?710:425,S.w-40,'After treatment','Usually hypothyroidism → T4 replacement','basic');
    },metin:p=>D81_ref(D81_gravesText[p.t],'398')
  });

  const D81_pre=[['Trachea','Compression → stridor'],['Superior vena cava','Compression → obstruction'],['Sympathetic chain','Compression / invasion → Horner\'s syndrome'],['Recurrent laryngeal nerve','Compression / invasion → hoarseness']];
  const D81_post=[['Bleeding','Urgent surgical assessment and removal of the clips; a clip remover should be at the bedside.'],['Recurrent laryngeal nerve palsy','May be unilateral or bilateral. In bilateral palsy the cords are in full adduction: complete obstruction → immediate reintubation; tracheostomy if necessary.'],['Hypocalcaemia','Parathyroid damage / removal → severe hypocalcaemia → laryngospasm.'],['Tracheomalacia','Risk increases in a long-standing / very large goitre. Before extubation the cuff is deflated and a leak test is performed.']];
  D81_VIZ.f81_cerrahi=el=>D81_scene(el,{
    baslik:'Neck compression and complications of thyroidectomy',vb:[640,655],vbDar:[360,980],secenek:D81_sec('e','Time',[['once','Preoperative'],['sonra','Postoperative']]),
    ciz:(S,t,p,v)=>{
      const post=p.e==='sonra',k=+v,cx=S.dar?180:170;
      let s=S.t(cx,25,'ANTERIOR',{a:'middle',c:'b'})+S.kutu(cx-138,42,276,235,{r:70})+S.kutu(cx-83,75,166,98,{dolgu:post&&k===0?'crit-soft':'warn-soft',renk:'warn',r:34})+S.kutu(cx-30,113,60,65,{r:22,renk:'ink'})+S.kutu(cx-25,200,50,26,{r:13})+S.t(cx,246,'Oesophagus',{a:'middle',c:'k'});
      s+=D81_hit(post&&k===3?'3':'0','Trachea or bleeding',S.kutu(cx-23,123,46,42,{r:18,renk:'accent',dolgu:post&&k===0?'crit-soft':'paper'}));
      [-1,1].forEach(sign=>{const x=cx+sign*46;s+=D81_hit(post?'1':'3','Recurrent laryngeal nerve',S.daire(x,185,7,{dolgu:'warn-soft',renk:'warn'})); if(post&&k===1)s+=D81_cross(S,x,185);s+=S.daire(cx+sign*111,118,10,{renk:'crit'})+S.daire(cx+sign*111,145,12,{renk:'basic'});[0,1].forEach(j=>s+=D81_hit('2','Parathyroid or sympathetic chain',S.daire(cx+sign*71,165+j*18,5,{renk:'clin',soluk:post&&k===2})));[0,1,2].forEach(j=>s+=D81_hit('2','Sympathetic chain',S.daire(cx+sign*107,205+j*12,4,{renk:'accent'})));});
      s+=S.t(cx,295,'POSTERIOR',{a:'middle',c:'k'})+D81_hit('1','Superior vena cava',S.kutu(cx-65,315,130,42,{yazi:'SVC → chest',yc:'k',renk:'basic'}));
      s+=S.t(20,383,['Yellow: recurrent laryngeal nerve · purple: parathyroid','Lateral vessels: carotid / jugular','Posterolateral points: sympathetic chain'],{c:'k'});
      const x=S.dar?20:350,y=S.dar?455:35,w=S.dar?320:270;
      s+=D81_card(S,x,y,w,(post?D81_post:D81_pre)[k][0],post?D81_post[k][1]:D81_pre[k][1],'accent');
      if(!post)s+=D81_card(S,x,y+155,w,'Preoperative',['Euthyroid with drugs','CT of the neck: goitre size / position','Compression or invasion?','Inhalational induction / awake fibreoptic intubation','Tracheostomy under local anaesthesia if needed','Nerve monitoring: no muscle relaxant; remifentanil infusion'],'line');
      if(post&&k===1)s+=D81_card(S,x,y+300,w,'Bilateral palsy',['Cords:  ││','Full adduction → obstruction'],'crit');
      if(post&&k===3)s+=S.kutu(x+20,y+235,75,60,{r:25,renk:'ink',yazi:'Open',yc:'k'})+S.kutu(x+135,y+250,95,25,{r:12,renk:'crit'})+S.t(x+135,y+305,['Inspiration','Collapse'],{c:'k'});
      return s;
    },metin:(p,t,v)=>D81_ref(`<b>${(p.e==='once'?D81_pre:D81_post)[+v][0]}.</b> ${(p.e==='once'?D81_pre:D81_post)[+v][1]}`,'398–399')
  },{ad:'Structure / complication',items:[['0','Trachea / Bleeding'],['1','SVC / Nerve palsy'],['2','Sympathetic / Ca²⁺'],['3','Nerve / Tracheomalacia']]});

  D81_VIZ.f81_kalsiyum=el=>SEKIL.sahne(el,{
    baslik:'Albumin, total and ionised calcium',vb:[640,510],vbDar:[360,800],param:[{id:'alb',ad:'Serum albumin',min:15,max:50,adim:1,deger:40,birim:'g/L'}],
    ciz:(S,t,p)=>{
      let s=D81_card(S,20,15,S.dar?320:280,'Body Ca²⁺ ≈ 1 kg',['Bone ≈ 99%','Cannot be mobilised rapidly'],'line',105);
      s+=D81_card(S,35,135,S.dar?290:250,'Teeth and soft tissue','≈ %1','line',85)+D81_card(S,50,235,S.dar?260:220,'Extracellular fluid',['≈ %0,1','1/3 of this is in plasma'],'accent',115);
      const x=S.dar?20:330,y=S.dar?400:25,w=S.dar?320:290,scale=(w-16)/3,total=2.4-.02*(40-p.alb);
      s+=S.t(x,y,'Plasma Ca²⁺ (mmol/L)',{c:'b'})+S.kutu(x+2.2*scale,y+22,.4*scale,68,{dolgu:'ok-soft',renk:'ok'})+S.kutu(x+1.1*scale,y+105,.3*scale,12,{dolgu:'basic-soft',renk:'basic'});
      s+=S.kutu(x,y+43,1.1*scale,30,{dolgu:'accent-soft',renk:'accent'})+S.kutu(x+1.1*scale,y+43,(total-1.1)*scale,30,{dolgu:'chip',renk:'muted'});
      [0,1,2,3].forEach(n=>s+=S.t(x+n*scale,y+140,String(n),{a:n===0?'start':'middle',c:'k'}));
      s+=S.t(x,y+175,['Ionised: 1.1 (constant)','Bound: '+(total-1.1).toFixed(2),'Total: '+total.toFixed(2)+' mmol/L','Total normal: 2.2–2.6','Ionised normal: 1.1–1.4'],{c:'k',lh:23});
      s+=S.t(x,y+305,['Corrected = total +','0.02 × (40 − albumin)','= 2,40 mmol/L'],{c:'b',lh:22});
      return s;
    },metin:p=>D81_ref(`<b>Albumin ${p.alb} g/L.</b> Measured total ${(2.4-.02*(40-p.alb)).toFixed(2)} mmol/L; ionised Ca²⁺ is constant at 1.1 mmol/L. In the model, the ionised fraction is ${(110/(2.4-.02*(40-p.alb))).toFixed(1)}%. Its normal value is approximately 45%. The bound fraction includes Ca²⁺ associated with proteins and with HCO₃⁻, citrate and phosphate.`,'399')
  });

  D81_VIZ.f81_denge=el=>SEKIL.sahne(el,{
    baslik:'Three targets in calcium regulation',vb:[640,625],vbDar:[360,965],hareket:true,sure:6,
    secenek:D81_sec('d','Ca²⁺ state',[['dusuk','Low Ca²⁺'],['yuksek','High Ca²⁺']]),
    ciz:(S,t,p)=>{
      const low=p.d==='dusuk',w=S.w-40;
      let s=D81_card(S,20,15,w,'Plasma ionised Ca²⁺ '+(low?'↓':'↑'),low?'CaSR → parathyroid → PTH ↑':'CaSR → PTH ↓; calcitriol ↓',low?'basic':'crit',90);
      s+=D81_flow(S,[ [S.w/2,105],[S.w/2,135]],t);
      s+=D81_card(S,20,135,w,low?'PTH → 1-α-hydroxylase ↑':'Thyroid C cell → calcitonin ↑',low?['Renal calcitriol (vitamin D) ↑','Calcitonin release low']:['Threshold in the book: total Ca²⁺ > 2.4 mmol/L','1-α-hydroxylase ↓; small role in humans'],'accent',S.dar?140:110);
      const start=S.dar?310:290;
      for(let j=0;j<3;j++) {
        const path=S.dar?[[180,275],[10,275],[10,start+j*155+65],[20,start+j*155+65]]:[[320,245],[320,265],[113+j*210,265],[113+j*210,290]];
        s+=low?D81_flow(S,path,t,'warn',2):S.ok(path,{renk:'basic',kesik:true});
        s+=S.t(S.dar?23:120+j*210,S.dar?start+j*155-5:284,low?'+':'−',{c:'b',renk:low?'warn':'basic'});
      }
      const names=['Gut','Kidney','Bone'], texts=low?[
        ['Vitamin D: Ca²⁺ and phosphate absorption ↑'],['PTH + D: Ca²⁺ reabsorption ↑','PTH: phosphate reabsorption ↓','D: phosphate reabsorption ↑'],['PTH: osteoclast activity / bone resorption ↑','D: calcification ↑','Net effect on bone very small']
      ]:[['Ca²⁺ and phosphate absorption ↓'],['Ca²⁺ and phosphate reabsorption ↓','Calcitonin: 1-α-hydroxylase ↓'],['Calcitonin: osteoclast activity ↓','Resorption ↓']];
      names.forEach((a,i)=>{const x=S.dar?20:12+i*210,y=S.dar?start+i*155:start,ww=S.dar?320:202;s+=D81_card(S,x,y,ww,a,texts[i],low?'warn':'basic',S.dar?140:190);});
      const bottom=S.dar?805:510;
      s+=S.t(20,bottom,[low?'Result: plasma Ca²⁺ ↑':'Result: plasma Ca²⁺ ↓','Bone density: gonadal steroids /','growth hormone ↑; glucocorticoids ↓'],{c:'k',lh:24});
      return s;
    },metin:p=>D81_ref(p.d==='dusuk'?'PTH increases calcitriol production. Intestinal absorption and renal Ca²⁺ reabsorption increase; the effects of PTH and vitamin D on bone are in opposite directions.':'PTH secretion and vitamin D activation both decrease. Calcitonin reduces intestinal absorption, renal reabsorption and osteoclast activity. The 2.4 mmol/L threshold is not used for ionised calcium.','399–401')
  });

  const D81_vitText={normal:'The skin makes D3 with UVB; the liver forms calcidiol and the kidney forms calcitriol. PTH stimulates the rate-limiting step in the kidney.',kbh:'Renal 1-α-hydroxylation is impaired; Ca²⁺ excretion exceeds absorption. Hypocalcaemia → PTH ↑ → secondary hyperparathyroidism → mobilisation of Ca²⁺ from bone → renal osteodystrophy.',alfa:'Alfacalcidol bypasses the renal 1-α-hydroxylation step; the need for 25-hydroxylation in the liver remains.',kc:'In severe liver impairment 25-hydroxylation is reduced. Contributing factors include dietary Ca²⁺ deficiency in alcoholism and gonadal failure with osteoporosis in haemochromatosis.'};
  D81_VIZ.f81_vitd=el=>SEKIL.sahne(el,{
    baslik:'The vitamin D activation pathway',vb:[640,710],vbDar:[360,920],hareket:true,sure:6,
    secenek:D81_sec('d','Condition',[['normal','Normal'],['kbh','Chronic kidney disease'],['alfa','CKD + alfacalcidol'],['kc','Severe liver disease']]),
    ciz:(S,t,p)=>{
      const w=S.dar?280:450,x=40;
      const rows=[['Skin / diet',['7-dehidrokolesterol + UVB','→ colecalciferol (D3)']],['Liver',['25-hydroxylase','→ calcidiol (25-OH D3)']],['Kidney',['1-α-hydroxylase · PTH +','→ calcitriol (1,25-(OH)₂ D3)']]];
      let s='';rows.forEach(([a,b],i)=>{const y=15+i*140;s+=D81_card(S,x,y,w,a,b,'line',105);if(i<2){const blocked=p.d==='kc'&&i===1;s+=blocked?S.ok([[180,y+105],[180,y+140]],{soluk:true}):D81_flow(S,[[180,y+105],[180,y+140]],t);}if((p.d==='kc'&&i===1)||((p.d==='kbh'||p.d==='alfa')&&i===2))s+=D81_cross(S,x+w-18,y+20);});
      const blocked=p.d==='kbh'||p.d==='kc';s+=blocked?S.ok([[180,400],[180,435]],{soluk:true}):D81_flow(S,[[180,400],[180,435]],t);
      if(p.d==='alfa')s+=S.ok([[x+w,200],[S.w-15,200],[S.w-15,450],[x+w,450]],{renk:'accent',w:3});
      s+=D81_card(S,x,435,w,'Targets',['Gut, kidney, bone',p.d==='alfa'?'Alfacalcidol → liver → calcitriol':blocked?'Calcitriol ↓':'Calcitriol effect'],'accent',115);
      if(p.d!=='normal')s+=D81_card(S,20,560,S.w-40,p.d==='alfa'?'Renal step bypassed':'Impaired pathway',D81_vitText[p.d],'line',S.dar?210:115);
      return s;
    },metin:p=>D81_ref(D81_vitText[p.d]+' Cinacalcet increases the sensitivity of CaSR and decreases PTH; it has been used in primary, secondary and tertiary hyperparathyroidism.','400–401')
  });

  const D81_layers=[['glom','Glomerulosa','G → A: aldosterone','Outermost cortex; main source of aldosterone.'],['fas','Fasciculata','F → C: cortisol','Middle cortex; glucocorticoid synthesis.'],['ret','Reticularis','R → T: androgen','DHEA and androstenedione → testosterone peripherally.'],['med','Medulla','Adrenaline / noradrenaline','T5–T9 preganglionic sympathetic fibres; modified sympathetic ganglion; chromaffin cells.']];
  D81_VIZ.f81_adrenal=el=>D81_scene(el,{
    baslik:'Adrenal layers and their products',vb:[640,560],vbDar:[360,800],
    ciz:(S,t,p,v)=>{
      const cx=S.dar?180:165; let s=S.t(cx,25,'T12 · upper pole of the kidney',{a:'middle',c:'k'})+S.kutu(cx-70,265,140,70,{r:35,dolgu:'chip'})+S.cizgi([[cx-100,120],[cx,55],[cx+100,120],[cx-100,120]],{renk:'warn',dolgu:'warn-soft'});
      s+=S.t(cx,360,['Fat pad + renal fascia','Capsule'],{a:'middle',c:'k'});
      D81_layers.forEach((a,i)=>{s+=D81_hit(a[0],a[1],S.kutu(cx-130+i*10,130+i*31,260-i*20,30,{yazi:a[1],yc:'k',renk:v===a[0]?'accent':i===3?'crit':'warn',dolgu:v===a[0]?'accent-soft':i===3?'crit-soft':'warn-soft'}));});
      const a=D81_layers.find(a=>a[0]===v),x=S.dar?20:345,y=S.dar?415:45,w=S.dar?320:275;
      s+=D81_card(S,x,y,w,a[1],[a[2],a[3]],'accent',200);
      if(v==='med')s+=S.kutu(x,y+225,w*.8,25,{dolgu:'warn-soft',renk:'warn'})+S.kutu(x+w*.8,y+225,w*.2,25,{dolgu:'basic-soft',renk:'basic'})+S.t(x,y+278,['Adrenaline ≈ 80%','Noradrenaline ≈ 20%'],{c:'k'});
      else s+=S.t(x,y+235,['Cortex: mesodermal origin','70% of gland weight'],{c:'k'});
      return s+S.t(20,S.dar?755:505,['GFR → ACTH: aldosterone, cortisol,','“testosterone” (mnemonic for androgens)'],{c:'k'});
    },metin:(p,t,v)=>{const a=D81_layers.find(a=>a[0]===v);return D81_ref(`<b>${a[1]}.</b> ${a[2]}. ${a[3]}`,'401');}
  },{ad:'Layer',items:D81_layers.map(a=>[a[0],a[1]])});

  const D81_aldoText={ang:'Renal blood flow ↓ → renin; renin converts angiotensinogen to angiotensin I. ACE in the lung → angiotensin II → aldosterone. The increased plasma volume restores renal blood flow.',k:'Hyperkalaemia directly stimulates the adrenal cortex; hypokalaemia reduces aldosterone secretion.',asit:'Acidosis directly stimulates aldosterone secretion; aldosterone increases H⁺ secretion in the kidney.',acth:'The role of ACTH in aldosterone secretion is small; it mainly stimulates cortisol secretion.'};
  D81_VIZ.f81_aldo=el=>SEKIL.sahne(el,{
    baslik:'Stimuli for aldosterone secretion and the renal response',vb:[640,700],vbDar:[360,900],hareket:true,sure:8,
    secenek:D81_sec('u','Stimulus',[['ang','Angiotensin II'],['k','Hyperkalaemia'],['asit','Acidosis'],['acth','ACTH']]),
    ciz:(S,t,p)=>{
      const w=S.w-80;let s=D81_card(S,40,15,w,'Mineralocorticoid activity','95% aldosterone; most of the rest is cortisol','line',S.dar?105:80);
      const by=S.dar?140:120;
      s+=D81_card(S,40,by,w,p.u==='ang'?'Renal blood flow ↓':p.u==='k'?'Plasma K⁺ ↑':p.u==='asit'?'Plasma H⁺ ↑':'ACTH',p.u==='ang'?['Renin: angiotensinogen → Ang I','ACE (lung): Ang I → Ang II']:p.u==='k'?['Direct stimulation','Hypokalaemia → secretion ↓']:p.u==='asit'?'Direct stimulation':'Small role','warn',S.dar?150:115);
      const yy=by+(S.dar?190:155);s+=D81_flow(S,[ [S.w/2,by+(S.dar?150:115)],[S.w/2,yy]],t,'accent',p.u==='ang'?5:p.u==='acth'?1:3,p.u==='ang'?4:p.u==='acth'?1:2);
      s+=D81_card(S,40,yy,w,'Zona glomerulosa','Aldosterone ↑','accent',85)+D81_flow(S,[ [S.w/2,yy+85],[S.w/2,yy+125]],t);
      s+=D81_card(S,40,yy+125,w,'Kidney · collecting duct',['Na⁺ and water reabsorption ↑','K⁺ and H⁺ excretion ↑','Blood volume ↑ → blood pressure ↑'],'line',155);
      if(p.u==='ang')s+=S.ok([[40,yy+240],[15,yy+240],[15,by+30],[40,by+30]],{kesik:true,renk:'basic'})+S.t(23,by+23,'−',{c:'b'})+S.t(40,yy+320,['Plasma volume ↑','Renal blood flow restored'],{c:'k'});
      return s;
    },metin:p=>D81_ref(D81_aldoText[p.u],'401–402')
  });

  const D81_cort=[['CRH','The hypothalamus releases CRH in a daily rhythm that peaks in the early morning. Pain, infection and surgery increase release.'],['ACTH','The anterior pituitary releases ACTH in response to CRH.'],['Cortisol','The zona fasciculata responds to ACTH. 90% of cortisol is bound to cortisol-binding globulin and albumin; 10% is free and active.'],['Feedback','Free cortisol suppresses CRH and ACTH release. The metabolic effects of cortisol oppose those of insulin. The sensitivity of vessels to catecholamines increases; in the absence of cortisol there is widespread vasodilatation.'],['Etomidate','Reversibly inhibits 11-β-hydroxylase. Under stress there is a risk of adrenocortical insufficiency. A single dose for RSI has not been shown to increase mortality in critically ill patients. Continuous infusion for sedation increased mortality in critically ill trauma patients.']];
  D81_VIZ.f81_kortizol=el=>SEKIL.adim(el,{
    baslik:'The cortisol axis and etomidate',vb:[640,690],vbDar:[360,930],hareket:true,
    adimlar:D81_cort.map(([ad,txt],i)=>({ad,metin:D81_ref(txt,'402'),ciz:(S,t)=>{
      const x=45,w=S.dar?270:230;let s='';
      ['Hypothalamus','Anterior pituitary','Zona fasciculata','Plasma cortisol'].forEach((a,j)=>{const y=15+j*95;s+=S.kutu(x,y,w,50,{yazi:a,renk:Math.min(i,3)===j?'accent':'line'});if(j<3)s+=D81_flow(S,[[x+w/2,y+50],[x+w/2,y+95]],t,'accent',i===4&&j===2?1:3)+S.t(x+5,y+78,['CRH','ACTH','Cortisol'][j],{c:'k'});});
      s+=S.kutu(x,365,w*.9,22,{dolgu:'chip'})+S.kutu(x+w*.9,365,w*.1,22,{dolgu:'accent-soft',renk:'accent'})+S.t(x,412,['90% bound: CBG + albumin','10% free: biologically active'],{c:'k'});
      if(i>=3){s+=S.ok([[45,375],[18,375],[18,40],[45,40]],{kesik:true,renk:'basic'})+S.ok([[18,180],[30,180],[30,135],[45,135]],{kesik:true,renk:'basic'})+S.t(30,31,'−',{c:'b'})+S.t(30,126,'−',{c:'b'});}
      const px=S.dar?20:325,py=S.dar?475:25,pw=S.dar?320:295;
      if(i===0){s+=D81_card(S,px,py,pw,'Daily rhythm of CRH',['Early morning: peak','Pain / infection / surgery ↑'],'line',110);const pts=Array.from({length:25},(_,k)=>[px+20+k*(pw-40)/24,py+230-70*Math.exp(-Math.pow((k-6)/4,2))]);s+=S.cizgi([[px+20,py+145],[px+20,py+240],[px+pw-10,py+240]],{renk:'muted'})+S.cizgi(pts,{renk:'accent',w:3})+S.t(px+20,py+265,'00        12        24 h',{c:'k'});}
      if(i===3)s+=D81_card(S,px,py,pw,'Effects of cortisol',['Muscle: amino acid mobilisation','Lipolysis → fatty acids + glycerol','Peripheral glucose utilisation ↓','Gluconeogenesis ↑ → glucose ↑','Catecholamine sensitivity ↑','Plasma volume ↑'],'line');
      if(i===4){s+=D81_card(S,px,py,pw,'Last step of synthesis',['11-deoxycortisol','↓ 11-β-hydroxylase','Cortisol'],'line',150)+S.ok([[px+pw-25,py+60],[px+pw-25,py+90]],{kesik:true,renk:'crit'})+S.t(px+pw-44,py+80,'−',{c:'b'});s+=D81_card(S,px,py+175,pw,'Etomidate',['Reversible inhibition','Stress → risk of insufficiency','Single RSI dose: no increase in mortality shown','Continuous sedation in trauma patients: mortality ↑'],'crit');}
      return s;
    }}))
  });

  const D81_catSteps=[['Tyrosine','Obtained from the diet or from hydroxylation of phenylalanine in the liver; taken into the cytoplasm of the chromaffin cell.','402–403'],['L-DOPA','Tyrosine hydroxylase converts tyrosine to L-3,4-dihydroxyphenylalanine; it is the rate-limiting step of synthesis.','403'],['Dopamine','DOPA decarboxylase converts L-DOPA to dopamine.','403'],['Noradrenaline','Dopamine β-hydroxylase makes noradrenaline; this step is also reached in sympathetic nerve endings.','403'],['Adrenaline','PNMT converts noradrenaline to adrenaline; the book describes this enzyme as specific to the chromaffin cells of the adrenal medulla.','403'],['Granule','The two amines are packaged into granules together with ATP, chromogranin A and opioid peptides such as met-enkephalin.','403'],['Breakdown','The half-life is about 2 minutes. Breakdown by COMT and MAO ends in VMA; in phaeochromocytoma plasma metanephrines are raised.','404']];
  D81_VIZ.f81_katekol=el=>SEKIL.adim(el,{
    baslik:'Synthesis, storage and breakdown of catecholamines',vb:[640,690],vbDar:[360,990],hareket:true,
    adimlar:D81_catSteps.map(([ad,txt,page],i)=>({ad,metin:D81_ref(txt,page),ciz:(S,t)=>{
      const x=25,w=S.dar?310:260;let s=S.kutu(12,5,S.dar?336:285,560,{r:20})+S.t(x,30,'Chromaffin cell',{c:'b'});
      const mol=['Tyrosine','L-DOPA','Dopamine','Noradrenaline','Adrenaline'],enz=['Tyrosine hydroxylase','DOPA decarboxylase','Dopamine β-hydroxylase','PNMT · medulla only'];
      mol.forEach((a,j)=>{const y=55+j*100;s+=S.kutu(x,y,w,42,{yazi:a,renk:i===j?'accent':'line',soluk:i<j});if(j<4){s+=S.ok([[x+20,y+42],[x+20,y+100]],{renk:'accent',soluk:i<=j});if(i>j)s+=S.akis([[x+20,y+42],[x+20,y+100]],t,{n:2,r:3});s+=S.t(x+38,y+65,D81_wrap(enz[j],S.dar?29:24),{c:'k'});if(j===0)s+=S.t(x+38,y+88,'Rate-limiting',{c:'k',renk:'warn'});}});
      const xx=S.dar?20:330,yy=S.dar?600:30,ww=S.dar?320:290;
      if(i===0)s+=D81_card(S,xx,yy,ww,'Sources of tyrosine',['Diet','Liver: phenylalanine → tyrosine'],'accent');
      if(i===3||i===4)s+=D81_card(S,xx,yy,ww,'Sympathetic nerve ending',['The pathway proceeds as far as noradrenaline','PNMT step in the medulla'],'line');
      if(i===5)s+=D81_card(S,xx,yy,ww,'Storage granule',['Adrenaline + noradrenaline','ATP','Chromogranin A','Met-enkephalin'],'accent',220);
      if(i===6){s+=D81_card(S,xx,yy,ww,'Breakdown · t½ ≈ 2 min',['Noradrenaline → normetanephrine','Adrenaline → metanephrine','First arrow: COMT','Metanephrines → VMA','Last arrow: MAO'],'accent',210);s+=D81_card(S,xx,yy+235,ww,'Phaeochromocytoma','Plasma metanephrines ↑','warn',110);}
      return s;
    }}))
  });

  const D81_release=[['Stimulus','Exercise, trauma, pain, hypovolaemia, hypoglycaemia, hypothermia or anxiety can trigger an action potential in the preganglionic sympathetic fibre.'],['Acetylcholine','The preganglionic sympathetic terminal releases acetylcholine (ACh).'],['Depolarisation','ACh opens the nicotinic receptor; Na⁺ and K⁺ permeability increases. Na⁺ entry predominates, and the net result is depolarisation.'],['Ca²⁺ entry','Depolarisation opens voltage-gated Ca²⁺ channels; Ca²⁺ enters the cell.'],['Exocytosis','Ca²⁺ entry triggers granule exocytosis. Adrenaline and noradrenaline are released into the circulation; this is part of the sympathetic response, which also includes widespread noradrenaline release from nerve endings. There is no negative feedback.']];
  D81_VIZ.f81_salgi=el=>SEKIL.adim(el,{
    baslik:'Catecholamine release from the chromaffin cell',vb:[640,800],vbDar:[360,800],hareket:true,
    adimlar:D81_release.map(([ad,txt],i)=>({ad,metin:D81_ref(txt,'403'),ciz:(S,t)=>{
      const x=S.w/2;let s=D81_card(S,20,10,S.w-40,'Preganglionic sympathetic fibre',i===0?['Exercise, trauma, pain, anxiety','Hypovolaemia, hypoglycaemia, hypothermia']:'Terminal bouton → ACh','line',110);
      s+=D81_flow(S,[[x,120],[x,185]],t,i<2?'accent':'muted',3)+S.t(x+15,155,i===0?'Action potential':'ACh',{c:'k'});
      s+=S.kutu(30,185,S.w-60,310,{r:30,renk:'accent'})+S.t(50,225,'Chromaffin cell',{c:'b'})+S.kutu(x-80,175,160,30,{yazi:'Nicotinic receptor',yc:'k',renk:'accent'});
      s+=S.t(55,265,['Membrane potential',i>=2?'Depolarisation ↑':'Rest'],{c:'k'});
      if(i===2)s+=D81_flow(S,[[80,175],[80,235]],t,'accent',4)+S.t(42,166,'Na⁺ in',{c:'k'})+D81_flow(S,[ [S.w-80,235],[S.w-80,175]],t,'basic',1)+S.t(S.w-124,166,'K⁺ out',{c:'k'});
      s+=S.kutu(45,320,S.w-90,45,{yazi:'Voltage-gated Ca²⁺ channel',yc:'k',renk:i===3?'accent':'line'});
      if(i===3)s+=D81_flow(S,[[20,340],[60,340],[60,395]],t)+S.t(80,395,'Ca²⁺ in',{c:'b'});
      for(let k=0;k<5;k++)s+=S.daire(75+k*(S.w-150)/4,445,12,{renk:k===4?'basic':'warn',dolgu:k===4?'basic-soft':'warn-soft'});
      s+=D81_card(S,30,560,S.w-60,'Capillary / circulation',['≈ 80% adrenaline','≈ 20% noradrenaline'],'line',100);
      if(i===4)s+=D81_flow(S,[[x-20,465],[x-20,555]],t,'warn',4)+D81_flow(S,[[x+20,465],[x+20,555]],t,'basic',1)+S.t(40,710,['No negative feedback','Widespread noradrenaline','release from nerve endings too'],{c:'k',lh:22});
      return s;
    }}))
  });
})();
