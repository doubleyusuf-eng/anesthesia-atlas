(function () {
  'use strict';
  const VIZ = window.VIZ;
  const tr = n => n.toLocaleString('tr-TR', {maximumFractionDigits: 2});
  const merkez = {a:'middle', c:'b'};
  const secim = id => ({
    id:'dal', ad:'Klinik durum',
    liste:YB01B_DALLAR[id].map((d,i) => ({d:String(i), ad:d.ad}))
  });
  const yorum = (id,p) => YB01B_DALLAR[id][+p.dal].metin;
  const yol = (S,d,dolgu,renk,w=2) =>
    '<path d="'+d+'" fill="'+S.renk(dolgu)+'" stroke="'+S.renk(renk)+'" stroke-width="'+w+'" stroke-linejoin="round"/>';

  VIZ.yb01b_hiper = el => SEKIL.cizim(el, {
    baslik:'Dokularda bağlı sodyum', giris:'Plazmadaki Na⁺ derişimi toplam sodyum deposunu tek başına göstermez. [[K7 s. 2147–2149]]',
    gorunumler:[{ad:'Doku kesitleri',resim:'img/yogun/01b-depolar.webp',en:1024,boy:683,noktalar:[
      {x:186,y:381,ad:'Deri',metin:'Deride proteoglikanlara bağlı sodyum, çözeltideki sodyumla değiş tokuş edilebilir. [[K7 s. 2148–2149]]'},
      {x:726,y:333,ad:'Kemik',metin:'Kemik, toplam vücut sodyumunun depolandığı dokulardandır. [[K7 s. 2147–2149]]'},
      {x:845,y:609,ad:'Eklem kıkırdağı',metin:'Kıkırdakta da sodyum proteoglikanlara bağlı olarak bulunabilir. [[K7 s. 2148–2149]]'}
    ]}]
  });
  VIZ.yb01b_di = el => SEKIL.cizim(el, {
    baslik:'Toplayıcı kanalda ADH yanıtı', giris:'Dışarıdan ADH verildikten sonra idrarın yoğunlaşması tübülün hormona yanıt verdiğini gösterir. [[K7 s. 2150]]',
    gorunumler:[{ad:'Boyuna açılmış toplayıcı kanal',resim:'img/yogun/01b-toplayici-kanal.webp',en:1024,boy:525,noktalar:[
      {x:661,y:350,ad:'Tübül epiteli',metin:'Nefrojenik DI’de dolaşımda ADH bulunduğu halde tübüllerin hormona yanıtı yetersizdir. [[K7 s. 2150]]'},
      {x:475,y:215,ad:'Tübül lümeni',metin:'Santral DI’de eksik ADH dışarıdan verildiğinde idrar osmolalitesi yükselir. [[K7 s. 2150]]'}
    ]}]
  });

  // İki ardışık ikili soru. Tüm dallar görünür, seçili klinik yol kalın çizilir.
  function agac(el,id,sorular,sonuclar,sira) {
    const adimlar = YB01B_DALLAR[id].map(d=>({ad:d.ad,metin:d.metin}));
    return SEKIL.adim(el,{
      baslik:sorular[0], vb:[600,sorular.length===2?337:187], vbDar:[360,sorular.length===2?337:187],
      oto:false, adimlar,
      ortak(S,i) {
        const dal = sira.indexOf(i), x = S.w/2, sol=S.w*.24, sag=S.w*.74;
        const soru = (cx,cy,ad,secili) => {
          const r=S.dar?78:104;
          return S.cizgi([ [cx-r,cy],[cx,cy-33],[cx+r,cy],[cx,cy+33],[cx-r,cy] ],
            {renk:secili?'clin':'muted',dolgu:secili?'clin-soft':'paper'})+S.t(cx,cy+5,ad,merkez);
        };
        const sonuc = (cx,y,k) => {
          const w=S.w*.45;
          return S.kutu(cx-w/2,y,w,54,{yazi:sonuclar[k],renk:dal===k?'clin':'line',dolgu:dal===k?'clin-soft':'paper'});
        };
        const bag = (cx,y,tx,ty,evet,secili) => {
          const renk=secili?'clin':'muted', don=y+25;
          return S.ok([ [cx,y],[cx,don],[tx,don],[tx,ty] ],{renk,w:secili?3:1.4})+
            S.t((cx+tx)/2,don-5,evet?'Evet':'Hayır',{a:'middle',c:'k',renk});
        };
        let svg=soru(x,42,sorular[0],true)+bag(x,75,sol,124,true,dal===0)+sonuc(sol,125,0);
        if(sorular.length===1) return svg+bag(x,75,sag,124,false,dal===1)+sonuc(sag,125,1);
        svg+=bag(x,75,sag,120,false,dal!==0)+soru(sag,154,sorular[1],dal!==0);
        const uc=S.w*.755;
        // İkinci sorunun iki dalı için alt sırada tam genişlik kullanılır.
        return svg+bag(sag,187,sol,270,true,dal===1)+sonuc(sol,271,1)+
          S.ok([ [sag,187],[sag,213],[uc+S.w*.11,213],[uc+S.w*.11,248],[uc,248],[uc,270] ],
            {renk:dal===2?'clin':'muted',w:dal===2?3:1.4})+
          S.t(sag+S.w*.08,207,'Hayır',{a:'middle',c:'k'})+sonuc(uc,271,2);
      }
    });
  }
  VIZ.yb01b_su = el => agac(el,'su',['Na⁺ deposu az?','Fazla mı?'],[
    ['Önce izotonik','sonra hipotonik'],['Kıvrım diüretiği','+ IV %5 dekstroz'],['Serbest su','uygunsa enteral']
  ],[0,2,1]);
  VIZ.yb01b_tedavi = el => agac(el,'tedavi',['Hacim açığı?','Ödem var mı?'],[
    ['İzotonik salin'],['Suyu kısıtla','nedeni tedavi et'],['Suyu kısıtla','eksikse hormon ver']
  ],[0,2,1]);
  VIZ.yb01b_noral = el => agac(el,'noral',['Hipovolemi?'],[
    ['Serebral tuz kaybı','Hacim ve Na⁺ ver'],['SIADH düşün','Serbest suyu kısıtla']
  ],[1,0]);

  VIZ.yb01b_beyin = el => SEKIL.sahne(el,{
    baslik:'Beyin hücresinde su hareketi',vb:[600,260],vbDar:[360,260],
    hareket:true,sure:6,secenek:secim('beyin'),
    ciz(S,t,p) {
      const k=+p.dal, x=S.w/2, y=125, u=Math.min(t/4,1);
      const olcek=[1-.26*u,.74+.26*u,1+.19*u][k];
      const govde='M-65 -22 Q-48 -23 -66 -56 Q-31 -37 -14 -44 Q4 -47 21 -73 Q15 -43 39 -39 Q53 -38 77 -48 Q48 -24 57 -6 Q65 12 86 19 Q55 16 48 30 Q39 44 48 62 Q19 42 3 47 Q-16 48 -37 67 Q-26 44 -45 36 Q-59 29 -84 36 Q-60 14 -64 -1 Q-68 -11 -85 -18Z';
      let svg='<g transform="translate('+x+' '+y+')">';
      svg+= '<g opacity=".42" stroke-dasharray="4 4">'+yol(S,govde,'none','muted')+'</g>';
      svg+='<g transform="scale('+olcek+')">'+yol(S,govde,'basic-soft','basic',3)+
        '<ellipse cx="-5" cy="3" rx="18" ry="14" fill="'+S.renk('basic')+'" opacity=".55"/>';
      const n=k===0?5:k===1?5+Math.floor(10*u):15;
      for(let j=0;j<n;j++) {
        const a=j*2.4;
        svg+=S.daire(36*Math.cos(a),28*Math.sin(a),2.9,{dolgu:'clin',renk:'clin'});
      }
      svg+='</g></g>';
      for(const yan of [-1,1]) {
        const iz=[ [x+yan*53*olcek,y],[x+yan*(S.dar?146:197),y] ];
        if(k!==0) iz.reverse();
        svg+=S.ok(iz,{renk:'accent'})+S.akis(iz,t,{renk:'accent',n:3,hiz:.32});
      }
      return svg+S.t(x,23,['Akut su kaybı','24–48 saat sonra uyum','Hızlı düzeltmede ödem'][k],merkez)+
        S.t(x,229,'Kesikli sınır: başlangıçtaki normal hacim',{a:'middle',c:'k'})+
        S.t(x,249,'Noktalar: hücre içi çözünenler',{a:'middle',c:'k',renk:'clin'});
    },metin:p=>yorum('beyin',p)
  });

  // Eş boyutlu kaplarda sıvı düzeyi suyu, tanecikler toplam sodyumu temsil eder.
  VIZ.yb01b_hacim = el => SEKIL.sahne(el,{
    baslik:'Su ve sodyumun göreli değişimi',vb:[600,243],vbDar:[360,243],hareket:true,sure:8,secenek:secim('hacim'),
    ciz(S,t,p) {
      const k=+p.dal;
      function kap(cx,h,n,ad) {
        const w=S.dar?54:76,alt=181,ust=alt-h,dalga=2*Math.sin(t*2);
        let svg=yol(S,'M'+(cx-w)+' '+ust+' Q'+cx+' '+(ust+dalga*2)+' '+(cx+w)+' '+ust+
          ' V165 Q'+(cx+w)+' 181 '+(cx+w-13)+' 181 H'+(cx-w+13)+' Q'+(cx-w)+' 181 '+(cx-w)+' 165Z','basic-soft','none');
        svg+=yol(S,'M'+(cx-w-5)+' 35 Q'+(cx-w)+' 35 '+(cx-w)+' 43 V165 Q'+(cx-w)+' 181 '+(cx-w+13)+' 181 H'+(cx+w-13)+' Q'+(cx+w)+' 181 '+(cx+w)+' 165 V36','none','basic',3);
        for(let j=0;j<n;j++){
          const col=j%4,row=Math.floor(j/4);
          svg+=S.daire(cx+(col-1.5)*w*.44+2*Math.sin(t+j),alt-12-row*17+2*Math.cos(t+j),4,{renk:'clin',dolgu:'clin'});
        }
        return svg+S.t(cx,208,ad,merkez);
      }
      return kap(S.w*.25,91,12,'Başlangıç')+kap(S.w*.75,[68,122,142][k],[6,12,16][k],'Hiponatremi')+
        S.t(S.w/2,237,'Sıvı düzeyi: su   ·   Tanecikler: Na⁺ (şematik)',{a:'middle',c:'k'});
    },metin:p=>yorum('hacim',p)
  });

  VIZ.yb01b_idrar = el => SEKIL.sahne(el,{
    baslik:'Böbrekten idrara iyon geçişi',vb:[600,242],vbDar:[360,242],hareket:true,sure:8,secenek:secim('idrar'),
    ciz(S,t,p) {
      const k=+p.dal, x=S.w/2-54;
      // Koronal böbrek kesiti: korteks, medüller piramitler, pelvis ve üreter.
      let svg='<g transform="translate('+x+' 102)">'+
        yol(S,'M15 -65 C-51 -96 -92 -32 -77 30 C-67 84 -9 82 18 47 C36 22 5 21 1 6 C-5 -12 23 -14 31 -38 Q39 -56 15 -65Z','clin-soft','clin',3);
      for(const a of [-75,-35,5,45,82]){
        svg+='<g transform="rotate('+a+' -8 1)">'+yol(S,'M-59 -10 Q-65 -1 -59 10 Q-42 10 -24 4 Q-19 2 -24 0 Q-39 -6 -59 -10Z','clin','none')+'</g>';
      }
      svg+=yol(S,'M-23 -18 Q-7 -7 3 -12 L15 -22 Q13 -8 6 -1 Q27 -3 31 14 L50 60 L40 65 L22 20 Q17 9 2 10 Q-11 14 -19 24 L-13 7 L-28 2 L-12 -1Z','warn-soft','warn')+'</g>';
      const iz=[ [x+42,158],[x+54,182],[x+90,182] ];
      svg+=S.ok(iz,{renk:'clin'})+S.akis(iz,t,{renk:'clin',n:k===1?1:4,hiz:.33});
      const bilgi=[['Na⁺ >20 mEq/L'],['Na⁺ &lt;10 mEq/L'],['Na⁺ >20 olabilir','Cl⁻ &lt;10 mEq/L']][k];
      return svg+S.t(x-24,213,'Böbrek',{a:'middle',c:'b'})+
        S.t(x+113,82,'İdrar',{a:'middle',c:'b'})+S.t(x+113,110,bilgi,{a:'middle',lh:23})+
        S.t(S.w/2,238,k===2?'Bikarbonatla birlikte Na⁺ atılır.':'Noktalar: idrarla Na⁺ atılımı (şematik)',{a:'middle',c:'k'});
    },metin:p=>yorum('idrar',p)
  });

  const boyut={vb:[610,283],vbDar:[360,269]};
  function hesap(el,{baslik,x,y,secili,birim,f,okuma,ek}) {
    return SEKIL.grafik(el,{...boyut,baslik,x,y,
      param:[{id:'x',ad:x.ad.replace(/ \(.+\)$/,''),min:x.min,max:x.max,adim:1,deger:secili,birim}],
      egriler:[{f,renk:'basic'}],noktalar:p=>[{x:p.x,y:f(p.x),renk:'clin'}],
      dikey:p=>[{x:p.x,renk:'clin'}],okuma:p=>okuma(p.x),ek});
  }
  const eksen=(ad,min,max,adimlar)=>({ad,min,max,adimlar});
  const suAcigi=na=>42-42*140/na;
  VIZ.yb01b_acik = el => hesap(el,{
    baslik:'Su açığı ve ölçülen Na⁺', x:eksen('Ölçülen Na⁺ (mEq/L)',140,160,[140,150,160]),
    y:eksen('Su açığı (L)',0,6,[0,3,6]),secili:160,birim:'mEq/L',f:suAcigi,
    ek:(S,p,X,Y)=>S.cizgi([ [X(p.x),Y(0)],[X(p.x),Y(suAcigi(p.x))] ],{renk:'clin',w:5}),
    okuma:na=>'Yalnız su kaybında kalan su 42 × 140 / '+na+' = '+tr(42*140/na)+' L, açık '+tr(suAcigi(na))+' L’dir.'+(na===160?' Kitap yaklaşık 36,7 L ve 5,3 L verir.':'')+' [[K7 s. 2152]]'
  });
  VIZ.yb01b_osmol = el => hesap(el,{
    baslik:'Hiperglisemiye bağlı sodyum düşüşü',x:eksen('Glikoz artışı (mg/dL)',0,100,[0,50,100]),
    y:eksen('Na⁺ düşüşü (mEq/L)',0,1.6,[0,0.8,1.6]),secili:100,birim:'mg/dL',f:x=>x*1.6/100,
    okuma:x=>'Glikoz '+x+' mg/dL arttığında beklenen Na⁺ düşüşü yaklaşık '+tr(x*1.6/100)+' mEq/L’dir. Su hücre dışına geçerek sodyumu seyreltir. [[K7 s. 2147]]'
  });
  VIZ.yb01b_sodyum = el => hesap(el,{
    baslik:'Hedefe göre sodyum açığı',x:eksen('Hedef Na⁺ (mEq/L)',118,130,[118,124,130]),
    y:eksen('Na⁺ açığı (mEq)',0,480,[0,480]),secili:130,birim:'mEq/L',f:x=>40*(x-118),
    okuma:x=>'Toplam vücut suyu 40 L alınırsa 40 × ('+x+' − 118) = '+40*(x-118)+' mEq gerekir. [[K7 s. 2160]]'
  });
  VIZ.yb01b_hiz = el => SEKIL.grafik(el,{...boyut,baslik:'İlk saatte üst hızın karşılığı',
    x:eksen('Geçen süre (saat)',0,1,[0,.5,1]),y:eksen('Na⁺ artışı (mEq/L)',0,1.5,[0,.5,1,1.5]),
    secenek:secim('hiz'),egriler:[.5,1,1.5].map(h=>({f:x=>h*x,renk:'muted',kesik:true})).concat({
      f:(x,p)=>(+p.dal+1)*.5*x,renk:'clin',w:4
    }),noktalar:p=>[{x:1,y:(+p.dal+1)*.5,renk:'clin'}],okuma:p=>yorum('hiz',p)
  });
})();
