(function () {
  'use strict';
  const VIZ = window.VIZ;
  const yuzey = {vb:[560,156], vbDar:[320,156]};
  function baglanti(S, ust, alt) {
    const x = S.w / 2, w = Math.min(S.w - 16, 360);
    return S.kutu(x-w/2,8,w,50,{yazi:S.esc(ust),dolgu:'basic-soft',renk:'basic'}) +
      S.ok([[x,59],[x,92]],{renk:'muted'}) +
      S.kutu(x-w/2,96,w,50,{yazi:S.esc(alt),dolgu:'clin-soft',renk:'clin'});
  }
  function karar(el, ad, baslik) {
    const dallar = KL08B_DALLAR[ad];
    return SEKIL.sahne(el,{...yuzey, baslik,
      secenek:{id:'dal',ad:baslik,liste:dallar.map(([ad],i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>baglanti(S,dallar[p.dal][1],dallar[p.dal][2]),
      metin:p=>dallar[p.dal][3]
    });
  }
  function resim(el,ad,baslik,dosya) {
    const {giris,noktalar} = KL08B_RESIM[ad];
    return SEKIL.cizim(el,{baslik,giris,gorunumler:[
      {ad:baslik,resim:dosya,en:1024,boy:936,noktalar}
    ]});
  }
  VIZ.kl08b_servikal = el => resim(el,'servikal','Nötr pozisyonda elle servikal stabilizasyon','img/klinik/08b-servikal.webp');
  VIZ.kl08b_anevrizma = el => resim(el,'anevrizma','Arter bifurkasyonunda sakküler anevrizma','img/klinik/08b-anevrizma.webp');
  VIZ.kl08b_havayolu = el => SEKIL.adim(el,{...yuzey,baslik:'Kafa travmasında hava yolu karar sırası',oto:false,
    adimlar:KL08B_DALLAR.havayolu.map(([ad,ust,alt,metin])=>({ad,metin,ciz:S=>baglanti(S,ust,alt)}))
  });
  VIZ.kl08b_basinc = el => karar(el,'basinc','Travmada basınç bulgusunu seçin');
  VIZ.kl08b_derlenme = el => karar(el,'derlenme','Travmada ameliyat sonu bulgusunu seçin');
  VIZ.kl08b_iskemi = el => karar(el,'iskemi','İzlem bulgusunu veya tedavi yanıtını seçin');
  VIZ.kl08b_girisim = el => karar(el,'girisim','Anevrizma girişiminin aşamasını seçin');
  VIZ.kl08b_avm = el => karar(el,'avm','AVM tedavisinin aşamasını seçin');
  VIZ.kl08b_inme = el => karar(el,'inme','Tromboliz ve damar açıklığına göre seçim');
  VIZ.kl08b_gks = el => SEKIL.sahne(el,{
    vb:[560,200],vbDar:[320,200],baslik:'Göz, sözel ve motor yanıttan Glasgow Koma Skoru',
    param:KL08B_GKS.map(([ad,yanit],i)=>({id:'k'+i,ad,min:1,max:yanit.length,adim:1,deger:yanit.length})),
    ciz(S,t,p) {
      const satirlar=KL08B_GKS.map(([ad,yanit],i)=>{
        const deger=p['k'+i], y=27+39*i;
        return S.t(8,y,ad.replace('En iyi ',''))+
          S.t(S.w-8,y,yanit[deger-1]+' · '+deger,{a:'end',c:'b'});
      });
      return satirlar.join('')+S.kutu(8,135,S.w-16,48,{yazi:'GKS = '+p.k0+' + '+p.k1+' + '+p.k2+' = '+(p.k0+p.k1+p.k2),dolgu:'basic-soft',renk:'basic'});
    },
    metin(p) {
      const toplam=p.k0+p.k1+p.k2;
      const sonuc='Üç muayene yanıtının toplamı '+toplam+' puandır. [[K7 s. 1124]] ';
      if (toplam<8) return sonuc+'Skor bu düzeyde kalırsa entübasyon gerekir. [[K7 s. 1126]]';
      if (toplam===8) return sonuc+'Kabulde GKS 8, yaklaşık %35 mortalite bildirilen gruptadır. [[K7 s. 1123]] Skora dayalı entübasyon ölçütü ise kalıcı olarak 8’in altında olmasıdır. [[K7 s. 1126]]';
      return sonuc+'Hava yolu kararında hipoventilasyon ve öğürme refleksinin kaybı ayrıca değerlendirilir. [[K7 s. 1126]]';
    }
  });
  VIZ.kl08b_olcek = el => {
    // Ölçek değiştiğinde yalnız o ölçekte tanımlı dereceleri sun.
    const alan=document.createElement('div'), dugmeler=document.createElement('div');
    dugmeler.className='kl08b-secim';
    dugmeler.setAttribute('role','group');
    dugmeler.setAttribute('aria-label','SAK ölçeği');
    el.replaceChildren(dugmeler,alan);
    let kapat;
    function sec(ad) {
      if (kapat) kapat();
      const sahne=document.createElement('div');
      alan.replaceChildren(sahne);
      for (const btn of dugmeler.children) btn.setAttribute('aria-pressed',String(btn.textContent===ad));
      const dereceler=KL08B_OLCEK[ad];
      const olcut={'Hunt–Hess':'Klinik muayene',WFNS:'GKS ve motor defisit',Fisher:'BT’de kan dağılımı'};
      kapat=SEKIL.sahne(sahne,{...yuzey,baslik:ad+' derecelendirmesi',
        secenek:{id:'satir',ad:'Derece',liste:dereceler.map(([d],i)=>({ad:d,d:String(i)}))},
        ciz:(S,t,p)=>baglanti(S,olcut[ad],ad+' · '+dereceler[p.satir][0]),
        metin:p=>dereceler[p.satir][1]
      });
    }
    for (const ad of Object.keys(KL08B_OLCEK)) {
      const btn=document.createElement('button');
      btn.type='button'; btn.textContent=ad; btn.className='btn ghost';
      btn.addEventListener('click',()=>sec(ad));
      dugmeler.append(btn);
    }
    sec('Hunt–Hess');
    return ()=>kapat();
  };
})();
