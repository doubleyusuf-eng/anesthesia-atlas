/* Bölüm 77 · Metabolizma — SEKIL tabanlı etkileşimli şemalar. */
(function () {
  'use strict';
  const D77_CAP = {
  "harita": '<b>Glucosa.</b> En el citoplasma se convierte en piruvato por la glucólisis y en la mitocondria en acetil-CoA; la glucólisis transcurre en condiciones aerobias y anaerobias. Toque otro nutriente. [[K1 s. 373]]',
  "glikoliz": '<b>1 · Fosforilación.</b> Con el gasto de un ATP, la glucosa se convierte en glucosa-6-fosfato, su forma «activa»: por la glucocinasa en el hígado y por la hexocinasa en los demás tejidos. Pulse el botón Siguiente. [[K1 s. 373]]',
  "laktik": '<b>Normal.</b> El hígado capta el lactato formado en los tejidos y lo utiliza en la gluconeogénesis: la producción y el aclaramiento están equilibrados. Seleccione una causa. [[K1 s. 375]]',
  "krebs": '<b>Entrada.</b> El piruvato (3C) pasa a acetil-CoA (2C) con CoA-SH y NAD⁺; se liberan un CO₂ y un NADH. Pulse el botón Siguiente. [[K1 s. 375–376]]',
  "etz": '<b>Normal (acoplada).</b> El NADH cede sus electrones al complejo I y el FADH₂ al complejo II; la coenzima Q los lleva al III y el citocromo c al IV; el IV cede los electrones al O₂ y forma agua. El H⁺ bombeado regresa por el complejo V y produce ATP. Cambie el estado. [[K1 s. 376–377]]',
  "atp": '<b>Glucólisis.</b> Una glucosa rinde 2 ATP, 2 piruvatos y 2 NADH. Sin O₂ el balance termina aquí: los 2 NADH no se pueden utilizar y el rendimiento es de 2 ATP. Pulse el botón Siguiente. [[K1 s. 377]]',
  "yag": '<b>1 · Lipólisis.</b> En el tejido adiposo, las lipasas separan el triglicérido en tres ácidos grasos libres y glicerol; los ácidos grasos circulan unidos a la albúmina y el glicerol va al hígado. Pulse el botón Siguiente. [[K1 s. 378–379]]',
  "yakit": '<b>Posprandial.</b> El cerebro usa solo glucosa, el corazón sobre todo ácidos grasos y el eritrocito solo glucosa (glucólisis); los cuerpos cetónicos son prácticamente inexistentes. Cambie el estado. [[K1 s. 378]]',
  "protein": '<b>Desaminación oxidativa.</b> En el hígado, las desaminasas separan el grupo amino: se liberan un cetoácido y amoníaco (NH₃). Cambie la vía. [[K1 s. 378]]',
  "depo": '<b>Posprandial (insulina).</b> Glucosa → glucosa-6-fosfato → glucosa-1-fosfato (fosfoglucomutasa) → glucógeno (glucógeno sintasa); la insulina aumenta la actividad de esta enzima. Cambie el estado. [[K1 s. 380–381]]',
  "glukoneo": '<b>Lactato.</b> El lactato procedente del músculo y del eritrocito vuelve en el hígado a piruvato, de ahí a oxalacetato y a glucosa: ciclo de Cori. Toque otro precursor. [[K1 s. 374]] [[K1 s. 380]]',
  "ppp": '<b>G6PD normal.</b> Cuando sube el NADP⁺, la G6PD se activa y la glucosa-6-fosfato entra en la vía; el NADPH reduce el glutatión y el glutatión mantiene la Hb en estado Fe²⁺. Cambie el estado. [[K1 s. 381]]',
  "hormon": '<b>Glucosa 4,5 mmol/L.</b> Dentro del rango normal las dos hormonas están en equilibrio. Cambie la glucosa con el control deslizante. [[K1 s. 381]]',
  "dka": '<b>1 · Insulina insuficiente.</b> Disminuye la captación de glucosa por las células y aumentan la glucogenólisis y la gluconeogénesis hepáticas: sube la glucosa plasmática. Pulse el botón Siguiente. [[K1 s. 382]]',
  "bmh": '<b>TMB del adulto.</b> ≈ 200 kJ m⁻² h⁻¹ (40 kcal m⁻² h⁻¹). Seleccione un factor o pase a la escalera de MET. [[K1 s. 383]]'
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
  const D77_options = (names,id='d') => ({id,ad:'Vista',liste:names.map((ad,i)=>({d:String(i),ad}))});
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

  D77_VIZ.f77_harita=el=>D77_scene(el,'harita',['Glucosa','Ácido graso','Aminoácido','Ciclo + cadena'],(S,t,i)=>{
    const paths=[['Citoplasma: glucosa','Glucólisis → piruvato','Mitocondria: acetil-CoA'],['Tejido adiposo: ácido graso','Mitocondria: β-oxidación','Acetil-CoA'],['Aminoácido → desaminación','Cetoácido → ciclo / glucosa / grasa','Grupo amino → ciclo de la urea → urea'],['Acetil-CoA','Ciclo del ácido cítrico','NADH + FADH₂ + H⁺']];
    if(i===2){
      const a=S.w*.25,b=S.w*.75,bw=S.dar?150:245;
      let q=D77_box(S,20,20,S.w-40,75,['Aminoácido','Desaminación oxidativa'],'clin');
      q+=D77_arrow(S,[ [S.w/2,98],[a,125],[a,145]],t,'clin');
      q+=D77_arrow(S,[ [S.w/2,98],[b,125],[b,145]],t,'clin');
      q+=D77_box(S,a-bw/2,150,bw,60,'Cetoácido','clin');
      q+=D77_box(S,b-bw/2,150,bw,60,'Grupo amino','clin');
      q+=D77_arrow(S,[[a,213],[a,245]],t,'basic');
      q+=D77_arrow(S,[[b,213],[b,245]],t,'clin');
      q+=D77_box(S,a-bw/2,250,bw,110,['Ciclo / glucosa / ácido graso'],'basic');
      q+=D77_box(S,b-bw/2,250,bw,110,['Ciclo de la urea → urea'],'clin');
      q+=D77_text(S,S.w/2,420,['Ciclo → NADH y FADH₂','→ cadena de transporte de e⁻','O₂ → H₂O · retorno de H⁺ → ATP']);
      return q+D77_text(S,S.w/2,535,['Portadores intermedios: NAD⁺ y FAD','Aceptor final de electrones: O₂']);
    }
    let out=D77_flow(S,t,paths[i],{gap:85,color:['accent','warn','clin','basic'][i]});
    out+=D77_flow(S,t,i===3?['Membrana interna: cadena de transporte de electrones','Gradiente de H⁺ → ATP sintasa','O₂ → H₂O · producción de ATP']:['Ciclo del ácido cítrico → NADH, FADH₂','Membrana interna: cadena de transporte de electrones','O₂ → H₂O · retorno de H⁺ → ATP'],{start:285,gap:80,h:58});
    return out+D77_text(S,S.w/2,550,['Portadores intermedios: NAD⁺ y FAD','Aceptor final de electrones: O₂']);
  },[null,D77_ref('El ácido graso procedente de la lipólisis se convierte en acetil-CoA en la mitocondria.','373'),D77_ref('El cetoácido se destina a energía o a síntesis; el grupo amino se utiliza para formar urea.','373'),D77_ref('Los portadores del ciclo ceden electrones a la cadena; el gradiente de H⁺ permite la síntesis de ATP.','373')],590);

  D77_VIZ.f77_glikoliz=el=>D77_steps(el,'glikoliz',['Fosforilación','Gradiente','División','NADH','ATP ganado','Aerobio','Anaerobio'],[
    null,D77_ref('La fosforilación mantiene baja la glucosa libre intracelular; la entrada de glucosa continúa. La G6P también procede del glucógeno.','373'),D77_ref('Se gasta un ATP más; los seis carbonos se dividen en dos fragmentos de tres carbonos. Entre la G6P y el piruvato hay siete intermediarios.','374'),D77_ref('Se forman dos NADH. La vía del 2,3-DPG parte del 1,3-BPG. El 2,3-DPG facilita que la Hb libere O₂.','375'),D77_ref('Se ganan cuatro ATP y se gastan dos: neto 2 ATP, 2 NADH y 2 piruvatos. No se consume O₂ ni se libera CO₂.','374'),D77_ref('Los electrones pasan a la mitocondria y se regenera NAD⁺; el piruvato entra en el ciclo a través del acetil-CoA.','374–375'),D77_ref('La LDH reduce el piruvato a lactato y el NADH pasa a NAD⁺. El lactato puede volver a piruvato o, en el hígado, a glucosa (ciclo de Cori).','374')],(S,t,i)=>{
    const spend=i<2?1:2,gain=i<4?0:4;
    let out=D77_text(S,S.w/2,24,'Citoplasma · glucólisis','accent');
    out+=D77_flow(S,t,['Glucosa · 6C','Glucosa-6-fosfato · 6C','2 × gliceraldehído-3-fosfato · 3C','2 × 1,3-bisfosfoglicerato · 3C','2 × piruvato · 3C'],{start:45,gap:76,h:50,active:[1,1,2,3,4,4,4][i],motion:true,color:'accent'});
    out+=D77_box(S,20,430,S.w-40,62,['ATP: −'+spend+' gastado / +'+gain+' ganado','Neto: '+(gain-spend)+' ATP · NADH: '+(i<3?0:2)],'ok');
    const notes=[['ATP → ADP','Hígado: glucocinasa','Otros tejidos: hexocinasa'],['Glucosa fuera → al interior de la célula','Glucosa → G6P: se mantiene el gradiente','Glucógeno fosforilasa → G6P','G6P → vía de pentosas fosfato'],['ATP → ADP (segundo gasto)','6C → 2 × 3C'],['2 NAD⁺ → 2 NADH + 2 H⁺','PO₂ ↓ → fosfofructocinasa ↑','Glucólisis ↑ → 2,3-DPG ↑','1,3-BPG → 2,3-DPG','Liberación de O₂ de la Hb ↑'],['4 ADP → 4 ATP','Aerobio: a la mitocondria','Anaerobio: LDH → lactato'],['Piruvato → acetil-CoA → ciclo','Electrones del NADH → mitocondria','NAD⁺ se regenera en el citoplasma'],['Piruvato → lactato (LDH)','NADH → NAD⁺ → la glucólisis continúa','Lactato → piruvato / Cori → glucosa']];
    out+=D77_box(S,20,525,S.w-40,95,notes[i],i===6?'warn':'basic');
    out+=D77_arrow(S,[ [S.w/2,400],[S.w/2,420]],t,'ok',i===4);
    if(i===6)out+=D77_arrow(S,[[20,560],[10,560],[10,150],[25,150]],t,'basic',true);
    return out;
  },640,true,4);

  D77_VIZ.f77_laktik=el=>D77_scene(el,'laktik',['Normal','Aporte de O₂ ↓','Aclaramiento ↓','Cianuro'],(S,t,i)=>{
    let out=D77_box(S,30,20,S.w-60,85,['Tejidos: glucólisis → lactato',i===1?'Aporte de O₂ ↓ · mitocondria lenta':i===3?'O₂ presente · complejo IV ×':'O₂ → mitocondrias funcionantes'],i===1||i===3?'crit':'accent');
    const inPath=[ [S.w/2,108],[S.w/2,155]],outPath=[ [S.w/2,270],[S.w/2,320]];
    out+=D77_arrow(S,inPath,t,'clin',true,{w:i===1||i===3?5:2});
    out+=S.kutu(S.w/2-85,165,170,100,{renk:'clin'});
    const level=i===0?22:35+45*Math.min(t/6,1);
    out+=S.kutu(S.w/2-80,260-level,160,level,{dolgu:'clin-soft',renk:'clin'});
    out+=D77_text(S,S.w/2,190,['Lactato sanguíneo',i===0?'Equilibrado':'Se acumula']);
    out+=D77_arrow(S,outPath,t,'basic',true,{w:i===2?1:3});
    out+=D77_box(S,30,325,S.w-60,85,['Hígado y riñón','Lactato → glucosa',i===2?'Pérdida de función / metformina → captación ↓':'Gluconeogénesis → aclaramiento'],'basic');
    out+=D77_text(S,S.w/2,443,i===1?['Isquemia, parada cardíaca, shock grave']:i===3?['Cianuro: no se puede usar el O₂']:i===2?['Se acumula aunque la producción sea normal']:['Producción = aclaramiento']);
    return out+D77_text(S,S.w/2,485,['Tratar la causa','Cirugía, O₂, líquidos, inotrópicos,','hemofiltración; bicarbonato rara vez.']);
  },[null,D77_ref('En la isquemia, la parada cardíaca o el shock grave, la producción de lactato supera el aclaramiento.','375'),D77_ref('La pérdida de función hepática o renal, o la gluconeogénesis hepática reducida por la metformina, disminuye el aclaramiento de lactato.','375'),D77_ref('El cianuro bloquea la cadena: aunque se aporte O₂, no se puede utilizar (hipoxia citotóxica).','375')],550,true);

  D77_VIZ.f77_krebs=el=>D77_steps(el,'krebs',['Entrada','Citrato','6C → 5C','5C → 4C','Vía de 4C','Resumen del giro'],[null,D77_ref('Acetil-CoA (2C) + oxalacetato (4C) → citrato (6C); se libera CoA-SH.','375'),D77_ref('Citrato → isocitrato → α-cetoglutarato: se forman un NADH y un CO₂.','375'),D77_ref('α-cetoglutarato + CoA-SH → succinil-CoA: se forman otro NADH y otro CO₂.','375'),D77_ref('Desde el succinil-CoA hasta el oxalacetato no se libera CO₂; se forman un ATP, un FADH₂ y un NADH.','375'),D77_ref('Por acetilo: 3 NADH, 1 FADH₂, 1 ATP, 2 CO₂. El ciclo no consume O₂; la regeneración de los portadores depende del O₂.','375')],(S,t,i)=>{
    // Dikdörtgen halka: sekiz tam ad için mobilde ayrı satırlar.
    const x1=S.dar?85:170,x2=S.w-x1, ys=[175,255,335,415];
    const nodes=[['Citrato · 6C',S.w/2,100],['Isocitrato · 6C',x2,175],['α-cetoglutarato','5C',x2,255],['Succinil-CoA · 4C',x2,335],['Succinato · 4C',S.w/2,415],['Fumarato · 4C',x1,335],['Malato · 4C',x1,255],['Oxalacetato','4C',x1,175]];
    const pos=nodes.map(n=>n.slice(-2));
    let out=D77_text(S,S.w/2,22,['Entrada: piruvato (3C) → acetil-CoA (2C)','CoA-SH + NAD⁺ → NADH + H⁺ + CO₂']);
    const active=i===0?[]:i===1?[7,0]:i===2?[0,1,2]:i===3?[2,3]:i===4?[3,4,5,6,7]:[0,1,2,3,4,5,6,7];
    for(let k=0;k<8;k++){
      const a=pos[k],b=pos[(k+1)%8],dx=b[0]-a[0],dy=b[1]-a[1];
      const pts=[[a[0]+dx*.32,a[1]+dy*.32],[a[0]+dx*.68,a[1]+dy*.68]];
      out+=D77_arrow(S,pts,t,'basic',i>0&&active.includes(k),{soluk:!active.includes(k)});
    }
    nodes.forEach((n,k)=>out+=D77_box(S,pos[k][0]-76,pos[k][1]-26,152,52,n.slice(0,-2),'basic',active.includes(k)));
    const products=[['Entrada (fuera del ciclo)','1 NADH + 1 CO₂'],['2C + 4C → 6C','CoA-SH libre'],['Isocitrato → α-cetoglutarato','+ NADH + CO₂'],['α-cetoglutarato → succinil-CoA','+ NADH + CO₂'],['Succinil-CoA → succinato: ATP','Succinato → fumarato: FADH₂','Malato → oxalacetato: NADH'],['Solo el ciclo: 3 NADH · 1 FADH₂','1 ATP · 2 CO₂']];
    out+=D77_box(S,20,465,S.w-40,88,products[i],'ok');
    const count=[[0,0,0,0],[0,0,0,0],[1,0,0,1],[2,0,0,2],[3,1,1,2],[3,1,1,2]][i];
    out+=D77_text(S,S.w/2,580,['Contador del ciclo: NADH '+count[0]+' · FADH₂ '+count[1],'ATP '+count[2]+' · CO₂ '+count[3]]);
    return out+D77_text(S,S.w/2,635,['PO₂ mitocondrial < 0,4 kPa','→ ciclo detenido'],'crit');
  },675,true);

  D77_VIZ.f77_etz=el=>D77_scene(el,'etz',['Normal','Cianuro','Desacoplamiento'],(S,t,i)=>{
    const W=S.w, x=[W*.13,W*.35,W*.58,W*.82];
    let out=S.cizgi([[20,36],[W-20,36]],{renk:'line'})+D77_text(S,W/2,25,'M. ext.');
    out+=D77_text(S,W/2,70,'Espacio intermembrana · H⁺');
    for(let k=0;k<(i===1?2:9);k++)out+=S.daire(25+k*(W-50)/9,92,3,{dolgu:'warn',renk:'warn'});
    out+=S.kutu(15,140,W-30,55,{dolgu:'accent-soft',renk:'line'});
    out+=S.kutu(15,330,W-30,55,{dolgu:'accent-soft',renk:'line'});
    out+=D77_text(S,W/2,230,'Matriz · NADH → NAD⁺ (I)');
    const ep=[[x[0]+25,165],[x[1],165],[x[2],165],[x[3],165],[W-10,165],[W-10,307],[x[1],307],[x[1],330]];
    out+=D77_arrow(S,ep,t,'basic',i!==1);
    out+=D77_arrow(S,[[x[0],257],[x[0],213],[x[1],213],[x[1],190]],t,'basic',i!==1);
    out+=D77_text(S,x[0]+20,320,'FADH₂ → FAD','basic',20);
    [[x[0],140,82],[x[2],140,82],[x[1],385,430]].forEach(([xx,yy,end])=>out+=D77_arrow(S,[[xx,yy],[xx,end]],t,'warn',i!==1,{soluk:i===1}));
    out+=D77_arrow(S,[[x[2],405],[x[2],310]],t,'warn',i===0,{soluk:i!==0});
    [[x[0],165,'I'],[x[1],165,'Q'],[x[2],165,'III'],[x[3],165,'sit. c'],[x[0],280,'II'],[x[1],355,'IV'],[x[2],355,'V']].forEach(([xx,yy,n])=>out+=D77_box(S,xx-24,yy-23,48,46,n,'basic'));
    out+=D77_text(S,x[0]+6,412,'Intermembrana','warn',14);
    out+=S.daire(x[2],420,13,{renk:'ok',dolgu:'ok-soft'});
    const phase=D77_RM||i===1?0:t*(i===2?.3:2);
    for(let k=0;k<3;k++){const a=phase+k*Math.PI*2/3;out+=S.cizgi([[x[2],420],[x[2]+Math.cos(a)*11,420+Math.sin(a)*11]],{renk:'ok'});}
    if(i===1)out+=D77_text(S,x[1],360,'×','crit')+D77_text(S,W/2,470,['CN⁻ → hemo (IV)','Se detienen el flujo de electrones y el bombeo de H⁺','Cesa la síntesis de ATP'],'crit');
    else if(i===2){out+=D77_arrow(S,[[x[3],410],[x[3],310]],t,'warn',true);out+=D77_text(S,W/2,470,['Canal desacoplante: H⁺ → matriz','Se evita V → la energía se convierte en calor','Grasa parda · recién nacido'],'warn');}
    else out+=D77_text(S,W/2,470,['IV: ½O₂ + 2H⁺ + 2e⁻ → H₂O','V (ATP sintasa): ADP + Pᵢ → ATP'],'ok');
    out+=D77_text(S,W/2,560,['NADH → 3 ATP · FADH₂ → 1 ATP','Coeficientes de conversión del libro']);
    return out;
  },[null,D77_ref('El cianuro se une al grupo hemo del complejo IV; se detienen el flujo de electrones, el bombeo de protones y la síntesis de ATP.','376'),D77_ref('En la grasa parda el H⁺ regresa a la matriz sin pasar por el complejo V; la oxidación y la fosforilación se desacoplan y la energía se convierte en calor.','377')],605,true);

  D77_VIZ.f77_atp=el=>D77_steps(el,'atp',['Glucólisis','Piruvato → acetil-CoA','Ciclo ×2','Cadena'],[null,D77_ref('Cada uno de los dos piruvatos rinde un NADH: el total pasa a 4 NADH.','377'),D77_ref('Tras dos vueltas el total es de 4 ATP, 10 NADH y 2 FADH₂.','377–378'),D77_ref('10 × 3 + 2 × 1 + 4 = 36 ATP; con los coeficientes del libro el rendimiento aerobio es 18 veces el anaerobio.','378')],(S,t,i)=>{
    let out=D77_flow(S,t,['Glucólisis: +2 ATP, +2 NADH','Piruvato → acetil-CoA: +2 NADH','Ciclo ×2: +2 ATP, +6 NADH, +2 FADH₂','Cadena: 10 × 3 + 2 × 1 = 32 ATP'],{gap:80,h:58,active:i});
    const atp=[2,2,4,36][i];
    out+=D77_box(S,20,355,S.w-40,70,['Balance: '+[2,2,4,4][i]+' ATP directo','NADH '+[2,4,10,10][i]+' · FADH₂ '+[0,0,2,2][i]],'basic');
    out+=D77_text(S,S.w/2,460,'ATP total: '+atp,'ok');
    out+=S.kutu(30,480,S.w-60,24,{dolgu:'paper'});
    out+=S.kutu(30,480,(S.w-60)*atp/36,24,{dolgu:'ok',renk:'ok'});
    return out+D77_text(S,S.w/2,535,['Anaerobio: 2 · Aerobio: 36','Los portadores se convierten en ATP en la cadena.']);
  },580);

  D77_VIZ.f77_yag=el=>D77_steps(el,'yag',['Lipólisis','Glicerol','Cadena corta / media','Lanzadera de carnitina','β-oxidación'],[null,D77_ref('El glicerol vuelve a glucosa en el hígado por gluconeogénesis; las células usan la glucosa para obtener ATP.','378'),D77_ref('Los ácidos grasos de cadena corta y media entran en la mitocondria sin ayuda.','378'),D77_ref('El ácido graso de cadena larga se activa como acil-CoA y cruza la membrana interna como acilcarnitina; en la matriz se vuelve a formar acil-CoA. La carnitina regresa.','378–379'),D77_ref('Un ácido graso de 12C rinde en cinco vueltas 6 acetil-CoA, 5 NADH y 5 FADH₂; el último fragmento de 4C se divide en dos acetil-CoA.','378–379')],(S,t,i)=>{
    const paths=[['Tejido adiposo: triglicérido','Lipasa → 3 ácidos grasos + glicerol','Circulación → tejidos / hígado'],['Glicerol → hígado','Gluconeogénesis → glucosa','Circulación → ATP en las células'],['Ácido graso de cadena corta / media','Cruza las membranas mitocondriales','Matriz → β-oxidación'],['Cadena larga + CoA → acil-CoA','Carnitina → acilcarnitina','M. int.: transportador específico','Matriz: se regenera acil-CoA','Carnitina → regresa']];
    let out='';
    if(i<4)out=D77_flow(S,t,paths[i],{gap:82,h:58,motion:true,color:'warn'});
    else {
      const turn=D77_RM?5:Math.min(5,Math.floor(t)+1),left=12-turn*2;
      out+=D77_text(S,S.w/2,25,'Ácido graso de 12 carbonos','warn');
      for(let k=0;k<12;k++) {const col=k<turn*2?'basic':'warn',xx=38+(k%6)*48,yy=75+Math.floor(k/6)*55;out+=S.daire(S.w/2-180+xx,yy,15,{renk:col,dolgu:col+'-soft'});}
      out+=D77_text(S,S.w/2,185,['Vuelta: '+turn+' / 5','Acetil-CoA: '+(turn===5?6:turn),'NADH: '+turn+' · FADH₂: '+turn]);
      out+=D77_box(S,25,270,S.w-50,90,turn===5?['Últimos 4C → dos acetil-CoA','Total: 6 acetil-CoA']:['Cadena restante: '+left+'C','Cada vuelta: FAD → FADH₂','NAD⁺ → NADH'],'basic');
      out+=D77_text(S,S.w/2,400,['Ciclo + cadena: ≈ 100 ATP','Cálculo clásico aproximado (Nota del Atlas)']);
    }
    return out+D77_box(S,20,465,S.w-40,70,['A igual masa, la grasa:','Más de 2 veces el ATP de glúcidos o proteínas'],'ok');
  },555,true);

  D77_VIZ.f77_yakit=el=>D77_scene(el,'yakit',['Posprandial','Ayuno','Ayuno prolongado','CAD'],(S,t,i)=>{
    let out=D77_box(S,20,20,S.w-40,115,['Hígado: acetil-CoA ×2 → cetonas','Acetona · ácido acetoacético','Ácido β-hidroxibutírico',i===0?'Producción mínima':i===3?'Aumento patológico de cetonas':'Producción de cetonas ↑'],'basic');
    const organs=[['Cerebro',i===2?['Glucosa','Cetonas: hasta el 70%']:i===0?['Glucosa','No usa ácidos grasos']:['Glucosa + cetonas','No usa ácidos grasos']],['Corazón',i===0?['Sobre todo ácidos grasos','También usa glucosa']:['Ácidos grasos + cetonas','También usa glucosa']],['Eritrocito',['Solo glucosa → glucólisis','Sin mitocondrias: no usa grasas ni cetonas']]];
    organs.forEach(([ad,lines],k)=>{
      const y=165+k*130;
      if(k===2){out+=D77_box(S,20,y,S.w-40,105,[ad,...lines],'crit');return;}
      out+=S.kutu(20,y,S.w-40,115,{renk:'accent'});
      out+=D77_text(S,S.w/2,y+22,ad+(k===0&&i===2?' · cetonas hasta el 70%':''),'accent');
      const values=k===0?(i===0?[1,0,0]:i===2?[.3,0,.7]:[.6,0,.4]):(i===0?[.35,.8,.03]:[.2,.7,.4]);
      ['Glucosa','Ácido graso','Cetonas'].forEach((fuel,j)=>{
        out+=S.t(30,y+45+j*26,fuel,{c:'k'});
        out+=S.kutu(130,y+32+j*26,S.w-165,12,{dolgu:'paper'});
        if(values[j])out+=S.kutu(130,y+32+j*26,(S.w-165)*values[j],12,{dolgu:['accent','warn','basic'][j],renk:['accent','warn','basic'][j]});
      });
    });
    return out+D77_text(S,S.w/2,575,i===3?['Glucosa en sangre ↑; captación por GLUT-4 ↓','El hígado produce cetonas, pero no puede utilizarlas.']:['El hígado produce cetonas, pero no puede utilizarlas.']);
  },[null,D77_ref('En el ayuno aumentan la β-oxidación y el acetil-CoA y se activa la producción de cetonas; el corazón y el cerebro recurren a las cetonas.','378'),D77_ref('En el ayuno prolongado, hasta el 70% de las necesidades energéticas del cerebro puede cubrirse con cetonas.','378'),D77_ref('En la CAD disminuye la captación de glucosa dependiente de insulina y aumentan el uso de grasa y la producción de cetonas.','378')],635);

  D77_VIZ.f77_protein=el=>D77_scene(el,'protein',['Desaminación','Transaminación','Glutamato en el riñón'],(S,t,i)=>{
    const rows=[['Proteína → aminoácidos','Hígado: desaminasa','Cetoácido + NH₃ (tóxico)','NH₃ → ciclo de la urea → urea','Se gastan 3 ATP por molécula de urea'],['Aminoácido + cetoácido','Aminotransferasa: se transfiere el NH₂','Aminoácido nuevo + cetoácido nuevo'],['Glutamato en el riñón','Desaminación → NH₃','Excreción urinaria directa','Se evita gastar ATP en el ciclo de la urea']];
    let out='';
    if(i===0){
      out=D77_flow(S,t,rows[i].slice(0,2),{gap:80,h:55,color:'clin'});
      const a=S.w*.25,b=S.w*.75,bw=S.dar?150:245;
      out+=D77_arrow(S,[ [S.w/2,158],[a,185],[a,205]],t,'clin');
      out+=D77_arrow(S,[ [S.w/2,158],[b,185],[b,205]],t,'crit');
      out+=D77_box(S,a-bw/2,210,bw,60,'Cetoácido','clin');
      out+=D77_box(S,b-bw/2,210,bw,60,'NH₃ · tóxico','crit');
      out+=D77_arrow(S,[[a,273],[a,300]],t,'clin');
      out+=D77_arrow(S,[[b,273],[b,300]],t,'crit');
      out+=D77_box(S,a-bw/2,305,bw,145,['Ciclo: energía','Gluconeogénesis','Aminoácido / ácido graso'],'clin');
      out+=D77_box(S,b-bw/2,305,bw,145,['Ciclo de la urea (ornitina)','3 ATP / urea','→ Urea'],'crit');
    }else out=D77_flow(S,t,rows[i],{gap:75,h:52,color:'clin'});
    if(i===1)out+=D77_box(S,20,270,S.w-40,175,['9 esenciales: deben venir de la dieta','Fenilalanina · valina · treonina','Triptófano · isoleucina · metionina','Leucina · lisina · histidina'],'clin');
    return out+D77_text(S,S.w/2,495,['Equivalente energético: 1,75 g de proteína','≈ 1 g de glúcidos']);
  },[null,D77_ref('Las aminotransferasas transfieren el grupo amino. Los nueve aminoácidos esenciales deben venir de la dieta.','378–380'),D77_ref('El NH₃ procedente de la desaminación del glutamato en el riñón se elimina directamente por la orina.','378')],540);

  D77_VIZ.f77_depo=el=>D77_scene(el,'depo',['Posprandial (insulina)','Glucosa baja'],(S,t,i)=>{
    let out='';
    ['Hígado: ≈ 100 g · ≈ 24 h','Músculo: ≈ 200 g · solo dentro del músculo'].forEach((title,k)=>{
      const y=20+k*260;
      out+=S.kutu(15,y,S.w-30,235,{renk:'basic',dolgu:'basic-soft'});
      out+=D77_text(S,S.w/2,y+25,title,'basic');
      const rows=i===0?['Glucosa → G6P → G1P','Glucógeno sintasa → glucógeno']:['Glucógeno → G1P → G6P','Glucógeno fosforilasa'];
      out+=D77_box(S,30,y+45,S.w-60,70,rows,'accent');
      out+=D77_arrow(S,[ [S.w/2,y+118],[S.w/2,y+145]],t,'accent',i===1,{soluk:i===0});
      if(i===1&&k===1)out+=D77_text(S,S.w/2,y+215,'Adrenalina · hormona del crecimiento');
      out+=D77_text(S,S.w/2,y+165,k===0?['G6P → glucosa-6-fosfatasa','→ glucosa → sangre']:['G6P → glucólisis / pentosas fosfato','Sin glucosa-6-fosfatasa → no pasa a la sangre ×']);
    });
    return out+D77_text(S,S.w/2,565,['G6P ⇄ G1P: fosfoglucomutasa',i===0?'Insulina → glucógeno sintasa ↑':'Hígado: glucagón + adrenalina','G6P: glucosa-6-fosfato','G1P: glucosa-1-fosfato']);
  },[null,D77_ref('La glucogenólisis aporta G6P. El hígado libera glucosa a la sangre; el músculo, al carecer de glucosa-6-fosfatasa, usa su glucógeno localmente.','380–381')],660,true);

  D77_VIZ.f77_glukoneo=el=>D77_scene(el,'glukoneo',['Lactato','Piruvato','Glicerol','Aminoácidos','Intermediarios del ciclo'],(S,t,i)=>{
    const rows=[['Músculo / eritrocito → lactato','Piruvato','Oxalacetato · 4C'],['Piruvato','Oxalacetato · 4C'],['Tejido adiposo: lipólisis → glicerol','Entra en la vía más abajo'],['Proteína muscular → aminoácidos','Cetoácido → ciclo','Oxalacetato · 4C'],['Intermediarios del ciclo','Oxalacetato · 4C']];
    let out=D77_text(S,S.w/2,24,'Hígado · el riñón contribuye poco');
    out+=D77_flow(S,t,[...rows[i],'Vía de síntesis distinta → glucosa','Sangre → tejidos que usan glucosa'],{start:50,gap:78,h:55,color:'accent'});
    return out+D77_text(S,S.w/2,470,['Glucagón (+) · metformina (−)','Se gasta energía; no es la inversa de la glucólisis.','El cerebro depende sobre todo de la glucosa','y el eritrocito por completo.']);
  },[null,D77_ref('El piruvato entra en la vía al convertirse en oxalacetato.','380'),D77_ref('El glicerol de la lipólisis se convierte en glucosa; se incorpora en los pasos posteriores al oxalacetato.','378–380'),D77_ref('El esqueleto de carbono de los aminoácidos glucogénicos contribuye a la síntesis de glucosa.','378–380'),D77_ref('Los intermediarios del ciclo del ácido cítrico contribuyen a través del oxalacetato.','380')],570);

  D77_VIZ.f77_ppp=el=>D77_scene(el,'ppp',['G6PD normal','Déficit de G6PD'],(S,t,i)=>{
    let out=D77_flow(S,t,['Glucosa-6-fosfato',i?'G6PD × → actividad de la vía ↓':'G6PD · NADP⁺ ↑ → actividad ↑','Vía de las pentosas fosfato'],{gap:80,h:55,color:i?'crit':'accent'});
    out+=D77_box(S,20,275,S.w-40,65,['Pentosas → ácido nucleico','≈ 60% del NADPH celular'],'basic',!i);
    out+=D77_arrow(S,[ [S.w/2,342],[S.w/2,365]],t,'basic');
    out+=D77_box(S,20,370,S.w-40,65,i?['NADPH ↓ · glutatión reducido ↓','Disminuye el poder reductor']:['NADPH → glutatión reducido','Protección frente al daño por especies reactivas del oxígeno'],'basic',!i);
    out+=D77_arrow(S,[ [S.w/2,437],[S.w/2,460]],t,'basic');
    out+=D77_box(S,20,465,S.w-40,65,i?['Hb Fe³⁺ · predisposición a metHb']:['La Hb se mantiene en estado Fe²⁺'],'crit',!!i);
    return out+D77_text(S,S.w/2,565,'La otra vía de la G6P: glucólisis');
  },[null,D77_ref('En el déficit de G6PD disminuyen el NADPH y el poder reductor; hay predisposición a la formación de metHb.','381')],595);

  D77_VIZ.f77_hormon=el=>SEKIL.sahne(el,{baslik:'Glucosa, insulina y glucagón',vb:[640,800],vbDar:[360,800],param:[{id:'g',ad:'Glucosa plasmática',min:2,max:12,adim:.5,deger:4.5,birim:'mmol/L'}],ciz:(S,t,p)=>{
    const w=S.w-60,X=g=>30+(g-2)/10*w,hi=p.g>5.5,lo=p.g<3.5;
    let out=D77_text(S,S.w/2,25,'Glucosa plasmática (mmol/L)');
    out+=S.kutu(30,50,w,24,{dolgu:'paper'});
    out+=S.kutu(X(3.5),50,X(5.5)-X(3.5),24,{dolgu:'ok-soft',renk:'ok'});
    out+=S.cizgi([[X(p.g),42],[X(p.g),82]],{renk:'accent',w:3});
    out+=D77_text(S,S.w/2,110,'Rango normal: 3,5–5,5','ok');
    const ins=S.clamp((p.g-3)/7,.05,1),glu=S.clamp((6-p.g)/4,.05,1);
    [['β → insulina',ins,'accent'],['α → glucagón',glu,'warn']].forEach(([ad,v,c],k)=>{let x=S.w/2-130+k*150;out+=S.kutu(x,140,110,100,{dolgu:'paper'});out+=S.kutu(x,240-v*100,110,v*100,{dolgu:c+'-soft',renk:c});out+=D77_text(S,x+55,265,ad,c);});
    out+=D77_box(S,20,295,S.w-40,100,['Músculo / grasa / corazón: GLUT-4',hi?'Captación de glucosa ↑; captación de K⁺ y aminoácidos ↑':lo?'Disminuyen el efecto de la insulina y la captación de glucosa':'Captación de glucosa dependiente de insulina',hi?'Esterificación en el tejido adiposo ↑':''],'accent');
    out+=D77_box(S,20,420,S.w-40,100,['Hígado: GLUT-2 (independiente)',hi?'Glucogénesis / síntesis de ácidos grasos ↑':lo?'Gluconeogénesis / glucogenólisis ↑':'Contribuye al control glucémico',hi?'Gluconeogénesis / glucogenólisis ↓':lo?'Glucólisis hepática ↓':''],'basic');
    out+=D77_box(S,20,545,S.w-40,55,['Cerebro: GLUT-1','Independiente de insulina'],'clin');
    return out+D77_text(S,S.w/2,635,['Insulina: proinsulina → se separa el péptido C','Secreción bifásica','α2 (−) predomina; β2 (+) (libro)',hi?'Lipólisis ↓':'','Inhiben el glucagón: insulina,','somatostatina, ácidos grasos y cetonas ↑']);
  },metin:p=>{
    const g=p.g.toFixed(1).replace('.',',');
    if(p.g>=3.5&&p.g<=5.5)return '<b>Glucosa '+g+' mmol/L.</b> Dentro del rango normal las dos hormonas están en equilibrio. Cambie la glucosa con el control deslizante. [[K1 s. 381]]';
    return D77_ref('<b>Glucosa '+g+' mmol/L.</b> '+(p.g>5.5?'La insulina aumenta la captación de glucosa y el almacenamiento y suprime la producción endógena de glucosa. También entran en la célula K⁺ y aminoácidos.':'La hipoglucemia aumenta la actividad autonómica y la secreción de glucagón; aumentan la gluconeogénesis y la glucogenólisis hepáticas.'),'382–383');
  }});

  D77_VIZ.f77_dka=el=>D77_steps(el,'dka',['Insulina insuficiente','Cetosis','Diuresis osmótica','Acidosis','Paradoja'],[null,D77_ref('Aumentan la lipólisis y la β-oxidación; el acetil-CoA que se acumula en el hígado se orienta a la producción de cetonas.','382'),D77_ref('La hiperglucemia provoca, por diuresis osmótica, hipovolemia y pérdida renal de electrolitos; puede aparecer hipopotasemia.','382'),D77_ref('Las cetonas producen acidemia; a través de los cuerpos carotídeos y del centro respiratorio aumenta el volumen corriente (Kussmaul). En la hipovolemia grave el ácido láctico también contribuye a la acidosis.','382'),D77_ref('Aunque la glucosa en sangre sea alta, disminuye la captación mediada por GLUT-4, dependiente de insulina.','382')],(S,t,i)=>{
    let out=D77_box(S,20,15,S.w-40,85,['Insulina ↓ → captación ↓','Glucogenólisis + gluconeogénesis ↑','→ Hiperglucemia'],'crit');
    if(i>=1)out+=D77_box(S,20,125,S.w-40,80,['Lipólisis + β-oxidación ↑','Acetil-CoA ↑ → cetonas'],'warn')+D77_arrow(S,[ [S.w/2,102],[S.w/2,120]],t,'warn');
    if(i>=2)out+=D77_box(S,20,230,S.w-40,80,['Hiperglucemia → diuresis osmótica','Hipovolemia + pérdida renal de electrolitos','Pérdida de K⁺ → posible hipopotasemia'],'crit');
    if(i>=3)out+=D77_box(S,20,335,S.w-40,110,['Cetonas → acidemia','Cuerpos carotídeos → centro respiratorio','VT ↑ → respiración de Kussmaul','Hipovolemia grave → ácido láctico ↑'],'crit');
    if(i>=4)out+=D77_box(S,20,475,S.w-40,90,['Glucemia ↑','Entrada en las células por GLUT-4 ↓','Déficit de glucosa en el tejido insulinodependiente'],'accent');
    if(i>=2)out+=D77_arrow(S,[[20,70],[9,70],[9,270],[20,270]],t,'crit');
    if(i>=3){out+=D77_arrow(S,[ [S.w-20,165],[S.w-9,165],[S.w-9,390],[S.w-20,390]],t,'warn');out+=D77_arrow(S,[ [S.w/2,312],[S.w/2,332]],t,'crit',false,{kesik:true});}
    return out+D77_text(S,S.w/2,610,['Tipo 1: destrucción autoinmune de las células β','Enfermedad aguda / mal cumplimiento del tratamiento']);
  },660);

  const D77_FACTORS=[['TMB del adulto','Reposo, entorno confortable; 12 h después de comer.'],['Ejercicio','Aumenta el gasto de energía.'],['Catecolaminas / estrés','Aumenta la tasa metabólica.'],['Hipertiroidismo','Las hormonas tiroideas son el principal regulador de la tasa basal; la tasa aumenta.'],['Embarazo / lactancia','Aumento de ≈ 20% en el embarazo; la producción de leche requiere energía durante la lactancia.'],['Temperatura / fiebre','La temperatura ambiente alta o baja y la fiebre aumentan la tasa.'],['Comida','Aumento durante 6 h tras una comida abundante; sobre todo desaminación hepática.'],['Infancia','En el recién nacido ≈ 2 veces la del adulto.'],['Hipotiroidismo','Baja la tasa basal.'],['Ayuno','La tasa disminuye para conservar las reservas de grasa y proteínas.'],['Edad','Disminuye ≈ 2% por década.'],['Escalera de MET','Una capacidad inferior a 4 MET se asocia a una reserva escasa y a un mayor riesgo cardíaco perioperatorio.']];
  D77_VIZ.f77_bmh=el=>D77_scene(el,'bmh',D77_FACTORS.map(x=>x[0]),(S,t,i)=>{
    if(i===11){let out=D77_text(S,S.w/2,25,'MET = múltiplo de la TMB');[[10,'Ejercicio intenso'],[8,'Trote suave'],[4,'Dos tramos de escaleras sin parar'],[3,'Caminar en llano a paso moderado'],[1,'Despierto en reposo; > 12 h en ayunas']].forEach(([n,ad],k)=>{out+=D77_box(S,20,55+k*85,S.w-40,65,[n+' MET',ad],n<4?'crit':'basic');});return out+D77_text(S,S.w/2,510,['< 4 MET: mala reserva fisiológica','Riesgo de eventos cardíacos perioperatorios ↑'],'crit');}
    let out=D77_box(S,20,20,S.w-40,130,['TMB del adulto (valores del libro)','≈ 200 kJ m⁻² sa⁻¹','40 kcal m⁻² sa⁻¹','Reposo · 12 h después de comer'],'basic');
    out+=D77_box(S,20,180,S.w-40,105,[D77_FACTORS[i][0],D77_FACTORS[i][1]],i>7?'basic':'warn');
    out+=D77_text(S,S.w/2,330,['Aumentan: ejercicio, catecolaminas,','hipertiroidismo, embarazo / lactancia,','cambio de temperatura / fiebre, comida, infancia'],'warn');
    out+=D77_text(S,S.w/2,420,['Disminuyen: hipotiroidismo, ayuno, edad'],'basic');
    return out+D77_text(S,S.w/2,475,['Se corrige según la edad y la superficie corporal.','Al corregir por la masa magra','no hay diferencia por sexo.']);
  },D77_FACTORS.map((x,i)=>i?D77_ref(x[1],'383'):null),555);
})();
