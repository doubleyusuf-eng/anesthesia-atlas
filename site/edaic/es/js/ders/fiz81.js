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
    ['Metabolismo','TMB ↑; lipólisis y gluconeogénesis ↑; ácidos grasos y glucosa ↑','TMB ↓; efectos metabólicos invertidos.'],
    ['Crecimiento / SNC','La T3 estimula la mielinización y el crecimiento axonal.','Retraso del crecimiento en el niño.'],
    ['Respiración','Consumo de O₂ ↑; producción de CO₂ ↑; ventilación ↑','Consumo de O₂, producción de CO₂ y ventilación ↓'],
    ['Corazón','Receptores β ↑; frecuencia y contractilidad ↑; GC ↑','Frecuencia cardíaca, contractilidad y GC ↓'],
    ['Ánimo','Ansiedad','Depresión, psicosis'],
    ['Ap. locomotor','Catabolismo proteico → miopatía proximal','— (el libro no da este dato)']
  ];
  D81_VIZ.f81_etki = el => D81_scene(el,{
    baslik:'Efectos de las hormonas tiroideas en los órganos',vb:[640,580],vbDar:[360,710],
    secenek:D81_sec('d','Estado',[['hiper','Hipertiroidismo'],['hipo','Hipotiroidismo']]),
    ciz:(S,t,p,v)=>{
      const x=S.w/2, y=S.dar?42:180, high=p.d==='hiper';
      let s=S.daire(x,y,17,{renk:'muted'})+S.kutu(x-17,y+25,34,70,{renk:'muted'})+S.cizgi([[x-38,y+75],[x-20,y+35],[x+20,y+35],[x+38,y+75]],{renk:'muted'})+D81_thyroid(S,x,y+29)+S.rozet(x,S.dar?148:320,high?'T3 ↑':'T3 ↓',{renk:high?'crit':'basic'});
      D81_organs.forEach((a,i)=>{const cx=S.dar?8+(i%2)*176:(i<3?8:422), cy=S.dar?180+Math.floor(i/2)*157:20+(i%3)*168; s+=D81_hit(String(i),a[0],D81_card(S,cx,cy,S.dar?168:210,a[0],a[high?1:2],v===String(i)?'accent':'line',150));});
      return s+S.t(x,S.dar?674:547,['Salvo el bazo y el propio tiroides','casi todos los tejidos'],{a:'middle',c:'k'});
    },metin:(p,t,v)=>D81_ref(`<b>${D81_organs[+v][0]}.</b> ${D81_organs[+v][p.d==='hiper'?1:2]}${p.d==='hipo'?' El depósito de hormona unida retrasa la aparición de los síntomas.':''}`,'396')
  },{ad:'Órgano',items:D81_organs.map((a,i)=>[String(i),a[0]])});

  const D81_synth = [
    ['Captación de yoduro','El I⁻ se capta por transporte activo secundario con el cotransportador Na⁺/I⁻; el tiroides concentra el 25% del yoduro del organismo. La TSH estimula la captación; el I⁻ pasa a la luz por difusión.','396–397'],
    ['Oxidación','La peroxidasa tiroidea y el H₂O₂ oxidan el I⁻ a I₂ reactivo. La TSH lo estimula; el carbimazol y el propiltiouracilo (PTU) inhiben este paso.','397–398'],
    ['Yodación','La unión de un átomo de yodo a un residuo de tirosina de la tiroglobulina forma MIT y la de dos átomos forma DIT.','397'],
    ['Acoplamiento','DIT + DIT → T4; MIT + DIT → T3. Las hormonas permanecen sobre la tiroglobulina. La TSH estimula el acoplamiento; el depósito cubre las necesidades durante 1–3 meses.','397'],
    ['Liberación','Con la TSH, la tiroglobulina se capta por endocitosis. La T3 y la T4 se separan de la proteína y se liberan al capilar.','397']
  ];
  D81_VIZ.f81_sentez = el => SEKIL.adim(el,{
    baslik:'Cinco pasos de la síntesis de hormonas tiroideas',vb:[640,390],vbDar:[360,580],hareket:true,
    adimlar:D81_synth.map(([ad,metin,page],i)=>({ad,metin:D81_ref(metin,page),ciz:(S,t)=>{
      const boxes=S.dar?[[20,20,320,72],[20,145,320,140],[20,350,320,190]]:[[12,30,144,300],[200,30,190,300],[434,30,194,300]];
      let s=''; ['Capilar','Célula folicular','Luz folicular'].forEach((label,j)=>{const [x,y,w,h]=boxes[j];s+=S.kutu(x,y,w,h,{renk:j===2?'warn':'line',dolgu:j===0?'crit-soft':j===2?'warn-soft':'paper'})+S.t(x+w/2,y+25,label,{a:'middle',c:'b'});});
      const a=S.dar?[[180,92],[180,145]]:[[156,160],[200,160]], b=S.dar?[[180,285],[180,350]]:[[390,160],[434,160]];
      if(i===0) s+=D81_flow(S,a,t)+D81_flow(S,b,t)+S.t(S.dar?25:218,S.dar?190:205,['Transportador Na⁺/I⁻','TSH +'],{c:'k'})+S.t(S.dar?200:394,S.dar?320:142,'I⁻',{c:'b'});
      if(i===1) { s+=D81_card(S,S.dar?42:210,S.dar?195:115,S.dar?276:170,'I⁻ → I₂',['Peroxidasa + H₂O₂','TSH +'],'accent'); s+=S.ok(S.dar?[[65,320],[65,280]]:[[260,295],[260,250]],{kesik:true,renk:'crit'})+S.t(S.dar?83:213,S.dar?326:315,'− carbimazol, PTU',{c:'k'}); }
      const [lx,ly,lw]=boxes[2];
      s+=S.t(lx+lw/2,ly+53,['Tiroglobulina','(coloide)'],{a:'middle',c:'k'});
      const pts=Array.from({length:6},(_,k)=>[lx+20+k*(lw-40)/5,ly+102+(k%2)*12]);s+=S.cizgi(pts,{renk:'warn'});
      pts.forEach(([x,y],k)=>{s+=S.daire(x,y,6,{renk:i===2?'accent':'warn',dolgu:i===2?'accent-soft':'paper'}); if(i===2)s+=S.t(x,y+28,k%2?'2 I':'1 I',{a:'middle',c:'k'});});
      if(i===2)s+=S.t(lx+lw/2,ly+162,'MIT (1 I) · DIT (2 I)',{a:'middle',c:'k'});
      if(i===3)s+=S.t(lx+lw/2,ly+145,['DIT + DIT → T4','MIT + DIT → T3','TSH + · reserva 1–3 meses'],{a:'middle',c:'k'});
      if(i===4){s+=D81_flow(S,[...b].reverse(),t)+D81_flow(S,[...a].reverse(),t)+D81_card(S,S.dar?42:210,S.dar?193:110,S.dar?276:170,'Endocitosis',['Se capta tiroglobulina','Se separan T3 + T4','TSH +'],'accent');}
      return s;
    }}))
  });

  D81_VIZ.f81_eksen = el => SEKIL.sahne(el,{
    baslik:'Eje TRH TSH tiroides',vb:[640,560],vbDar:[360,640],hareket:true,sure:6,
    secenek:D81_sec('d','Estado',[['normal','Normal'],['hashi','Hashimoto'],['graves','Graves']]),
    ciz:(S,t,p)=>{
      const lev=p.d==='normal'?[0,0,0]:p.d==='hashi'?[1,1,-1]:[-1,-1,1], x=S.dar?45:90,w=S.dar?190:245;
      let s=''; ['Hipotálamo','Hipófisis anterior','Tiroides','Circulación'].forEach((a,i)=>{s+=S.kutu(x,20+i*95,w,48,{yazi:a});if(i<3){const color=lev[i]>0?'crit':lev[i]<0?'basic':'ok';s+=D81_flow(S,[[x+w/2,68+i*95],[x+w/2,115+i*95]],t,color,lev[i]+2,lev[i]+2)+S.t(x+8,96+i*95,['TRH','TSH','T3, T4'][i],{c:'k'});}});
      s+=S.ok([[x,338],[20,338],[20,44],[x,44]],{kesik:true,renk:'basic',w:lev[2]+2,soluk:p.d==='hashi'})+S.t(27,32,'−',{c:'b'});
      s+=S.t(x,386,['99,7% unida','Retroalimentación: T3 libre'],{c:'k'});
      const bx=S.dar?278:425;
      lev.forEach((v,i)=>{const y=45+i*95;s+=S.kutu(bx,y,22,54,{dolgu:'paper'})+S.kutu(bx,y+27-v*18,22,27+v*18,{dolgu:v>0?'crit':v<0?'basic':'ok'})+S.cizgi([[bx-4,y+27],[bx+26,y+27]],{renk:'ink'})+S.t(bx+11,y-8,['TRH','TSH','T3/T4'][i]+(v>0?' ↑':v<0?' ↓':' ='),{a:'middle',c:'k'});});
      s+=S.t(S.dar?267:425,355,['Línea:','normal'],{c:'k'});
      if(p.d!=='normal')s+=D81_card(S,30,425,S.w-60,p.d==='hashi'?'Hashimoto':'Graves',p.d==='hashi'?['Anti-TPO / antitiroglobulina','T3/T4 ↓ → TRH y TSH ↑']:['Anticuerpo que estimula el receptor de TSH','T3/T4 ↑ → TRH y TSH ↓'],'accent',S.dar?130:110);
      return s;
    },metin:p=>D81_ref(p.d==='normal'?'TRH → TSH → T3/T4; la T3 libre inhibe la actividad del hipotálamo.':p.d==='hashi'?'Con anticuerpos anti-TPO o antitiroglobulina disminuye la síntesis hormonal; la retroalimentación se debilita. Una TSH alta suele indicar hipotiroidismo.':'Los anticuerpos que estimulan el receptor de TSH aumentan la síntesis hormonal. La retroalimentación reforzada reduce la TRH y la TSH; una TSH baja suele indicar hipertiroidismo.','397–398')
  });

  const D81_gravesText={ilac:'El carbimazol y el propiltiouracilo inhiben la peroxidasa tiroidea; se bloquean la oxidación I⁻ → I₂ y, por tanto, la yodación.',rai:'El ¹³¹I se concentra activamente en el tiroides. La radiación β causa daño y necrosis en el tejido.',cerrahi:'La tiroidectomía total es la solución definitiva; pero conlleva riesgo de lesión del nervio laríngeo recurrente, daño de las paratiroides y hematoma que obstruye la vía aérea.'};
  D81_VIZ.f81_graves = el => SEKIL.sahne(el,{
    baslik:'Dos dianas de la enfermedad de Graves y tres tratamientos',vb:[640,530],vbDar:[360,790],
    secenek:D81_sec('t','Tratamiento',[['ilac','Fármaco antitiroideo'],['rai','Radioyodo (¹³¹I)'],['cerrahi','Tiroidectomía']]),
    ciz:(S,t,p)=>{
      const w=S.dar?320:290,x=S.dar?20:335,y=S.dar?410:120;
      let s=D81_card(S,20,10,S.w-40,'Autoanticuerpo contra el receptor de TSH','Dos dianas distintas','crit',80)+S.ok([ [S.w/2,90],[S.w/2,104],[165,104],[165,120]],{renk:'crit'})+S.ok(S.dar?[[345,70],[345,435],[340,435]]:[[320,104],[480,104],[480,120]],{renk:'crit'});
      s+=D81_card(S,20,120,w,'Tiroides',['T3, T4 ↑ → hipertiroidismo'],'warn',270)+D81_thyroid(S,165,220,p.t==='cerrahi');
      if(p.t==='ilac')s+=S.t(36,285,['I⁻ → I₂ · peroxidasa','Carbimazol / PTU'],{c:'k'})+D81_cross(S,170,275);
      if(p.t==='rai')s+=S.t(36,280,['¹³¹I · transportador Na⁺/I⁻','Radiación β','Daño → necrosis'],{c:'k'});
      if(p.t==='cerrahi')s+=D81_cross(S,165,220)+S.t(36,275,['Riesgo: nervio recurrente','Daño paratiroideo','Hematoma → vía aérea'],{c:'k'});
      s+=D81_card(S,x,y,w,'Fibroblastos de músculos extraoculares',['Inflamación → proptosis,','exoftalmos, conjuntivitis','','La oftalmopatía no cambia','(con estos tres tratamientos tiroideos)','','Tratamiento ocular: corticoides,','reducción quirúrgica de volumen'],'line',270);
      return s+D81_card(S,20,S.dar?710:425,S.w-40,'Tras el tratamiento','Suele haber hipotiroidismo → tratamiento sustitutivo con T4','basic');
    },metin:p=>D81_ref(D81_gravesText[p.t],'398')
  });

  const D81_pre=[['Tráquea','Compresión → estridor'],['Vena cava superior','Compresión → obstrucción'],['Cadena simpática','Compresión / invasión → síndrome de Horner'],['Nervio recurrente','Compresión / invasión → ronquera']];
  const D81_post=[['Hemorragia','Valoración quirúrgica urgente y retirada de las grapas; debe haber un quitagrapas a pie de cama.'],['Parálisis del recurrente','Puede ser unilateral o bilateral. En la parálisis bilateral las cuerdas están en aducción completa: obstrucción total → reintubación inmediata; traqueostomía si hace falta.'],['Hipocalcemia','Daño / extirpación de las paratiroides → hipocalcemia grave → laringoespasmo.'],['Traqueomalacia','El riesgo aumenta con bocio de larga evolución / muy grande. Antes de la extubación se desinfla el balón y se hace la prueba de fuga.']];
  D81_VIZ.f81_cerrahi=el=>D81_scene(el,{
    baslik:'Compresión cervical y complicaciones de la tiroidectomía',vb:[640,655],vbDar:[360,980],secenek:D81_sec('e','Momento',[['once','Preoperatorio'],['sonra','Posoperatorio']]),
    ciz:(S,t,p,v)=>{
      const post=p.e==='sonra',k=+v,cx=S.dar?180:170;
      let s=S.t(cx,25,'ANT.',{a:'middle',c:'b'})+S.kutu(cx-138,42,276,235,{r:70})+S.kutu(cx-83,75,166,98,{dolgu:post&&k===0?'crit-soft':'warn-soft',renk:'warn',r:34})+S.kutu(cx-30,113,60,65,{r:22,renk:'ink'})+S.kutu(cx-25,200,50,26,{r:13})+S.t(cx,246,'Esófago',{a:'middle',c:'k'});
      s+=D81_hit(post&&k===3?'3':'0','Tráquea o hemorragia',S.kutu(cx-23,123,46,42,{r:18,renk:'accent',dolgu:post&&k===0?'crit-soft':'paper'}));
      [-1,1].forEach(sign=>{const x=cx+sign*46;s+=D81_hit(post?'1':'3','Nervio recurrente',S.daire(x,185,7,{dolgu:'warn-soft',renk:'warn'})); if(post&&k===1)s+=D81_cross(S,x,185);s+=S.daire(cx+sign*111,118,10,{renk:'crit'})+S.daire(cx+sign*111,145,12,{renk:'basic'});[0,1].forEach(j=>s+=D81_hit('2','Paratiroides o cadena simpática',S.daire(cx+sign*71,165+j*18,5,{renk:'clin',soluk:post&&k===2})));[0,1,2].forEach(j=>s+=D81_hit('2','Cadena simpática',S.daire(cx+sign*107,205+j*12,4,{renk:'accent'})));});
      s+=S.t(cx,295,'POST.',{a:'middle',c:'k'})+D81_hit('1','Vena cava superior',S.kutu(cx-65,315,130,42,{yazi:'VCS → tórax',yc:'k',renk:'basic'}));
      s+=S.t(20,383,['Amarillo: nervio recurrente · morado: paratiroides','Vasos laterales: carótida / yugular','Puntos posterolaterales: cadena simpática'],{c:'k'});
      const x=S.dar?20:350,y=S.dar?455:35,w=S.dar?320:270;
      s+=D81_card(S,x,y,w,(post?D81_post:D81_pre)[k][0],post?D81_post[k][1]:D81_pre[k][1],'accent');
      if(!post)s+=D81_card(S,x,y+155,w,'Preoperatorio',['Eutiroideo con fármacos','TC de cuello: tamaño / localización del bocio','¿Compresión o invasión?','Inducción inhalatoria / intubación fibroscópica en el paciente despierto','Si hace falta, traqueostomía con anestesia local','Monitorización nerviosa: sin relajante; perfusión de remifentanilo'],'line');
      if(post&&k===1)s+=D81_card(S,x,y+300,w,'Parálisis bilateral',['Cuerdas:  ││','Aducción completa → obstrucción'],'crit');
      if(post&&k===3)s+=S.kutu(x+20,y+235,75,60,{r:25,renk:'ink',yazi:'Abierta',yc:'k'})+S.kutu(x+135,y+250,95,25,{r:12,renk:'crit'})+S.t(x+135,y+305,['Inspiración','Colapso'],{c:'k'});
      return s;
    },metin:(p,t,v)=>D81_ref(`<b>${(p.e==='once'?D81_pre:D81_post)[+v][0]}.</b> ${(p.e==='once'?D81_pre:D81_post)[+v][1]}`,'398–399')
  },{ad:'Estructura / complicación',items:[['0','Tráquea / hemorragia'],['1','VCS / parálisis nerviosa'],['2','Simpático / Ca²⁺'],['3','Nervio / traqueomalacia']]});

  D81_VIZ.f81_kalsiyum=el=>SEKIL.sahne(el,{
    baslik:'Albúmina y calcio total e ionizado',vb:[640,510],vbDar:[360,800],param:[{id:'alb',ad:'Albúmina sérica',min:15,max:50,adim:1,deger:40,birim:'g/L'}],
    ciz:(S,t,p)=>{
      let s=D81_card(S,20,15,S.dar?320:280,'Ca²⁺ corporal ≈ 1 kg',['Hueso ≈ 99%','No se moviliza con rapidez'],'line',105);
      s+=D81_card(S,35,135,S.dar?290:250,'Dientes y tejidos blandos','≈ 1%','line',85)+D81_card(S,50,235,S.dar?260:220,'Líquido extracelular',['≈ 0,1%','1/3 en el plasma'],'accent',115);
      const x=S.dar?20:330,y=S.dar?400:25,w=S.dar?320:290,scale=(w-16)/3,total=2.4-.02*(40-p.alb);
      s+=S.t(x,y,'Ca²⁺ plasmático (mmol/L)',{c:'b'})+S.kutu(x+2.2*scale,y+22,.4*scale,68,{dolgu:'ok-soft',renk:'ok'})+S.kutu(x+1.1*scale,y+105,.3*scale,12,{dolgu:'basic-soft',renk:'basic'});
      s+=S.kutu(x,y+43,1.1*scale,30,{dolgu:'accent-soft',renk:'accent'})+S.kutu(x+1.1*scale,y+43,(total-1.1)*scale,30,{dolgu:'chip',renk:'muted'});
      [0,1,2,3].forEach(n=>s+=S.t(x+n*scale,y+140,String(n),{a:n===0?'start':'middle',c:'k'}));
      s+=S.t(x,y+175,['Ionizado: 1,1 (constante)','Unido: '+(total-1.1).toFixed(2).replace('.',','),'Total: '+total.toFixed(2).replace('.',',')+' mmol/L','Total normal: 2,2–2,6','Ionizado normal: 1,1–1,4'],{c:'k',lh:23});
      s+=S.t(x,y+305,['Corregido = total +','0,02 × (40 − albúmina)','= 2,40 mmol/L'],{c:'b',lh:22});
      return s;
    },metin:p=>D81_ref(`<b>Albúmina ${p.alb} g/L.</b> Total medido ${(2.4-.02*(40-p.alb)).toFixed(2).replace('.',',')} mmol/L; el Ca²⁺ ionizado es constante, 1,1 mmol/L. En el modelo la fracción ionizada es del ${(110/(2.4-.02*(40-p.alb))).toFixed(1).replace('.',',')}%; el 45% es la distribución normal aproximada. La parte unida incluye el Ca²⁺ asociado a proteínas y a HCO₃⁻, citrato y fosfato.`,'399')
  });

  D81_VIZ.f81_denge=el=>SEKIL.sahne(el,{
    baslik:'Tres dianas en la regulación del calcio',vb:[640,625],vbDar:[360,965],hareket:true,sure:6,
    secenek:D81_sec('d','Estado del Ca²⁺',[['dusuk','Ca²⁺ bajo'],['yuksek','Ca²⁺ alto']]),
    ciz:(S,t,p)=>{
      const low=p.d==='dusuk',w=S.w-40;
      let s=D81_card(S,20,15,w,'Ca²⁺ ionizado plasmático '+(low?'↓':'↑'),low?'CaSR → paratiroides → PTH ↑':'CaSR → PTH ↓; calcitriol ↓',low?'basic':'crit',90);
      s+=D81_flow(S,[ [S.w/2,105],[S.w/2,135]],t);
      s+=D81_card(S,20,135,w,low?'PTH → 1-α-hidroxilasa ↑':'Célula C tiroidea → calcitonina ↑',low?['Calcitriol (vitamina D) renal ↑','Liberación de calcitonina baja']:['Umbral del libro: Ca²⁺ total > 2,4 mmol/L','1-α-hidroxilasa ↓; papel pequeño en el ser humano'],'accent',S.dar?140:110);
      const start=S.dar?310:290;
      for(let j=0;j<3;j++) {
        const path=S.dar?[[180,275],[10,275],[10,start+j*155+65],[20,start+j*155+65]]:[[320,245],[320,265],[113+j*210,265],[113+j*210,290]];
        s+=low?D81_flow(S,path,t,'warn',2):S.ok(path,{renk:'basic',kesik:true});
        s+=S.t(S.dar?23:120+j*210,S.dar?start+j*155-5:284,low?'+':'−',{c:'b',renk:low?'warn':'basic'});
      }
      const names=['Intestino','Riñón','Hueso'], texts=low?[
        ['Vitamina D: absorción de Ca²⁺ y fosfato ↑'],['PTH + D: reabsorción de Ca²⁺ ↑','PTH: reabsorción de fosfato ↓','D: reabsorción de fosfato ↑'],['PTH: osteoclastos / resorción ↑','D: calcificación ↑','Efecto óseo neto muy pequeño']
      ]:[['Absorción de Ca²⁺ y fosfato ↓'],['Reabsorción de Ca²⁺ y fosfato ↓','Calcitonina: 1-α-hidroxilasa ↓'],['Calcitonina: osteoclastos ↓','Resorción ↓']];
      names.forEach((a,i)=>{const x=S.dar?20:12+i*210,y=S.dar?start+i*155:start,ww=S.dar?320:202;s+=D81_card(S,x,y,ww,a,texts[i],low?'warn':'basic',S.dar?140:190);});
      const bottom=S.dar?805:510;
      s+=S.t(20,bottom,[low?'Resultado: Ca²⁺ plasmático ↑':'Resultado: Ca²⁺ plasmático ↓','Densidad ósea: esteroides gonadales /','hormona del crecimiento ↑; glucocorticoides ↓'],{c:'k',lh:24});
      return s;
    },metin:p=>D81_ref(p.d==='dusuk'?'La PTH aumenta la síntesis de calcitriol. Aumentan la absorción intestinal y la reabsorción renal de Ca²⁺; los efectos óseos de la PTH y de la vitamina D son opuestos.':'Disminuyen la PTH y la activación de la vitamina D. La calcitonina reduce la absorción intestinal, la reabsorción renal y la actividad osteoclástica. El umbral de 2,4 mmol/L no se usa para el calcio ionizado.','399–401')
  });

  const D81_vitText={normal:'La piel forma D3 con UVB; el hígado forma calcidiol y el riñón calcitriol. La PTH estimula el paso limitante renal.',kbh:'Se altera la 1-α-hidroxilación renal; la excreción de Ca²⁺ supera la absorción. Hipocalcemia → PTH ↑ → hiperparatiroidismo secundario → movilización de Ca²⁺ del hueso → osteodistrofia renal.',alfa:'El alfacalcidol omite el paso de 1-α-hidroxilación renal; sigue haciendo falta la 25-hidroxilación hepática.',kc:'En la hepatopatía grave disminuye la 25-hidroxilación. En el alcoholismo contribuye el déficit dietético de Ca²⁺; en la hemocromatosis, la insuficiencia gonadal y la osteoporosis.'};
  D81_VIZ.f81_vitd=el=>SEKIL.sahne(el,{
    baslik:'Vía de activación de la vitamina D',vb:[640,710],vbDar:[360,920],hareket:true,sure:6,
    secenek:D81_sec('d','Estado',[['normal','Normal'],['kbh','Enfermedad renal crónica'],['alfa','ERC + alfacalcidol'],['kc','Hepatopatía grave']]),
    ciz:(S,t,p)=>{
      const w=S.dar?280:450,x=40;
      const rows=[['Piel / alimentos',['7-dehidrokolesterol + UVB','→ colecalciferol (D3)']],['Hígado',['25-hidroxilasa','→ calcidiol (25-OH D3)']],['Riñón',['1-α-hidroxilasa · PTH +','→ calcitriol (1,25-(OH)₂ D3)']]];
      let s='';rows.forEach(([a,b],i)=>{const y=15+i*140;s+=D81_card(S,x,y,w,a,b,'line',105);if(i<2){const blocked=p.d==='kc'&&i===1;s+=blocked?S.ok([[180,y+105],[180,y+140]],{soluk:true}):D81_flow(S,[[180,y+105],[180,y+140]],t);}if((p.d==='kc'&&i===1)||((p.d==='kbh'||p.d==='alfa')&&i===2))s+=D81_cross(S,x+w-18,y+20);});
      const blocked=p.d==='kbh'||p.d==='kc';s+=blocked?S.ok([[180,400],[180,435]],{soluk:true}):D81_flow(S,[[180,400],[180,435]],t);
      if(p.d==='alfa')s+=S.ok([[x+w,200],[S.w-15,200],[S.w-15,450],[x+w,450]],{renk:'accent',w:3});
      s+=D81_card(S,x,435,w,'Dianas',['Intestino, riñón, hueso',p.d==='alfa'?'Alfacalcidol → hígado → calcitriol':blocked?'Calcitriol ↓':'Efecto del calcitriol'],'accent',115);
      if(p.d!=='normal')s+=D81_card(S,20,560,S.w-40,p.d==='alfa'?'Se omite el paso renal':'Vía alterada',D81_vitText[p.d],'line',S.dar?210:115);
      return s;
    },metin:p=>D81_ref(D81_vitText[p.d]+' El cinacalcet aumenta la sensibilidad del CaSR y reduce la PTH; se ha utilizado en el hiperparatiroidismo primario, secundario y terciario.','400–401')
  });

  const D81_layers=[['glom','Glomerular','G → A: aldosterona','Corteza más externa; fuente principal de aldosterona.'],['fas','Fascicular','F → C: cortisol','Corteza media; síntesis de glucocorticoides.'],['ret','Reticular','R → T: andrógenos','DHEA y androstenediona → testosterona en la periferia.'],['med','Médula','Adrenalina / noradrenalina','Fibras simpáticas preganglionares T5–T9; ganglio simpático modificado; células cromafines.']];
  D81_VIZ.f81_adrenal=el=>D81_scene(el,{
    baslik:'Capas suprarrenales y sus productos',vb:[640,560],vbDar:[360,800],
    ciz:(S,t,p,v)=>{
      const cx=S.dar?180:165; let s=S.t(cx,25,'T12 · polo superior del riñón',{a:'middle',c:'k'})+S.kutu(cx-70,265,140,70,{r:35,dolgu:'chip'})+S.cizgi([[cx-100,120],[cx,55],[cx+100,120],[cx-100,120]],{renk:'warn',dolgu:'warn-soft'});
      s+=S.t(cx,360,['Almohadilla grasa + fascia renal','Cápsula'],{a:'middle',c:'k'});
      D81_layers.forEach((a,i)=>{s+=D81_hit(a[0],a[1],S.kutu(cx-130+i*10,130+i*31,260-i*20,30,{yazi:a[1],yc:'k',renk:v===a[0]?'accent':i===3?'crit':'warn',dolgu:v===a[0]?'accent-soft':i===3?'crit-soft':'warn-soft'}));});
      const a=D81_layers.find(a=>a[0]===v),x=S.dar?20:345,y=S.dar?415:45,w=S.dar?320:275;
      s+=D81_card(S,x,y,w,a[1],[a[2],a[3]],'accent',200);
      if(v==='med')s+=S.kutu(x,y+225,w*.8,25,{dolgu:'warn-soft',renk:'warn'})+S.kutu(x+w*.8,y+225,w*.2,25,{dolgu:'basic-soft',renk:'basic'})+S.t(x,y+278,['Adrenalina ≈ 80%','Noradrenalina ≈ 20%'],{c:'k'});
      else s+=S.t(x,y+235,['Corteza: origen mesodérmico','70% del peso de la glándula'],{c:'k'});
      return s+S.t(20,S.dar?755:505,['GFR → ACTH: aldosterona, cortisol,','«testosterona» (regla mnemotécnica para los andrógenos)'],{c:'k'});
    },metin:(p,t,v)=>{const a=D81_layers.find(a=>a[0]===v);return D81_ref(`<b>${a[1]}.</b> ${a[2]}. ${a[3]}`,'401');}
  },{ad:'Capa',items:D81_layers.map(a=>[a[0],a[1]])});

  const D81_aldoText={ang:'Flujo sanguíneo renal ↓ → renina; la renina convierte el angiotensinógeno en angiotensina I. En el pulmón, ECA → angiotensina II → aldosterona. El aumento del volumen plasmático corrige el flujo sanguíneo renal.',k:'La hiperpotasemia estimula directamente la corteza suprarrenal; la hipopotasemia reduce la secreción de aldosterona.',asit:'La acidosis estimula directamente la secreción de aldosterona; la aldosterona aumenta la secreción renal de H⁺.',acth:'La ACTH desempeña un papel menor en la secreción de aldosterona; estimula sobre todo la secreción de cortisol.'};
  D81_VIZ.f81_aldo=el=>SEKIL.sahne(el,{
    baslik:'Estímulos de la aldosterona y respuesta renal',vb:[640,700],vbDar:[360,900],hareket:true,sure:8,
    secenek:D81_sec('u','Estímulo',[['ang','Angiotensina II'],['k','Hiperpotasemia'],['asit','Acidosis'],['acth','ACTH']]),
    ciz:(S,t,p)=>{
      const w=S.w-80;let s=D81_card(S,40,15,w,'Actividad mineralocorticoide','95% aldosterona; la mayor parte del resto, cortisol','line',S.dar?105:80);
      const by=S.dar?140:120;
      s+=D81_card(S,40,by,w,p.u==='ang'?'FSR ↓':p.u==='k'?'K⁺ plasmático ↑':p.u==='asit'?'H⁺ plasmático ↑':'ACTH',p.u==='ang'?['Renina: angiotensinógeno → Ang I','ECA (pulmón): Ang I → Ang II']:p.u==='k'?['Estímulo directo','Hipopotasemia → secreción ↓']:p.u==='asit'?'Estímulo directo':'Papel menor','warn',S.dar?150:115);
      const yy=by+(S.dar?190:155);s+=D81_flow(S,[ [S.w/2,by+(S.dar?150:115)],[S.w/2,yy]],t,'accent',p.u==='ang'?5:p.u==='acth'?1:3,p.u==='ang'?4:p.u==='acth'?1:2);
      s+=D81_card(S,40,yy,w,'Zona glomerular','Aldosterona ↑','accent',85)+D81_flow(S,[ [S.w/2,yy+85],[S.w/2,yy+125]],t);
      s+=D81_card(S,40,yy+125,w,'Riñón · túbulo colector',['Reabsorción de Na⁺ y agua ↑','Excreción de K⁺ y H⁺ ↑','Volumen sanguíneo ↑ → presión arterial ↑'],'line',155);
      if(p.u==='ang')s+=S.ok([[40,yy+240],[15,yy+240],[15,by+30],[40,by+30]],{kesik:true,renk:'basic'})+S.t(23,by+23,'−',{c:'b'})+S.t(40,yy+320,['Volumen plasmático ↑','Se normaliza el FSR'],{c:'k'});
      return s;
    },metin:p=>D81_ref(D81_aldoText[p.u],'401–402')
  });

  const D81_cort=[['CRH','El hipotálamo secreta CRH con un ritmo diario, sobre todo a primeras horas de la mañana. El dolor, la infección y la cirugía aumentan la liberación.'],['ACTH','La hipófisis anterior secreta ACTH en respuesta a la CRH.'],['Cortisol','La zona fascicular responde a la ACTH. El 90% del cortisol está unido a la proteína fijadora y a la albúmina; el 10% es libre y activo.'],['Retroalimentación','El cortisol libre suprime la liberación de CRH y ACTH. Los efectos metabólicos son opuestos a los de la insulina. Aumenta la sensibilidad de los vasos a las catecolaminas; sin cortisol hay vasodilatación generalizada.'],['Etomidato','Inhibe de forma reversible la 11-β-hidroxilasa. Bajo estrés surge el riesgo de insuficiencia corticosuprarrenal. No se ha demostrado que una dosis única en ISR aumente la mortalidad en el paciente crítico; la perfusión continua para sedar a pacientes críticos con traumatismos sí aumentó la mortalidad.']];
  D81_VIZ.f81_kortizol=el=>SEKIL.adim(el,{
    baslik:'Eje del cortisol y etomidato',vb:[640,690],vbDar:[360,930],hareket:true,
    adimlar:D81_cort.map(([ad,txt],i)=>({ad,metin:D81_ref(txt,'402'),ciz:(S,t)=>{
      const x=45,w=S.dar?270:230;let s='';
      ['Hipotálamo','Hipófisis anterior','Zona fascicular','Cortisol plasmático'].forEach((a,j)=>{const y=15+j*95;s+=S.kutu(x,y,w,50,{yazi:a,renk:Math.min(i,3)===j?'accent':'line'});if(j<3)s+=D81_flow(S,[[x+w/2,y+50],[x+w/2,y+95]],t,'accent',i===4&&j===2?1:3)+S.t(x+5,y+78,['CRH','ACTH','Cortisol'][j],{c:'k'});});
      s+=S.kutu(x,365,w*.9,22,{dolgu:'chip'})+S.kutu(x+w*.9,365,w*.1,22,{dolgu:'accent-soft',renk:'accent'})+S.t(x,412,['90% unido: CBG + albúmina','10% libre: biológicamente activo'],{c:'k'});
      if(i>=3){s+=S.ok([[45,375],[18,375],[18,40],[45,40]],{kesik:true,renk:'basic'})+S.ok([[18,180],[30,180],[30,135],[45,135]],{kesik:true,renk:'basic'})+S.t(30,31,'−',{c:'b'})+S.t(30,126,'−',{c:'b'});}
      const px=S.dar?20:325,py=S.dar?475:25,pw=S.dar?320:295;
      if(i===0){s+=D81_card(S,px,py,pw,'Ritmo diario de CRH',['Pico matutino precoz','Dolor / infección / cirugía ↑'],'line',110);const pts=Array.from({length:25},(_,k)=>[px+20+k*(pw-40)/24,py+230-70*Math.exp(-Math.pow((k-6)/4,2))]);s+=S.cizgi([[px+20,py+145],[px+20,py+240],[px+pw-10,py+240]],{renk:'muted'})+S.cizgi(pts,{renk:'accent',w:3})+S.t(px+20,py+265,'00        12        24 h',{c:'k'});}
      if(i===3)s+=D81_card(S,px,py,pw,'Efectos del cortisol',['Músculo: movilización de aminoácidos','Lipólisis → ácidos grasos + glicerol','Utilización periférica de glucosa ↓','Gluconeogénesis ↑ → glucosa ↑','Sensibilidad a catecolaminas ↑','Volumen plasmático ↑'],'line');
      if(i===4){s+=D81_card(S,px,py,pw,'Último paso de la síntesis',['11-desoxicortisol','↓ 11-β-hidroxilasa','Cortisol'],'line',150)+S.ok([[px+pw-25,py+60],[px+pw-25,py+90]],{kesik:true,renk:'crit'})+S.t(px+pw-44,py+80,'−',{c:'b'});s+=D81_card(S,px,py+175,pw,'Etomidato',['Inhibición reversible','Estrés → riesgo de insuficiencia','Dosis única en ISR: no se demostró aumento de la mortalidad','Sedación continua en traumatismo: mortalidad ↑'],'crit');}
      return s;
    }}))
  });

  const D81_catSteps=[['Tirosina','Se obtiene de los alimentos o por hidroxilación de la fenilalanina en el hígado; pasa al citoplasma de la célula cromafín.','402–403'],['L-DOPA','La tirosina hidroxilasa convierte la tirosina en L-3,4-dihidroxifenilalanina; es el paso limitante de la síntesis.','403'],['Dopamina','La DOPA descarboxilasa convierte la L-DOPA en dopamina.','403'],['Noradrenalina','La dopamina β-hidroxilasa forma noradrenalina; en las terminaciones nerviosas simpáticas la vía llega también a este paso.','403'],['Adrenalina','La PNMT convierte la noradrenalina en adrenalina; el libro describe esta enzima como propia de las células cromafines de la médula suprarrenal.','403'],['Gránulo','Las dos aminas se empaquetan en gránulos junto con ATP, cromogranina A y péptidos opioides como la met-encefalina.','403'],['Degradación','La semivida es de unos 2 minutos. La degradación por COMT y MAO termina en AVM; en el feocromocitoma aumentan las metanefrinas plasmáticas.','404']];
  D81_VIZ.f81_katekol=el=>SEKIL.adim(el,{
    baslik:'Síntesis, almacenamiento y degradación de las catecolaminas',vb:[640,690],vbDar:[360,990],hareket:true,
    adimlar:D81_catSteps.map(([ad,txt,page],i)=>({ad,metin:D81_ref(txt,page),ciz:(S,t)=>{
      const x=25,w=S.dar?310:260;let s=S.kutu(12,5,S.dar?336:285,560,{r:20})+S.t(x,30,'Célula cromafín',{c:'b'});
      const mol=['Tirosina','L-DOPA','Dopamina','Noradrenalina','Adrenalina'],enz=['Tirosina hidroxilasa','DOPA descarboxilasa','Dopamina β-hidroxilasa','PNMT · solo médula'];
      mol.forEach((a,j)=>{const y=55+j*100;s+=S.kutu(x,y,w,42,{yazi:a,renk:i===j?'accent':'line',soluk:i<j});if(j<4){s+=S.ok([[x+20,y+42],[x+20,y+100]],{renk:'accent',soluk:i<=j});if(i>j)s+=S.akis([[x+20,y+42],[x+20,y+100]],t,{n:2,r:3});s+=S.t(x+38,y+65,D81_wrap(enz[j],S.dar?29:24),{c:'k'});if(j===0)s+=S.t(x+38,y+88,'Paso limitante',{c:'k',renk:'warn'});}});
      const xx=S.dar?20:330,yy=S.dar?600:30,ww=S.dar?320:290;
      if(i===0)s+=D81_card(S,xx,yy,ww,'Fuentes de tirosina',['Alimentos','Hígado: fenilalanina → tirosina'],'accent');
      if(i===3||i===4)s+=D81_card(S,xx,yy,ww,'Terminación nerviosa simpática',['La vía llega hasta la noradrenalina','Paso de la PNMT en médula'],'line');
      if(i===5)s+=D81_card(S,xx,yy,ww,'Gránulo de reserva',['Adrenalina + noradrenalina','ATP','Cromogranina A','Met-encefalina'],'accent',220);
      if(i===6){s+=D81_card(S,xx,yy,ww,'Degradación · t½ ≈ 2 min',['Noradrenalina → normetanefrina','Adrenalina → metanefrina','Primera flecha: COMT','Metanefrinas → AVM','Última flecha: MAO'],'accent',210);s+=D81_card(S,xx,yy+235,ww,'Feocromocitoma','Metanefrinas plasmáticas ↑','warn',110);}
      return s;
    }}))
  });

  const D81_release=[['Estímulo','El ejercicio, el traumatismo, el dolor, la hipovolemia, la hipoglucemia, la hipotermia o la ansiedad inician un potencial de acción en la fibra simpática preganglionar.'],['Acetilcolina','La terminación simpática preganglionar libera acetilcolina (ACh).'],['Despolarización','La ACh abre el receptor nicotínico; aumenta la permeabilidad al Na⁺ y al K⁺. Predomina la entrada de Na⁺ y el resultado neto es la despolarización.'],['Entrada de Ca²⁺','La despolarización abre los canales de Ca²⁺ dependientes de voltaje; el Ca²⁺ entra en la célula.'],['Exocitosis','La entrada de Ca²⁺ desencadena la exocitosis de los gránulos. Se liberan adrenalina y noradrenalina a la circulación. Esta liberación forma parte de la respuesta simpática, que incluye también la liberación generalizada de noradrenalina en las terminaciones nerviosas. No hay retroalimentación negativa.']];
  D81_VIZ.f81_salgi=el=>SEKIL.adim(el,{
    baslik:'Liberación de catecolaminas de la célula cromafín',vb:[640,800],vbDar:[360,800],hareket:true,
    adimlar:D81_release.map(([ad,txt],i)=>({ad,metin:D81_ref(txt,'403'),ciz:(S,t)=>{
      const x=S.w/2;let s=D81_card(S,20,10,S.w-40,'Fibra simpática preganglionar',i===0?['Ejercicio, traumatismo, dolor, ansiedad','Hipovolemia, hipoglucemia, hipotermia']:'Botón terminal → ACh','line',110);
      s+=D81_flow(S,[[x,120],[x,185]],t,i<2?'accent':'muted',3)+S.t(x+15,155,i===0?'Potencial de acción':'ACh',{c:'k'});
      s+=S.kutu(30,185,S.w-60,310,{r:30,renk:'accent'})+S.t(50,225,'Célula cromafín',{c:'b'})+S.kutu(x-80,175,160,30,{yazi:'Receptor nicotínico',yc:'k',renk:'accent'});
      s+=S.t(55,265,['Potencial de membrana',i>=2?'Despolarización ↑':'Reposo'],{c:'k'});
      if(i===2)s+=D81_flow(S,[[80,175],[80,235]],t,'accent',4)+S.t(42,166,'Na⁺ entra',{c:'k'})+D81_flow(S,[ [S.w-80,235],[S.w-80,175]],t,'basic',1)+S.t(S.w-124,166,'K⁺ sale',{c:'k'});
      s+=S.kutu(45,320,S.w-90,45,{yazi:'Canal de Ca²⁺ dependiente de voltaje',yc:'k',renk:i===3?'accent':'line'});
      if(i===3)s+=D81_flow(S,[[20,340],[60,340],[60,395]],t)+S.t(80,395,'Ca²⁺ entra',{c:'b'});
      for(let k=0;k<5;k++)s+=S.daire(75+k*(S.w-150)/4,445,12,{renk:k===4?'basic':'warn',dolgu:k===4?'basic-soft':'warn-soft'});
      s+=D81_card(S,30,560,S.w-60,'Capilar / circulación',['≈ 80% adrenalina','≈ 20% noradrenalina'],'line',100);
      if(i===4)s+=D81_flow(S,[[x-20,465],[x-20,555]],t,'warn',4)+D81_flow(S,[[x+20,465],[x+20,555]],t,'basic',1)+S.t(40,710,['Sin retroalimentación negativa','Las terminaciones nerviosas también','liberan noradrenalina de forma generalizada'],{c:'k',lh:22});
      return s;
    }}))
  });
})();
