/* Bölüm 75 · Bağışıklık sistemi: özgün, şematik SEKIL bileşenleri. */
(function () {
  'use strict';
  const D75_TEXT = {
  "sistem": {
    "ag": '<b>Antigen, hapten, allergen.</b> An antigen is a protein or polysaccharide; antibodies bind to it specifically. A hapten stimulates a response only when bound to a carrier protein. An allergen is an environmental antigen that is often harmless yet causes a severe response. Open the other tabs. [[K1 s. 360]]',
    "dogal": '<b>Innate immunity.</b> The first line of defence: immediate, non-specific, needs no previous encounter. It consists of barriers, inflammation, complement, cells and acute phase proteins. [[K1 s. 360]]',
    "kaz": '<b>Acquired immunity.</b> Slower but specific to the microbe and with memory. Cytotoxic T cells carry out cell-mediated immunity; B cells and T helper cells carry out humoral (antibody) immunity. [[K1 s. 360]]'
  },
  "hucreler": {
    "neu": '<b>Neutrophil.</b> 60% of white blood cells; it phagocytoses (engulfs and digests) bacteria and fungi, ≈ 5–20 bacteria before it dies. Choose another cell. [[K1 s. 360]]',
    "mak": '<b>Macrophage.</b> Derived from monocytes that pass from the blood into tissue; engulfs micro-organisms and cell debris, up to 100 bacteria before it dies. [[K1 s. 361]]',
    "eoz": '<b>Eosinophil.</b> Kills multicellular organisms such as helminths and parasites; together with mast cells it takes part in allergy and asthma, and the serum eosinophil count rises in both. [[K1 s. 361]]',
    "baz": '<b>Basophil.</b> The least abundant white blood cell. It resembles a circulating mast cell and stores histamine and heparin in its granules. It contributes to allergic responses and defence against parasites. [[K1 s. 361]]',
    "nk": '<b>NK cell.</b> A lymphocyte but, unlike B and T cells, not specific; it destroys tumour cells and virus-infected cells. In pregnancy it is thought to help suppress the mother\'s immunity to prevent attack on the fetus. [[K1 s. 361]]',
    "mast": '<b>Mast cell.</b> Degranulates in tissue damage and infection, releasing histamine and other inflammatory mediators; plays a central role in IgE-mediated type I hypersensitivity. [[K1 s. 360–361, 367]]'
  },
  "inflamasyon": [
    '<b>1 · Recognition.</b> In trauma a vessel is torn and mast cells degranulate; in infection a tissue macrophage recognises the microbe, engulfs it and releases IL-1, IL-6 and TNF-α. Advance the steps. [[K1 s. 361]]',
    '<b>2 · Vasodilatation.</b> In response to histamine, arterioles dilate; blood flow increases and carries leucocytes and plasma proteins to the area: redness and heat. [[K1 s. 361]]',
    '<b>3 · Venule leakage.</b> Thin-walled postcapillary venules swell with TNF-α and histamine, endothelial gaps open; plasma passes into the interstitium together with complement, clotting proteins and, later, antibodies: oedema. Complement degranulates the mast cell again and opsonises the microbe. [[K1 s. 361]]',
    '<b>4 · Transmigration.</b> Permeability alone is not enough: the endothelium displays adhesion molecules, neutrophils and macrophages slow down and pass between the endothelial cells, and head to the focus guided by chemotactic molecules. [[K1 s. 361–362]]',
    '<b>5 · Systemic response.</b> In severe inflammation, or when microbes escape, cytokines enter the circulation: fever increases phagocytosis and disrupts bacterial multiplication; neutrophils are released from the marrow and acute phase proteins from the liver; CRP correlates with the degree of inflammation. [[K1 s. 362]]'
  ],
  "kompleman": [
    '<b>1 · Activation.</b> Alternative pathway: contact with a certain type of bacterial cell wall. Classical pathway: an antibody–antigen complex. Advance the steps. [[K1 s. 362]]',
    '<b>2 · Cell lysis.</b> Many complement proteins build the membrane attack complex and punch holes in the membrane; water enters along the osmotic gradient and the bacterium swells and bursts. [[K1 s. 363]]',
    '<b>3 · Opsonisation.</b> Complement fragments coat the microbe and become attachment sites for neutrophils and macrophages; phagocytosis becomes more efficient. [[K1 s. 363]]',
    '<b>4 · Chemotaxis.</b> Complement fragments direct leucocytes that have passed from the circulation into the tissue towards the focus of infection. [[K1 s. 363]]',
    '<b>5 · Mast cell degranulation.</b> Complement triggers the release of vasoactive mediators such as histamine from local mast cells, increasing inflammation. [[K1 s. 363]]'
  ],
  "timus": '<b>Selection in progress.</b> Each T cell arrives with a random TCR; the thymic epithelium displays all the body\'s proteins, and a cell that binds strongly to a self protein dies by apoptosis. About 98% are eliminated and 2% mature. [[K1 s. 363]]',
  "antikor": [
    '<b>1 · Phagocytosis.</b> A macrophage or dendritic cell (each an antigen-presenting cell, or APC) engulfs the bacterium and displays small pieces of it (antigen) on its surface with MHC class II. Advance the steps. [[K1 s. 365]]',
    '<b>2 · Search.</b> The APC goes to nearby lymphoid tissue, often a lymph node; it presents the antigen to countless B cells and T helper cells with distinct receptors (BCRs on B cells and TCRs on T helper cells), and eventually finds those that match exactly. [[K1 s. 365]]',
    '<b>3 · T helper clone.</b> The CD4+ T helper cell whose TCR matches (CD4 interacts with MHC class II) becomes a blast and multiplies rapidly, building a clone specific to the same antigen; a small proportion turn into dormant memory T helper cells. [[K1 s. 365]]',
    '<b>4 · Safety lock.</b> The B cell is activated when its surface Ig (BCR) matches, but (usually) needs the support of a matching T helper cell: the antigen must match two separate cells exactly. [[K1 s. 365]]',
    '<b>5 · Plasma and memory cell.</b> The activated B cell produces a clone carrying the same membrane Ig; most daughter cells differentiate into plasma cells and the rest into memory cells. [[K1 s. 365]]',
    '<b>6 · Antibody production.</b> Each plasma cell produces ≈ 2000 antibodies per second; because it does this at the expense of its own protein synthesis, it lives for about a week. Antibodies travel in the circulation to the focus and bind the antigen. [[K1 s. 365]]'
  ],
  "yanit": {
    "p": '<b>Primary response.</b> ≈ 5 days from pathogen entry to antibody production; mainly IgM, then some IgG. In the 5 days after the pathogen has been destroyed, most plasma cells and T helper cells die. Select "Second encounter". [[K1 s. 365]]',
    "s": '<b>Secondary response.</b> Memory T helper and memory B cells are activated; antibody is produced within hours, mostly IgG, a little IgM. The response is so fast that the pathogen is killed without making the person ill: active immunity. Vaccination sets up this response in advance. [[K1 s. 365–366]]'
  },
  "tc": [
    '<b>1 · Shop window.</b> All the body\'s cells sample their intracellular proteins, process them and display them on their membrane on MHC class I; in an infected cell, foreign protein is also put in the window. Advance the steps. [[K1 s. 366]]',
    '<b>2 · Recognition.</b> A patrolling CD8+ cytotoxic T cell (CD8 interacts with MHC class I) recognises the foreign protein with its TCR. Because only Tc cells that do not bind self protein leave the thymus, the recognised host cell is very likely to be infected. [[K1 s. 366]]',
    '<b>3 · Apoptosis.</b> The Tc starts apoptosis in the host cell; the pathogen remains inside the cell. Tissue macrophages engulf the dead cell and the intracellular pathogen dies too. [[K1 s. 367]]',
    '<b>4 · Clone and patrol.</b> The Tc divides rapidly and produces daughter cells carrying the same TCR; they circulate in search of other infected cells. Antibody and complement are not needed. The same mechanism induces apoptosis in malignant cells displaying abnormal proteins. [[K1 s. 367]]'
  ],
  "ig": {
    "yapi": '<b>Basic structure.</b> The variable region (Fab) recognises and binds the antigen; every antibody has a different Fab. The constant region (Fc) binds to phagocytes and complement; all antibodies of the same class (IgG, IgM …) have the same Fc. Choose an Ig class. [[K1 s. 367]]',
    "M": '<b>IgM.</b> The largest Ig, made of five Y subunits; it is the first antibody produced in the primary response and binds large antigens especially well. [[K1 s. 367]]',
    "G": '<b>IgG.</b> A single Y; the most abundant Ig and the only Ig that can cross the placenta. [[K1 s. 367]]',
    "A": '<b>IgA.</b> A dimer of two Y units; in mucosa (airway, gut), saliva, tears and breast milk. [[K1 s. 367]]',
    "E": '<b>IgE.</b> A monomer on the mast cell surface; when antigen binds, the mast cell degranulates (type I hypersensitivity). Low in plasma; raised in atopy, parasitic infection and hypersensitivity. [[K1 s. 367]]',
    "D": '<b>IgD.</b> A monomer sitting alongside IgM on the naïve B cell membrane; function unclear. It disappears when the B cell is activated, and IgM then covers the whole membrane. [[K1 s. 367]]'
  },
  "hiper": {
    "1": '<b>Type I · immediate.</b> At the first encounter, allergen-specific IgE is formed and coats mast cells; at re-exposure the allergen binds to the IgE, and the mast cell rapidly degranulates, releasing histamine, leukotrienes and prostaglandins. Select the other types. [[K1 s. 368]]',
    "2": '<b>Type II · cytotoxic.</b> Antibodies bind to the body\'s own cell surface antigens; the complex activates complement, triggering inflammation and phagocytosis by macrophages. [[K1 s. 369]]',
    "3": '<b>Type III · immune complex.</b> Antibody (usually IgG) binds to antigen; circulating complexes lodge in small vessels, joints and glomeruli and cause inflammation. [[K1 s. 369]]',
    "4": '<b>Type IV · delayed.</b> T cells, not antibody; develops in 2–3 days. T helper cells recognise antigen presented by the APC, multiply and release cytokines; the damage is done by activated macrophages. [[K1 s. 369]]'
  },
  "yetmezlik": {
    "p": '<b>Primary.</b> A developmental defect of the immune system: T cell (DiGeorge), combined B and T (severe combined immunodeficiency), B cell (X-linked agammaglobulinaemia), complement deficiency. Touch a branch. [[K1 s. 367]]',
    "s": '<b>Secondary.</b> Most often iatrogenic (steroids, chemotherapy, radiotherapy, transplant immunosuppressants); ageing, malnutrition, cancer (especially leukaemia and myeloma) and AIDS also cause it. [[K1 s. 367]]'
  },
  "anestezi": {
    "ale": '<b>Allergens (NAP6).</b> Anaphylaxis occurs in 1 in 10 000 general anaesthetics, and 4% of cases are fatal. Causes: antibiotics 47% (especially penicillins, teicoplanin), muscle relaxants 33% (especially suxamethonium), antiseptics 9% (including chlorhexidine-impregnated central catheters). Open the other tabs. [[K1 s. 369]]',
    "eng": '<b>Barriers.</b> Skin or mucosa is opened at the surgical site; endotracheal intubation and dry gas impair tracheobronchial ciliary function and predispose to pneumonia. [[K1 s. 369]]',
    "bas": '<b>Suppression.</b> The stress response, opioids, volatile anaesthetics, allogeneic transfusion and hypothermia suppress immunity; propofol has no effect on NK activity. [[K1 s. 369–370]]'
  }
};
  const D75_VIZ = window.VIZ;
  const D75_RM = !!window.VIZ_YARDIM.RM;
  const D75_sec = (pairs) => ({ id:'d', ad:'Overview', liste:pairs.map(([d,ad])=>({d,ad})) });
  const D75_u = (t, seconds=4) => D75_RM ? 1 : Math.min(1,t/seconds);
  const D75_wrap = (text, n=29) => {
    const lines=[]; let line='';
    text.split(' ').forEach(word=>{ if(line && (line+' '+word).length>n){lines.push(line);line=word;}else line+=(line?' ':'')+word; });
    if(line) lines.push(line); return lines;
  };
  const D75_box = (S,x,y,w,text,color='basic',h) => {
    const lines=Array.isArray(text)?text:D75_wrap(text,Math.floor(w/8.5));
    return S.kutu(x,y,w,h||lines.length*19+24,{renk:color,dolgu:color+'-soft',yazi:lines,lh:19,yc:''});
  };
  const D75_Y = (S,x,y,r=15,color='accent',angle=0) => '<g transform="rotate('+angle+' '+x+' '+y+')">'+S.cizgi([[x-r,y-r],[x,y],[x+r,y-r]],{renk:color,w:3})+S.cizgi([[x,y],[x,y+r]],{renk:color,w:3})+'</g>';
  const D75_cell = (S,x,y,label,r=30,color='basic',dead=false) => S.daire(x,y,r,{renk:dead?'muted':color,dolgu:dead?'paper':color+'-soft',soluk:dead})+S.t(x,y+5,label,{a:'middle',c:'b',renk:dead?'muted':color});
  const D75_bug = (S,x,y,r=12) => S.kutu(x-r,y-r/2,2*r,r,{renk:'crit',dolgu:'crit-soft',r:r/2,w:2.5});
  const D75_star = (S,x,y,r=18,color='crit') => S.cizgi(Array.from({length:17},(_,k)=>{const a=k*Math.PI/8,rr=k%2?r*.5:r;return [x+Math.cos(a)*rr,y+Math.sin(a)*rr];}),{renk:color,dolgu:color==='muted'?'paper':color+'-soft'});
  const D75_dots = (S,x,y,u,color='warn',n=10) => Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n,r=32+u*40;return S.daire(x+Math.cos(a)*r,y+Math.sin(a)*r,3,{renk:color,dolgu:color});}).join('');
  // Vertical flow on phones; paired columns on wide screens. Lines are wrapped before drawing.
  const D75_flow = (S,items,y=20,color='basic',arrows=true) => {
    let out='',yy=y; const w=S.w-48;
    items.forEach((item,i)=>{const lines=D75_wrap(item,Math.floor(w/8.5)),h=lines.length*19+24;
      if(i && arrows)out+=S.ok([ [S.w/2,yy-20],[S.w/2,yy-3]],{renk:color});
      out+=D75_box(S,24,yy,w,lines,color,h); yy+=h+26;
    });return out;
  };
  const D75_scene = (el,name,pairs,ciz,options={}) => SEKIL.sahne(el,{baslik:name,vb:[640,600],vbDar:[360,700],secenek:D75_sec(pairs),ciz,metin:p=>D75_TEXT[name][p.d],...options});
  const D75_steps = (el,name,names,ciz,options={}) => SEKIL.adim(el,{baslik:name,vb:[640,400],vbDar:[360,500],hareket:true,adimlar:names.map((ad,i)=>({ad,metin:D75_TEXT[name][i],ciz:(S,t)=>ciz(S,i,t)})),...options});

  D75_VIZ.f75_sistem = el => D75_scene(el,'sistem',[['ag','Antigen–hapten'],['dogal','Innate'],['kaz','Acquired']],(S,t,p)=>{
    if(p.d==='dogal')return D75_flow(S,[ 'Innate immunity: immediate, non-specific; no previous encounter needed', 'Barriers: skin; mucociliary escalator; low gastric pH; peristalsis, bile; lysozyme (saliva, tears): dissolves bacterial wall; mucosal transferrin: iron ↓, multiplication ↓', 'Inflammation · Complement', 'Cells: neutrophil, macrophage, NK, mast cell, basophil, eosinophil', 'Acute phase proteins: CRP, α1-antitrypsin' ],20,'basic',false);
    if(p.d==='kaz')return D75_flow(S,['Acquired: slower, specific; thanks to memory much faster at the second encounter','Cell-mediated: cytotoxic T (Tc) → intracellular pathogen and abnormal host cell','Humoral: B + T helper → antibody → pathogen in body fluids'],20,'accent');
    let out=''; const w=S.dar?312:192;
    ['Antigen','Hapten','Allergen'].forEach((a,i)=>{const x=S.dar?24:16+i*208,y=S.dar?16+i*210:25,c=x+w/2;
      out+=S.kutu(x,y,w,196)+S.t(c,y+26,a,{a:'middle',c:'b'});
      if(i===0)out+=D75_star(S,c,y+84,30)+D75_Y(S,c-25,y+70)+D75_Y(S,c+25,y+70)+S.t(c,y+143,['Protein or','polysaccharide'],{a:'middle'});
      if(i===1)out+=D75_star(S,c-54,y+65,10,'warn')+S.t(c+10,y+70,'No response',{c:'m'})+D75_cell(S,c-35,y+117,'',23,'basic')+D75_star(S,c-17,y+107,10,'warn')+S.ok([[c,y+116],[c+28,y+116]])+D75_Y(S,c+48,y+116)+S.t(c,y+157,['Response with carrier','Also binds free hapten'],{a:'middle',c:'k'});
      if(i===2)out+=D75_star(S,c-40,y+82,20,'ok')+S.ok([[c-12,y+82],[c+12,y+82]],{renk:'warn'})+D75_star(S,c+45,y+82,28,'warn')+S.t(c,y+143,['Harmless but','severe response'],{a:'middle'});
    }); return out;
  },{vb:[640,570],vbDar:[360,720]});

  D75_VIZ.f75_hucreler = el => D75_scene(el,'hucreler',[['neu','Neutrophil'],['mak','Macrophage'],['eoz','Eosinophil'],['baz','Basophil'],['nk','NK cell'],['mast','Mast cell']],(S,t,p)=>{
    const u=D75_u(t,5),phag=['neu','mak'].includes(p.d),x=S.w/2-70,y=150;
    let out=S.t(S.w/2,28,p.d==='neu'?'60% of white cells':p.d==='mak'?'Monocyte → tissue macrophage':'Innate immunity',{a:'middle',c:'b'});
    if(p.d==='neu')out+=S.kutu(30,44,S.w-60,9,{dolgu:'line',renk:'line'})+S.kutu(30,44,(S.w-60)*.6,9,{dolgu:'basic',renk:'basic'});
    out+=D75_cell(S,x,y,'',p.d==='mak'?55:46,'basic',phag&&u===1);
    const lobes=p.d==='neu'?3:p.d==='eoz'?2:1;
    for(let i=0;i<lobes;i++)out+=S.daire(x+(i-(lobes-1)/2)*18,y,12,{renk:'basic',dolgu:'basic',soluk:phag&&u===1});
    if(phag){ const cap=p.d==='neu'?12:100,count=Math.min(cap,Math.floor(u*cap));
      if(u<1)out+=D75_bug(S,x+60+(1-(t%1))*70,y-20);
      out+=S.t(S.w/2,240,`${count} bacteria engulfed${u===1?' · cell dies':''}`,{a:'middle',c:'b'});
      out+=D75_box(S,24,275,S.w-48,p.d==='neu'?['Phagocytosis of bacteria and fungi','≈ 5–20 bacteria before death','This cycle: 12 bacteria']:['Micro-organisms and cell debris','≤ 100 bacteria before death']);
    }else if(p.d==='nk'){
      out+=D75_cell(S,x+145,y-40,'Virus-infected',38,'crit',u>.5)+D75_cell(S,x+145,y+50,'Tumour',38,'clin',u>.8)+S.ok([[x+45,y],[x+107,y-30]],{renk:'accent'})+S.ok([[x+45,y],[x+107,y+45]],{renk:'accent'});
      out+=D75_box(S,24,280,S.w-48,['Non-specific lymphocyte','Contact → target cell death']);
    }else{
      out+=D75_dots(S,x,y,u,'warn');
      if(p.d==='eoz')out+=S.cizgi([[x+85,y-40],[x+130,y-25],[x+105,y],[x+145,y+25],[x+120,y+45]],{renk:'crit',w:12});
      for(let i=0;i<9;i++)out+=S.daire(x-25+(i%3)*23,y-27+Math.floor(i/3)*25,4,{dolgu:'warn',renk:'warn'});
      out+=D75_box(S,24,280,S.w-48,p.d==='eoz'?['Granules → helminth / parasite','Eosinophils ↑ in allergy and asthma']:p.d==='baz'?['Histamine + heparin','Least abundant white cell','Allergy and defence against parasites']:['Histamine and inflammatory mediators','Tissue damage / infection','IgE → type I hypersensitivity']);
    } return out;
  },{hareket:true,sure:6,vb:[640,420],vbDar:[360,430]});

  D75_VIZ.f75_inflamasyon = el => D75_steps(el,'inflamasyon',['Recognition','Vasodilatation','Venule leakage','Transmigration','Systemic response'],(S,i,t)=>{
    const w=S.w,u=D75_u(t),ys=70,dh=i===1?20+u*18:20;
    let out=S.t(16,28,'Arteriole',{c:'b'})+S.t(w*.43,28,'Capillary',{a:'middle'})+S.t(w-12,28,['Postcapillary','venule'],{a:'end'});
    out+=S.cizgi([[16,ys-dh],[w*.31,ys-dh],[w*.43,60],[w-16,60]],{renk:'line',w:4})+S.cizgi([[16,ys+dh],[w*.31,ys+dh],[w*.43,90],[w*.63,90]],{renk:'line',w:4});
    for(let k=0;k<3;k++)out+=S.cizgi([[w*.66+k*(w*.09),90],[w*.66+k*w*.09+w*.06,90]],{renk:'line',w:2});
    out+=S.akis([[20,ys],[w-20,ys]],t,{renk:'crit',n:i===1?10:5,hiz:i===1?.65:.3})+S.kutu(12,122,w-24,S.h-135,{renk:'line',dolgu:i===2?'accent-soft':'paper'})+S.t(24,147,'Interstitium',{c:'m'});
    const cx=w/2;
    if(i===0){out+=S.t(30,184,'Trauma',{c:'b'})+S.cizgi([[30,205],[70,205],[80,220],[90,195],[105,205]],{renk:'crit'})+D75_cell(S,75,275,'Mast',27)+D75_dots(S,75,275,u)+S.t(w-24,184,'Infection',{a:'end',c:'b'})+D75_cell(S,w-85,235,'APC',30)+D75_bug(S,w-55-u*20,230)+S.ok([[w-85,274],[cx,310]],{renk:'warn'})+S.t(cx,352,['IL-1 · IL-6 · TNF-α','→ mast cell'],{a:'middle'});}
    if(i===1)out+=D75_flow(S,['Histamine → arteriole dilates','Blood flow ↑','Redness and heat'],172,'warn');
    if(i===2)out+=S.akis([[w*.79,80],[w*.79,174]],t,{renk:'accent',n:5})+D75_flow(S,['Plasma → oedema','Complement · clotting protein · antibody (later)','Complement → mast cell degranulation + microbe opsonisation'],190,'accent');
    if(i===3){ const path=[[w*.55,76],[w*.8,76],[w*.8,130],[w*.7,240],[w*.48,315]],pos=S.boyunca(path,u); out+=S.ok(path,{renk:'ok',kesik:true})+D75_cell(S,pos[0],pos[1],'',13)+S.t(26,185,['Adhesion → slowing','Passage between endothelial cells'],{})+S.t(26,263,['Chemotactic signal','→ migration to focus'],{});for(let k=0;k<4;k++)out+=S.cizgi([[w*.7+k*15,87],[w*.7+k*15,98]],{renk:'ok',w:3}); out+=D75_star(S,w*.48,340,20);}
    if(i===4)out+=D75_flow(S,['Fever: phagocytosis ↑, bacterial multiplication ↓','Bone marrow → neutrophils','Liver → acute phase proteins; CRP ∝ inflammation'],170,'clin');
    return out;
  },{vb:[640,470],vbDar:[360,520]});

  const D75_sirsParams=[{id:'t',ad:'Body temperature',min:34,max:41,adim:.1,deger:37,birim:'°C'},{id:'kh',ad:'Heart rate',min:50,max:160,adim:1,deger:80,birim:'/min'},{id:'sh',ad:'Respiratory rate',min:8,max:40,adim:1,deger:14,birim:'/min'},{id:'wbc',ad:'White cell count',min:1,max:25,adim:.5,deger:8,birim:'× 10⁹/L'}];
  const D75_criteria=p=>[p.t<36||p.t>38,p.kh>90,p.sh>20,p.wbc<4||p.wbc>12];
  const D75_n=p=>D75_criteria(p).filter(Boolean).length;
  const D75_f=n=>Number(n).toFixed(1);
  D75_VIZ.f75_sirs=el=>SEKIL.sahne(el,{baslik:'SIRS criteria and systemic consequences',vb:[640,1040],vbDar:[360,1280],param:D75_sirsParams,ciz:(S,t,p)=>{
    const n=D75_n(p),flags=D75_criteria(p),bounds=[[36,38],[50,90],[8,20],[4,12]];let out=S.rozet(S.w/2,25,`${n}/4 criteria · ${n>=2?'SIRS':'no SIRS'}`,{renk:n>=2?'crit':'ok',dolgu:n>=2?'crit-soft':'ok-soft'});
    D75_sirsParams.forEach((q,i)=>{const y=75+i*85,X=v=>30+(v-q.min)/(q.max-q.min)*(S.w-60),b=bounds[i];
      out+=S.t(24,y,`${q.ad}: ${i===0||i===3?D75_f(p[q.id]):p[q.id]} ${q.birim}${flags[i]?' ✓':''}`,{c:'b',renk:flags[i]?'warn':'ink'})+S.cizgi([[30,y+24],[S.w-30,y+24]],{renk:'line',w:9})+S.cizgi([[X(b[0]),y+24],[X(b[1]),y+24]],{renk:'ok-soft',w:9});
      b.forEach((v,j)=>{if(i===1||i===2){if(j===0)return;}out+=S.cizgi([[X(v),y+12],[X(v),y+34]],{renk:'muted',kesik:true})+S.t(X(v),y+53,String(v),{a:'middle'});});
      out+=S.daire(X(p[q.id]),y+24,6,{dolgu:flags[i]?'warn':'ok',renk:'ink'});
    });
    out+='<g opacity="'+(n>=2?1:.38)+'">'+D75_flow(S,['Widespread vasodilatation → systemic hypotension; venule leakage → intravascular fluid loss','Neutrophil migration to distant organs; procoagulant state → microvascular thrombosis','Myocardial depression: delayed SR Ca²⁺ uptake / release','Mitochondrial dysfunction → inadequate oxidative phosphorylation','These defects → tissue O₂ delivery ↓','→ Multiple organ dysfunction: macro + microvascular ischaemia','→ Most often: lung → ARDS'],420,'clin',false)+'</g>';
    out+=S.t(24,S.h-65,D75_wrap('Trigger: most often severe infection (especially Gram-negative); also acute pancreatitis, severe trauma',S.dar?34:65),{c:'m'});return out;
  },metin:p=>`<b>${D75_n(p)}/4 criteria.</b> Temperature ${D75_f(p.t)} °C, heart rate ${p.kh}/min, respiratory rate ${p.sh}/min, white cell count ${D75_f(p.wbc)} × 10⁹/L: SIRS ${D75_n(p)>=2?'present. The pattern of local inflammation spreads to the whole body; O₂ delivery falls and multiple organ dysfunction may develop.':'absent. Move the sliders; when two criteria are met, the systemic consequences light up.'} [[K1 s. 362]]`});

  D75_VIZ.f75_kompleman=el=>D75_steps(el,'kompleman',['Activation','Membrane attack complex','Opsonisation','Chemotaxis','Mast cell'],(S,i,t)=>{
    const x=S.w/2,y=180,u=D75_u(t); let out=S.t(x,28,'Complement: 25 proteins',{a:'middle',c:'b'});
    if(i===0){out+=D75_box(S,24,48,S.w-48,['Alternative: contact with bacterial wall','Classical: antibody–antigen complex'],'ok');out+=D75_bug(S,x,y+25,42)+D75_Y(S,x+27,y+6)+S.ok([[x-75,y],[x-40,y+15]],{renk:'ok'});}
    if(i===1){if(u<.85)out+=D75_bug(S,x,y,35+u*20);else for(let k=0;k<6;k++)out+=D75_bug(S,x+Math.cos(k)*65,y+Math.sin(k)*45,8);
      out+=S.daire(x-35,y,14,{renk:'ok',w:5})+S.ok([[x-110,y],[x-12,y]],{renk:'basic'})+S.akis([[x-110,y],[x-12,y]],t,{renk:'basic'})+S.t(x,290,['Membrane attack complex → pore','Water entry → swelling → lysis'],{a:'middle'});}
    if(i===2){const bx=x+55-75*u;out+=D75_cell(S,x-65,y,'Macrophage',55)+D75_bug(S,bx,y,24);for(let k=0;k<8;k++)out+=S.daire(bx+Math.cos(k*Math.PI/4)*30,y+Math.sin(k*Math.PI/4)*20,4,{renk:'ok',dolgu:'ok'});out+=S.t(x,290,['Complement-coated bacterium','Attachment → phagocytosis'],{a:'middle'});}
    if(i===3){for(let k=0;k<7;k++)out+=S.daire(45+k*(S.w-90)/6,y,3+k,{renk:'ok',dolgu:'ok',soluk:k<3});out+=S.ok([[35,y+60],[S.w-40,y+60]],{renk:'ok'})+D75_cell(S,45+u*(S.w-130),y-35,'',20)+D75_star(S,S.w-45,y-30)+S.t(x,290,['Signal density rises →','Leucocyte goes to focus of infection'],{a:'middle'});}
    if(i===4)out+=D75_cell(S,x,y,'Mast',43)+D75_dots(S,x,y,u)+S.t(x,290,['Complement → degranulation','Histamine → inflammation ↑'],{a:'middle'});
    if(i===0)for(let k=0;k<12;k++)out+=S.daire(x+Math.cos(k*Math.PI/6)*90,y+25+Math.sin(k*Math.PI/6)*50,4,{renk:'ok',dolgu:'ok'});
    return out;
  },{vb:[640,360],vbDar:[360,360]});

  D75_VIZ.f75_timus=el=>SEKIL.sahne(el,{baslik:'Thymic selection',vb:[640,680],vbDar:[360,730],hareket:true,sure:10,metin:()=>D75_TEXT.timus,ciz:(S,t)=>{
    const u=D75_u(t,9),n=Math.min(50,Math.floor(u*50)),m=n===50?1:0,x=S.w/2;
    let out=D75_box(S,24,18,S.w-48,['Bone marrow · common lymphoid progenitor','B: matures in marrow, tested for self-reactivity','→ stored in lymphoid tissue'],'accent')+S.ok([[x,110],[x,140]],{renk:'accent'})+S.t(x,162,'T cells → Thymus',{a:'middle',c:'b'});
    out+=S.kutu(24,185,S.w-48,220,{renk:'basic',dolgu:'basic-soft'});
    for(let k=0;k<3;k++){const xx=65+k*(S.w-130)/2;out+=D75_cell(S,xx,235,'Epithelium',28)+D75_star(S,xx,273,8,k===1?'ok':'basic');}
    out+=S.t(x,307,'Encounter with self proteins',{a:'middle'});
    for(let k=0;k<10;k++){const cx=45+k*(S.w-90)/9;out+=D75_cell(S,cx,350,'',8,'accent',k<9&&n>k*5)+D75_star(S,cx,337,4,'accent');}
    out+=S.t(x,390,'Strong self-reactivity → apoptosis',{a:'middle'});
    out+=D75_box(S,24,428,S.w-48,[`Entering: ${n}`,`Eliminated: ${n-m} (≈ 98%)`,`Maturing: ${m} (≈ 2%)`],'accent')+S.t(x,550,'≈ 100 million different TCRs',{a:'middle',c:'b'})+D75_box(S,24,575,S.w-48,'DiGeorge: midline congenital defect; thymic aplasia → T cells do not mature → severe immunodeficiency','clin');return out;
  }});

  D75_VIZ.f75_antikor=el=>D75_steps(el,'antikor',['Phagocytosis','Journey to the lymph node','Th activation','Double matching','Clone and differentiation','Antibody factory'],(S,i,t)=>{
    const x=S.w/2,u=D75_u(t),y=175;let out=S.t(x,25,i===0?'Focus of infection':i===5?'Lymph node → circulation → focus':'Lymph node',{a:'middle',c:'b'})+S.kutu(16,55,S.w-32,255,{renk:i===0?'crit':'accent',dolgu:'paper'});
    if(i===0||i===1){const ax=i===0?x:x-70+u*70;out+=D75_cell(S,ax,y,'APC',42)+D75_bug(S,ax+65-u*35,y-25)+D75_Y(S,ax+37,y-42,12)+D75_star(S,ax+37,y-57,6);out+=S.t(x,280,'Antigen fragment + MHC II',{a:'middle'});if(i===1)out+=D75_cell(S,x+95,110,'Th',25,'accent')+D75_cell(S,x+95,225,'B',25,'accent');}
    if(i===2){out+=D75_cell(S,x-85,125,'APC',30)+S.ok([[x-48,125],[x-12,125]],{renk:'accent'})+D75_cell(S,x+25,125,'CD4+',32,'accent')+S.t(x,70,'MHC II ↔ CD4 · TCR ↔ antigen',{a:'middle'});for(let k=0;k<6;k++)out+=D75_cell(S,x-110+k*44,230,k===5?'mTh':'Th',19,'accent');out+=S.t(x,282,'Specific clone + memory Th',{a:'middle'});}
    if(i===3)out+=D75_cell(S,x,y,'B',36,'accent')+D75_Y(S,x-35,y-30)+D75_star(S,x-48,y-48,9)+D75_cell(S,x+100,y,'Th',28,'accent')+S.ok([[x+67,y],[x+40,y]],{renk:'accent'})+S.t(x,100,'BCR + antigen ✓',{a:'middle'})+S.t(x,265,'Matching Th help ✓',{a:'middle'});
    if(i===4){out+=D75_cell(S,x,110,'B',28,'accent');for(let k=0;k<4;k++){const xx=x-108+k*72;out+=S.ok([[x,143],[xx,194]],{renk:'accent'})+D75_cell(S,xx,230,k===3?'mB':'P',27,'accent');}out+=S.t(x,290,'P: plasma · mB: memory B',{a:'middle'});}
    if(i===5){out+=D75_cell(S,x-85,y,'P',40,'accent')+S.ok([[x-40,y],[x+80,y]],{renk:'accent'});for(let k=0;k<4;k++)out+=D75_Y(S,x-25+((D75_RM?k/4:(t*.2+k/4)%1))*120,y,10);out+=D75_bug(S,x+110,y,17)+S.t(x,90,'≈ 2000 antibodies/s',{a:'middle',c:'b'})+S.t(x,270,'Plasma cell lifespan ≈ 1 week',{a:'middle'});}
    out+=D75_box(S,24,340,S.w-48,[['APC: macrophage / dendritic cell','Phagocytosis → antigen presentation'],['Among different BCRs and TCRs,','the cells matching the antigen are selected'],['CD4: interacts with MHC II','TCR: recognises presented antigen'],['Matching in two separate cells','Safeguard for B cell activation'],['Daughter cells of the same specificity','Mostly plasma, some memory'],['Antibodies return to the focus in the circulation','Bind specifically to antigen']][i],'accent');return out;
  },{vb:[640,440],vbDar:[360,450]});

  const D75_g=(x,m,s)=>Math.exp(-Math.pow((x-m)/s,2));
  const D75_gate=(x,start,span)=>{const u=Math.max(0,Math.min(1,(x-start)/span));return u*u*(3-2*u);};
  D75_VIZ.f75_yanit=el=>SEKIL.grafik(el,{baslik:'Primary and secondary antibody response',vb:[640,340],vbDar:[380,380],secenek:D75_sec([['p','First encounter'],['s','Second encounter']]),x:{min:0,max:40,ad:'Time (days)',adimlar:[0,10,20,30,40]},y:{min:0,max:100,ad:'Antibody level (relative)',adimlar:[0,50,100]},egriler:[{renk:'accent',goster:p=>p.d==='p',f:x=>30*D75_g(x,9,3.5)*D75_gate(x,4.5,1.5)},{renk:'basic',goster:p=>p.d==='p',f:x=>12*D75_g(x,14,5)*D75_gate(x,5,2)},{renk:'accent-soft',goster:p=>p.d==='s',f:x=>30*D75_g(x,9,3.5)*D75_gate(x,4.5,1.5)},{renk:'basic-soft',goster:p=>p.d==='s',f:x=>12*D75_g(x,14,5)*D75_gate(x,5,2)},{renk:'basic',goster:p=>p.d==='s',f:x=>95*D75_g(x,25,4)*D75_gate(x,20,.5)},{renk:'accent',goster:p=>p.d==='s',f:x=>15*D75_g(x,23,2.5)*D75_gate(x,20,.5)}],dikey:p=>p.d==='s'?[{x:0},{x:20}]:[{x:0},{x:5}],bolgeler:p=>p.d==='s'?[{x1:20,x2:20.5}]:[{x1:0,x2:5}],ek:(S,p,X,Y)=>S.t(X(39),Y(88),['IgM','IgG'],{a:'end',renk:'muted'})+S.cizgi([[X(31),Y(90)],[X(34),Y(90)]],{renk:'accent',w:3})+S.cizgi([[X(31),Y(90)+17],[X(34),Y(90)+17]],{renk:'basic',w:3})+S.t(X(1),Y(94),p.d==='p'?['1st encounter','≈ 5-day lag']:['1st encounter','Day 20: 2nd encounter','Response: within hours'],{c:'k'}),okuma:p=>D75_TEXT.yanit[p.d]});

  D75_VIZ.f75_tc=el=>D75_steps(el,'tc',['Shop window','Patrol and recognition','Apoptosis and clearance','Clonal expansion'],(S,i,t)=>{
    const x=S.w/2,u=D75_u(t);let out=S.t(x,27,'MHC I ↔ CD8 · antigen ↔ TCR',{a:'middle',c:'b'});
    if(i<3){out+=D75_cell(S,x-65,170,i===2?'Dead cell':'Host',i===2?48-15*u:55,'basic',i===2)+D75_star(S,x-80,145,9)+D75_star(S,x-45,190,7)+D75_Y(S,x-12,150,12,'muted',90)+D75_star(S,x,150,7,i===0&&u<.4?'ok':'crit');
      if(i===0)out+=S.ok([[x-55,130],[x-5,140]],{renk:'crit'})+S.t(x,275,['Intracellular protein → surface','Sample of self / foreign protein'],{a:'middle'});
      if(i===1)out+=D75_cell(S,x+115-u*65,170,'CD8+',32,'accent')+S.t(x,275,['Tc approaches → TCR matches','Infected cell recognised'],{a:'middle'});
      if(i===2)out+=D75_cell(S,x+95-u*40,170,'Macrophage',47)+S.t(x,275,['Pathogen stays inside the dead cell','Macrophage engulfs → pathogen dies'],{a:'middle'});
    }else{const n=u<.25?1:u<.5?2:u<.75?4:8;for(let k=0;k<n;k++)out+=D75_cell(S,x-105+(k%4)*70,90+Math.floor(k/4)*65,'Tc',23,'accent');out+=S.ok([[x,205],[x,245]],{renk:'accent'})+D75_box(S,24,255,S.w-48,['New infected cell / tumour cell','Abnormal protein → recognition → apoptosis'],'clin');}
    out+=S.t(x,370,['Examples of intracellular pathogens: some viruses,','parasites, yeasts, M. tuberculosis'],{a:'middle',c:'k'});return out;
  },{vb:[640,420],vbDar:[360,420]});

  D75_VIZ.f75_ig=el=>D75_scene(el,'ig',[['yapi','Structure'],['M','IgM'],['G','IgG'],['A','IgA'],['E','IgE'],['D','IgD']],(S,t,p)=>{
    const x=S.w/2,y=165;let out='';
    if(p.d==='yapi'){
      out+=S.t(x,25,['2 heavy + 2 light chains','Two antigen-binding sites'],{a:'middle',c:'b'});
      [-1,1].forEach(sign=>{out+=S.cizgi([[x+sign*8,y+85],[x+sign*8,y],[x+sign*65,y-65]],{renk:'basic',w:7})+S.cizgi([[x+sign*29,y-5],[x+sign*83,y-62]],{renk:'accent',w:5})+S.cizgi([[x+sign*52,y-50],[x+sign*65,y-65]],{renk:'accent-soft',w:9})+S.cizgi([[x+sign*70,y-49],[x+sign*83,y-62]],{renk:'accent-soft',w:7})+S.cizgi([[x+sign*31,y-25],[x+sign*44,y-20]],{renk:'warn',w:3});});
      out+=S.cizgi([[x-8,y+10],[x+8,y+10]],{renk:'warn',w:3})+S.cizgi([[x-8,y+22],[x+8,y+22]],{renk:'warn',w:3});
      out+=S.t(x,285,'Fc: binds complement and phagocytes',{a:'middle',c:'k'})+D75_box(S,24,320,S.w-48,['Fab: arms; binds antigen','Variable regions at the tips','Heavy chain: blue · light chain: accent colour','Yellow links: disulphide bridges'],'accent');
    }else{
      if(p.d==='M')for(let k=0;k<5;k++){const a=k*2*Math.PI/5;out+=D75_Y(S,x+Math.sin(a)*62,y-Math.cos(a)*62,28,'accent',k*72)+S.cizgi([[x,y],[x+Math.sin(a)*34,y-Math.cos(a)*34]],{renk:'line'});}
      if(p.d==='A')out+=D75_Y(S,x-60,y,34,'accent',-90)+D75_Y(S,x+60,y,34,'accent',90)+S.cizgi([[x-26,y],[x+26,y]],{renk:'line',w:3});
      if(p.d==='G')out+=D75_Y(S,x,y,62);
      if(p.d==='E'||p.d==='D'){out+=S.kutu(35,y+50,S.w-70,75,{renk:'basic',dolgu:'basic-soft'})+S.t(x,y+97,p.d==='E'?'Mast cell':'Naïve B cell',{a:'middle'})+D75_Y(S,x-40,y+17,33)+S.t(x-40,y-32,p.d==='E'?'IgE':'IgD',{a:'middle'});if(p.d==='D')out+=D75_Y(S,x+45,y+17,33)+S.t(x+45,y-32,'IgM',{a:'middle'});}
      const label={M:['Pentamer · 5 Y','First in primary response; largest Ig'],G:['Monomer · most abundant Ig','Crosses the placenta'],A:['Dimer · 2 Y','Mucosa, saliva, tears, breast milk'],E:['Monomer · bound to mast cell by Fc','Antigen → degranulation'],D:['Monomer · side by side with IgM','Naïve B cell membrane']};out+=D75_box(S,24,325,S.w-48,label[p.d],'accent');
    }return out;
  },{vb:[640,470],vbDar:[360,470]});

  const D75_examples={
    '1':['Asthma: inhaled allergen → bronchospasm (histamine, leukotriene)','Allergic rhinitis: pollen → itchy eyes, mucosal inflammation, mucus ↑','Anaphylaxis: allergen in the circulation → vasodilatation, bronchospasm, fluid extravasation; worst with intravascular entry'],
    '2':['ITP: IgG coats platelets and megakaryocytes → spleen / liver macrophages engulf → platelets ↓','Goodpasture: IgG → type IV collagen (glomerulus, alveolus) → acute kidney injury, pulmonary haemorrhage'],
    '3':['SLE: antinuclear antibody + nuclear antigen → skin, glomerulus, joint','Farmer\'s lung: inhaled mould spores → complex deposition in the lung'],
    '4':['Tuberculosis: caseating granuloma; AIDS patient lacking T helper cells susceptible to M. tuberculosis','Nickel → contact dermatitis: delayed skin reaction']
  };
  D75_VIZ.f75_hiper=el=>D75_scene(el,'hiper',[['1','Type I'],['2','Type II'],['3','Type III'],['4','Type IV']],(S,t,p)=>{
    const x=S.w/2,u=D75_u(t,5);let out='';
    if(p.d==='1')out+=D75_cell(S,x,125,'Mast',40)+D75_Y(S,x-25,86)+D75_Y(S,x+25,86)+S.cizgi([[x-25,67],[x+25,67]],{renk:'ok',w:3})+D75_star(S,x,60,12,'ok')+D75_dots(S,x,125,u)+S.t(x,225,['IgE cross-linking → degranulation','Histamine · leukotriene · prostaglandin'],{a:'middle'});
    if(p.d==='2')out+=D75_cell(S,x-65,125,'Platelet',39,'basic')+D75_Y(S,x-35,90)+D75_dots(S,x-65,125,0,'ok',6)+D75_cell(S,x+100-u*40,125,'Macrophage',43)+S.t(x,225,['Surface antigen + IgG → complement','Inflammation + phagocytosis'],{a:'middle'});
    if(p.d==='3'){out+=S.cizgi([[25,75],[S.w-25,75]],{renk:'line',w:3})+S.cizgi([[25,155],[S.w-25,155]],{renk:'line',w:3});for(let k=0;k<3;k++){const xx=65+k*(S.w-130)/2,yy=95+u*55;out+=D75_Y(S,xx,yy,12)+D75_star(S,xx-12,yy-13,6)+S.daire(xx,160,20,{renk:'warn',soluk:u<.7});}out+=S.t(x,225,['Antigen–IgG complexes deposited','Small vessel · joint · glomerulus'],{a:'middle'});}
    if(p.d==='4'){out+=D75_cell(S,x-105,78,'APC',25)+S.ok([[x-75,78],[x-45,78]],{renk:'accent'})+D75_cell(S,x-12,78,'Th',27,'accent')+S.ok([[x+20,78],[x+65,110]],{renk:'warn'});for(let k=0;k<6;k++)out+=D75_cell(S,x+70+Math.cos(k*Math.PI/3)*29,150+Math.sin(k*Math.PI/3)*29,'',15);out+=D75_star(S,x+70,150,10,'muted')+S.t(x,225,['Th → cytokine → macrophage','Giant cells; necrosis in the centre'],{a:'middle'});}
    out+=D75_flow(S,D75_examples[p.d],275,'clin',false);
    out+=S.cizgi([[35,S.h-55],[S.w-35,S.h-55]],{renk:'line',w:4})+S.daire(p.d==='1'?40:p.d==='4'?S.w-40:S.w/2,S.h-55,6,{renk:'accent',dolgu:'accent'})+S.t(24,S.h-25,'Minutes',{c:'k'})+S.t(S.w-24,S.h-25,'2–3 days',{a:'end',c:'k'});return out;
  },{hareket:true,sure:6,vb:[640,740],vbDar:[360,860]});

  D75_VIZ.f75_yetmezlik=el=>D75_scene(el,'yetmezlik',[['p','Primary'],['s','Secondary']],(S,t,p)=>{
    let out=D75_box(S,24,15,S.w-48,'Immunodeficiency: immunity defective / absent → opportunistic infection and some cancers ↑','clin');
    const y=S.dar?145:110;out+=S.ok([ [S.w/2,y-30],[S.w*.26,y]],{renk:'clin',soluk:p.d!=='p'})+S.ok([ [S.w/2,y-30],[S.w*.74,y]],{renk:'clin',soluk:p.d!=='s'})+S.rozet(S.w*.26,y+20,'Primary',{renk:p.d==='p'?'clin':'muted',dolgu:p.d==='p'?'clin-soft':'paper'})+S.rozet(S.w*.74,y+20,'Secondary',{renk:p.d==='s'?'clin':'muted',dolgu:p.d==='s'?'clin-soft':'paper'});
    const rows=p.d==='p'?['T cell: DiGeorge → thymic aplasia','B + T: severe combined immunodeficiency','B cell: X-linked agammaglobulinaemia → no antibody synthesis','Complement: single protein deficiency → infection / autoimmune disease']:['Iatrogenic: steroids, chemotherapy, radiotherapy, transplant immunosuppressants','Ageing, malnutrition → general function ↓','Disease: cancer (leukaemia, myeloma), AIDS'];return out+D75_flow(S,rows,y+65,'clin',false);
  },{vb:[640,650],vbDar:[360,710]});

  D75_VIZ.f75_anestezi=el=>D75_scene(el,'anestezi',[['ale','Allergens (NAP6)'],['eng','Barriers'],['bas','Suppression']],(S,t,p)=>{
    const x=S.w/2;
    if(p.d==='ale'){let out=S.t(x,26,['1 in 10 000 general anaesthetics','4% of cases fatal'],{a:'middle',c:'b'});
      [['Antibiotic',47,'Penicillin, teicoplanin'],['Muscle relaxant',33,'Suxamethonium'],['Antiseptic',9,'Chlorhexidine; impregnated central catheter']].forEach(([name,n,note],i)=>{const y=95+i*125,w=S.w-100;out+=S.t(25,y,name,{c:'b'})+S.kutu(25,y+14,w,18,{renk:'line',dolgu:'paper',r:3})+S.kutu(25,y+14,w*n/50,18,{renk:'clin',dolgu:'clin',r:3})+S.t(35+w*n/50,y+29,n+'\x25',{c:'b'})+S.t(25,y+60,D75_wrap(note,S.dar?34:65),{c:'k'});});
      out+=S.t(25,485,'Scale: 0–50%',{c:'m'})+D75_box(S,24,520,S.w-48,'Rare: latex, colloid, blood product, amide local anaesthetic, induction agent','clin');return out;
    }
    if(p.d==='eng')return D75_cell(S,x,65,'',28)+S.kutu(x-55,100,110,150,{renk:'line',dolgu:'basic-soft'})+S.cizgi([[x-55,120],[x-95,210]],{renk:'line',w:9})+S.cizgi([[x+55,120],[x+95,210]],{renk:'line',w:9})+D75_star(S,x+25,175,15)+S.cizgi([[x,64],[x,143],[x-25,163]],{renk:'crit',w:4})+D75_flow(S,['Surgical site: skin / mucosa opened → entry route for microbes','Endotracheal tube + dry gas → ciliary function ↓ → pneumonia'],290,'clin');
    return D75_flow(S,['Stress response → lymphocyte function and phagocytosis ↓','Opioids → macrophage, neutrophil, NK function; lymphocyte proliferation and cytokine release ↓','Volatile anaesthetic → NK ↓; propofol → no effect on NK activity','Allogeneic transfusion (TRIM) → temporary suppression; kidney transplant graft survival ↑','Hypothermia → innate + acquired immunity ↓','NK: kills tumour cells that escape the surgeon → important in cancer surgery'],18,'clin',false);
  },{vb:[640,730],vbDar:[360,850]});
})();
