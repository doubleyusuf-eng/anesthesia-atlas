(function () {
  'use strict';
  const VIZ = window.VIZ;
  const alan = {vb:[600,250], vbDar:[360,250]};
  const orta = {a:'middle', c:'b'};
  const okuma = (id,i) => RS01A_OKUMA[id][i][1];
  const secenek = id => ({id:'durum',ad:'View',liste:RS01A_OKUMA[id].map(([ad],i)=>({ad,d:String(i)}))});

  function resim(el,id,baslik,sayfa,boy,yerler,kirp) {
    return SEKIL.cizim(el,{baslik,giris:'Select the examination site or structure. [[K7 s. '+sayfa+']]',
      gorunumler:[{ad:baslik,resim:'../img/resus/01a-'+id+'.webp',en:1024,boy,kirp,
        noktalar:yerler.map(([x,y,ad,metin],i)=>({x,y,ad:ad || RS01A_OKUMA[id][i][0],metin:metin || okuma(id,i)}))}]});
  }
  VIZ.rs01a_tarama = el=>resim(el,'tarama','Key elements of the primary survey','1531–1535',342,
    [ [136,158],[288,122],[397,282],[95,176],[566,182] ],[20,0,767,342]);
  VIZ.rs01a_boyun = el=>resim(el,'boyun','Manual in-line stabilisation','1532',683,[ [350,242],[504,258],[502,395] ]);
  VIZ.rs01a_king = el=>resim(el,'king','King LT and the laryngeal inlet','1532–1533',683,[ [551,270],[580,385],[591,503] ],[72,95,710,485]);
  VIZ.rs01a_toraks = el=>resim(el,'toraks','Surface landmarks on the anterior chest wall','1534',768,[ [306,51],[306,170] ],[105,0,812,393]);

  VIZ.rs01a_fast = el=>{
    const yerler = [
      [301,659,'Perihepatic space'],[733,603,'Perisplenic space'],
      [583,451,'Pericardium'],[512,1092,'Pelvis']
    ].map(([x,y,ad])=>[x,y,ad,'This region is examined for free fluid using ultrasound. [[K7 s. 1536]]']);
    const kapat=resim(el,'fast','The four regions of the FAST examination','1536',1366,yerler,[172,235,678,1020]);
    const form=document.createElement('fieldset');
    form.className='rs01a-fast-sec';
    form.innerHTML='<legend>Select the risk findings</legend>'+['Free fluid','Penetrating injury','Systolic pressure &lt;90 mmHg','Heart rate &gt;120/min'].map((ad,i)=>
      '<label><input type="checkbox" '+(i<3?'checked':'')+'> '+ad+'</label>').join('')+'<p aria-live="polite"></p>';
    el.append(form);
    const yenile=()=>{
      const [sivi,...ek]=form.querySelectorAll('input');
      form.querySelector('p').innerHTML=window.REF(sivi.checked && ek.filter(b=>b.checked).length>=2
        ? 'High-risk pattern. Surgical control of bleeding is urgent. [[K7 s. 1536]]'
        : 'The combination of free fluid and at least two additional criteria is not met. [[K7 s. 1536]]');
    };
    form.addEventListener('change',yenile); yenile();
    return ()=>{form.removeEventListener('change',yenile); kapat();};
  };

  // Bir kararın iki dalı aynı anda görünür. Seçim izlenen yolu vurgular.
  function karar(el,baslik,giris,soru,dallar) {
    return SEKIL.adim(el,{...alan,baslik,oto:false,adimlar:dallar.map((dal,i)=>({
      ad:dal.ad,metin:dal.metin,ciz:S=>{
        const x=S.w/2, dx=S.w/4, dy=46;
        let svg=S.t(x,21,giris,orta)+S.ok([ [x,30],[x,45] ],{renk:'muted'});
        svg+=S.cizgi([ [x,46],[x+108,46+dy],[x,46+2*dy],[x-108,46+dy],[x,46] ],{dolgu:'basic-soft',renk:'basic'});
        svg+=S.t(x,soru.length>1?88:97,soru,orta);
        dallar.forEach((d,k)=>{
          const xx=x+(k?dx:-dx), renk=i===k?'clin':'muted';
          svg+=S.ok([ [x,138],[x,157],[xx,157],[xx,184] ],{renk,w:i===k?3:1.5});
          svg+=S.t(xx,149,d.yanit,{...orta,renk});
          svg+=S.kutu(xx-dx+5,186,dx*2-10,57,{renk,dolgu:i===k?'clin-soft':'paper',yazi:d.son});
        });
        return svg;
      }
    }))});
  }
  VIZ.rs01a_arrest = el=>karar(el,'Traumatic arrest','No pulse or blood pressure detectable',['Blunt trauma','?'],[
    {ad:'Blunt',yanit:'Yes',son:['Emergency thoracotomy','not recommended'],metin:okuma('arrest',0)},
    {ad:'Penetrating',yanit:'No · penetrating',son:['If an organised rhythm is present','consider thoracotomy'],metin:okuma('arrest',1)}
  ]);
  VIZ.rs01a_uyum = el=>karar(el,'Choice of blood after emergency release','After emergency O Rh-negative',['More than','8 uncrossmatched units?'],[
    {ad:'More than eight units',yanit:'Yes',son:['Continue with','O Rh-negative'],metin:okuma('uyum',2)},
    {ad:'Urgency has eased',yanit:'No',son:['When urgency eases','switch to group-specific product'],metin:okuma('uyum',1)}
  ]);
  VIZ.rs01a_mtp = el=>karar(el,'Team decision during MTP','The authorised team activates the MTP',['Bleeding control','achieved?'],[
    {ad:'Bleeding continues',yanit:'No',son:['Continue','haemostatic support'],metin:okuma('mtp',1)},
    {ad:'Bleeding controlled',yanit:'Yes',son:['Tell the team, reassess','the rate of product administration'],metin:okuma('mtp',2)}
  ]);

  function yol(S,d,dolgu,renk='none',w=2) {
    return '<path d="'+d+'" fill="'+S.renk(dolgu)+'" stroke="'+S.renk(renk)+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function oval(S,x,y,rx,ry,renk) {
    return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+S.renk(renk)+'"/>';
  }
  function alyuvar(S,x,y,ac=0) {
    return '<g transform="translate('+x+' '+y+') rotate('+ac+')">'+oval(S,0,0,12,7,'crit')+oval(S,0,-1,6,2.8,'crit-soft')+'</g>';
  }
  function sahne(el,id,baslik,ciz,hareket=true) {
    return SEKIL.sahne(el,{...alan,baslik,hareket,sure:6,secenek:secenek(id),
      ciz:(S,t,p)=>ciz(S,t,+p.durum),metin:p=>okuma(id,+p.durum)});
  }
  VIZ.rs01a_kayip = el=>sahne(el,'kayip','Vascular response to blood loss',(S,t,i)=>{
    const x=S.w/2, r=[41,24,24,22][i], y=120;
    const kenar=(yon,ek)=>'M8 '+(y+yon*(39+ek))+' C'+(x-94)+' '+(y+yon*(40+ek))+' '+(x-75)+' '+(y+yon*(r+ek))+' '+x+' '+(y+yon*(r+ek))+' S'+(S.w-65)+' '+(y+yon*(37+ek))+' '+(S.w-8)+' '+(y+yon*(39+ek));
    let svg=S.t(x,33,['<15% of circulating volume','15–30% of circulating volume','30–40% of circulating volume','Over 40% of circulating volume'][i].replace('<','&lt;'),orta);
    for(const yon of [-1,1]){
      svg+=yol(S,kenar(yon,4),'none','clin-soft',15)+yol(S,kenar(yon,0),'none','clin',2);
    }
    const n=[13,13,7,4][i];
    for(let k=0;k<n;k++){
      const u=(k/n+t*[0.18,0.18,0.11,0.07][i])%1;
      svg+=alyuvar(S,18+u*(S.w-36),y+Math.sin(2.4*k+u*3)*(r-11),18*Math.sin(k+u*3));
    }
    return svg+S.t(x,205,['Perfusion preserved','Vasoconstriction','Compensation inadequate','Profound hypoperfusion'][i],orta)+S.t(x,230,'Schematic vessel cross-section',{a:'middle',c:'m'});
  });
  VIZ.rs01a_hacim = el=>SEKIL.grafik(el,{...alan,vbDar:[360,280],baslik:'Blood loss in an 80 kg adult',
    x:{min:0,max:50,ad:'Loss from initial volume (%)',adimlar:[0,15,30,40,50]},
    y:{min:0,max:2800,ad:'',adimlar:[0,840,1680,2240]},
    ek:(S,p,X,Y)=>S.t(X(0)+6,Y(2590),'Loss (mL)',{c:'k'}),
    param:[{id:'oran',ad:'Blood loss',min:0,max:50,adim:1,deger:30,birim:'%'}],
    egriler:[{f:x=>56*x,renk:'basic'}],noktalar:p=>[{x:p.oran,y:56*p.oran}],
    dikey:p=>[{x:p.oran}],okuma:p=>'5,600 mL × '+p.oran+'\x25'+' = <b>'+(p.oran*56).toLocaleString('en-GB')+' mL</b> blood loss. [[K7 s. 1536–1537]]'
  });

  VIZ.rs01a_baz = el=>sahne(el,'baz','Coagulopathy in two base deficit groups',(S,t,i)=>{
    let svg='';
    [2,20].forEach((oran,k)=>{
      const x=S.w*(k?0.75:0.25), renk=i===k?'clin':'basic', d=S.dar?12:15;
      svg+=S.t(x,27,k?'&gt;6 mEq/L':'&lt;6 mEq/L',orta);
      for(let j=0;j<100;j++){
        const xx=x+(j%10-4.5)*d, yy=53+Math.floor(j/10)*d;
        svg+=S.daire(xx,yy,d*0.33,{renk:j<oran?renk:'muted',dolgu:j<oran?renk:'paper',w:1});
      }
      svg+=S.t(x,213,oran+'\x25',{...orta,renk});
    });
    return svg+S.t(S.w/2,240,'Filled dots · proportion who developed coagulopathy',{a:'middle',c:'m'});
  },false);

  function fibrin(S,x,y,cozulme) {
    let svg='';
    for(let i=0;i<7;i++){
      const xx=x+i*9, gap=cozulme*(6+i%3*4);
      svg+=yol(S,'M'+xx+' '+y+' q14 18 19 '+(26-gap)+' m'+gap+' '+(2*gap)+' q4 12 17 25','none','basic',2.5);
      svg+=yol(S,'M'+(xx+34)+' '+y+' l-17 '+(24-gap)+' m-'+gap+' '+(2*gap)+' l-19 25','none','basic',2.2);
    }
    return svg;
  }
  VIZ.rs01a_tic = el=>sahne(el,'tic','Thrombin and fibrin on the endothelial surface',(S,t,i)=>{
    const x=S.w/2, dalga=(1-Math.cos(t*Math.PI/3))/2;
    let svg='';
    for(let j=0;j<6;j++){
      const w=(S.w-16)/6, xx=8+j*w;
      svg+=yol(S,'M'+xx+' 179 q'+w/2+' -17 '+w+' 0 l-3 27 q-'+w/2+' 9 -'+(w-6)+' 0 Z','basic-soft','basic');
      svg+=oval(S,xx+w/2,191,9,3,'basic');
    }
    svg+=S.t(x,235,'Endothelium',{a:'middle',c:'m'});
    const a=x-83,b=x+53;
    // TM'nin çentiğine yaklaşan trombin ile sağdaki fibrin ağı aynı alanda görünür.
    svg+=yol(S,'M'+(a-25)+' 145 q-13 -19 -4 -40 l12 6 q3 22 16 10 l10 -12 11 8 q-4 31 -28 34 Z','clin-soft','clin',3);
    const ty= i===0 ? 64+40*dalga:105;
    svg+=yol(S,'M'+(a-13)+' '+ty+' q-5 -13 9 -16 q10 -9 18 3 q12 5 2 16 l-11 13 q-12 -2 -18 -16 Z','warn-soft','warn',3);
    svg+=S.t(a,30,'Thrombin',orta)+S.t(a,165,'Thrombomodulin',{a:'middle',c:'k'});
    if(i===1){
      svg+=S.ok([ [a+25,114],[b-15,99] ],{renk:'clin'});
      svg+=oval(S,b+22,94,22,14,'accent-soft')+S.t(b+22,99,'aPC',orta)+S.t(b+18,151,'V and VIII ↓',orta);
    } else {
      svg+=fibrin(S,b-32,77,i===2?0.4+dalga:0);
      svg+=S.t(b+16,42,i===2?'Plasmin':'Fibrin mesh',orta)+S.t(b+16,156,i===2?'Fibrin breakdown':'New fibrin ↓',orta);
    }
    return svg;
  });
  VIZ.rs01a_txa = el=>SEKIL.grafik(el,{...alan,vbDar:[360,275],baslik:'CRASH-II cumulative infusion dose',
    x:{min:0,max:490,ad:'After start of infusion (min)',adimlar:[10,250,490]},
    y:{min:0,max:2.2,ad:'TXA given (g)',adimlar:[0,1,2]},
    param:[{id:'dk',ad:'Infusion period',min:0,max:490,adim:1,deger:10,birim:'min'}],
    ek:(S,p,X,Y)=>S.cizgi([ [X(0),Y(0)],[X(10),Y(1)],[X(490),Y(2)] ],{renk:'clin',w:3}),
    noktalar:p=>[{x:p.dk,y:p.dk<=10?p.dk/10:1+(p.dk-10)/480}],
    okuma:p=>(p.dk<=10?'Loading · 1 g over 10 minutes.':'Maintenance · 1 g over the following 8 hours.')+' Total calculated at a constant infusion rate: '+(p.dk<=10?p.dk/10:1+(p.dk-10)/480).toLocaleString('en-GB',{maximumFractionDigits:2})+' g. In the trial, benefit was seen when treatment was started within the first 3 hours after injury. [[K7 s. 1539–1540]]'
  });

  VIZ.rs01a_urun = el=>sahne(el,'urun','Content of the transfusion product',(S,t,i)=>{
    const x=S.w/2-75, buyut=S.w/2+70, renk=['crit','warn','clin'][i];
    let svg='<g transform="translate('+x+' 33)">';
    svg+=yol(S,'M-36 25 Q-40 10 -25 9 L-8 6 Q0 -8 8 6 L26 9 Q40 10 37 25 L33 111 Q30 124 7 126 L7 141 H-5 V126 Q-30 125 -33 112 Z','paper','muted',2.6);
    svg+=yol(S,'M-32 42 Q-15 36 0 42 T33 42 L29 108 Q28 121 0 122 Q-26 121 -29 108 Z',renk+'-soft',renk);
    svg+=S.daire(0,9,3,{renk:'muted'})+yol(S,'M1 142 v15 q1 15 20 12','none','muted',3)+'</g>';
    svg+=S.cizgi([ [x+36,103],[buyut-54,82] ],{renk:'muted',kesik:true});
    svg+=S.daire(buyut,106,60,{renk,dolgu:'paper',w:2});
    if(i===0){
      for(let j=0;j<6;j++) svg+=alyuvar(S,buyut-28+(j%3)*26,89+Math.floor(j/3)*30+3*Math.sin(t+j),j*24);
    }else if(i===1){
      svg+=fibrinogen(S,buyut,86+3*Math.sin(t))+S.t(buyut,127,'V · VIII',orta);
    }else{
      const sol=S.w/4, sag=S.w-sol;
      svg=S.daire(sol,106,58,{renk:'clin',dolgu:'clin-soft'})+
        S.daire(sag,106,58,{renk:'basic',dolgu:'basic-soft'});
      for(let j=0;j<7;j++){
        const xx=sol-28+(j%3)*24, yy=82+Math.floor(j/3)*22+2*Math.sin(t+j);
        svg+=yol(S,'M'+xx+' '+yy+' l5 -6 6 2 2 6 -4 5 -8 -1 Z','clin','clin');
      }
      for(let j=0;j<3;j++) svg+=fibrinogen(S,sag,83+j*21+2*Math.sin(t+j));
      return svg+S.t(sol,196,'Platelets',orta)+S.t(sag,196,'Cryoprecipitate',orta)+
        S.t(sol,220,'Cellular component',{a:'middle',c:'m'})+S.t(sag,220,'Fibrinogen',{a:'middle',c:'m'});
    }
    return svg+S.t(S.w/2,228,['Red cells · oxygen transport','Plasma · fibrinogen and factors','Platelets and cryoprecipitate'][i],orta);
  });
  function fibrinogen(S,x,y) {
    return S.cizgi([ [x-31,y+3],[x,y-2],[x+31,y+3] ],{renk:'basic',w:4})+
      [-30,0,30].map(dx=>oval(S,x+dx,y+(dx?3:-2),8,5,'basic')).join('');
  }

  function genlik(u,erken) {
    if(u<=0.19) return 0;
    if(u<0.58) return Math.sin((u-0.19)/0.39*Math.PI/2);
    const bas=erken?0.58:0.78;
    return 1-0.82*Math.pow(Math.max(0,(u-bas)/(1-bas)),1.45);
  }
  VIZ.rs01a_teg = el=>SEKIL.grafik(el,{...alan,vbDar:[360,260],baslik:'Schematic thromboelastogram',
    secenek:secenek('teg'),x:{min:0,max:1,ad:'Time → (schematic)'},y:{min:-1.35,max:1.35,ad:'Amplitude'},
    egriler:[-1,1].flatMap(yon=>[
      {f:u=>yon*genlik(u,false),renk:'muted',kesik:true,goster:p=>+p.durum===3},
      {f:(u,p)=>yon*genlik(u,+p.durum===3),renk:'clin'}
    ]),
    ek:(S,p,X,Y)=>{
      const i=+p.durum, x=X(.19), y=Y(0);
      let svg=S.cizgi([ [X(0),y],[X(1),y] ],{renk:'muted',w:1,kesik:true});
      if(i===0) svg+=S.ok([ [X(.005),y+21],[x,y+21] ],{cift:true,renk:'basic'})+S.t(X(.1),y+44,'R',orta);
      if(i===1){
        const dx=X(.30)-x,dy=Y(.11*Math.PI/.78)-y, a=Math.atan2(-dy,dx);
        svg+=S.cizgi([ [x,y],[x+dx*2,y+dy*2] ],{renk:'basic'})+
          yol(S,'M'+(x+27)+' '+y+' A27 27 0 0 0 '+(x+27*Math.cos(a))+' '+(y-27*Math.sin(a)),'none','basic')+
          S.t(x+41,y-6,'α',orta);
      }
      if(i===2) svg+=S.ok([ [X(.59),Y(1)],[X(.59),Y(-1)] ],{cift:true,renk:'basic'})+S.t(X(.68),y-6,'MA',orta);
      if(i===3) svg+=S.t(X(.72),Y(1.13),'Early lysis',{...orta,renk:'clin'});
      return svg;
    },okuma:p=>okuma('teg',+p.durum)+(+p.durum===3?' The dashed trace shows usual clot lysis for comparison. [[K7 s. 1543]]':'')
  });
})();
