(function () {
  'use strict';
  const VIZ = window.VIZ;
  const alan = {vb:[600,210], vbDar:[360,210]};
  const secim = (ad, adlar) => ({id:'dal', ad, liste:adlar.map((ad,i)=>({d:String(i), ad}))});
  const orta = (S,y,etiket) => S.t(S.w/2,y,etiket,{a:'middle',c:'b'});
  const yol = (S, noktalar, renk='accent') => S.cizgi(noktalar.map(([x,y])=>[20 + x*(S.w-40),y]),{renk,w:3});
  const kutu = (S,y,etiket,etkin=false) => S.kutu(18,y,S.w-36,44,{yazi:etiket,renk:etkin?'accent':'line',dolgu:etkin?'accent-soft':'paper'});
  const bag = (S,y) => S.ok([ [S.w/2,y],[S.w/2,y+15] ],{renk:'muted'});
  const dal = (S,secenek,sonuc) => kutu(S,22,secenek) + bag(S,68) + kutu(S,86,sonuc,true);

  VIZ.yb05b_maske = el => SEKIL.cizim(el,{
    baslik:'Noninvaziv pozitif basınç için maske ve devre',giris:YB05B_OKUMA.maske[0],
    gorunumler:[{ad:'Yandan görünüm',resim:'img/yogun/05b-maske.webp',en:1024,boy:683,
      noktalar:[
        {x:325,y:620,ad:'Yüzle temas eden kenar',metin:'Noninvaziv ventilasyonda maskenin yüze sıkı oturması gerekir. [[K7 s. 2519]]'},
        {x:360,y:335,ad:'Maske',metin:'Aralıklı pozitif basınç maske üzerinden üst hava yoluna uygulanır. [[K7 s. 2519]]'},
        {x:816,y:467,ad:'Devre hortumu',metin:'Solunum devresinin hortumları inspiratuvar dirence katkıda bulunabilir. [[K7 s. 2530]]'}
      ]}]
  });

  VIZ.yb05b_faz = el => SEKIL.adim(el,{...alan,baslik:'Bir soluğun evreleri',oto:false,
    adimlar:['Tetikleme','İnspirasyon','Çevrim','Ekspirasyon'].map((ad,i)=>({ad,metin:YB05B_OKUMA.faz[i],
      ciz:S=>{
        const x=[0.18,0.40,0.65,0.85][i], y=[139,76,76,139][i];
        return orta(S,30,'Hava yolu basıncı') + yol(S,[ [0,139],[0.18,139],[0.22,76],[0.65,76],[0.69,139],[1,139] ])
          + S.daire(20+x*(S.w-40),y,7,{renk:'accent',dolgu:'paper',w:3})
          + orta(S,183,ad+' · zaman →');
      }
    }))
  });

  VIZ.yb05b_pencere = el => SEKIL.sahne(el,{...alan,baslik:'Çaba ve faz geçişi',
    secenek:secim('Pencere',['Tetikleme','Eşzamanlı başlangıç','Eşzamanlı bitiş']),
    ciz:(S,t,p)=>{
      const bitis=p.dal==='2', x=bitis?0.70:0.29, gen=S.w-40;
      const pencere=p.dal==='0'?0.23:0.08;
      return orta(S,26,'Hava yolu basıncı · şematik') +
        S.kutu(20+(x-pencere)*gen,47,pencere*gen,104,{renk:'line',dolgu:'basic-soft',r:2}) +
        yol(S,[ [0,136],[0.29,136],[0.32,72],[0.70,72],[0.73,136],[1,136] ]) +
        S.ok([ [20+x*gen,165],[20+x*gen,bitis?82:143] ],{renk:'crit'}) +
        orta(S,190,'Ok: hasta sinyali · gölge: pencere');
    },metin:p=>YB05B_OKUMA.pencere[+p.dal]
  });

  VIZ.yb05b_kayip = el => SEKIL.sahne(el,{...alan,baslik:'Devrede kalan hacim',
    param:[{id:'c',ad:'Devre kompliyansı',min:3,max:5,adim:1,deger:3,birim:'mL/cmH₂O'}],
    ciz:(S,t,p)=>orta(S,36,'İnspirasyon basıncı 30 cmH₂O') +
      S.kutu(20,73,S.w-40,38,{r:3}) + S.kutu(20,73,(S.w-40)*p.c/5,38,{dolgu:'accent-soft',renk:'accent',r:3}) +
      orta(S,155,'Devrede kalan hacim · '+30*p.c+' mL'),
    metin:p=>`Devre ${p.c} mL/cmH₂O genişlediğinde 30 cmH₂O basınçta devrede kalan hacim 30 × ${p.c} = ${30*p.c} mL olur. [[K7 s. 2522]]`
  });

  VIZ.yb05b_basinc = el => SEKIL.sahne(el,{...alan,baslik:'Basınç çevrimi ve devre koşulları',
    secenek:secim('Devre koşulu',['Olağan çevrim','Büyük kaçak','Direnç artışı']),
    ciz:(S,t,p)=>{
      const izler=[
        [ [0,151],[0.12,145],[0.38,112],[0.66,74],[0.72,145],[1,151] ],
        [ [0,151],[0.12,145],[0.38,126],[0.66,119],[1,115] ],
        [ [0,151],[0.12,133],[0.29,74],[0.35,145],[1,151] ]
      ];
      return orta(S,37,'Ayarlı çevrim basıncı') + S.cizgi([ [20,74],[S.w-20,74] ],{kesik:true,renk:'muted'})
        + yol(S,izler[+p.dal]) + orta(S,184,'Hava yolu basıncı · zaman →');
    },metin:p=>YB05B_OKUMA.basinc[+p.dal]
  });

  VIZ.yb05b_kontrol = el => SEKIL.sahne(el,{...alan,baslik:'Kontrol değişkenini tanıma',
    secenek:secim('Tek solukta ayar',['Vᴛ ve akım','Basınç','Çabayla orantı','Hiçbiri']),
    ciz:(S,t,p)=>dal(S,['Vᴛ ve akım ayarlı','Başlangıç basıncı ayarlı','Basınç çaba ile orantılı','Önceki koşullar karşılanmıyor'][+p.dal],
      ['Hacim kontrolü','Basınç kontrolü','Basınç kontrolü','Zaman kontrolü'][+p.dal]),
    metin:p=>YB05B_OKUMA.kontrol[ [0,1,1,2][+p.dal] ]
  });

  VIZ.yb05b_dizi = el => SEKIL.sahne(el,{...alan,baslik:'Soluk dizisinin sınıflandırılması',
    secenek:secim('Soluk örüntüsü',['Yalnız spontan','Karma','Yalnız zorunlu']),
    ciz:(S,t,p)=>{
      const turler=['SSS','ZSZ','ZZZ'][+p.dal], w=(S.w-60)/3;
      return orta(S,36,'Ardışık soluklar') + Array.from(turler,(tur,i)=>S.kutu(20+i*(w+10),62,w,44,
        {yazi:tur==='S'?'Spontan':'Zorunlu',dolgu:tur==='S'?'basic-soft':'clin-soft'})).join('') +
        bag(S,112)+kutu(S,135,['CSV','IMV','CMV'][+p.dal],true);
    },metin:p=>YB05B_OKUMA.dizi[+p.dal]
  });

  VIZ.yb05b_imv = el => SEKIL.sahne(el,{...alan,baslik:'Zorunlu hız ve mekanik destek',
    secenek:secim('Zorunlu hız',['10–12 soluk/dk','1–2 soluk/dk','4 soluk/dk']),
    ciz:(S,t,p)=>dal(S,['10–12 zorunlu soluk/dk','1–2 zorunlu soluk/dk','4 zorunlu soluk/dk'][+p.dal],
      ['Ventilasyonun hemen tümü cihazdan','Ventilasyonun çoğu hastadan','Güçsüz hastada yedek yetersiz olabilir'][+p.dal]),
    metin:p=>YB05B_OKUMA.imv[+p.dal]
  });

  VIZ.yb05b_pc = el => SEKIL.sahne(el,{...alan,baslik:'Kompliyans azalmasının etkisi',
    secenek:secim('Kontrol değişkeni',['Basınç kontrolü','Hacim kontrolü']),
    ciz:(S,t,p)=>kutu(S,8,'Akciğer kompliyansı azalır') +bag(S,54)+kutu(S,72,p.dal==='0'?'İnspiratuvar basınç sabit':'Tidal hacim ve akım sabit') +
      bag(S,118)+kutu(S,136,p.dal==='0'?'Tidal hacim azalabilir':'İnspiratuvar basınç yükselebilir',true),
    metin:p=>YB05B_OKUMA.pc[+p.dal]
  });

  VIZ.yb05b_psv = el => SEKIL.sahne(el,{...alan,baslik:'Spontan ve zorunlu soluklarda hacim',
    secenek:secim('Soluk desteği',['Saf PSV','IMV + PSV']),
    ciz:(S,t,p)=>{
      let svg=orta(S,28,'Tidal hacim · şematik'), hacimler=p.dal==='0'?[50,76,59]:[76,48,76];
      hacimler.forEach((h,i)=>{
        const x=i/3, zorunlu=p.dal==='1' && i!==1;
        svg+=yol(S,[ [x,147],[x+0.03,147],[x+0.12,147-h],[x+0.15,147-h],[x+0.20,133],[x+0.27,146],[x+1/3,147] ],zorunlu?'clin':'basic') +
          S.t(20+(x+1/6)*(S.w-40),181,zorunlu?'Zorunlu':'Spontan',{a:'middle',c:'b'});
      });
      return svg;
    },metin:p=>p.dal==='0'?'Aynı destek basıncında spontan Vᴛ hastanın çabasına ve akciğer mekaniğine göre değişir. [[K7 s. 2530–2531]]':'Hacim sınırlı IMV örneğinde dıştaki zorunlu soluklar ayarlı Vᴛ ile verilir, ortadaki basınç destekli soluğun hacmi değişkendir. [[K7 s. 2531]]'
  });

  VIZ.yb05b_bitis = el => SEKIL.sahne(el,{...alan,baslik:'Basınç ve akım izlerinde çevrim',
    secenek:secim('Çevrim ölçütü',['Zaman çevrimi','Akım çevrimi']),
    ciz:(S,t,p)=>{
      const zaman=p.dal==='0', son=zaman?0.78:0.59, x=20+son*(S.w-40);
      const akim=zaman?[ [0,159],[0.1,159],[0.12,105],[0.38,144],[0.60,159],[1,159] ]:
        [ [0,159],[0.1,159],[0.12,105],[0.33,130],[son,145.5],[son,159],[1,159] ];
      return S.t(20,21,'Hava yolu basıncı') +
        yol(S,[ [0,76],[0.1,76],[0.12,46],[son,46],[son,76],[1,76] ]) +
        S.t(20,101,'İnspiratuvar akım') + yol(S,akim,'basic') +
        S.cizgi([ [x,33],[x,165] ],{renk:'muted',kesik:true}) +
        orta(S,193,zaman?'Geçiş ölçütü · ayarlı süre':'Geçiş ölçütü · tepe akımın %25’i');
    },metin:p=>p.dal==='0'?YB05B_OKUMA.bitis[0]:YB05B_OKUMA.bitis.slice(1).join(' ')
  });

  VIZ.yb05b_irv = el => SEKIL.sahne(el,{...alan,baslik:'Süre oranı ve salıverme',
    secenek:secim('Zamanlama',['I:E 1:3','I:E 1,5:1','APRV']),
    ciz:(S,t,p)=>{
      if(p.dal==='2'){
        const iz=Array.from({length:161},(_,i)=>{
          const x=i/160, yuksek=(x%0.5)<0.39;
          return [x,(yuksek?70:145)-5*Math.sin(x*65)];
        });
        return orta(S,30,'APRV · hava yolu basıncı · şematik') + yol(S,iz) + orta(S,185,'Yüksek düzey ve kısa salıverme');
      }
      const oran=p.dal==='0'?0.25:0.60, iz=[];
      for(let i=0;i<2;i++){
        const x=i/2, son=x+oran/2;
        iz.push([x,145],[x,72],[son,72],[son,145],[x+0.5,145]);
      }
      return orta(S,30,'İnspirasyon / ekspirasyon süresi · şematik') + yol(S,iz) +
        orta(S,185,p.dal==='0'?'1:3 · ekspirasyon daha uzun':'1,5:1 · inspirasyon daha uzun');
    },metin:p=>YB05B_OKUMA.irv[p.dal==='2'?1:0]
  });
})();
