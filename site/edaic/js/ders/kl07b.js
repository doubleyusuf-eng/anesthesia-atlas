(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = { vb:[560,200], vbDar:[320,200] };
  const merkez = {a:'middle', c:'b'};
  function secimli(el, id, baslik, adlar, ciz) {
    return SEKIL.sahne(el, {...boyut, baslik,
      secenek:{id:'secim',ad:baslik,liste:adlar.map((ad,i)=>({d:String(i),ad}))},
      ciz:(S,t,p)=>ciz(S,Number(p.secim)),
      metin:p=>KL07B_OKUMA[id][Number(p.secim)]
    });
  }
  function akis(S, satirlar) {
    const x=S.w/2, en=Math.min(360,S.w-24);
    return satirlar.map((ad,i)=>{
      const y=6+i*66;
      const ok=i ? S.ok([[x,y-19],[x,y-3]],{renk:'muted'}) : '';
      const satirlar = [''];
      for (const kelime of ad.split(' ')) {
        const son = satirlar.length-1;
        if (S.dar && (satirlar[son]+' '+kelime).trim().length>28) satirlar.push(kelime);
        else satirlar[son]=(satirlar[son]+' '+kelime).trim();
      }
      return ok+S.kutu(x-en/2,y,en,46,{yazi:satirlar,dolgu:i===2?'clin-soft':'paper',renk:i===2?'clin':'line'});
    }).join('');
  }
  const basamaklar=[
    ['Akım azalır','Oksijen ve glukoz sunumu düşer','ATP depoları tükenir'],
    ['ATP’ye bağımlı taşıma aksar','Na⁺ birikir, Ca²⁺ taşınması aksar','Hücre içinde Ca²⁺ artar'],
    ['Glutamat → NMDA reseptörü','Hücreye Ca²⁺ girişi artar','Lipaz ve proteazlar etkinleşir'],
    ['İskemik doku yeniden kanlanır','Oksijen kaynaklı serbest radikaller','Ek doku hasarı gelişebilir']
  ];
  VIZ.kl07b_hucre = el=>SEKIL.adim(el,{...boyut,baslik:'İskemik hücrede hasarın ilerleyişi',oto:false,
    adimlar:['Enerji açığı','İyon dengesi','Glutamat','Reperfüzyon'].map((ad,i)=>({
      ad,metin:KL07B_OKUMA.hucre[i],ciz:S=>akis(S,basamaklar[i])
    }))
  });
  VIZ.kl07b_koruma = el=>secimli(el,'koruma','İskeminin dağılımı',['Fokal','Global'],(S,i)=>{
    const x=S.w/2;
    if (i) return akis(S,['Dolaşım arresti veya ağır hipoksi','Tüm beyin risk altında','Dolaşımı ve oksijen sunumunu düzelt']);
    return S.daire(x-58,93,70,{renk:'warn',dolgu:'warn-soft'})+
      S.daire(x-58,93,33,{renk:'crit',dolgu:'crit-soft'})+
      S.cizgi([[x-58,93],[x+16,76]],{renk:'crit'})+S.t(x+20,80,'Hasar odağı')+
      S.cizgi([[x-48,145],[x+16,133]],{renk:'warn'})+S.t(x+20,137,'Penumbra')+
      S.t(x,188,'Çevrede canlı kalabilen doku',merkez);
  });
  VIZ.kl07b_enerji = el=>secimli(el,'enerji','Metabolik gereksinim',['Hipotermi','Anestezik sessizlik'],(S,i)=>{
    const w=(S.w-36)/2;
    return S.t(S.w/2,32,'Enerji harcamasına etkisi',merkez)+
      S.kutu(12,56,w,94,{yazi:['Elektriksel etkinlik',i?'Sessiz':'Azalır ↓'],dolgu:'basic-soft',renk:'basic'})+
      S.kutu(24+w,56,w,94,{yazi:['Bazal gereksinim',i?'Sürer':'Azalır ↓'],dolgu:i?'paper':'basic-soft',renk:i?'line':'basic'});
  });
  VIZ.kl07b_eeg = el=>secimli(el,'eeg','Şematik EEG',['Aktivasyon','Depresyon','Patlama-baskılanma','Sessizlik'],(S,i)=>{
    const iz=[];
    for(let k=0;k<=500;k++) {
      const u=k/500;
      // Boyutsuz çizim koordinatları. Dalga boyu ve genlik klinik ölçüm değildir.
      const salinim=(n)=>Math.sin(u*n*Math.PI*2)+0.31*Math.sin(u*n*5*Math.PI);
      let a=0;
      if(i===0) a=8*salinim(24);
      if(i===1) a=31*salinim(5);
      if(i===2 && ((u>.08 && u<.25)||(u>.54 && u<.72))) a=26*salinim(32);
      iz.push([16+u*(S.w-32),93-a]);
    }
    return S.t(16,27,'EEG voltajı')+S.cizgi(iz,{renk:'clin',w:2.3})+
      S.ok([[16,152],[S.w-16,152]],{renk:'muted'})+S.t(S.w-17,177,'Zaman',{a:'end'});
  });
  VIZ.kl07b_yol = el=>secimli(el,'yol','Riskteki sinir yolu',['Somatosensoriyel','Motor','İşitsel','Görsel'],(S,i)=>akis(S,[
    ['Omurga, karotis veya aort cerrahisi','Somatosensoriyel yanıt','Arka kolonlar ve duyu korteksi'],
    ['Aort cerrahisi','Motor yanıt','Omuriliğin ön bölümü'],
    ['Arka çukur cerrahisi','Beyin sapı işitsel yanıtı','VIII. sinir ve pons üstü işitme yolları'],
    ['Büyük hipofiz tümörünün rezeksiyonu','Görsel yanıt','Optik sinir ve oksipital korteks']
  ][i]));
  VIZ.kl07b_klemp = el=>secimli(el,'klemp','Klemp sırasında iskemi izlemi',['Uyanık hasta','EEG','Serebral satürasyon'],(S,i)=>akis(S,[
    ['Uyanık hasta ile konuş','Karşı elde sıkma gücünü izle','Yeni fokal bulguyu tanı'],
    ['Genel anestezide karotis klempi','EEG’de belirgin iskemik değişiklik','Perfüzyon için şantı değerlendir'],
    ['Klemp öncesi satürasyonu kaydet','Başlangıca göre %10–20 düşüş','Şant gereksinimini değerlendir']
  ][i]));
  VIZ.kl07b_karotis = el=>SEKIL.cizim(el,{baslik:'İleri karotis darlığının uzunlamasına görünümü',
    giris:KL07B_OKUMA.karotis[0],gorunumler:[{ad:'Uzunlamasına kesit',resim:'img/klinik/07b-karotis.webp',
      en:1024,boy:342,noktalar:[
        {x:420,y:193,ad:'Darlığa yol açan plak',metin:KL07B_OKUMA.karotis[1]},
        {x:510,y:121,ad:'Kalan kanal',metin:KL07B_OKUMA.karotis[2]}
      ]}]});
  VIZ.kl07b_zaman = el=>secimli(el,'zaman','Güçsüzlüğün zamanlaması',['Derlenmede hemen','Birkaç saat sonra'],(S,i)=>akis(S,[
    ['Hemen fark edilen güçsüzlük','Önceki motor muayeneyle karşılaştır','Yeni ise embolik inmeyi düşün'],
    ['İleri darlıkta akım yeniden sağlanmış','Saatler sonra baş ağrısı ± hemiparezi','Hiperperfüzyon olasılığını değerlendir']
  ][i]));
})();
