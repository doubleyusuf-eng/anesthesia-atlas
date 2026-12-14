/* Bölüm 73 · Transfüzyon — SEKIL ile şematik öğretim modelleri. */
(function () {
  'use strict';
  const D73_VIZ = window.VIZ;
  const D73_GRUP = ['O', 'A', 'B', 'AB'];
  const D73_SEKIZ = ['O−', 'O+', 'A−', 'A+', 'B−', 'B+', 'AB−', 'AB+'];
  const D73_SAYI = n => String(Math.round(n * 10) / 10);
  const D73_SEC = (id, ad, liste) => ({id, ad, liste: liste.map(x => typeof x === 'string' ? {d:x, ad:x} : x)});
  const D73_Y = (S, x, y, r = 10, renk = 'crit') => S.cizgi([[x,y+r],[x,y],[x-r,y-r]],{renk}) + S.cizgi([[x,y],[x+r,y-r]],{renk});
  function D73_IGM(S,x,y) {
    let s = '';
    for(let i=0;i<5;i++) s += `<g transform="translate(${x} ${y}) rotate(${i*72})">${D73_Y(S,0,-16,8)}</g>`;
    return s;
  }
  function D73_HUCRE(S,x,y,r=22,g='O',d=false,kirik=false) {
    let s = kirik ? S.cizgi([[x-r,y],[x-r/2,y-r],[x,y-r/2]],{renk:'crit',w:3}) + S.cizgi([[x+6,y+r],[x+r,y+6],[x+r+5,y-r/2]],{renk:'crit',w:3}) : S.daire(x,y,r,{dolgu:'crit-soft',renk:'crit'}) + S.daire(x,y,r*.42,{dolgu:'paper',renk:'crit'});
    if(kirik) return s;
    for(let i=0;i<6;i++) {
      const a=i*Math.PI/3, xx=x+Math.cos(a)*r, yy=y+Math.sin(a)*r;
      if(r>45) {
        s+= `<g transform="translate(${xx} ${yy}) rotate(${i*60+90})">` + S.cizgi([[0,0],[0,-22]],{renk:'muted'}) + S.kutu(-4,-10,8,7,{r:0,dolgu:'muted',renk:'muted'}) + S.kutu(-4,-20,8,7,{r:0,dolgu:'muted',renk:'muted'});
        const ag=g==='AB'?(i%2?'A':'B'):g;
        if(ag==='A') s+=S.cizgi([[0,-32],[-7,-23],[7,-23],[0,-32]],{renk:'basic',dolgu:'basic'});
        if(ag==='B') s+=S.daire(0,-28,5,{renk:'clin',dolgu:'clin'});
        s+='</g>';
      }
    }
    if(d) for(let i=0;i<4;i++) s+=S.daire(x+Math.cos(i*Math.PI/2)*r,y+Math.sin(i*Math.PI/2)*r,4,{renk:'warn',dolgu:'warn'});
    return s;
  }
  const D73_ABO_METIN = {
    O:'<b>Group O (44%).</b> The red cell carries only the core H antigen; the plasma contains anti-A and anti-B IgM. Choose another group. [[K1 s. 350–351]]',
    A:'<b>Group A (42%).</b> N-acetylgalactosamine is added to the H antigen: the A antigen. The plasma contains only anti-B. [[K1 s. 350–351]]',
    B:'<b>Group B (10%).</b> D-galactose is added to the H antigen: the B antigen. The plasma contains only anti-A. [[K1 s. 350–351]]',
    AB:'<b>Group AB (4%).</b> The red cell carries both A and B antigens; the plasma contains neither anti-A nor anti-B. [[K1 s. 350–351]]'
  };
  D73_VIZ.f73_abo = el => SEKIL.sahne(el, {
    baslik:'ABO antigens, plasma antibodies and UK frequencies', vb:[640,490],vbDar:[360,700],
    secenek:D73_SEC('g','Blood group',D73_GRUP), metin:p=>D73_ABO_METIN[p.g],
    ciz:(S,t,p)=>{
      const cx=S.dar?180:160, py=S.dar?310:45, px=S.dar?20:340;
      let s=S.t(cx,25,'Red cell · '+p.g,{a:'middle',c:'b'})+D73_HUCRE(S,cx,145,70,p.g)+S.t(cx,150,p.g,{a:'middle',c:'b'});
      const label={O:['H core: two sugars','No additional sugar'],A:['H + N-acetylgalactosamine','A antigen: three sugars'],B:['H + D-galactose','B antigen: three sugars'],AB:['A: N-acetylgalactosamine','B: D-galactose; both present']};
      s+=S.t(cx,265,label[p.g],{a:'middle',c:'k'});
      s+=S.kutu(px,py,S.dar?320:280,175,{dolgu:'basic-soft'})+S.t(px+(S.dar?160:140),py+27,'Plasma · IgM',{a:'middle',c:'b'});
      const ab=p.g==='O'?['anti-A','anti-B']:p.g==='AB'?[]:[p.g==='A'?'anti-B':'anti-A'];
      ab.forEach((a,i)=>{const x=px+(S.dar?160:140)+(ab.length===2?(i?65:-65):0);s+=D73_IGM(S,x,py+80)+S.t(x,py+133,a,{a:'middle'});});
      if(!ab.length) s+=S.t(px+(S.dar?160:140),py+90,['anti-A ve','no anti-B'],{a:'middle'});
      const fy=S.dar?530:325;
      s+=S.t(S.w/2,fy,'Frequency in the UK population',{a:'middle',c:'b'});
      D73_GRUP.forEach((g,i)=>{const x=25+i*(S.w-50)/4,w=(S.w-50)/4-10,n=[44,42,10,4][i];s+=S.kutu(x,fy+18,w,65,{renk:p.g===g?'accent':'line',dolgu:p.g===g?'accent-soft':'paper'})+S.kutu(x+6,fy+53,(w-12)*n/44,20,{dolgu:'accent',renk:'accent',r:2})+S.t(x+w/2,fy+41,g+' '+n+'\x25',{a:'middle',c:'k b'});});
      return s+S.t(S.w/2,fy+115,['IgM · does not cross the placenta','Absent at birth · present from ≈6 months of age'],{a:'middle',c:'k'});
    }
  });
  const D73_RH_AD = ['First pregnancy','Foetal–maternal haemorrhage','Sensitisation','Same / next pregnancy','Prevention'];
  const D73_RH_METIN = [
    'The mother is RhD negative and the foetus RhD positive; the mother has no anti-D. Press the forward button.',
    'During delivery or following miscarriage, trauma or placental abruption, RhD positive foetal blood enters the maternal circulation.',
    'The mother\'s immune system makes anti-D against the D antigen; this antibody is usually IgG.',
    'Anti-D IgG crosses the placenta and attacks foetal red cells; severe foetal anaemia and haemolytic disease of the newborn can develop.',
    'An unsensitised RhD negative mother is given parenteral anti-RhD immunoglobulin once or twice in pregnancy and at delivery; it binds the foetal red cells that have crossed and prevents sensitisation.'
  ];
  function D73_RH_CIZ(S,i,t) {
    const a=S.dar?[180,110]:[150,150], b=S.dar?[180,360]:[490,150];
    let s='';
    [a,b].forEach((q,j)=>{s+=S.kutu(q[0]-110,q[1]-80,220,160,{r:65,renk:j?'warn':'basic',dolgu:j?'warn-soft':'basic-soft'})+S.t(q[0],q[1]-48,j?'Foetus · RhD+':'Mother · RhD−',{a:'middle',c:'b'});s+=D73_HUCRE(S,q[0]-50,q[1]+5,18,'O',!!j,i===3&&j===1);s+=D73_HUCRE(S,q[0]+48,q[1]+25,18,'O',!!j,i===3&&j===1);});
    s+= S.dar?S.cizgi([[35,235],[325,235]],{renk:'line',kesik:true,w:8})+S.t(28,220,'Placenta',{c:'k'}):S.cizgi([[320,30],[320,280]],{renk:'line',kesik:true,w:8})+S.t(320,20,'Placenta',{a:'middle',c:'k'});
    if(i===1||i===4) {
      const path=[b,a];s+=S.ok(path,{renk:'warn'})+S.akis(path,t,{renk:'crit',n:3});
      for(let k=0;k<2;k++){const u=window.VIZ_YARDIM.RM?(k+.5)/2:(t*.2+k*.5)%1,q=S.boyunca(path,u);s+=D73_HUCRE(S,q[0],q[1],10,'O',true);if(i===4)s+=D73_Y(S,q[0]+12,q[1],7,'ok');}
    }
    if(i===2||i===3) s+=D73_Y(S,a[0],a[1],12)+S.t(a[0],a[1]+64,'anti-D IgG',{a:'middle',c:'k'});
    if(i===2) s+=D73_HUCRE(S,a[0]+25,a[1]-4,12,'O',true)+D73_Y(S,a[0]+14,a[1]-7,8);
    if(i===3) {const path=[a,b],q=S.boyunca(path,window.VIZ_YARDIM.RM?.8:(t*.2)%1);s+=S.ok(path,{renk:'crit'})+D73_Y(S,q[0],q[1],10)+S.akis(path,t,{renk:'crit',n:2,r:2});}
    const notes=[['No anti-D in the mother','D antigen: orange dots'],['Delivery · miscarriage · trauma','Placental abruption'],['Exposure to foetal D antigen','Mother\'s own anti-D production'],['IgG mother → foetus','Severe anaemia → haemolytic disease'],['Anti-RhD Ig · 1–2 times in pregnancy','+ at delivery · prevents sensitisation']];
    if(i===4) s+=S.kutu(a[0]-20,a[1]-28,40,18,{renk:'ok',dolgu:'ok-soft',r:2})+S.cizgi([[a[0]+20,a[1]-19],[a[0]+40,a[1]-19]],{renk:'ok'})+S.t(a[0],a[1]+65,'No maternal anti-D production',{a:'middle',c:'k',renk:'ok'});
    return s+S.t(S.w/2,S.dar?490:325,notes[i],{a:'middle',c:'b',renk:i===4?'ok':'ink'});
  }
  D73_VIZ.f73_rh=el=>SEKIL.adim(el,{baslik:'Rh sensitisation and its prevention',vb:[640,385],vbDar:[360,550],hareket:true,adimlar:D73_RH_AD.map((ad,i)=>({ad,metin:D73_RH_METIN[i]+' [[K1 s. 351]]',ciz:(S,t)=>D73_RH_CIZ(S,i,t)}))});
  function D73_UYUM(p) {
    const d=D73_SEKIZ.indexOf(p.d),a=p.a,dg=D73_GRUP[Math.floor(d/2)],ag=D73_GRUP[Math.floor(a/2)];
    const ab=[];if(ag==='O'||ag==='B')ab.push('anti-A');if(ag==='O'||ag==='A')ab.push('anti-B');if(a%2===0&&p.anti)ab.push('anti-D');
    const abo=(ab.includes('anti-A')&&dg.includes('A'))||(ab.includes('anti-B')&&dg.includes('B'));
    return {d,a,dg,ag,ab,abo,rh:ab.includes('anti-D')&&d%2===1,duyar:a%2===0&&d%2===1&&!p.anti};
  }
  D73_VIZ.f73_uyum=el=>{
    const temizle=SEKIL.sahne(el,{baslik:'Major crossmatch model',vb:[640,420],vbDar:[360,760],hareket:true,sure:6,dongu:false,
      secenek:D73_SEC('d','Donor red cell group',D73_SEKIZ),param:[{id:'a',ad:'Recipient group',min:0,max:7,adim:1,deger:3},{id:'anti',ad:'Anti-D in an RhD− recipient (0: absent, 1: present)',min:0,max:1,adim:1,deger:0}],
      ciz:(S,t,p)=>{
        const u=D73_UYUM(p),dx=S.dar?180:105,dy=110,tx=S.dar?180:320,ty=S.dar?330:150,ax=S.dar?180:535,ay=S.dar?560:110;
        let s=S.t(dx,dy-80,'Donor '+p.d,{a:'middle',c:'b'})+D73_HUCRE(S,dx,dy,48,u.dg,u.d%2===1)+S.t(dx,dy+78,'Antigen: H'+(u.dg==='O'?'':' + '+u.dg)+(u.d%2?' + D':''),{a:'middle',c:'k'});
        if(u.d===0)s+=S.t(dx,dy+102,'Universal donor',{a:'middle',c:'k',renk:'ok'});
        s+=S.kutu(tx-62,ty-65,124,140,{r:30,dolgu:'basic-soft'})+S.t(tx,ty-88,'Major test',{a:'middle',c:'b'});
        const k=(u.abo||u.rh)?Math.min(t/3,1):0;
        for(let j=0;j<6;j++){const x=tx+S.lerp((j%2?1:-1)*32,(j%2?1:-1)*12,k),y=ty+S.lerp((Math.floor(j/2)-1)*38,(Math.floor(j/2)-1)*20,k);s+=D73_HUCRE(S,x,y,11,'O',false,u.abo&&t>=4);if(k>.2)s+=D73_Y(S,x+10,y-8,6);}
        s+=S.t(tx,ty+105,['Recipient serum +','donor red cells'],{a:'middle',c:'k'});
        s+=S.t(ax,ay-45,'Recipient '+D73_SEKIZ[p.a],{a:'middle',c:'b'})+S.t(ax,ay-20,'Plasma antibodies',{a:'middle',c:'k'});
        u.ab.forEach((v,i)=>{s+=D73_Y(S,ax-55+i*52,ay+10,9)+S.t(ax-55+i*52,ay+42,v,{a:'middle',c:'k'});});
        if(!u.ab.length)s+=S.t(ax,ay+20,'no anti-A/B/D',{a:'middle',c:'k'});
        if(u.a===7)s+=S.t(ax,ay+80,'Universal recipient',{a:'middle',c:'k',renk:'ok'});
        const status=u.abo?['ABO: agglutination → complement','Immediate intravascular haemolysis']:u.rh?['Anti-D: extravascular haemolysis','Usually milder']:u.duyar?['No agglutination in this model','Risk of sensitisation']:['No agglutination','Compatible for ABO / RhD'];
        return s+S.t(S.w/2,S.dar?690:345,status,{a:'middle',c:'b',renk:u.abo?'crit':u.rh||u.duyar?'warn':'ok'});
      },
      metin:p=>{const u=D73_UYUM(p),head='<b>'+p.d+' → '+D73_SEKIZ[p.a]+'.</b> ';
        if(p.d==='O−'&&p.a===3&&!p.anti)return '<b>O RhD negative → A RhD positive.</b> The donor red cell carries only the H antigen; the recipient\'s anti-B finds no target to bind: compatible. Change the donor and the recipient. [[K1 s. 351–352]]';
        if(u.abo)return head+'The recipient\'s antibodies bind to the donor red cells; complement is activated and immediate intravascular haemolysis develops: urticaria, chest pain, dyspnoea, shock, haemoglobinuria and DIC. [[K1 s. 351]]';
        if(u.rh)return head+'The anti-D antibody of a sensitised recipient binds to the donor red cells: usually milder extravascular haemolysis. [[K1 s. 351]]';
        return head+'Recipient antibodies ('+(u.ab.join(', ')||'no anti-A/B/D')+') find no target. A full crossmatch is needed for minor groups. '+(u.duyar?'Anti-D is not yet present; giving D+ blood may trigger anti-D formation. ':'')+'[[K1 s. 351–352]]';}
    });
    // Kit sayısal aralık kullanır; erişilebilir çıktı alıcının gerçek grup adını gösterir.
    const guncelle=()=>{const input=el.querySelector('[data-k="a"]'),out=el.querySelector('[data-o="a"]');out.textContent=D73_SEKIZ[+input.value];input.setAttribute('aria-valuetext',out.textContent);};
    el.addEventListener('input',guncelle);guncelle();return()=>{el.removeEventListener('input',guncelle);temizle();};
  };
  D73_VIZ.f73_saklama=el=>SEKIL.sahne(el,{
    baslik:'Red cell storage at 4 °C: schematic changes',vb:[640,450],vbDar:[360,470],
    secenek:D73_SEC('e','Shown',[{d:'k',ad:'K⁺ in the bag'},{d:'d',ad:'2,3-DPG and ATP'}]),param:[{id:'gun',ad:'Storage day',min:0,max:42,adim:1,deger:28,birim:'days'}],
    ciz:(S,t,p)=>{
      const X=x=>55+x/42*(S.w-78),Y=y=>330-y/(p.e==='k'?50:100)*240;
      let s=S.t(55,20,p.e==='k'?'K⁺ (mmol/L)':['Percentage of baseline','(qualitative)'],{c:'b'})+S.t(55,54,'4 °C · shelf life 42 days',{c:'k'});
      [0,14,28,42].forEach(x=>{s+=S.cizgi([[X(x),90],[X(x),330]],{renk:'line',w:1})+S.t(X(x),353,x,{a:'middle',c:'k'});});
      (p.e==='k'?[0,10,20,30,40,50]:[0,25,50,75,100]).forEach(y=>{s+=S.cizgi([[55,Y(y)],[S.w-23,Y(y)]],{renk:'line',w:1})+S.t(45,Y(y)+5,y,{a:'end',c:'k'});});
      s+=S.cizgi([[55,90],[55,330],[S.w-23,330]])+S.t(S.w/2,380,'Storage day',{a:'middle',c:'k'});
      const f=x=>5+25*x/28,draw=(fn,start,end,renk,kesik)=>S.cizgi(Array.from({length:85},(_,i)=>{const x=start+(end-start)*i/84;return[X(x),Y(fn(x))];}),{renk,kesik,w:3});
      if(p.e==='k')s+=draw(f,0,28,'clin',false)+draw(f,28,42,'clin',true)+S.daire(X(28),Y(30),5,{renk:'clin',dolgu:'clin'})+S.t(65,112,'Day 28: 30 mmol/L',{c:'k',renk:'clin'});
      else s+=draw(x=>100*Math.exp(-x/10),0,42,'basic',false)+draw(x=>100*Math.exp(-x/30),0,42,'clin',true)+S.t(70,112,'2,3-DPG ━',{c:'k',renk:'basic'})+S.t(70,135,'ATP ┄',{c:'k',renk:'clin'});
      s+=S.cizgi([[X(p.gun),90],[X(p.gun),330]],{renk:'muted',kesik:true,w:1});
      (p.e==='k'?[f(p.gun)]:[100*Math.exp(-p.gun/10),100*Math.exp(-p.gun/30)]).forEach(y=>{s+=S.daire(X(p.gun),Y(y),5,{renk:'accent',dolgu:'accent'});});
      const bx=S.w-65;s+=S.kutu(bx-28,22,56,56,{dolgu:'crit-soft'});
      for(let j=0;j<6;j++){const x=bx-15+(j%3)*15,y=38+Math.floor(j/3)*23;s+=j<Math.round(p.gun/42*2)?S.daire(x,y,5,{renk:'crit',dolgu:'crit'}):D73_HUCRE(S,x,y,5);}
      return s+S.t(S.w/2,411,p.e==='k'?['≈ '+D73_SAYI(f(p.gun))+' mmol/L · schematic',p.gun>28?'After day 28: no value in the book':'Only the day 28 value is from the book']:['Schematic decline; not a measured series','The proportion of red cells that become spherical is also illustrative'],{a:'middle',c:'k'});
    },metin:p=>'<b>'+p.gun+' d.</b> '+(p.gun===28?'The K⁺ in the bag has reached 30 mmol/L; ATP and 2,3-DPG have fallen, and some red cells have become spherical. Change the day.':p.gun<14?'K⁺ begins to rise and 2,3-DPG to fall.':p.gun<28?'K⁺ leaks out of red cells, raising its concentration in the bag; 2,3-DPG and ATP fall, and some red cells become spherical and have a shorter lifespan.':'Shelf life 42 days. A low 2,3-DPG concentration increases O₂ affinity and returns to normal 24 hours after transfusion.')+' [[K1 s. 352]]'
  });
  const D73_KOMP=[
    ['hemoliz','Haemolytic',['Recipient antibody →','donor red cells'],'Immediate (ABO) or delayed haemolysis at 7–21 days.'],
    ['febril','Febrile non-haemolytic',['Recipient antibody →','donor leucocyte'],'Fever is also an early sign of immediate haemolysis. Leucocyte depletion reduces the risk.'],
    ['alerji','Allergic',['Donor protein → recipient IgE'],'Urticaria and itching may occur.'],
    ['trali','TRALI',['Donor antibody → lung','Lipid → neutrophil'],'According to the book, the most common cause of death after transfusion; indistinguishable from ARDS.'],
    ['gvhd','GVHD',['Donor T cell →','recipient tissue'],'Severe in an immunosuppressed recipient. Irradiated blood is needed in high-risk patients.'],
    ['sepsis','Septicaemia',['Bacterial contamination · highest risk with platelets'],'The risk is highest with platelets stored at room temperature.'],
    ['enf','Transmission of infection',['HBV, HCV, HIV, CMV','Malaria, prion'],'Donors are screened by questionnaire and serology. Transmission is still possible during the window period, and a risk of prion transmission remains.'],
    ['taco','TACO',['Rapid volume infusion →','left ventricular failure'],'Heart failure, renal failure, older age and hypoalbuminaemia increase the risk. Furosemide is used. TACO can be mistaken for TRALI.'],
    ['demir','Iron overload',['Haemosiderosis'],'There is no excretory route; with frequent transfusion, damage to the liver, heart and endocrine organs can develop.']
  ];
  D73_VIZ.f73_komp=el=>SEKIL.sahne(el,{baslik:'Classification of transfusion complications',vb:[640,810],vbDar:[360,1450],secenek:D73_SEC('k','Complication',[{d:'genel',ad:'Overview'},...D73_KOMP.map(a=>({d:a[0],ad:a[1]}))]),
    ciz:(S,t,p)=>{
      let s=S.kutu(20,10,S.w-40,42,{yazi:'Transfusion complications',dolgu:'accent-soft'});
      const grup=(x,y,w,ad,renk)=>S.kutu(x,y,w,40,{yazi:ad,renk,dolgu:renk+'-soft'});
      s+=grup(20,80,S.dar?320:285,'Immunological','basic');
      s+=grup(S.dar?20:335,S.dar?785:80,S.dar?320:285,'Non-immunological','clin');
      s+=S.ok([ [S.w/2,52],[S.dar?180:162,80]],{renk:'basic'});
      s+=S.ok(S.dar?[[340,52],[350,805],[340,805]]:[ [S.w/2,52],[477,80]],{renk:'clin'});
      D73_KOMP.forEach((a,i)=>{
        let x=30,y=140+i*125,w=S.dar?300:265;
        if(i>=5){x=S.dar?30:345;y=(S.dar?890:185)+(i-5)*125+(i>=7?55:0);}
        if(i===5||i===7)s+=grup(x,y-50,w,i===5?'Infectious':'Non-infectious','clin');
        const sel=p.k===a[0];s+=S.cizgi([[x-10,y-20],[x-10,y+30],[x,y+30]],{renk:i<5?'basic':'clin',w:sel?4:1});
        s+=S.kutu(x,y,w,110,{renk:sel?'accent':'line',dolgu:sel?'accent-soft':'paper',w:sel?3:1})+S.t(x+12,y+25,a[1],{c:'b'})+S.t(x+12,y+49,a[2],{c:'k'});
        if(['febril','gvhd','enf'].includes(a[0]))s+=S.t(x+12,y+94,a[0]==='enf'?'Prion: leucocyte depletion ↓':'Leucocyte depletion ↓',{renk:'ok',c:'k'});
      });return s;
    },metin:p=>{const a=D73_KOMP.find(a=>a[0]===p.k);return a?'<b>'+a[1]+'.</b> '+a[3]+(a[0]==='hemoliz'?' [[K1 s. 351–352]]':' [[K1 s. 353]]'):'<b>Choose a complication above.</b> The boxes show the mechanism and the target. [[K1 s. 353]]';}
  });
  const D73_SAL_AD=['Collection','Centrifugation','Washing','Leucocyte depletion filter','Reinfusion'];
  const D73_SAL_METIN=['Blood spilled into the surgical field is aspirated and collected in a reservoir. Press the forward button.','The red cells are separated from the plasma; clotting factors are lost, and dilutional coagulopathy may develop.','The red cells are washed and resuspended in normal saline. Reinfusion of large volumes may cause electrolyte disturbances.','Markedly reduces the risk of returning amniotic fluid or tumour cells missed by washing; considered safe in obstetrics with this filter.','The patient\'s own red cells are returned: the need for allogeneic transfusion and its risks are reduced.'];
  D73_VIZ.f73_salvage=el=>SEKIL.adim(el,{baslik:'Cell salvage cycle',vb:[640,510],vbDar:[360,850],hareket:true,adimlar:D73_SAL_AD.map((ad,i)=>({ad,metin:D73_SAL_METIN[i]+(i===0||i===4?' [[K1 s. 353–354]]':' [[K1 s. 354]]'),ciz:(S,t)=>{
    const labels=[['Surgical','field'],['Collection','reservoir'],['Centrifugation'],['Washing','bag'],['Leucocyte','filter'],['Patient','vein']],pts=labels.map((_,j)=>S.dar?[180,35+j*75]:[55+j*106,60]);let s='';
    pts.forEach((q,j)=>{if(j){const prev=pts[j-1],path=S.dar?[[prev[0],prev[1]+25],[q[0],q[1]-25]]:[[prev[0]+45,prev[1]],[q[0]-45,q[1]]];s+=S.ok(path,{renk:j===i+1?'accent':'line'});if(j===i+1)s+=S.akis(path,t,{renk:'crit',n:2});}s+=S.kutu(q[0]-(S.dar?95:45),q[1]-25,S.dar?190:90,50,{yazi:labels[j],renk:j===i+1?'accent':'line',dolgu:j===i+1?'accent-soft':'paper',soluk:j<i+1,yc:'k b'});});
    s+=S.ok(S.dar?[[275,410],[320,410],[320,35],[275,35]]:[[585,90],[585,130],[55,130],[55,90]],{renk:'ok',kesik:true});
    const y=S.dar?535:240,cx=S.w/2;
    if(i===0)s+=D73_HUCRE(S,cx-65,y,20)+S.ok([[cx-35,y],[cx+25,y]],{renk:'crit'})+S.kutu(cx+35,y-40,65,80,{dolgu:'crit-soft',yazi:'Blood'});
    if(i===1){s+=S.daire(cx,y,65,{dolgu:'basic-soft',renk:'basic'})+S.daire(cx,y,30,{dolgu:'paper',renk:'basic'})+S.t(cx,y+5,'Plasma',{a:'middle',c:'k'});for(let j=0;j<8;j++){const a=j*Math.PI/4+t;s+=D73_HUCRE(S,cx+Math.cos(a)*50,y+Math.sin(a)*50,8);}s+=S.t(cx,y+95,['Red cells at the periphery','Factors removed with the plasma'],{a:'middle',c:'k'});}
    if(i===2){s+=S.kutu(cx-75,y-55,150,110,{dolgu:'basic-soft'});for(let j=0;j<4;j++)s+=D73_HUCRE(S,cx-48+j*32,y,10);s+=S.t(cx,y+90,['Suspension in normal saline','Large-volume reinfusion: electrolyte disturbance'],{a:'middle',c:'k'});}
    if(i===3){s+=S.kutu(cx-50,y-50,100,90,{dolgu:'basic-soft'});for(let j=0;j<5;j++)s+=S.cizgi([[cx-40+j*20,y-45],[cx-40+j*20,y+35]],{renk:'basic'});s+=S.daire(cx-10,y-65,9,{renk:'warn',dolgu:'warn-soft'})+S.daire(cx+20,y-65,12,{renk:'crit',dolgu:'crit-soft'})+S.ok([[cx,y+45],[cx,y+75]],{renk:'crit'})+S.t(cx,y+105,['Filter retains amniotic fluid / tumour cells','Risk reduced; complete clearance not guaranteed'],{a:'middle',c:'k'});}
    if(i===4)s+=S.t(cx,y-20,['Own red cells return to the patient','Cost-effective','Less need for allogeneic blood','Some Jehovah\'s Witnesses accept it'],{a:'middle',c:'b',lh:32,renk:'ok'});
    return s;
  }}))});
  D73_VIZ.f73_masif=el=>SEKIL.sahne(el,{baslik:'Five additional problems of massive transfusion: qualitative model',vb:[640,740],vbDar:[360,1030],
    param:[{id:'v',ad:'Volume given',min:0,max:2,adim:.25,deger:1,birim:'× circulating volume'},...[[ 'isit','Blood/fluid and active patient warming'],['ca','CaCl₂ (10 mL of 10%)'],['ffp','Pre-emptive FFP/cryo/platelets']].map(a=>({id:a[0],ad:a[1]+' (0: absent, 1: present)',min:0,max:1,adim:1,deger:0}))],
    ciz:(S,t,p)=>{
      const isi=.3*p.v*(p.isit?.25:1),ca=.35*p.v*(p.ca?.2:1),f=.4*p.v*(p.ffp?.3:1),ph=.2*p.v,k=p.v*.25+(p.v>0&&(isi>.25||ph>.25)?.15:0);
      let s=S.t(S.w/2,25,['Massive transfusion: >1 blood volume in 24 hours','or more than ½ blood volume in 4 hours'],{a:'middle',c:'k'});
      const n=Math.ceil(p.v*2);for(let j=0;j<n;j++)s+=S.kutu(25+j*50,65,40,50,{dolgu:p.isit?'ok-soft':'basic-soft',yazi:p.isit?'Warm':'4 °C',yc:'k'});
      if(n)s+=S.ok([[25+n*50,90],[S.w-40,90]],{renk:'crit'});
      s+=S.t(S.w-35,135,'Patient',{a:'end',c:'k'});
      const rows=[['Core temperature ↓',1-isi,['Heat loss by conduction','Coagulopathy, arrhythmia; curve shifts left']],['Factors / platelets ↓',1-f,['Red cells + crystalloid dilute','Dilutional coagulopathy']],['Ionised Ca²⁺ ↓',1-ca,['Citrate binds Ca²⁺','More in FFP and platelets']],['K⁺ ↑',k,['Return into cells','fails in acidosis / hypothermia']],['pH ↓',1-ph,['Unit pH ≈ 6.8 · lactate','The liver clears the additional lactate']]];
      rows.forEach((r,j)=>{const x=S.dar?20:20+(j%2)*310,y=165+(S.dar?j:Math.floor(j/2))*150,w=S.dar?320:290;s+=S.kutu(x,y,w,135,{dolgu:'paper'})+S.t(x+12,y+26,r[0],{c:'b'})+S.kutu(x+12,y+42,w-24,20,{dolgu:'line',renk:'line',r:3})+S.kutu(x+12,y+42,Math.max(0,(w-24)*S.clamp(r[1],0,1)),20,{dolgu:j===3?'warn':'basic',renk:j===3?'warn':'basic',r:3})+S.t(x+12,y+88,r[2],{c:'k'});});
      const y=S.dar?945:645;s+=S.t(S.w/2,y,ca>.25?['Hypocalcaemia: hypotension, bradycardia','Flat ST segment · prolonged QT interval']:['Bars are qualitative; not a numerical measurement','Measures reduce the risk'],{a:'middle',c:'k',renk:ca>.25?'warn':'muted'});
      if(ca>.25)s+=S.cizgi([ [S.w/2-90,y+55],[S.w/2-60,y+55],[S.w/2-55,y+43],[S.w/2-50,y+65],[S.w/2-45,y+55],[S.w/2+20,y+55],[S.w/2+35,y+48],[S.w/2+50,y+55],[S.w/2+90,y+55]],{renk:'warn'});
      return s;
    },metin:p=>p.v===1&&!p.isit&&!p.ca&&!p.ffp?'<b>1 × circulating volume, no warming and no Ca²⁺.</b> Core temperature falls, factors and platelets are diluted, ionised Ca²⁺ decreases, and K⁺ and lactate rise. Change the volume and the measures. [[K1 s. 354]]':p.v===0?'<b>Transfusion volume zero.</b> The model has no additional transfusion-related change. [[K1 s. 354]]':'<b>Circulating volume × '+D73_SAYI(p.v)+'.</b> '+(p.isit?'Warming reduces the risk of hypothermia. ':'Cold products lower the core temperature. ')+(p.ca?'CaCl₂ replaces the Ca²⁺ bound by citrate. ':'Citrate reduces ionised Ca²⁺. ')+(p.ffp?'Pre-emptive FFP, cryoprecipitate and platelets limit dilutional coagulopathy.':'Factors and platelets are diluted.')+' [[K1 s. 354]]'
  });
  D73_VIZ.f73_ikame=el=>SEKIL.sahne(el,{baslik:'Hb-based and perfluorocarbon-based O₂ carriers',vb:[640,580],vbDar:[360,850],secenek:D73_SEC('s','Carrier',[{d:'hb',ad:'Hb-based'},{d:'pfc',ad:'Perfluorocarbon'}]),
    ciz:(S,t,p)=>{
      let s='';const cx=S.dar?180:155;
      if(p.s==='hb'){
        s+=S.t(cx,25,['Pure Hb is not used','Renal tubular damage'],{a:'middle',c:'k',renk:'crit'});
        ['Cross-linked Hb','Polymerised Hb','Encapsulated Hb'].forEach((v,j)=>{const y=80+j*85;s+=S.kutu(cx-130,y,260,73,{dolgu:'basic-soft'})+S.t(cx,y+22,v,{a:'middle',c:'b'});if(j===2)s+=S.kutu(cx-45,y+30,90,35,{r:18,renk:'basic'});const n=j===1?5:2;for(let k=0;k<n;k++){const x=cx+(k-(n-1)/2)*25;if(k&&j!==2)s+=S.cizgi([[x-25,y+48],[x,y+48]],{renk:'basic'});s+=S.daire(x,y+48,9,{renk:'basic',dolgu:'basic'});}});
      }else{
        s+=S.t(cx,30,['Hydrophobic carrier','Emulsion to mix with blood'],{a:'middle',c:'k'});
        for(let j=0;j<3;j++){const x=cx+(j===1?65:-55),y=110+j*70;s+=S.daire(x,y,38,{dolgu:'clin-soft',renk:'clin'})+S.t(x,y-2,['O₂','CO₂'],{a:'middle',c:'k'});}
        s+=S.t(cx,340,'Gases dissolved in the droplet',{a:'middle',c:'k'});
      }
      const x0=S.dar?55:370,y0=S.dar?610:300,w=S.dar?270:240,h=190;
      s+=S.ok([[x0,y0],[x0+w,y0]])+S.ok([[x0,y0],[x0,y0-h]])+S.t(x0+w/2,y0+27,'PO₂ (qualitative)',{a:'middle',c:'k'})+S.t(x0,y0-h-20,'O₂ content (qualitative)',{c:'k'});
      const pts=fn=>Array.from({length:81},(_,i)=>[x0+w*i/80,y0-h*fn(i/80)]);
      s+=S.cizgi(pts(x=>Math.pow(x,2.7)/(Math.pow(.32,2.7)+Math.pow(x,2.7))),{renk:'basic',w:p.s==='hb'?4:2,soluk:p.s!=='hb'})+S.cizgi(pts(x=>x*.9),{renk:'clin',w:p.s==='pfc'?4:2,soluk:p.s!=='pfc'});
      s+=S.t(x0+15,y0-h+12,'Hb: sigmoid',{c:'k',renk:'basic'})+S.t(x0+80,y0-40,'PFC: linear',{c:'k',renk:'clin'});
      s+=S.t(S.w/2,S.dar?685:410,['Potential advantages (K1, 2019)','Long shelf life · room temperature storage','Of interest for military trauma','Likely acceptable to Jehovah\'s Witnesses'],{a:'middle',c:'k',lh:25,renk:'ok'});
      return s+S.t(S.w/2,S.dar?805:535,['The cost and risks of blood transfusion','are the reason for seeking an alternative.'],{a:'middle',c:'k'});
    },metin:p=>p.s==='hb'?'<b>Hb-based carrier.</b> Pure Hb damages the renal tubules; it is therefore cross-linked, polymerised or encapsulated. Choose the other class. [[K1 s. 355]]':'<b>Perfluorocarbon.</b> An artificial substance that dissolves large amounts of O₂ and CO₂; because it is hydrophobic it is given as an emulsion, and it lacks the complex dissociation kinetics of Hb. [[K1 s. 355]]'
  });
})();
