(function () {
  'use strict';
  const VIZ = window.VIZ;
  const kutu = (S, y, yazi, dolgu) => S.kutu((S.w - 268) / 2, y, 268, 45, { yazi, dolgu, renk:'line' });
  // Seçilen klinik bulgu, değerlendirme ve izleyen eylem aynı hat üzerinde okunur.
  function karar(el, ad, baslik, soru, dallar) {
    const secenek = { id:'dal', ad:soru, liste:dallar.map(([etiket], i) => ({ad:etiket, d:String(i)})) };
    return SEKIL.sahne(el, {
      baslik, vb:[540,198], vbDar:[330,198], secenek,
      ciz(S, t, p) {
        const [, bulgu, karar, sonuc] = dallar[Number(p.dal)];
        const orta = S.w / 2;
        const ok = y => S.ok([ [orta,y], [orta,y+15] ], {renk:'muted'});
        return kutu(S,9,bulgu,'basic-soft') + ok(55) + kutu(S,72,karar,'accent-soft') +
          ok(118) + kutu(S,135,sonuc,'clin-soft');
      },
      metin:p => RS02A_OKUMA[ad][Number(p.dal)]
    });
  }

  VIZ.rs02a_ilk = el => karar(el, 'ilk', 'İlk değerlendirmede görev ve eylem','Kurtarıcı ve bulgu', [
    ['Tek tanık','Yanıtsız kişi','Yardım çağır','Göğüs basısına başla'],
    ['İki tanık','İkinci kurtarıcı hazır','Bası ve soluğu paylaş','Ağızdan maskeye soluk'],
    ['Sağlıkçı · nabız yok','Nabız kontrolü < 10 sn','Nabız saptanmadı','İlk soluktan önce bası'],
    ['Sağlıkçı · nabız var','Nabız yeterli','Etkili solunum var mı?','Apnede solunum desteği']
  ]);
  VIZ.rs02a_ritim = el => karar(el, 'ritim','Ritme göre bir sonraki döngü','Ritmi seçin', [
    ['VF / nabızsız VT','Şoklanabilir ritim','Bir şok → 2 dakika KPR','Ritmi yeniden değerlendir'],
    ['NEA / asistoli','Şoklanamayan ritim',['2 dakika KPR','Erken adrenalin'],'Ritmi yeniden değerlendir']
  ]);
  VIZ.rs02a_solunum = el => karar(el, 'solunum','Soluk denemesini yorumlama','Bulguyu seçin', [
    ['Agonal soluma','Hava yolu açıldı','Agonal soluk ≠ etkili solunum','Ventilasyonu destekle'],
    ['Göğüs kalkmıyor','İlk soluk iletilemedi','Konum · maske teması · engel',['Açıklığı ve soluğu','tekrar denetle']],
    ['Tüp yerleştirildi','İleri hava yolu','Kapnografi ile yeri doğrula','Göğsün kalkıp inmesini izle']
  ]);
  VIZ.rs02a_jet = el => karar(el, 'jet','Jet ventilasyonunda kaynaktan hastaya','Sistemi seçin', [
    ['Jet düzeni','Yüksek basınçlı oksijen','Regülatör · düşük kompliyans','Sabit kateter → trakea'],
    ['Halka devresi','Halka devresi ve balon','Yüksek kompliyans',['Dar kateterde','yetersiz ventilasyon']],
    ['Kateter yerinden çıktı','Jet basıncı → yer değiştirme','Kateter ucu cilt altında','Subkutan amfizem riski']
  ]);
  VIZ.rs02a_izlem = el => karar(el, 'izlem','Perfüzyon işaretlerinin yorumu','Monitördeki bulgu', [
    ['Düşük CO₂','Entübe · KPR > 20 dk',['Ekspirasyon sonu CO₂','< 10 mmHg'],'ROSC olasılığı azalır'],
    ['CO₂ yükselişi','Ekspirasyon sonu CO₂ artışı','Geçici mi, kalıcı mı?','Ani, kalıcı artış → ROSC lehine'],
    ['Arter basıncı','Gevşeme fazı','Diyastolik basınç > 20 mmHg','Yeterli bası lehine'],
    ['Venöz satürasyon','Juguler ven örneği','ScvO₂ < %30',['Bası ve ilaç desteğini','gözden geçir']]
  ]);

  VIZ.rs02a_pompa = el => SEKIL.adim(el, {
    baslik:'Bası ve gevşemede akım yönü', vb:[520,184], vbDar:[330,184], oto:false,
    adimlar:['Bası','Gevşeme','Uzayan KPR'].map((ad,i) => ({
      ad, metin:RS02A_OKUMA.pompa[i],
      ciz(S) {
        const yari = (S.w-32)/2;
        const gevse = i === 1;
        const dolgu = aktif => aktif ? 'accent-soft' : 'paper';
        const ust = S.kutu(16,10,yari,38,{yazi:'Bası · %50',dolgu:dolgu(!gevse)}) +
          S.kutu(16+yari,10,yari,38,{yazi:'Gevşeme · %50',dolgu:dolgu(gevse)});
        const x = S.w / 2;
        const yer = gevse ? 'Venöz kan' : (i === 0 ? 'Kalbin sıkışması' : 'Göğüs içi basınç artışı');
        return ust + S.t(x,85,yer,{a:'middle',c:'b'}) +
          S.ok([ [x,95],[x,125] ],{renk:gevse?'clin':'basic',w:4}) +
          kutu(S,130,gevse?'Göğse ve kalbe dönüş':'İleri kan akımı',gevse?'clin-soft':'basic-soft');
      }
    }))
  });

  function resim(el, ad, baslik, dosya, boy, giris, noktalar) {
    return SEKIL.cizim(el,{baslik,giris,gorunumler:[{
      ad:baslik,resim:dosya,en:1024,boy,
      noktalar:noktalar.map(([x,y,etiket],i)=>({x,y,ad:etiket,metin:RS02A_OKUMA[ad][i]}))
    }]});
  }
  VIZ.rs02a_cene = el => resim(el,'cene','Çeneyi öne itme','img/resus/02a-cene.webp',512,
    'Mandibula köşeleri öne kaldırılırken servikal yaralanma olasılığında boyun hiperekstansiyonundan kaçınılır. [[K7 s. 2383]]', [
      [640,368,'Mandibula köşesini kavrayan el'],[734,398,'Boynun konumu']
    ]);
  VIZ.rs02a_maske = el => resim(el,'maske','Balon ve yüz maskesi','img/resus/02a-maske.webp',512,
    'Hava yolu açık olduğu hâlde solunum yetersizse balon-maske ile ventilasyon desteklenir. [[K7 s. 2384]]', [
      [325,185,'Sıkılan balon'],[869,414,'Yüz maskesi']
    ]);
  VIZ.rs02a_boyun = el => resim(el,'boyun','Ön boyunda orta hat','img/resus/02a-boyun.webp',1121,
    'Krikotiroid membranın orta hattı kateterin trakeaya giriş yeridir. [[K7 s. 2385]]', [
      [512,591,'Krikotiroid membran'],[511,850,'Trakeanın ön yüzü']
    ]);
  VIZ.rs02a_basi = el => resim(el,'basi','Erişkinde göğüs basısı','img/resus/02a-basi.webp',683,
    'Her basıda üst gövdenin ağırlığı düz kollar üzerinden ellere aktarılır. [[K7 s. 2391]]', [
      [454,241,'Düz kol'],[542,489,'Sternum üzerindeki eller']
    ]);
})();
