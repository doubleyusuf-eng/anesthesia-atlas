(() => {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = {vb:[560,206], vbDar:[324,206]};
  const nokta = (x,y,ad,metin) => ({x,y,ad,metin});
  function resim(el, ad, dosya, boy, giris, noktalar) {
    return SEKIL.cizim(el,{baslik:ad,giris,gorunumler:[{ad,resim:dosya,en:1024,boy,noktalar}]});
  }
  function akis(S, etiketler) {
    const en = Math.min(S.w-28,360), x = (S.w-en)/2;
    return etiketler.map((yazi,i) => {
      const y = 7+i*69;
      const satirlar = [''];
      for (const kelime of yazi.split(' ')) {
        const son = satirlar.length-1;
        const aday = (satirlar[son]+' '+kelime).trim();
        if (S.dar && aday.length > 29) satirlar.push(kelime);
        else satirlar[son] = aday;
      }
      const ok = i ? S.ok([ [S.w/2,y-20],[S.w/2,y-3] ],{renk:'muted'}) : '';
      return ok+S.kutu(x,y,en,47,{yazi:satirlar,dolgu:i===2?'clin-soft':'paper',renk:i===2?'clin':'line'});
    }).join('');
  }
  function karar(el,baslik,secimler) {
    return SEKIL.sahne(el,{...boyut,baslik,
      secenek:{id:'dal',ad:baslik,liste:secimler.map(([ad],i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>akis(S,secimler[p.dal][1]),metin:p=>secimler[p.dal][2]});
  }
  VIZ.rs02b_ped = el => resim(el,'Önden elektrot yerleşimi','img/resus/02b-ped.webp',936,'Sağ klavikulayı ve sol koltuk altını referans alarak iki pedi bulun. [[K7 s. 2394]]',[
    nokta(434,235,'Sağ üst ped','Ped sağ üst sternal kenarın yanında, klavikulanın hemen altında durur. [[K7 s. 2394]]'),
    nokta(768,444,'Sol yan ped','Ped sol meme başının lateralindedir, üst kenarı koltuk altının birkaç inç aşağısına gelir. [[K7 s. 2394]]')
  ]);
  const e7 = d => Math.max(0,100-7*d), e10 = d => Math.max(0,100-10*d);
  VIZ.rs02b_zaman = el => SEKIL.grafik(el,{baslik:'Şok gecikmesi ve başarı şansı',vb:[560,245],vbDar:[324,240],
    x:{min:0,max:15,ad:'Şoka kadar geçen süre (dk)',adimlar:[0,5,10,15]},
    y:{min:0,max:100,ad:'Başarı şansı (%, şematik)',adimlar:[0,50,100]},
    param:[{id:'dk',ad:'Gecikme',min:0,max:15,adim:1,deger:5,birim:'dk'}],
    egriler:[{f:e7,ad:'%7/dk'},{f:e10,ad:'%10/dk',kesik:true}],noktalar:p=>[{x:p.dk,y:e7(p.dk)},{x:p.dk,y:e10(p.dk)}],
    dikey:p=>[{x:p.dk}],okuma:p=>`Seçilen gecikme: ${p.dk} dakika. Dakikada %7–10 düşüşle kalan şans yaklaşık %${e10(p.dk)}–${e7(p.dk)}; doğrular şematiktir. [[K7 s. 2392–2393]]`
  });
  VIZ.rs02b_enerji = el => karar(el,'Ritim ve başlangıç enerjisi',[
    ['AF',['Atriyal fibrilasyon','QRS ile senkronize','120–200 J'],'AF kardiyoversiyonunda 120–200 J ile başlanabilir, gerekirse artırılır. [[K7 s. 2394]] [[K7 s. 2397]]'],
    ['Flutter / PSVT',['Flutter veya PSVT','QRS ile senkronize','50–100 J'],'Atriyal flutter veya paroksismal supraventriküler taşikardide başlangıçta 50–100 J sıklıkla yeterlidir. [[K7 s. 2394]] [[K7 s. 2397]]'],
    ['Monomorfik VT',['Nabızlı, stabil monomorfik VT','Kardiyoversiyon gerekiyorsa senkronize','100 J'],'Monomorfik VT başlangıçta 100 J şoka iyi yanıt verir. [[K7 s. 2394]]'],
    ['VF / polimorfik VT',['VF veya polimorfik VT','Senkronize etmeden şok','Bifazik 120–200 J'],'Polimorfik VT’de VF gibi senkronize olmayan şok verilir, ilk enerji bifazik dalga biçimine bağlıdır. [[K7 s. 2394]] [[K7 s. 2397]]']
  ]);
  VIZ.rs02b_dongu = el => karar(el,'Ritim kontrolünde hangi dal açılır?',[
    ['VF / nabızsız VT',['İlk şok','Hemen KPR · 2 dk + IV/IO','Ritmi yeniden değerlendir'],'VF ve nabızsız VT aynı şoklanabilir ritim dalına girer. [[K7 s. 2401–2402]]'],
    ['İkinci şok',['VF / nabızsız VT sürüyor','Şok → KPR · 2 dk','Adrenalin + hava yolunu değerlendir'],'Adrenalin 1 mg IV/IO, 3–5 dakikada bir verilir, ileri hava yolu ve kapnografi düşünülür. [[K7 s. 2401–2402]]'],
    ['Üçüncü şok',['VF / nabızsız VT sürüyor','Şok → KPR · 2 dk','Antiaritmik + düzeltilebilir nedenler'],'Amiodaron 300 mg IV/IO, ikinci doz 150 mg’dır, enfarktüs şüphesinde ek doz tutulur. [[K7 s. 2402]] Alternatif lidokain 1–1,5 mg/kg IV/IO, ikinci doz 0,5–0,75 mg/kg’dır. [[K7 s. 2402]] Ritim sürüyorsa şok ve KPR döngüsüne dönülür. [[K7 s. 2401]]'],
    ['Asistoli / NEA',['Asistoli / nabızsız elektriksel aktivite','KPR · 2 dk + IV/IO + adrenalin','Ritmi ve geri döndürülebilir nedeni ara'],'Şok vermeden KPR’ye devam edin, 3–5 dakikada bir adrenalin uygulayın, ileri hava yolu ve kapnografiyi düşünün. [[K7 s. 2401]] İki dakikalık döngülerde ritim şoklanabilir olursa şok dalına geçin. [[K7 s. 2401]]'],
    ['Dolaşım kontrolü',['Şoklanabilir ritim kayboldu','Nabız ve dolaşım bulgularını ara','ROSC varsa arrest sonrası bakım'],'ROSC yoksa şoklanamaz ritim dalında KPR ve düzeltilebilir nedenlerin tedavisi sürer. [[K7 s. 2401]]']
  ]);
  VIZ.rs02b_tibia = el => resim(el,'Proksimal tibia kesiti','img/resus/02b-tibia.webp',1121,'Giriş noktasından ilik boşluğuna ilerlerken iğnenin büyüme plağından uzaklaşmasını izleyin. [[K7 s. 2398–2399]]',[
    nokta(495,398,'Epifiz plağı','Büyüme plağını zedeleme riskini azaltmak için iğne plaktan uzağa yönlendirilir. [[K7 s. 2398–2399]]'),
    nokta(284,455,'Tibial tüberozite','Giriş için tibial tüberozitenin 2–3 cm distali seçilir. [[K7 s. 2398]]'),
    nokta(331,610,'Kortikal giriş','Kitap tibiaya giriş açısını 45° olarak verir. [[K7 s. 2398]]'),
    nokta(530,810,'Medüller uç','İlik aspirasyonu ve sıvının rahat ilerlemesi doğru yerleşimi destekler. [[K7 s. 2398]]')
  ]);
  VIZ.rs02b_amiodaron = el => karar(el,'Amiodaron uygulaması',[
    ['Erişkin · nabızsız',['Şoka dirençli VF / nabızsız VT','300 mg hızlı IV/IO','İkinci doz: 150 mg'],'İlk doz 20–30 mL salin veya dekstrozlu suda hazırlanır, şemada enfarktüs şüphesinde ek dozdan kaçınılır. [[K7 s. 2396]] [[K7 s. 2402]]'],
    ['Erişkin · perfüzyonlu',['Perfüzyonlu taşikardi','10 dakikada 150 mg','6 saat 1 mg/dk → 0,5 mg/dk'],'Gerektiğinde ek 150 mg infüzyonlarla toplam 2 g’a çıkılabilir. [[K7 s. 2396]]'],
    ['Çocuk · nabızsız',['Çocukta nabızsız VT/VF','Amiodaron','5 mg/kg'],'Tabloda nabızsız VT/VF için çocuk dozu 5 mg/kg’dır. [[K7 s. 2396]]'],
    ['Çocuk · perfüzyonlu',['Çocukta perfüzyonlu taşikardi','5 mg/kg IV/IO yükleme','En çok 15 mg/kg/gün'],'Perfüzyonlu taşikardide yükleme ve günlük üst sınır ayrı değerlendirilir. [[K7 s. 2396]]']
  ]);
  VIZ.rs02b_destek = el => karar(el,'Özgül endikasyon ve tedavi',[
    ['Kalsiyum',['Belgelenmiş elektrolit bozukluğu','veya kalsiyum kanal blokeri doz aşımı','%10 CaCl₂ · 2–4 mg/kg'],'Belgelenmiş hipokalsemi, hiperkalemi, hipermagnezemi veya kalsiyum kanal blokeri aşırı dozunda %10 kalsiyum klorür 2–4 mg/kg, 10 dakikada bir verilebilir. [[K7 s. 2403]]'],
    ['Bikarbonat',['Önceden metabolik asidoz / hiperkalemi','veya trisiklik / barbitürat doz aşımı','NaHCO₃ · 0,5–1 mEq/kg'],'Kılavuzda rutin önerilmeyen bikarbonat yalnız seçilmiş durumlarda 0,5–1 mEq/kg düşünülebilir. [[K7 s. 2403]]'],
    ['Hacim',['Kan kaybı, ketoasidoz veya yanık','İntravasküler hacim azalmışsa','Kolloid veya dengeli tuz çözeltisi'],'Akut kan kaybı, diyabetik ketoasidoz ve termal yanıkta intravasküler hacim eksikliği IV sıvı endikasyonudur. [[K7 s. 2404]]']
  ]);
  VIZ.rs02b_gebelik = el => SEKIL.adim(el,{...boyut,baslik:'Gebede arrestten doğum kararına',oto:false,adimlar:[
    {ad:'Arrest',metin:'Kaliteli KPR ile birlikte uterusu sola kaydırarak aortokaval basıyı giderin. [[K7 s. 2405]]',ciz:S=>akis(S,['Maternal arrest','KPR ve hava yolu','Uterusu sola kaydır'])},
    {ad:'Ekibi çağır',metin:'Gebeliğin ikinci yarısındaki hastada arrest başlar başlamaz sezaryen için yerel ekibi ve kaynakları çağırın. [[K7 s. 2405]]',ciz:S=>akis(S,['Gebeliğin ikinci yarısı','KPR sürerken','Sezaryen ekibini hemen çağır'])},
    {ad:'Doğum kararı',metin:'Sola kaydırmaya karşın ROSC yoksa veya travma yaşamla bağdaşmıyorsa, uygun personel varsa arrestten itibaren 5 dakika içinde resüsitatif histerotomi denenmelidir. [[K7 s. 2405]]',ciz:S=>akis(S,['ROSC yok / yaşamla bağdaşmayan travma','Uygun personel varsa','5 dk içinde resüsitatif histerotomi'])}
  ]});
  VIZ.rs02b_pacing = el => resim(el,'Önden ve arkadan pacing pedleri','img/resus/02b-pacing.webp',512,'Negatif elektrodu önde, pozitif elektrodu sırtta bulun. [[K7 s. 2404]]',[
    nokta(317,185,'Ön · negatif elektrot','Öndeki negatif elektrot V₂ derivasyonunun konumuna yerleştirilir. [[K7 s. 2404]]'),
    nokta(705,252,'Arka · pozitif elektrot','Pozitif elektrot solda, skapulanın altında ve omurganın lateralinde yer alır. [[K7 s. 2404]]')
  ]);
})();
