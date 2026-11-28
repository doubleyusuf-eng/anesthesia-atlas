(function () {
  'use strict';
  const { VIZ, SEKIL } = window;
  const okuma = KL02B_OKUMA;
  const boyut = {vb:[500,220], vbDar:[340,220]};
  const secenek = (ad, liste) => ({id:'kip', ad, liste:liste.map((ad,i)=>({ad,d:String(i)}))});
  const kutu = (S,x,y,w,h,yazi,renk='clin') => S.kutu(x,y,w,h,{yazi,renk,dolgu:renk+'-soft'});
  const ok = (S,x,y,y2) => S.ok([[x,y],[x,y2]],{renk:'clin',w:2.5});

  function resim(el,id,baslik,boy,kirp,parcalar,giris) {
    return SEKIL.cizim(el,{baslik,giris,gorunumler:[{ad:baslik,resim:'img/klinik/02b-'+id+'.webp',
      en:1024,boy,kirp,noktalar:parcalar.map(([x,y,ad],i)=>({x,y,ad,metin:okuma[id][i]}))}]});
  }
  VIZ.kl02b_lma = el => resim(el,'lma','Klasik laringeal maske',683,[0,141,1024,389],[
    [950,228,'Devre bağlantısı'],[163,238,'Eliptik kaf'],[389,383,'Pilot hat'],[496,331,'Hava yolu tüpü']
  ],'Gaz yolunu ve kafı şişiren ayrı hattı bulun. [[K7 s. 580–581]]');
  VIZ.kl02b_bleyd = el => resim(el,'bleyd','Macintosh ve Miller',683,[15,35,994,610],[
    [480,104,'Macintosh'],[480,511,'Miller']
  ],'İki bleydin sap bağlantısından uca doğru profilini karşılaştırın. [[K7 s. 590]]');
  VIZ.kl02b_ett = el => resim(el,'ett','Murphy endotrakeal tüpü',342,null,[
    [478,65,'Valf'],[389,73,'Pilot balon'],[537,231,'Şişirme hattı'],[809,206,'Trakeal kaf'],
    [923,167,'Murphy gözü'],[988,166,'Eğimli uç']
  ],'Trakeaya açılan lümen ile kafı dolduran şişirme hattını ayrı ayrı izleyin. [[K7 s. 588–589]]');

  const yer = [
    ['Hazırlık','Kafı söndür','Düz ön kenar','Arka yüze kayganlaştırıcı'],
    ['Pozisyon','Anestezi derinliği','Boyun fleksiyonu','Baş ekstansiyonu'],
    ['Damak','Uç sert damakta','Üst dudağa bakan çizgi','Damağı izleyerek ilerle'],
    ['Direnç','Hafif pronasyon','İşaret parmağını çek','Dirençte dur'],
    ['Sabitleme','Boya uygun hacim','Kafı şişir','Tüpü sabitle'],
    ['Uyanma','Reflekslerin dönüşü','Komutla ağzını açma','Maskeyi çıkar']
  ];
  function akis(S,adlar) {
    const x=S.w/2, w=Math.min(S.w-30,340);
    return adlar.map((ad,i)=>kutu(S,x-w/2,10+i*72,w,46,ad,i===2?'ok':'clin')+
      (i<2?ok(S,x,58+i*72,79+i*72):'')).join('');
  }
  VIZ.kl02b_yerlestir = el => SEKIL.adim(el,{...boyut,baslik:'LMA yerleştirme sırası',oto:false,
    adimlar:yer.map(([ad,...zincir],i)=>({ad,metin:okuma.yerlestir[i],ciz:S=>akis(S,zincir)}))});

  // Seçilen yerleşimde her iki bağlantının işlevini aynı anda göster.
  VIZ.kl02b_combi = el => SEKIL.sahne(el,{...boyut,baslik:'Combitube lümen seçimi',
    secenek:secenek('Distal uç nerede?',['Özofagusta','Trakeada']),
    ciz(S,t,p) {
      const oz=p.kip==='0', w=(S.w-36)/2, l=10, r=S.w-w-10, y=133;
      const yol=(x,etkin)=> S.ok([[x,61],[x,y-5]],{renk:etkin?'ok':'muted',kesik:!etkin,w:etkin?4:2});
      return kutu(S,l,9,w,50,['Mavi tüp','Yan delikler'],'basic')+kutu(S,r,9,w,50,['Saydam tüp','Açık uç'])+
        yol(l+w/2,oz)+(oz?yol(r+w/2,false):yol(r+w/2,true))+
        kutu(S,l,y,w,59,oz?['Glottise gaz','Ventilasyon']:['Ventilasyon','yolu seçilmez'],oz?'ok':'warn')+
        kutu(S,r,y,w,59,oz?['Mide','dekompresyonu']:['Trakeaya gaz','Ventilasyon'],oz?'clin':'ok');
    },metin:p=>okuma.combi[+p.kip]});

  function secimliAkis(el,id,baslik,soru,secimler,dallar) {
    return SEKIL.sahne(el,{...boyut,baslik,secenek:secenek(soru,secimler),
      ciz:(S,t,p)=>akis(S,dallar[+p.kip]),metin:p=>okuma[id][+p.kip]});
  }
  VIZ.kl02b_secim = el => secimliAkis(el,'secim','LMA seçiminde klinik öncelik','Sorunu seçin',
    ['Kurtarma','Yüzde kaçak','Aspirasyon','Yüksek basınç'],[
      ['Maske ve entübasyon başarısız','LMA ile ventilasyon','Entübasyona geçiş yolu'],
      ['Sakallı yüz','Larinks çevresinde sızdırmazlık','Eller serbest ventilasyon'],
      ['Gastrik regürjitasyon riski','Drenaj kanalı mideyi boşaltabilir','Aspirasyon riski sürer'],
      ['Düşük kompliyans','Gereken tepe basıncı >30 cmH₂O','Göreceli kontrendikasyon']
    ]);
  VIZ.kl02b_olcu = el => secimliAkis(el,'olcu','Yaşa göre oral tüp ölçüleri','Tablo satırını seçin',
    ['Miadında bebek','Çocuk','Erişkin kadın','Erişkin erkek'],[
      ['Miadında bebek','İç çap 3,5 mm','Kesim uzunluğu 12 cm'],
      ['Çocuk · yaş (yıl)','İç çap (mm) = 4 + yaş/4','Kesim (cm) = 12 + yaş/2'],
      ['Erişkin kadın','İç çap 7,0–7,5 mm','Kesim uzunluğu 24 cm'],
      ['Erişkin erkek','İç çap 7,5–9,0 mm','Kesim uzunluğu 24 cm']
    ]);
  VIZ.kl02b_kaf = el => secimliAkis(el,'kaf','ETT kaflarının özellikleri','Kafı seçin',
    ['Düşük hacim','Yüksek hacim'],[
      ['Düşük hacim · yüksek basınç','Mukozada iskemi riski','Uzun kullanımda dezavantaj'],
      ['Yüksek hacim · düşük basınç','Daha geniş temas alanı','Boğaz ağrısı artabilir']
    ]);
  VIZ.kl02b_video = el => secimliAkis(el,'video','Görüntüden tüp geçişine','Cihazı seçin',
    ['Storz DCI','McGrath','GlideScope','Airtraq','Video stile'],[
      ['Macintosh veya Miller','Direkt ya da video görüş','Eğitici ile ortak görüntü'],
      ['Ayrılabilen bleyd','Orta hattan giriş','Larinkse uzaktan bakış'],
      ['60° açılı bleyd','Orta hattan video görüntüsü','Bleyd eğrisine uygun stile'],
      ['Lens ve ayna','Orta hattan optik görüntü','Kanal içinde ETT'],
      ['Stile üzerinde ışık ve video','Stileyi ilerlet','Glottisi tanı']
    ]);
  VIZ.kl02b_bronkoskop = el => SEKIL.sahne(el,{...boyut,baslik:'Bronkoskopta iletim yönleri',
    secenek:secenek('Yolu seçin',['Işık','Görüntü','Çalışma kanalı']),
    ciz(S,t,p) {
      const i=+p.kip, x=S.w/2;
      const kaynak=['Işık kaynağı','Uygulayıcıya görüntü','Aspirasyon / uygulama'][i];
      const hedef=['Distal aydınlatma','Distal görüntü','Hava yolu'][i];
      return kutu(S,x-131,6,262,39,kaynak)+
        S.ok([[x,i===1?81:47],[x,i===1?47:81]],{renk:'basic',cift:i===2})+
        kutu(S,x-131,83,262,42,['İnkoherent lif demeti','Koherent lif demeti','Çalışma kanalı'][i],'basic')+
        S.ok([[x,i===1?159:127],[x,i===1?127:159]],{renk:'basic',cift:i===2})+
        kutu(S,x-131,162,262,39,hedef);
    },metin:p=>okuma.bronkoskop[+p.kip]});
})();
