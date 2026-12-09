/* Bölüm 77 · Metabolizma — SEKIL tabanlı etkileşimli şemalar. */
(function () {
  'use strict';
  const D77_CAP = {
  "harita": '<b>Glucose.</b> It is converted to pyruvate by glycolysis in the cytoplasm and to acetyl-CoA in the mitochondria; glycolysis can proceed under both aerobic and anaerobic conditions. Touch another nutrient. [[K1 s. 373]]',
  "glikoliz": '<b>1 · Phosphorylation.</b> Glucose is converted to glucose-6-phosphate, the "active" form of glucose, at the cost of one ATP: glucokinase in the liver, hexokinase in other tissues. Press the Next button. [[K1 s. 373]]',
  "laktik": '<b>Normal.</b> The liver takes up lactate formed in tissues and uses it in gluconeogenesis: production and clearance are in balance. Select a cause. [[K1 s. 375]]',
  "krebs": '<b>Entry.</b> Pyruvate (3C) is converted with CoA-SH and NAD⁺ to acetyl-CoA (2C); one CO₂ and one NADH are released. Press the Next button. [[K1 s. 375–376]]',
  "etz": '<b>Normal (coupled).</b> NADH gives its electrons to complex I and FADH₂ to complex II; coenzyme Q carries them to III and cytochrome c to IV; IV passes the electrons to O₂ to form water. H⁺ flows back through complex V, driving ATP synthesis. Change the state. [[K1 s. 376–377]]',
  "atp": '<b>Glycolysis.</b> One glucose yields 2 ATP, 2 pyruvate and 2 NADH. Without O₂ the ledger closes here: the 2 NADH cannot be used, and the yield is 2 ATP. Press the Next button. [[K1 s. 377]]',
  "yag": '<b>1 · Lipolysis.</b> Triglyceride in adipose tissue is broken down by lipases into three free fatty acids and glycerol; the fatty acids circulate bound to albumin, and glycerol goes to the liver. Press the Next button. [[K1 s. 378–379]]',
  "yakit": '<b>Fed state.</b> The brain uses only glucose, the heart mostly fatty acids, and erythrocytes only glucose (glycolysis); ketone bodies are almost absent. Change the state. [[K1 s. 378]]',
  "protein": '<b>Oxidative deamination.</b> In the liver, deaminases remove the amino group: a keto acid and ammonia (NH₃) are released. Change the pathway. [[K1 s. 378]]',
  "depo": '<b>Fed state (insulin).</b> Glucose → glucose-6-phosphate → glucose-1-phosphate (phosphoglucomutase) → glycogen (glycogen synthase); insulin increases the activity of glycogen synthase. Change the state. [[K1 s. 380–381]]',
  "glukoneo": '<b>Lactate.</b> Lactate from muscle and erythrocytes is converted in the liver to pyruvate, then to oxaloacetate and glucose: the Cori cycle. Touch another precursor. [[K1 s. 374]] [[K1 s. 380]]',
  "ppp": '<b>Normal G6PD.</b> When NADP⁺ rises, G6PD becomes active and glucose-6-phosphate enters the pathway; NADPH reduces glutathione, and glutathione keeps Hb in the Fe²⁺ state. Change the state. [[K1 s. 381]]',
  "hormon": '<b>Glucose 4.5 mmol/L.</b> Within the normal range the two hormones are in balance. Use the slider to adjust the glucose concentration. [[K1 s. 381]]',
  "dka": '<b>1 · Insulin is insufficient.</b> Glucose uptake into cells falls and hepatic glycogenolysis and gluconeogenesis rise: plasma glucose increases. Press the Next button. [[K1 s. 382]]',
  "bmh": '<b>Adult BMR.</b> ≈ 200 kJ m⁻² h⁻¹ (40 kcal m⁻² h⁻¹). Select a factor or switch to the MET ladder. [[K1 s. 383]]'
};
  const D77_VIZ = window.VIZ;
  const D77_RM = !!window.VIZ_YARDIM.RM;
  const D77_wrap = (s, n = 32) => (Array.isArray(s) ? s : [s]).flatMap(line => {
    const out = []; let row = '';
    String(line).split(' ').forEach(word => { if (row && (row + ' ' + word).length > n) { out.push(row); row = word; } else row += (row ? ' ' : '') + word; });
    out.push(row); return out;
  });
  const D77_box = (S, x, y, w, h, text, color = 'accent', active = true) => S.kutu(x,y,w,h,{renk:active ? color : 'line',dolgu:active ? color+'-soft' : 'paper',yazi:D77_wrap(text,Math.floor(w/9)).map(S.esc),yc:'k',lh:19,w:active?2:1});
  const D77_text = (S,x,y,text,color='ink',n=34) => S.t(x,y,D77_wrap(text,n).map(S.esc),{a:'middle',c:'k',renk:color,lh:20});
  const D77_arrow = (S,pts,t,color='basic',moving=false,extra={}) => S.ok(pts,{renk:color,...extra}) + (moving ? S.akis(pts,t,{renk:color,n:2}) : '');
  const D77_ref = (s,p) => s+' [[K1 s. '+p+']]';
  const D77_options = (names,id='d') => ({id,ad:'View',liste:names.map((ad,i)=>({d:String(i),ad}))});
  function D77_scene(el,key,names,draw,texts,height=520,motion=false) {
    return SEKIL.sahne(el,{baslik:names.join(' · '),vb:[640,height],vbDar:[360,height],secenek:D77_options(names),hareket:motion,sure:6,dongu:key!=='laktik',
      ciz:(S,t,p)=>draw(S,t,+p.d),metin:p=>+p.d===0 ? D77_CAP[key] : texts[+p.d]});
  }
  // Kitin eklediği başlığı kaldırır; kaynaklı açıklama tam olarak korunur.
  // RM'de özet adımı seçilir; kullanıcı yine bütün adımlara erişebilir.
  function D77_steps(el,key,names,texts,draw,height=560,motion=false,summary=names.length-1) {
    const caps=names.map((_,i)=>i===0?D77_CAP[key]:texts[i]);
    const clean=SEKIL.adim(el,{baslik:names.join(' · '),vb:[640,height],vbDar:[360,height],hareket:motion,oto:true,sure:6,
      adimlar:names.map((ad,i)=>({ad,metin:caps[i],ciz:(S,t)=>draw(S,t,i)}))});
    const cap=el.closest('.viz')?.querySelector('.viz-cap');
    const fix=()=>{ const b=el.querySelector('[data-i][aria-pressed="true"]'); const i=b?+b.dataset.i:0; if(cap && cap.innerHTML!==caps[i]) cap.innerHTML=caps[i]; };
    const obs=cap?new MutationObserver(fix):null;
    if(obs) obs.observe(cap,{childList:true});
    if(D77_RM) el.querySelector('[data-i="'+summary+'"]').click();
    fix();
    return ()=>{if(obs)obs.disconnect();clean();};
  }
  function D77_flow(S,t,rows,{start=20,gap=88,h=60,active=rows.length-1,motion=false,color='basic'}={}) {
    const w=S.dar?300:500,x=(S.w-w)/2;
    let out='';
    rows.forEach((row,i)=>{
      if(i) out+=D77_arrow(S,[ [S.w/2,start+(i-1)*gap+h],[S.w/2,start+i*gap-5]],t,color,motion&&i<=active,{soluk:i>active});
      out+=D77_box(S,x,start+i*gap,w,h,row,color,i<=active);
    });return out;
  }

  D77_VIZ.f77_harita=el=>D77_scene(el,'harita',['Glucose','Fatty acid','Amino acid','Cycle + chain'],(S,t,i)=>{
    const paths=[['Cytoplasm: glucose','Glycolysis → pyruvate','Mitochondrion: acetyl-CoA'],['Adipose tissue: fatty acid','Mitochondrion: β-oxidation','Acetyl-CoA'],['Amino acid → deamination','Keto acid → cycle / glucose / fat','Amino group → urea cycle → urea'],['Acetyl-CoA','Citric acid cycle','NADH + FADH₂ + H⁺']];
    if(i===2){
      const a=S.w*.25,b=S.w*.75,bw=S.dar?150:245;
      let q=D77_box(S,20,20,S.w-40,75,['Amino acid','Oxidative deamination'],'clin');
      q+=D77_arrow(S,[ [S.w/2,98],[a,125],[a,145]],t,'clin');
      q+=D77_arrow(S,[ [S.w/2,98],[b,125],[b,145]],t,'clin');
      q+=D77_box(S,a-bw/2,150,bw,60,'Keto acid','clin');
      q+=D77_box(S,b-bw/2,150,bw,60,'Amino group','clin');
      q+=D77_arrow(S,[[a,213],[a,245]],t,'basic');
      q+=D77_arrow(S,[[b,213],[b,245]],t,'clin');
      q+=D77_box(S,a-bw/2,250,bw,110,['Cycle / glucose / fatty acid'],'basic');
      q+=D77_box(S,b-bw/2,250,bw,110,['Urea cycle → urea'],'clin');
      q+=D77_text(S,S.w/2,420,['Cycle → NADH and FADH₂','→ electron transport chain','O₂ → H₂O · H⁺ return → ATP']);
      return q+D77_text(S,S.w/2,535,['Intermediate carriers: NAD⁺ and FAD','Final electron acceptor: O₂']);
    }
    let out=D77_flow(S,t,paths[i],{gap:85,color:['accent','warn','clin','basic'][i]});
    out+=D77_flow(S,t,i===3?['Inner membrane: electron transport chain','H⁺ gradient → ATP synthase','O₂ → H₂O · ATP production']:['Citric acid cycle → NADH, FADH₂','Inner membrane: electron transport chain','O₂ → H₂O · H⁺ return → ATP'],{start:285,gap:80,h:58});
    return out+D77_text(S,S.w/2,550,['Intermediate carriers: NAD⁺ and FAD','Final electron acceptor: O₂']);
  },[null,D77_ref('Fatty acid from lipolysis becomes acetyl-CoA in the mitochondrion.','373'),D77_ref('The keto acid is used for energy production or synthesis. The amino group is used to form urea.','373'),D77_ref('The cycle\'s carriers give electrons to the chain; the H⁺ gradient drives ATP synthesis.','373')],590);

  D77_VIZ.f77_glikoliz=el=>D77_steps(el,'glikoliz',['Phosphorylation','Gradient','Splitting','NADH','ATP gain','Aerobic','Anaerobic'],[
    null,D77_ref('Phosphorylation keeps free intracellular glucose low; glucose entry continues. G6P also comes from glycogen.','373'),D77_ref('One more ATP is spent; the six-carbon molecule is split into two three-carbon pieces. There are seven intermediates between G6P and pyruvate.','374'),D77_ref('Two NADH are formed. The pathway to 2,3-DPG branches off at 1,3-BPG; 2,3-DPG facilitates the release of O₂ from Hb.','375'),D77_ref('Four ATP are gained and two ATP spent: net 2 ATP, 2 NADH and 2 pyruvate. No O₂ is consumed and no CO₂ released.','374'),D77_ref('Electrons are transferred to the mitochondrion and NAD⁺ is regenerated; pyruvate enters the cycle via acetyl-CoA.','374–375'),D77_ref('LDH reduces pyruvate to lactate while NADH → NAD⁺. Lactate can be converted back to pyruvate, or to glucose in the liver (Cori cycle).','374')],(S,t,i)=>{
    const spend=i<2?1:2,gain=i<4?0:4;
    let out=D77_text(S,S.w/2,24,'Cytoplasm · glycolysis','accent');
    out+=D77_flow(S,t,['Glucose · 6C','Glucose-6-phosphate · 6C','2 × glyceraldehyde-3-phosphate · 3C','2 × 1,3-bisphosphoglycerate · 3C','2 × pyruvate · 3C'],{start:45,gap:76,h:50,active:[1,1,2,3,4,4,4][i],motion:true,color:'accent'});
    out+=D77_box(S,20,430,S.w-40,62,['ATP: −'+spend+' consumed / +'+gain+' gained','Net: '+(gain-spend)+' ATP · NADH: '+(i<3?0:2)],'ok');
    const notes=[['ATP → ADP','Liver: glucokinase','Other tissues: hexokinase'],['Glucose outside → into the cell','Glucose → G6P: gradient maintained','Glycogen phosphorylase → G6P','G6P → pentose phosphate pathway'],['ATP → ADP (second expenditure)','6C → 2 × 3C'],['2 NAD⁺ → 2 NADH + 2 H⁺','PO₂ ↓ → phosphofructokinase ↑','Glycolysis ↑ → 2,3-DPG ↑','1,3-BPG → 2,3-DPG','O₂ release from Hb ↑'],['4 ADP → 4 ATP','Aerobic: to the mitochondrion','Anaerobic: LDH → lactate'],['Pyruvate → acetyl-CoA → cycle','NADH electrons → mitochondrion','NAD⁺ regenerated in the cytoplasm'],['Pyruvate → lactate (LDH)','NADH → NAD⁺ → glycolysis continues','Lactate → pyruvate / Cori → glucose']];
    out+=D77_box(S,20,525,S.w-40,95,notes[i],i===6?'warn':'basic');
    out+=D77_arrow(S,[ [S.w/2,400],[S.w/2,420]],t,'ok',i===4);
    if(i===6)out+=D77_arrow(S,[[20,560],[10,560],[10,150],[25,150]],t,'basic',true);
    return out;
  },640,true,4);

  D77_VIZ.f77_laktik=el=>D77_scene(el,'laktik',['Normal','O₂ delivery ↓','Clearance ↓','Cyanide'],(S,t,i)=>{
    let out=D77_box(S,30,20,S.w-60,85,['Tissues: glycolysis → lactate',i===1?'O₂ delivery ↓ · mitochondrial activity ↓':i===3?'O₂ present · complex IV ×':'O₂ → working mitochondria'],i===1||i===3?'crit':'accent');
    const inPath=[ [S.w/2,108],[S.w/2,155]],outPath=[ [S.w/2,270],[S.w/2,320]];
    out+=D77_arrow(S,inPath,t,'clin',true,{w:i===1||i===3?5:2});
    out+=S.kutu(S.w/2-85,165,170,100,{renk:'clin'});
    const level=i===0?22:35+45*Math.min(t/6,1);
    out+=S.kutu(S.w/2-80,260-level,160,level,{dolgu:'clin-soft',renk:'clin'});
    out+=D77_text(S,S.w/2,190,['Blood lactate',i===0?'Balanced':'Accumulating']);
    out+=D77_arrow(S,outPath,t,'basic',true,{w:i===2?1:3});
    out+=D77_box(S,30,325,S.w-60,85,['Liver and kidney','Lactate → glucose',i===2?'Loss of function / metformin → uptake ↓':'Gluconeogenesis → clearance'],'basic');
    out+=D77_text(S,S.w/2,443,i===1?['Ischaemia, cardiac arrest, severe shock']:i===3?['Cyanide: O₂ cannot be used']:i===2?['Accumulates even if production is normal']:['Production = clearance']);
    return out+D77_text(S,S.w/2,485,['Treatment: correct the cause','Surgery, O₂, fluid, inotropes,','haemofiltration; bicarbonate rarely.']);
  },[null,D77_ref('In ischaemia, cardiac arrest or severe shock, lactate production exceeds clearance.','375'),D77_ref('Liver/kidney dysfunction, or reduced hepatic gluconeogenesis with metformin, decreases lactate clearance.','375'),D77_ref('Cyanide blocks the chain: even if O₂ is delivered it cannot be used (cytotoxic hypoxia).','375')],550,true);

  D77_VIZ.f77_krebs=el=>D77_steps(el,'krebs',['Entry','Citrate','6C → 5C','5C → 4C','4C pathway','Round summary'],[null,D77_ref('Acetyl-CoA (2C) + oxaloacetate (4C) → citrate (6C); CoA-SH is released.','375'),D77_ref('Citrate → isocitrate → α-ketoglutarate: one NADH and one CO₂ are formed.','375'),D77_ref('α-ketoglutarate + CoA-SH → succinyl-CoA: one more NADH and one more CO₂ are formed.','375'),D77_ref('From succinyl-CoA to oxaloacetate no CO₂ is released; one ATP, one FADH₂ and one NADH are formed.','375'),D77_ref('Per acetyl group: 3 NADH, 1 FADH₂, 1 ATP, 2 CO₂. The cycle does not consume O₂; regeneration of the carriers depends on O₂.','375')],(S,t,i)=>{
    // Dikdörtgen halka: sekiz tam ad için mobilde ayrı satırlar.
    const x1=S.dar?85:170,x2=S.w-x1, ys=[175,255,335,415];
    const nodes=[['Citrate · 6C',S.w/2,100],['Isocitrate · 6C',x2,175],['α-ketoglutarate','5C',x2,255],['Succinyl-CoA · 4C',x2,335],['Succinate · 4C',S.w/2,415],['Fumarate · 4C',x1,335],['Malate · 4C',x1,255],['Oxaloacetate','4C',x1,175]];
    const pos=nodes.map(n=>n.slice(-2));
    let out=D77_text(S,S.w/2,22,['Entry: pyruvate (3C) → acetyl-CoA (2C)','CoA-SH + NAD⁺ → NADH + H⁺ + CO₂']);
    const active=i===0?[]:i===1?[7,0]:i===2?[0,1,2]:i===3?[2,3]:i===4?[3,4,5,6,7]:[0,1,2,3,4,5,6,7];
    for(let k=0;k<8;k++){
      const a=pos[k],b=pos[(k+1)%8],dx=b[0]-a[0],dy=b[1]-a[1];
      const pts=[[a[0]+dx*.32,a[1]+dy*.32],[a[0]+dx*.68,a[1]+dy*.68]];
      out+=D77_arrow(S,pts,t,'basic',i>0&&active.includes(k),{soluk:!active.includes(k)});
    }
    nodes.forEach((n,k)=>out+=D77_box(S,pos[k][0]-76,pos[k][1]-26,152,52,n.slice(0,-2),'basic',active.includes(k)));
    const products=[['Entry (outside the cycle)','1 NADH + 1 CO₂'],['2C + 4C → 6C','CoA-SH released'],['Isocitrate → α-ketoglutarate','+ NADH + CO₂'],['α-ketoglutarate → succinyl-CoA','+ NADH + CO₂'],['Succinyl-CoA → succinate: ATP','Succinate → fumarate: FADH₂','Malate → oxaloacetate: NADH'],['Cycle only: 3 NADH · 1 FADH₂','1 ATP · 2 CO₂']];
    out+=D77_box(S,20,465,S.w-40,88,products[i],'ok');
    const count=[[0,0,0,0],[0,0,0,0],[1,0,0,1],[2,0,0,2],[3,1,1,2],[3,1,1,2]][i];
    out+=D77_text(S,S.w/2,580,['Cycle counter: NADH '+count[0]+' · FADH₂ '+count[1],'ATP '+count[2]+' · CO₂ '+count[3]]);
    return out+D77_text(S,S.w/2,635,['Mitochondrial PO₂ < 0.4 kPa','→ cycle stops'],'crit');
  },675,true);

  D77_VIZ.f77_etz=el=>D77_scene(el,'etz',['Normal','Cyanide','Uncoupling'],(S,t,i)=>{
    const W=S.w, x=[W*.13,W*.35,W*.58,W*.82];
    let out=S.cizgi([[20,36],[W-20,36]],{renk:'line'})+D77_text(S,W/2,25,'Outer membrane');
    out+=D77_text(S,W/2,70,'Intermembrane space · H⁺');
    for(let k=0;k<(i===1?2:9);k++)out+=S.daire(25+k*(W-50)/9,92,3,{dolgu:'warn',renk:'warn'});
    out+=S.kutu(15,140,W-30,55,{dolgu:'accent-soft',renk:'line'});
    out+=S.kutu(15,330,W-30,55,{dolgu:'accent-soft',renk:'line'});
    out+=D77_text(S,W/2,230,'Matrix · NADH → NAD⁺ (I)');
    const ep=[[x[0]+25,165],[x[1],165],[x[2],165],[x[3],165],[W-10,165],[W-10,307],[x[1],307],[x[1],330]];
    out+=D77_arrow(S,ep,t,'basic',i!==1);
    out+=D77_arrow(S,[[x[0],257],[x[0],213],[x[1],213],[x[1],190]],t,'basic',i!==1);
    out+=D77_text(S,x[0]+20,320,'FADH₂ → FAD','basic',20);
    [[x[0],140,82],[x[2],140,82],[x[1],385,430]].forEach(([xx,yy,end])=>out+=D77_arrow(S,[[xx,yy],[xx,end]],t,'warn',i!==1,{soluk:i===1}));
    out+=D77_arrow(S,[[x[2],405],[x[2],310]],t,'warn',i===0,{soluk:i!==0});
    [[x[0],165,'I'],[x[1],165,'Q'],[x[2],165,'III'],[x[3],165,'sit. c'],[x[0],280,'II'],[x[1],355,'IV'],[x[2],355,'V']].forEach(([xx,yy,n])=>out+=D77_box(S,xx-24,yy-23,48,46,n,'basic'));
    out+=D77_text(S,x[0]+6,412,'Intermembrane space','warn',14);
    out+=S.daire(x[2],420,13,{renk:'ok',dolgu:'ok-soft'});
    const phase=D77_RM||i===1?0:t*(i===2?.3:2);
    for(let k=0;k<3;k++){const a=phase+k*Math.PI*2/3;out+=S.cizgi([[x[2],420],[x[2]+Math.cos(a)*11,420+Math.sin(a)*11]],{renk:'ok'});}
    if(i===1)out+=D77_text(S,x[1],360,'×','crit')+D77_text(S,W/2,470,['CN⁻ → haem (IV)','Electron flow and H⁺ pumping stop','ATP production stops'],'crit');
    else if(i===2){out+=D77_arrow(S,[[x[3],410],[x[3],310]],t,'warn',true);out+=D77_text(S,W/2,470,['Uncoupling channel: H⁺ → matrix','V bypassed → energy becomes heat','Brown fat · neonate'],'warn');}
    else out+=D77_text(S,W/2,470,['IV: ½O₂ + 2H⁺ + 2e⁻ → H₂O','V (ATP synthase): ADP + Pᵢ → ATP'],'ok');
    out+=D77_text(S,W/2,560,['NADH → 3 ATP · FADH₂ → 1 ATP','The book\'s conversion factors']);
    return out;
  },[null,D77_ref('Cyanide binds the haem group of complex IV; electron flow, proton pumping and ATP production stop.','376'),D77_ref('In brown fat H⁺ returns to the matrix bypassing complex V; oxidation and phosphorylation are uncoupled, and the energy becomes heat.','377')],605,true);

  D77_VIZ.f77_atp=el=>D77_steps(el,'atp',['Glycolysis','Pyruvate → acetyl-CoA','Cycle ×2','Chain'],[null,D77_ref('Each of the two pyruvate molecules yields one NADH, bringing the total to 4 NADH.','377'),D77_ref('After two rounds the total is 4 ATP, 10 NADH and 2 FADH₂.','377–378'),D77_ref('10 × 3 + 2 × 1 + 4 = 36 ATP; with the book\'s factors the aerobic yield is 18 times the anaerobic yield.','378')],(S,t,i)=>{
    let out=D77_flow(S,t,['Glycolysis: +2 ATP, +2 NADH','Pyruvate → acetyl-CoA: +2 NADH','Cycle ×2: +2 ATP, +6 NADH, +2 FADH₂','Chain: 10 × 3 + 2 × 1 = 32 ATP'],{gap:80,h:58,active:i});
    const atp=[2,2,4,36][i];
    out+=D77_box(S,20,355,S.w-40,70,['Ledger: '+[2,2,4,4][i]+' direct ATP','NADH '+[2,4,10,10][i]+' · FADH₂ '+[0,0,2,2][i]],'basic');
    out+=D77_text(S,S.w/2,460,'Total ATP: '+atp,'ok');
    out+=S.kutu(30,480,S.w-60,24,{dolgu:'paper'});
    out+=S.kutu(30,480,(S.w-60)*atp/36,24,{dolgu:'ok',renk:'ok'});
    return out+D77_text(S,S.w/2,535,['Anaerobic: 2 · Aerobic: 36','The carriers yield ATP via the electron transport chain.']);
  },580);

  D77_VIZ.f77_yag=el=>D77_steps(el,'yag',['Lipolysis','Glycerol','Short / medium chain','Carnitine shuttle','β-oxidation'],[null,D77_ref('Glycerol is converted to glucose in the liver by gluconeogenesis; the glucose is used by cells for ATP.','378'),D77_ref('Short- and medium-chain fatty acids enter the mitochondrion unaided.','378'),D77_ref('A long-chain fatty acid is activated as acyl-CoA, crosses the inner membrane as acyl-carnitine, and acyl-CoA is re-formed in the matrix. Carnitine returns.','378–379'),D77_ref('A 12C fatty acid yields 6 acetyl-CoA, 5 NADH and 5 FADH₂ in five rounds; the last 4C piece splits into two acetyl-CoA.','378–379')],(S,t,i)=>{
    const paths=[['Adipose tissue: triglyceride','Lipase → 3 fatty acids + glycerol','Circulation → tissues / liver'],['Glycerol → liver','Gluconeogenesis → glucose','Circulation → ATP in cells'],['Short- or medium-chain fatty acid','Crosses the mitochondrial membranes','Matrix → β-oxidation'],['Long chain + CoA → acyl-CoA','Carnitine → acyl-carnitine','Inner membrane: specific carrier','Matrix: acyl-CoA re-formed','Carnitine → returns']];
    let out='';
    if(i<4)out=D77_flow(S,t,paths[i],{gap:82,h:58,motion:true,color:'warn'});
    else {
      const turn=D77_RM?5:Math.min(5,Math.floor(t)+1),left=12-turn*2;
      out+=D77_text(S,S.w/2,25,'12-carbon fatty acid','warn');
      for(let k=0;k<12;k++) {const col=k<turn*2?'basic':'warn',xx=38+(k%6)*48,yy=75+Math.floor(k/6)*55;out+=S.daire(S.w/2-180+xx,yy,15,{renk:col,dolgu:col+'-soft'});}
      out+=D77_text(S,S.w/2,185,['Round: '+turn+' / 5','Acetyl-CoA: '+(turn===5?6:turn),'NADH: '+turn+' · FADH₂: '+turn]);
      out+=D77_box(S,25,270,S.w-50,90,turn===5?['Last 4C → two acetyl-CoA','Total: 6 acetyl-CoA']:['Remaining chain: '+left+'C','Each round: FAD → FADH₂','NAD⁺ → NADH'],'basic');
      out+=D77_text(S,S.w/2,400,['Cycle + chain: ≈ 100 ATP','Approximate, classical calculation (Atlas note)']);
    }
    return out+D77_box(S,20,465,S.w-40,70,['For equal masses, fat yields:','More than 2 times as much ATP as carbohydrate or protein'],'ok');
  },555,true);

  D77_VIZ.f77_yakit=el=>D77_scene(el,'yakit',['Fed','Starvation','Prolonged starvation','DKA'],(S,t,i)=>{
    let out=D77_box(S,20,20,S.w-40,115,['Liver: acetyl-CoA ×2 → ketones','Acetone · acetoacetic acid','β-hydroxybutyric acid',i===0?'Very little production':i===3?'Pathological rise in ketones':'Ketone production ↑'],'basic');
    const organs=[['Brain',i===2?['Glucose','Ketones: up to 70%']:i===0?['Glucose','Does not use fatty acids']:['Glucose + ketones','Does not use fatty acids']],['Heart',i===0?['Mostly fatty acids','Also uses glucose']:['Fatty acids + ketones','Also uses glucose']],['Erythrocyte',['Glucose only → glycolysis','No mitochondria; no fat / ketones']]];
    organs.forEach(([ad,lines],k)=>{
      const y=165+k*130;
      if(k===2){out+=D77_box(S,20,y,S.w-40,105,[ad,...lines],'crit');return;}
      out+=S.kutu(20,y,S.w-40,115,{renk:'accent'});
      out+=D77_text(S,S.w/2,y+22,ad+(k===0&&i===2?' · ketones up to 70%':''),'accent');
      const values=k===0?(i===0?[1,0,0]:i===2?[.3,0,.7]:[.6,0,.4]):(i===0?[.35,.8,.03]:[.2,.7,.4]);
      ['Glucose','Fatty acid','Ketones'].forEach((fuel,j)=>{
        out+=S.t(30,y+45+j*26,fuel,{c:'k'});
        out+=S.kutu(130,y+32+j*26,S.w-165,12,{dolgu:'paper'});
        if(values[j])out+=S.kutu(130,y+32+j*26,(S.w-165)*values[j],12,{dolgu:['accent','warn','basic'][j],renk:['accent','warn','basic'][j]});
      });
    });
    return out+D77_text(S,S.w/2,575,i===3?['Blood glucose ↑; uptake via GLUT-4 ↓','The liver makes ketones but cannot use them.']:['The liver makes ketones but cannot use them.']);
  },[null,D77_ref('During starvation, β-oxidation and acetyl-CoA increase and ketone production switches on; heart and brain turn to ketones.','378'),D77_ref('During prolonged starvation up to 70% of the brain\'s energy requirement can be met from ketones.','378'),D77_ref('In DKA insulin-dependent glucose uptake falls, and fat use and ketone production rise.','378')],635);

  D77_VIZ.f77_protein=el=>D77_scene(el,'protein',['Deamination','Transamination','Glutamate in the kidney'],(S,t,i)=>{
    const rows=[['Protein → amino acids','Liver: deaminase','Keto acid + NH₃ (toxic)','NH₃ → urea cycle → urea','3 ATP molecules used per molecule of urea formed'],['Amino acid + keto acid','Aminotransferase: NH₂ is transferred','New amino acid + new keto acid'],['Glutamate in the kidney','Deamination → NH₃','Excreted directly in urine','No ATP spent on the urea cycle']];
    let out='';
    if(i===0){
      out=D77_flow(S,t,rows[i].slice(0,2),{gap:80,h:55,color:'clin'});
      const a=S.w*.25,b=S.w*.75,bw=S.dar?150:245;
      out+=D77_arrow(S,[ [S.w/2,158],[a,185],[a,205]],t,'clin');
      out+=D77_arrow(S,[ [S.w/2,158],[b,185],[b,205]],t,'crit');
      out+=D77_box(S,a-bw/2,210,bw,60,'Keto acid','clin');
      out+=D77_box(S,b-bw/2,210,bw,60,'NH₃ · toxic','crit');
      out+=D77_arrow(S,[[a,273],[a,300]],t,'clin');
      out+=D77_arrow(S,[[b,273],[b,300]],t,'crit');
      out+=D77_box(S,a-bw/2,305,bw,145,['Cycle: energy','Gluconeogenesis','Amino acid / fatty acid'],'clin');
      out+=D77_box(S,b-bw/2,305,bw,145,['Urea (ornithine) cycle','3 ATP / urea','→ Urea'],'crit');
    }else out=D77_flow(S,t,rows[i],{gap:75,h:52,color:'clin'});
    if(i===1)out+=D77_box(S,20,270,S.w-40,175,['9 essential: must come from diet','Phenylalanine · valine · threonine','Tryptophan · isoleucine · methionine','Leucine · lysine · histidine'],'clin');
    return out+D77_text(S,S.w/2,495,['Energy equivalent: 1.75 g protein','≈ 1 g carbohydrate']);
  },[null,D77_ref('Aminotransferases transfer the amino group. The nine essential amino acids must come from the diet.','378–380'),D77_ref('NH₃ from deamination of glutamate in the kidney is excreted directly in urine.','378')],540);

  D77_VIZ.f77_depo=el=>D77_scene(el,'depo',['Fed (insulin)','Glucose low'],(S,t,i)=>{
    let out='';
    ['Liver: ≈ 100 g · ≈ 24 h','Muscle: ≈ 200 g · used only within muscle'].forEach((title,k)=>{
      const y=20+k*260;
      out+=S.kutu(15,y,S.w-30,235,{renk:'basic',dolgu:'basic-soft'});
      out+=D77_text(S,S.w/2,y+25,title,'basic');
      const rows=i===0?['Glucose → G6P → G1P','Glycogen synthase → glycogen']:['Glycogen → G1P → G6P','Glycogen phosphorylase'];
      out+=D77_box(S,30,y+45,S.w-60,70,rows,'accent');
      out+=D77_arrow(S,[ [S.w/2,y+118],[S.w/2,y+145]],t,'accent',i===1,{soluk:i===0});
      if(i===1&&k===1)out+=D77_text(S,S.w/2,y+215,'Adrenaline · growth hormone');
      out+=D77_text(S,S.w/2,y+165,k===0?['G6P → glucose-6-phosphatase','→ glucose → blood']:['G6P → glycolysis / pentose phosphate pathway','No glucose-6-phosphatase → no release into blood ×']);
    });
    return out+D77_text(S,S.w/2,565,['G6P ⇄ G1P: phosphoglucomutase',i===0?'Insulin → glycogen synthase ↑':'Liver: glucagon + adrenaline','G6P: glucose-6-phosphate','G1P: glucose-1-phosphate']);
  },[null,D77_ref('Glycogenolysis supplies G6P. The liver releases glucose into the blood; muscle uses its own glycogen locally because it lacks glucose-6-phosphatase.','380–381')],660,true);

  D77_VIZ.f77_glukoneo=el=>D77_scene(el,'glukoneo',['Lactate','Pyruvate','Glycerol','Amino acids','Cycle intermediates'],(S,t,i)=>{
    const rows=[['Muscle / erythrocyte → lactate','Pyruvate','Oxaloacetate · 4C'],['Pyruvate','Oxaloacetate · 4C'],['Adipose tissue: lipolysis → glycerol','Enters the pathway further down'],['Muscle protein → amino acids','Keto acid → cycle','Oxaloacetate · 4C'],['Cycle intermediates','Oxaloacetate · 4C']];
    let out=D77_text(S,S.w/2,24,'Liver · kidney contributes little');
    out+=D77_flow(S,t,[...rows[i],'Separate synthetic pathway → glucose','Blood → glucose-using tissues'],{start:50,gap:78,h:55,color:'accent'});
    return out+D77_text(S,S.w/2,470,['Glucagon (+) · metformin (−)','Energy is spent; not the reverse of glycolysis.','The brain relies mainly on glucose,','erythrocytes entirely on glucose.']);
  },[null,D77_ref('Pyruvate enters the pathway by conversion to oxaloacetate.','380'),D77_ref('Glycerol from lipolysis is converted to glucose; it joins at steps after oxaloacetate.','378–380'),D77_ref('The carbon skeleton of glucogenic amino acids contributes to glucose synthesis.','378–380'),D77_ref('Citric acid cycle intermediates contribute via oxaloacetate.','380')],570);

  D77_VIZ.f77_ppp=el=>D77_scene(el,'ppp',['Normal G6PD','G6PD deficiency'],(S,t,i)=>{
    let out=D77_flow(S,t,['Glucose-6-phosphate',i?'G6PD × → pathway activity ↓':'G6PD · NADP⁺ ↑ → activity ↑','Pentose phosphate pathway'],{gap:80,h:55,color:i?'crit':'accent'});
    out+=D77_box(S,20,275,S.w-40,65,['Pentose sugars → nucleic acid','≈ 60% of cellular NADPH'],'basic',!i);
    out+=D77_arrow(S,[ [S.w/2,342],[S.w/2,365]],t,'basic');
    out+=D77_box(S,20,370,S.w-40,65,i?['NADPH ↓ · reduced glutathione ↓','Reducing power falls']:['NADPH → reduced glutathione','Protection against damage by reactive oxygen species'],'basic',!i);
    out+=D77_arrow(S,[ [S.w/2,437],[S.w/2,460]],t,'basic');
    out+=D77_box(S,20,465,S.w-40,65,i?['Hb Fe³⁺ · prone to metHb formation']:['Hb kept in the Fe²⁺ state'],'crit',!!i);
    return out+D77_text(S,S.w/2,565,'The other route for G6P: glycolysis');
  },[null,D77_ref('In G6PD deficiency NADPH and reducing power fall; there is a tendency to metHb formation.','381')],595);

  D77_VIZ.f77_hormon=el=>SEKIL.sahne(el,{baslik:'Glucose, insulin and glucagon',vb:[640,800],vbDar:[360,800],param:[{id:'g',ad:'Plasma glucose',min:2,max:12,adim:.5,deger:4.5,birim:'mmol/L'}],ciz:(S,t,p)=>{
    const w=S.w-60,X=g=>30+(g-2)/10*w,hi=p.g>5.5,lo=p.g<3.5;
    let out=D77_text(S,S.w/2,25,'Plasma glucose (mmol/L)');
    out+=S.kutu(30,50,w,24,{dolgu:'paper'});
    out+=S.kutu(X(3.5),50,X(5.5)-X(3.5),24,{dolgu:'ok-soft',renk:'ok'});
    out+=S.cizgi([[X(p.g),42],[X(p.g),82]],{renk:'accent',w:3});
    out+=D77_text(S,S.w/2,110,'Normal range: 3.5–5.5','ok');
    const ins=S.clamp((p.g-3)/7,.05,1),glu=S.clamp((6-p.g)/4,.05,1);
    [['β → insulin',ins,'accent'],['α → glucagon',glu,'warn']].forEach(([ad,v,c],k)=>{let x=S.w/2-130+k*150;out+=S.kutu(x,140,110,100,{dolgu:'paper'});out+=S.kutu(x,240-v*100,110,v*100,{dolgu:c+'-soft',renk:c});out+=D77_text(S,x+55,265,ad,c);});
    out+=D77_box(S,20,295,S.w-40,100,['Muscle / fat / heart: GLUT-4',hi?'Glucose uptake ↑; K⁺ and amino acid uptake ↑':lo?'Insulin effect and glucose uptake decrease':'Insulin-dependent glucose uptake',hi?'Esterification in adipose tissue ↑':''],'accent');
    out+=D77_box(S,20,420,S.w-40,100,['Liver: GLUT-2 (independent)',hi?'Glycogenesis / fatty acid synthesis ↑':lo?'Gluconeogenesis / glycogenolysis ↑':'Contributes to glucose balance',hi?'Gluconeogenesis / glycogenolysis ↓':lo?'Hepatic glycolysis ↓':''],'basic');
    out+=D77_box(S,20,545,S.w-40,55,['Brain: GLUT-1','Independent of insulin'],'clin');
    return out+D77_text(S,S.w/2,635,['Insulin: proinsulin → C-peptide cleaved','Biphasic release','α2 (−) predominates; β2 (+) (book)',hi?'Lipolysis ↓':'','Glucagon release is inhibited by insulin, ','somatostatin and raised fatty acid and ketone levels']);
  },metin:p=>{
    const g=p.g.toFixed(1);
    if(p.g>=3.5&&p.g<=5.5)return '<b>Glucose '+g+' mmol/L.</b> Within the normal range the two hormones are in balance. Use the slider to adjust the glucose concentration. [[K1 s. 381]]';
    return D77_ref('<b>Glucose '+g+' mmol/L.</b> '+(p.g>5.5?'Insulin increases glucose uptake and storage and suppresses endogenous glucose production. K⁺ and amino acids also enter the cell.':'Hypoglycaemia increases autonomic activity and glucagon release; hepatic gluconeogenesis and glycogenolysis rise.'),'382–383');
  }});

  D77_VIZ.f77_dka=el=>D77_steps(el,'dka',['Insulin is insufficient','Ketosis','Osmotic diuresis','Acidosis','Paradox'],[null,D77_ref('Lipolysis and β-oxidation increase; acetyl-CoA accumulating in the liver is directed to ketone production.','382'),D77_ref('Hyperglycaemia causes hypovolaemia and renal electrolyte loss through osmotic diuresis; hypokalaemia may develop.','382'),D77_ref('Ketones cause acidaemia. The carotid bodies stimulate the respiratory centre, increasing tidal volume (Kussmaul breathing). In severe hypovolaemia lactic acid also contributes to the acidosis.','382'),D77_ref('Even though blood glucose is high, insulin-dependent GLUT-4-mediated uptake falls.','382')],(S,t,i)=>{
    let out=D77_box(S,20,15,S.w-40,85,['Insulin ↓ → uptake ↓','Glycogenolysis + gluconeogenesis ↑','→ Hyperglycaemia'],'crit');
    if(i>=1)out+=D77_box(S,20,125,S.w-40,80,['Lipolysis + β-oxidation ↑','Acetyl-CoA ↑ → ketones'],'warn')+D77_arrow(S,[ [S.w/2,102],[S.w/2,120]],t,'warn');
    if(i>=2)out+=D77_box(S,20,230,S.w-40,80,['Hyperglycaemia → osmotic diuresis','Hypovolaemia + renal electrolyte loss','K⁺ loss → hypokalaemia possible'],'crit');
    if(i>=3)out+=D77_box(S,20,335,S.w-40,110,['Ketones → acidaemia','Carotid bodies → respiratory centre','VT ↑ → Kussmaul breathing','Severe hypovolaemia → lactic acid ↑'],'crit');
    if(i>=4)out+=D77_box(S,20,475,S.w-40,90,['Blood glucose ↑','Entry into cells via GLUT-4 ↓','Glucose starvation in insulin-dependent tissue'],'accent');
    if(i>=2)out+=D77_arrow(S,[[20,70],[9,70],[9,270],[20,270]],t,'crit');
    if(i>=3){out+=D77_arrow(S,[ [S.w-20,165],[S.w-9,165],[S.w-9,390],[S.w-20,390]],t,'warn');out+=D77_arrow(S,[ [S.w/2,312],[S.w/2,332]],t,'crit',false,{kesik:true});}
    return out+D77_text(S,S.w/2,610,['Type 1: autoimmune destruction of β-cells','Acute illness / non-adherence to treatment']);
  },660);

  const D77_FACTORS=[['Adult BMR','Rest, comfortable environment; 12 h after a meal.'],['Exercise','Energy expenditure rises.'],['Catecholamines / stress','Metabolic rate rises.'],['Hyperthyroidism','Thyroid hormones are the main regulator of basal rate; the rate rises.'],['Pregnancy / lactation','≈ 20% rise in pregnancy; milk production needs energy during lactation.'],['Temperature / fever','High or low ambient temperature and fever increase the rate.'],['Meal','Rise for 6 h after a large meal; mainly hepatic deamination.'],['Childhood','Neonatal BMR is ≈ 2 times the adult rate.'],['Hypothyroidism','Basal rate falls.'],['Starvation','Rate falls to conserve fat and protein stores.'],['Age','Falls by ≈ 2% per decade.'],['MET ladder','A functional capacity below 4 METs is associated with poor reserve and increased perioperative cardiac risk.']];
  D77_VIZ.f77_bmh=el=>D77_scene(el,'bmh',D77_FACTORS.map(x=>x[0]),(S,t,i)=>{
    if(i===11){let out=D77_text(S,S.w/2,25,'MET = multiple of BMR');[[10,'Strenuous exercise'],[8,'Light jogging'],[4,'Two flights of stairs without stopping'],[3,'Walking on the level at a moderate pace'],[1,'Awake at rest; > 12 h fasted']].forEach(([n,ad],k)=>{out+=D77_box(S,20,55+k*85,S.w-40,65,[n+' MET',ad],n<4?'crit':'basic');});return out+D77_text(S,S.w/2,510,['< 4 METs: poor physiological reserve','Perioperative cardiac event risk ↑'],'crit');}
    let out=D77_box(S,20,20,S.w-40,130,['Adult BMR (book values)','≈ 200 kJ m⁻² sa⁻¹','40 kcal m⁻² sa⁻¹','Rest · 12 h after a meal'],'basic');
    out+=D77_box(S,20,180,S.w-40,105,[D77_FACTORS[i][0],D77_FACTORS[i][1]],i>7?'basic':'warn');
    out+=D77_text(S,S.w/2,330,['Increase: exercise, catecholamines,','hyperthyroidism, pregnancy / breastfeeding,','temperature change / fever, meal, childhood'],'warn');
    out+=D77_text(S,S.w/2,420,['Decrease: hypothyroidism, starvation, age'],'basic');
    return out+D77_text(S,S.w/2,475,['Corrected for age and surface area.','When corrected for lean mass','there is no sex difference.']);
  },D77_FACTORS.map((x,i)=>i?D77_ref(x[1],'383'):null),555);
})();
