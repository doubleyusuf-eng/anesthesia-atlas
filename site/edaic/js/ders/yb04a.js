(function () {
  'use strict';
  const VIZ = window.VIZ;
  const renk = ad => SEKIL.renk(ad);
  function yol(d, dolgu='none', kenar='ink', w=2) {
    return '<path d="'+d+'" fill="'+(dolgu==='none'?'none':renk(dolgu))+'" stroke="'+(kenar==='none'?'none':renk(kenar))+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  const grup = (transform, ic) => '<g transform="'+transform+'">'+ic+'</g>';
  const etiket = (S,x,y,ad,r='ink') => S.t(x,y,ad,{a:'middle',c:'b',renk:r});
  function akim(S,t,noktalar,ton='basic',n=3) {
    return S.ok(noktalar,{renk:ton,w:2}) + S.akis(noktalar,t,{renk:ton,n,r:3.4,hiz:.27});
  }
  function eritrosit(x,y,aci=0) {
    return grup('translate('+x+' '+y+') rotate('+aci+')',
      yol('M-11 0C-11 -7 6 -9 11 -3C17 5 2 10 -7 6Q-11 4 -11 0Z','crit-soft','crit',1.6)+
      yol('M-6 1Q0 -4 7 -1Q2 4 -6 1Z','crit','none'));
  }
  function secim(el,id,adlar,ciz,metin,baslik,hareket=true) {
    return SEKIL.sahne(el,{vb:[460,238],vbDar:[360,238],baslik,hareket,
      secenek:{id:'kip',ad:baslik,liste:adlar.map((ad,i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>grup('translate('+((S.w-360)/2)+' 0)',ciz(S,t,+p.kip)),
      metin:p=>metin ? metin(+p.kip) : YB04A_DALLAR[id][+p.kip][4],
    });
  }

  // Distal hava yolu ve ona dıştan komşu kapiller, aynı kesitte.
  const kese = 'M143 34V55C143 71 116 67 101 88C84 112 96 140 121 150C137 158 151 155 162 150C177 158 199 154 209 142C231 138 241 119 236 102C231 78 207 72 184 65Q165 60 166 45V34';
  function alveol(S,t,{sivi=0,basik=1,skar=false,protein=false}={}) {
    let ic = yol(kese,'basic-soft',skar?'warn':'basic',skar?7:3);
    if (sivi) {
      const y = 146-46*sivi;
      ic += '<g clip-path="url(#yb04a-kese-'+S.id+')">'+yol('M83 '+y+'Q119 '+(y-7)+' 157 '+y+'T243 '+y+'V166H83Z','accent-soft','accent')+'</g>';
    }
    // Alveol epitelinin ince iç konturu ve yassı hücre çekirdekleri.
    ic+=yol('M100 118Q102 140 127 148Q146 154 161 145Q183 153 201 140M211 136Q229 129 231 112','none',skar?'warn':'basic',1);
    for(const [x,y,r] of [ [110,141,32],[169,152,5],[221,133,-31] ])
      ic+=grup('translate('+x+' '+y+') rotate('+r+')',yol('M-6 0Q-1 -4 6 0Q0 3 -6 0Z','basic','none'));
    if (skar) {
      for (let i=0;i<6;i++) ic+=yol('M'+(103+i*17)+' 130q8 1 13 13m-8 -8l-3 8','none','warn',2.5);
    }
    let s = '<defs><clipPath id="yb04a-kese-'+S.id+'"><path d="'+kese+'Z"/></clipPath></defs>'+
      grup('translate(0 '+(150*(1-basik))+') scale(1 '+basik+')',ic);
    // Kesit boyunca interstisyumun üst sınırı alveol epiteli, alt sınırı endoteldir.
    s=yol('M96 123C101 151 134 165 161 151Q191 162 210 142Q227 141 236 118L251 157C210 187 154 188 116 171Q97 164 83 150Z','chip','none')+s;
    s += yol('M48 124C70 137 81 161 116 171C161 186 214 181 248 161Q275 144 310 142L313 166C277 170 269 184 244 194C194 218 133 209 96 194C64 181 48 154 36 147Z','clin-soft','clin',2.6);
    s+=yol('M53 131Q85 167 118 176Q182 198 247 166Q276 150 308 147','none','clin',1);
    const rota=[ [48,138],[82,171],[117,186],[155,194],[199,194],[238,181],[272,163],[307,154] ];
    for (let i=0;i<5;i++) {
      const [x,y]=S.boyunca(rota,(t*.065+i/5+.07)%1);
      s+=eritrosit(x,y,x<105?27:x>218?-19:1);
    }
    if (protein) s+=akim(S,t,[ [194,186],[192,168],[190,155],[186,132] ],'warn',3);
    return s;
  }
  // Örüntüler yön gösterir. Ara noktalar ölçüm veya hasta tahmini değildir.
  const oruntu = [
    {ad:'Saf şant', renk:'basic', y:u=>40-10*u*u},
    {ad:'Karma', renk:'warn', y:u=>40+44*u*u},
    {ad:'Saf ventilatuvar', renk:'clin', y:u=>40+70*u},
  ];
  VIZ.yb04a_gaz = el => SEKIL.grafik(el,{
    vb:[540,300],vbDar:[360,272],baslik:'Oda havasında arter kan gazı örüntüleri',
    x:{min:0,max:100,ad:'PaO₂ (mmHg)',adimlar:[25,50,75,100]},
    y:{min:20,max:120,ad:'PaCO₂ (mmHg)',adimlar:[40,80,120]},
    secenek:{id:'tip',ad:'Yetmezlik örüntüsü',liste:oruntu.map((o,i)=>({ad:o.ad,d:String(i)}))},
    ek:(S,p,X,Y)=>{
      const sec=+p.tip;
      return [0,1,2].filter(i=>i!==sec).concat(sec).map(i=>{
        const o=oruntu[i];
        const pts=Array.from({length:49},(_,k)=>[X(96-75*k/48),Y(o.y(k/48))]);
        return S.cizgi(pts,{renk:i===sec?o.renk:'muted',kesik:i!==sec,soluk:i!==sec,w:i===sec?3.6:1.6})+
          (i===sec?S.ok(pts.slice(-5),{renk:o.renk,w:3.6}):'');
      }).join('')+S.daire(X(96),Y(40),4,{dolgu:'ink',renk:'paper'});
    },
    okuma:p=>[
      YB04A_DALLAR.gaz[0][4],
      'Karma örüntüde PaO₂ düşerken PaCO₂ yükselmeye başlar. [[K7 s. 2459–2460]]',
      YB04A_DALLAR.gaz[1][4],
    ][+p.tip]+' Ok, oda havasında gaz basınçlarının değişim yönünü şematik olarak gösterir. [[K7 s. 2460]]',
  });

  VIZ.yb04a_odem = el => secim(el,'odem',['Hidrostatik','Geçirgenlik','Geç ölçüm'],(S,t,i)=>{
    S.id='odem';
    let s=alveol(S,t,{sivi:.85,protein:i===1});
    if(i!==2) s+=akim(S,t,[ [143,192],[143,171],[144,144],[143,122] ],'accent');
    if(i===1) s+=etiket(S,258,109,'Albümin','warn');
    return s+etiket(S,180,23,['Kapiller basınç ↑','Su ve albümin kaçağı','Basınç normale dönebilir'][i])+
      etiket(S,180,229,['Proteinden fakir sıvı','Proteinden zengin sıvı','Alveolde ödem sürer'][i]);
  },null,'Kapillerden alveole sıvı geçişi');

  VIZ.yb04a_ards = el => secim(el,'ards',['Bariyer hasarı','Kollaps','Fibrozis'],(S,t,i)=>{
    S.id='ards';
    return alveol(S,t,{sivi:i===2?0:1,basik:[1,.37,.76][i],skar:i===2,protein:i===0})+
      etiket(S,180,23,['Eksüdatif evre','Hava boşluğu küçülür','Fibrotik evre gelişebilir'][i])+
      etiket(S,180,229,['Proteinli sıvı alveole geçer','Sürfaktan kaybı ve şant','Duvar kalınlaşır ve skar kalabilir'][i]);
  },null,'ARDS’de alveolün yapısı');

  VIZ.yb04a_su = el => secim(el,'su',['Aspirasyon yok','Tatlı su','Deniz suyu'],(S,t,i)=>{
    S.id='su';
    const k=(t*.16)%1;
    let s=alveol(S,t,{sivi:i===0?0:i===1?.85-.65*k:.57+.28*k});
    const suYolu=[ [158,131],[158,157],[158,190] ];
    if(i) s+=akim(S,t,i===1?suYolu:suYolu.reverse(),'accent',3);
    return s+etiket(S,180,23,['Aspirasyonsuz asfiksi','Hipotonik alveol sıvısı','Hipertonik alveol sıvısı'][i])+
      etiket(S,180,229,['Alveole su girmez','Net su hareketi kana doğru','Net su hareketi alveole doğru'][i]);
  },null,'Alveol ve kapiller arasında su');

  // Önden akciğerler, proksimal hava yolu ve dallanan bronşlar.
  function toraks(S,kip) {
    const sol='M159 65C153 49 139 54 122 71C91 104 78 153 78 191Q79 199 88 198C116 192 139 190 154 173C166 153 160 124 165 107Z';
    const sag='M197 67C201 53 214 54 228 71C257 102 276 152 281 189Q282 199 273 198C239 193 223 185 211 172Q206 161 211 148C224 127 198 130 194 115Z';
    let s=yol(sol,'basic-soft','basic')+yol(sag,'basic-soft','basic');
    for(const d of ['M178 48V99Q176 109 148 126L127 144','M179 99Q183 112 212 122L242 149','M146 128L144 154L128 178','M143 157L153 168','M128 143L106 149','M123 145L108 170','M209 121L222 152L241 177','M222 151L218 167','M235 143L254 147']){
      const w=d.includes('99')?10:5;
      s+=yol(d,'none','basic',w)+yol(d,'none','paper',w*.48);
    }
    for(let i=0;i<6;i++) s+=yol('M173 '+(56+i*7)+'q5 3 10 0','none','basic',1.6);
    s+=yol('M165 29Q169 24 173 37L177 43L184 30Q190 23 191 30L187 48Q180 54 171 48Z',kip==='ust'?'crit-soft':'clin-soft',kip==='ust'?'crit':'clin');
    return s;
  }
  VIZ.yb04a_ani = el => secim(el,'ani',['Kapalı glottis','Nörolojik olay','Sol kalp'],(S,t,i)=>{
    let s=toraks(S,i===0?'ust':'');
    if (i===0) {
      s+=yol('M171 40L178 45L186 40','none','crit',5);
      s+=akim(S,t,[ [105,130],[84,143],[64,159] ])+akim(S,t,[ [252,130],[273,145],[293,159] ]);
    } else if(i===1) {
      s+=yol('M70 52C57 48 58 36 65 30C63 18 76 14 84 17C90 8 102 11 106 16C119 13 127 26 124 35Q127 50 111 52L111 64L101 60L96 51Z','warn-soft','warn')+
        yol('M67 33q10 -13 17 -3m0 13q-4 -12 8 -17m5 -7q15 -4 15 7m-13 9q12 6 20 -2','none','warn')+
        akim(S,t,[ [109,58],[110,75],[127,99] ],'warn');
    } else {
      s+=yol('M176 140C165 124 155 137 161 153Q171 178 195 190Q217 155 205 140Q192 125 176 140Z','clin-soft','clin')+
        akim(S,t,[ [183,146],[159,137],[140,131],[116,126] ],'crit')+
        akim(S,t,[ [188,146],[209,139],[236,129] ],'crit');
    }
    return s+etiket(S,180,228,['İnspirasyon çabası · interstisyel basınç ↓','Sempatik deşarj · pulmoner basınç ↑','Geriye iletilen pulmoner venöz basınç ↑'][i]);
  },null,'Ani ödemi başlatan olay');

  VIZ.yb04a_duman = el => secim(el,'duman',['Üst hava yolu','Alt hava yolu','Gecikmiş yanıt'],(S,t,i)=>{
    let s=toraks(S,i===0?'ust':'');
    if(i===0) s+=yol('M170 32Q177 34 178 46Q170 46 170 32ZM187 32Q181 33 180 46Q188 43 187 32Z','crit','crit');
    if(i===1) {
      for(const [x,y] of [ [130,142],[127,146],[142,151],[223,153],[236,147],[213,127] ])
        s+=yol('M'+x+' '+y+'l-4 -3l1 -4l6 2Z','ink','ink',1);
      s+=akim(S,t,[ [179,59],[179,99],[163,115],[133,138] ],'muted');
    }
    if(i===2) for(const [x,y] of [ [111,167],[135,159],[243,168],[253,157] ])
      s+=grup('translate('+x+' '+y+')',yol('M-10 0Q-16 -8 -7 -10Q-1 -15 4 -9Q14 -12 15 -4Q21 4 11 7Q5 15 -2 8Q-12 12 -10 0Z','warn-soft','warn'));
    if(i===0) s+=akim(S,t,[ [133,30],[153,33],[168,38] ],'crit');
    return s+etiket(S,180,228,['Supraglottik ödem · 12–18 saat','Bronş tıkanması · hipoksemi 24–48 saat','Parankim hasarı · ARDS 2–3 gün'][i]);
  },null,'Duman inhalasyonunda hasarın dağılımı');

  function asinüs(S,t,x,y,genis,ton) {
    const soluk=(1-Math.cos(t*2))/2, k=1+genis*soluk;
    const d='M-7 -37V-23Q-22 -35 -32 -22Q-43 -21 -41 -6Q-51 5 -40 16Q-41 30 -26 31Q-19 47 -4 41Q9 52 20 38Q37 41 40 25Q55 20 46 5Q54 -8 42 -16Q42 -29 28 -28Q21 -38 8 -24V-37';
    return grup('translate('+x+' '+y+') scale('+k+')',yol(d,ton+'-soft',ton,2.8)+
      yol('M-29 -8q7 5 6 13m-6 15q9 -5 15 0m23 8q-4 -8 2 -13m26 -3q-9 0 -11 -6','none',ton,1.8));
  }
  VIZ.yb04a_ventilator = el => secim(el,'ventilator',['6 mL/kg','12 mL/kg'],(S,t,i)=>{
    const ton=i?'crit':'basic';
    const inspirasyon=Math.sin(t*2)>=0;
    return yol('M51 126V81Q51 61 74 61H192Q213 61 213 80V109','none','muted',12)+
      yol('M51 126V81Q51 61 74 61H192Q213 61 213 80V109','none','paper',7)+
      yol('M30 119Q26 119 26 126V160Q26 168 33 168H71Q77 168 77 160V126Q77 119 70 119Z','clin-soft','clin')+
      yol('M32 151h8l5 -11h10l5 11h11','none','clin')+
      asinüs(S,t,213,142,i?.49:.19,ton)+
      akim(S,t,inspirasyon?[ [76,61],[132,61],[190,61] ]:[ [190,61],[132,61],[76,61] ],'basic')+
      etiket(S,180,23,i?'Tidal hacim 12 mL/kg':'Tidal hacim 6 mL/kg')+
      etiket(S,180,228,i?'Daha fazla inspiratuvar gerilme':'Düşük hacim grubunda plato <30 cmH₂O');
  },i=>i?'12 mL/kg grubunda mortalite daha yüksekti. Genişleme şematiktir. [[K7 s. 2465]]':'Çalışmada 6 mL/kg ile plato basıncı 30 cmH₂O altında tutuldu. Genişleme şematiktir. [[K7 s. 2465]]','ARDS’de tidal hacim ve gerilme');

  VIZ.yb04a_gazlar = el => secim(el,'gazlar',['Karbonmonoksit','Siyanür'],(S,t,i)=>{
    let s=yol('M20 75Q62 65 108 75T173 73V160Q128 168 88 159T20 163Z','clin-soft','clin')+
      grup('translate(88 115) rotate(-14) scale(3.6)',eritrosit(0,0))+
      yol('M204 55Q253 39 291 55Q333 67 339 113Q346 167 307 184Q256 205 212 171Q176 135 188 91Z','basic-soft','basic')+
      yol('M210 119Q206 94 227 88Q246 81 263 95Q273 102 288 98Q310 92 316 114Q325 140 297 145Q271 154 246 145Q219 141 210 119Z','warn-soft','warn')+
      yol('M218 110Q227 94 232 105L237 127Q244 136 246 122L245 107Q250 100 255 114L260 133Q267 142 268 127L268 114Q273 105 278 120L282 131Q289 140 289 126L288 114Q294 103 300 120','none','warn',3);
    const x=i?266:88;
    s+=akim(S,t,[ [x,37],[x,63],[x,i?109:98] ],'crit');
    return s+etiket(S,x,25,i?'Siyanür':'CO','crit')+etiket(S,91,187,'Eritrosit')+
      etiket(S,266,207,'Mitokondri')+etiket(S,180,233,i?'Sitokrom inhibisyonu · ATP üretimi ↓':'Hemoglobine bağlanma · O₂ taşıma ↓');
  },null,'Toksik gazların hücresel hedefleri');

  VIZ.yb04a_co = el => SEKIL.grafik(el,{
    baslik:'COHb eliminasyonu',vb:[540,300],vbDar:[360,270],
    x:{min:0,max:300,ad:'Geçen süre (dk)',adimlar:[0,72,300]},
    y:{min:0,max:100,ad:'Başlangıç COHb’si (%)',adimlar:[0,50,100]},
    secenek:{id:'gaz',ad:'Solunan gaz',liste:[{d:'hava',ad:'Oda havası'},{d:'oksijen',ad:'%100 oksijen'}]},
    egriler:[{f:(x,p)=>100*2**(-x/(p.gaz==='hava'?300:72)),renk:'clin',w:3.5}],
    yatay:()=>[{y:50}],noktalar:p=>[{x:p.gaz==='hava'?300:72,y:50}],
    okuma:p=>YB04A_DALLAR.co[p.gaz==='hava'?0:1][4]+' Eğri, verilen yarı ömürden hesaplanır ve başlangıç COHb miktarına göre ölçeklenir. [[K7 s. 2470]]',
  });

  // Orta ventrikül düzeyinde kısa eksen: önde sağ ventrikül hilali,
  // merkezde sol ventrikül boşluğu. Duvar renkleri bölgesel dağılımı gösterir.
  VIZ.yb04a_kalp = el => secim(el,'kalp',['Ön / septal','Lateral','Sağ / inferior'],(S,t,i)=>{
    const sv='M151 64C174 37 222 40 246 65C280 99 276 145 245 169C216 191 173 182 151 158C129 133 128 93 151 64Z';
    const rv='M149 158C111 150 87 123 88 98C91 58 126 31 170 35Q191 36 202 45C165 42 143 63 138 88C130 118 137 141 149 158Z';
    const alan=[
      'M151 158C129 131 128 93 151 64Q169 43 201 44L198 84C174 83 157 105 171 132Z',
      'M240 61C274 83 281 137 248 168L224 140C243 126 241 101 223 90Z',
      'M151 158Q196 208 248 167L224 140Q198 157 171 132Z',
    ];
    let s=yol(sv,'clin-soft','clin')+yol(rv,i===2?'warn-soft':'clin-soft',i===2?'warn':'clin')+
      yol(alan[i],'warn-soft','warn',2.6)+
      yol('M176 93C190 75 217 78 229 98C244 125 222 149 199 148C174 145 161 116 176 93Z','paper','clin')+
      yol('M107 93Q116 57 154 51Q124 77 123 119Q110 112 107 93Z','paper','clin');
    return s+etiket(S,180,21,'Ön')+etiket(S,183,203,'Alt / arka')+
      etiket(S,202,121,'SV')+etiket(S,54,104,'Sağ V')+S.cizgi([ [78,99],[111,94] ],{renk:'muted'})+
      etiket(S,180,231,['Sol ön inen arter · ön duvar ve septum','Sirkumfleks · lateral duvar','Sağ koroner · sağ ventrikül ve alt duvar'][i]);
  },i=>YB04A_DALLAR.kalp[i][4]+' Çizim orta ventrikül düzeyinde kısa eksen kesitidir. [[K7 s. 2472]]','Koroner dolaşım bölgeleri',false);

  VIZ.yb04a_tip = el => secim(el,'tip',['Plak rüptürü','Arz–talep dengesizliği'],(S,t,i)=>{
    let s=yol('M21 68Q103 61 170 70T337 69V153Q260 160 177 150T21 154Z','clin-soft','clin',3)+
      yol('M22 79Q108 72 172 81T337 80M21 142Q94 138 175 141T336 142','none','clin',1.4)+
      yol('M59 142Q91 141 117 121Q141 95 163 111Q187 126 202 134Q218 141 240 143Q152 138 59 142Z','warn-soft','warn',2.3);
    if(!i) {
      s+=yol('M136 115l6 -8l6 10l7 -6','none','crit',3)+
        yol('M127 114Q118 107 125 101Q120 94 131 91Q125 83 136 81Q141 74 150 81Q163 77 165 88Q173 95 166 102Q172 113 160 116L149 112L141 118Z','crit-soft','crit',2.8);
    }
    s+=akim(S,t,i?[ [34,105],[96,103],[137,94],[179,96],[239,106],[318,104] ]:[ [34,105],[85,104],[117,99] ],'basic',i?3:2);
    return s+etiket(S,180,35,i?'Tip 2 · sunum azalabilir':'Tip 1 · trombüs')+
      etiket(S,180,197,i?'Oksijen sunumu < miyokardın gereksinimi':'Plak üzerinde tromboz · distal iskemi');
  },null,'Koroner damarda iki iskemi mekanizması');

  VIZ.yb04a_bobrek = el => secim(el,'bobrek',['Prerenal','Postrenal'],(S,t,i)=>{
    let s=yol('M172 39C141 12 94 37 83 79C64 136 84 180 121 181C153 185 168 159 159 141C154 127 158 116 175 107C191 99 196 64 172 39Z','clin-soft','clin',3)+
      yol('M159 48C127 35 108 52 97 83C80 130 97 166 120 166Q145 169 148 148Q129 115 155 99Q181 84 172 62Z','paper','clin',1.6);
    for(const d of ['M119 58Q131 48 146 53L145 84Z','M101 82Q105 67 112 64L138 92Z','M93 112Q92 98 98 89L132 103Z','M99 141Q93 131 94 120L131 116Z','M121 159Q109 157 102 149L136 127Z'])
      s+=yol(d,'clin-soft','clin',1.3);
    s+=yol('M146 81Q151 98 161 105Q178 114 175 136L177 201H168L165 143Q165 123 151 119Q143 117 134 126L141 112L130 105L144 106Z','warn-soft','warn');
    s+=yol('M257 78Q215 79 185 91L162 97M177 94L151 78M177 94L153 111','none','crit',10)+
      yol('M257 78Q215 79 185 91L162 97','none','crit-soft',5);
    s+=akim(S,t,[ [249,78],[216,81],[187,89],[165,97] ],'crit',i?4:1)+
      akim(S,t,[ [169,127],[172,148],[173,i?161:194] ],'warn',i?2:4);
    if(i) s+=yol('M166 165l5 -5l7 4l1 7l-8 4l-5 -4Z','warn','ink');
    return s+etiket(S,267,55,'Kan girişi')+etiket(S,256,189,'İdrar çıkışı')+
      etiket(S,180,229,i?'Üriner tıkanma · postrenal neden':'Hipoperfüzyon · prerenal neden');
  },i=>i?'Üriner tıkanma giderildikten sonra böbrek işlevi yeniden değerlendirilir. [[K7 s. 2474]]': 'Böbreğin yetersiz perfüzyonu prerenal azotemiye yol açabilir. Renal azotemi tanısından önce prerenal ve postrenal nedenler dışlanır. [[K7 s. 2474]]','Azotemide bozukluğun anatomik yeri');

  VIZ.yb04a_kurtarma = el => {
    const sorular=[
      {ad:'Dalış öyküsü',soru:['Entübasyon gerekiyor.', 'Dalış öyküsü var mı?'],evet:['Boynu eksende','sabitle'],hayir:['Hava yolunu','güvenceye al'],metin:YB04A_DALLAR.kurtarma[1][4]},
      {ad:'Soğuk su',soru:['Soğuk su sonrası','hipotermi var mı?'],evet:['Yeniden ısıt,','KPR’yi sürdür'],hayir:['Ventilasyon ve','perfüzyonu destekle'],metin:YB04A_DALLAR.kurtarma[2][4]},
    ];
    return SEKIL.adim(el,{vb:[460,245],vbDar:[360,245],baslik:'Sudan kurtarılan hastada iki klinik karar',oto:false,
      adimlar:sorular.map(q=>({ad:q.ad,metin:q.metin,ciz:S=>grup('translate('+((S.w-360)/2)+' 0)',
        yol('M180 16L307 78L180 137L53 78Z','basic-soft','basic')+
        etiket(S,180,73,q.soru)+
        S.ok([ [61,82],[82,102],[82,174] ],{renk:'clin'})+S.ok([ [299,82],[278,102],[278,174] ],{renk:'basic'})+
        etiket(S,112,149,'Evet','clin')+etiket(S,244,149,'Hayır','basic')+
        S.kutu(4,180,157,57,{yazi:q.evet,renk:'clin',dolgu:'clin-soft'})+
        S.kutu(185,180,171,57,{yazi:q.hayir,renk:'basic',dolgu:'basic-soft'}))})),
    });
  };
  function resim(el,dosya,baslik,kirp,noktalar,giris) {
    return SEKIL.cizim(el,{baslik,giris,gorunumler:[{ad:baslik,resim:dosya,en:1024,boy:683,kirp,noktalar}]});
  }
  VIZ.yb04a_bronkoskop = el => resim(el,'img/yogun/04a-bronkoskop.webp','Tüp yüklü bronkoskop',[0,96,1024,410],[
    {x:69,y:225,ad:'Fleksibl bronkoskop',metin:'Üst hava yolu ve trakeobronşiyal ağaç bronkoskopiyle incelenebilir. [[K7 s. 2469]]'},
    {x:440,y:383,ad:'Bronkoskop üzerine yüklenmiş tüp',metin:'Entübe edilmemiş hastada ödem hava yolunu tehdit ederse hızla ilerletilebilmesi için trakeal tüp bronkoskop üzerine yüklenebilir. [[K7 s. 2470]]'},
    {x:989,y:394,ad:'Bronkoskopun serbest ucu',metin:'Bronkoskopi inhalasyon hasarının tanısına yardım eder, hava yolunun açıklığı tehdit altındaysa entübasyona hızla geçilebilir. [[K7 s. 2470]]'},
  ],'Bronkoskopu ve onun üzerine geçirilmiş trakeal tüpü bulun. [[K7 s. 2470]]');
  VIZ.yb04a_pron = el => resim(el,'img/yogun/04a-pron.webp','Yüzüstü ventilasyon',[0,187,1024,345],[
    {x:352,y:291,ad:'Yüzüstü gövde',metin:'ARDS’de yüzüstü pozisyonda ventilasyon oksijenlenmeyi iyileştirebilir. [[K7 s. 2465]]'},
    {x:122,y:369,ad:'Hava yolu bağlantısı',metin:'ARDS’de hastaların çoğunda entübasyon ve mekanik ventilasyon gerekir. [[K7 s. 2465]]'},
  ],'Yüzüstü pozisyonu ve ventilasyon bağlantısını inceleyin. [[K7 s. 2465]]');
})();
