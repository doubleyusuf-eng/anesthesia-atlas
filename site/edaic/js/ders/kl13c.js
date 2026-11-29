(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = { vb: [580, 206], vbDar: [330, 206] };
  const orta = { a: 'middle', c: 'b' };

  // Klinik bulgu seçilince yalnız o bulgunun neden ve sonucu çizilir.
  function karar(el, id, baslik, dallar) {
    return SEKIL.sahne(el, {
      ...boyut, baslik,
      secenek: { id: 'dal', ad: baslik, liste: dallar.map(([ad]) => ({ ad, d: ad })) },
      ciz(S, t, p) {
        const [, neden, sonuc] = dallar.find(([ad]) => ad === p.dal);
        const x = S.w / 2, w = Math.min(330, S.w - 28);
        return S.kutu(x-w/2, 9, w, 68, { yazi: neden, renk: 'basic', dolgu: 'basic-soft' }) +
          S.ok([[x, 79], [x, 117]], { renk: 'clin', w: 3 }) +
          S.kutu(x-w/2, 121, w, 72, { yazi: sonuc, renk: 'clin', dolgu: 'clin-soft' });
      },
      metin: p => KL13C_OKUMA[id][dallar.findIndex(([ad]) => ad === p.dal)]
    });
  }
  VIZ.kl13c_denge = el => karar(el, 'denge', 'Rezeksiyonda klinik öncelik', [
    ['Konjesyon', ['Yüksek venöz basınç','Karaciğerde göllenme'], ['Cerrahi kanamayı sınırlamak için','düşük venöz basınç']],
    ['Perfüzyon', ['Hacim yeterli mi?','SVB tek başına yetersiz'], ['Akım veya dalga biçimini izle','Sıvı tedavisini yönlendir']],
    ['Fibrinoliz', ['Viskoelastik incelemede','fibrinoliz'], ['Antifibrinolitik tedaviyi','değerlendir']]
  ]);

  VIZ.kl13c_meld = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'MELD ve üç aylık mortalite',
    secenek: { id: 'skor', ad: 'Kitaptan bir skor seçin', liste: [{ ad:'MELD 20', d:'20' }, { ad:'MELD 40', d:'40' }] },
    ciz(S, t, p) {
      const risk = p.skor === '20' ? 20 : 71;
      const genislik = S.w - 48;
      return S.t(S.w/2, 33, 'Nakilsiz üç aylık ölüm riski', orta) +
        S.kutu(24, 69, genislik, 36, { dolgu:'paper', renk:'line' }) +
        S.kutu(24, 69, genislik*risk/100, 36, { dolgu:'clin', renk:'clin' }) +
        S.t(S.w/2, 151, 'MELD '+p.skor+' → %'+risk, orta);
    },
    metin: p => KL13C_OKUMA.meld[p.skor === '20' ? 0 : 1]
  });

  function resim(el, id, baslik, dosya, boy, noktalar) {
    return SEKIL.cizim(el, { baslik, giris: KL13C_OKUMA[id][0],
      gorunumler: [{ ad: baslik, resim: dosya, en: 1024, boy,
        noktalar: noktalar.map(([x,y,ad], i) => ({ x,y,ad,metin: KL13C_OKUMA[id][i+1] })) }]
    });
  }
  VIZ.kl13c_erisim = el => resim(el, 'erisim', 'Antekübital venöz erişim', 'img/klinik/13c-antekubital.webp', 342, [
    [397,200,'Dirsek önü'], [351,193,'Geniş kateter bağlantısı'], [512,237,'İnfüzyon hattı']
  ]);
  VIZ.kl13c_adaylik = el => karar(el, 'adaylik', 'Aday seçimi', [
    ['Biliyer atrezi', 'Çocukta biliyer atrezi', 'Pediatrik endikasyon'],
    ['Karaciğer tümörü', 'Primer hepatoselüler malignite', 'Erişkinde olası endikasyon'],
    ['Kalp hastalığı', 'Ağır kardiyomiyopati', 'Göreceli kontrendikasyon'],
    ['Enfeksiyon', 'Aktif sepsis', 'Mutlak kontrendikasyon']
  ]);
  VIZ.kl13c_metabolizma = el => karar(el, 'metabolizma', 'Metabolik değişiklikler', [
    ['Sitrat yükü', ['Anhepatik evre','İyonize kalsiyum düşer'], ['Kalsiyum klorürü','ölçülen düzeye göre ver']],
    ['Asit yükü', ['Anhepatik evre','Asidik metabolitler birikir'], ['Bikarbonat gereksinimini','arter kan gazıyla izle']],
    ['Potasyum yükü', ['Reperfüzyon','Greft sıvısı ve distal dokular'], ['Potasyum yükselir','Ritim bozulabilir']]
  ]);
  VIZ.kl13c_bas = el => resim(el, 'bas', 'Baş ve basınç referansı', 'img/klinik/13c-bas-duzeyi.webp', 577, [
    [252,412,'Yükseltilmiş yatak başı'], [344,238,'Dış kulak yolu'], [137,243,'Transdüserin sıfır düzeyi']
  ]);
  VIZ.kl13c_hilus = el => resim(el, 'hilus', 'Greft bağlantıları', 'img/klinik/13c-hilus.webp', 683, [
    [551,77,'Suprahepatik kava'], [555,581,'İnfrahepatik kava'], [518,390,'Portal ven'],
    [564,448,'Hepatik arter'], [478,416,'Koledok']
  ]);

  const evreler = [
    ['Diseksiyon', 'Büyük damar basısı veya kanama', 'Venöz dönüş azalabilir'],
    ['Anhepatik', 'Portal ven ve kava klempli', 'Az varis → düşük akım'],
    ['Neohepatik', 'Kava açık → portal ven açılıyor', 'Greftten sistemik dolaşıma geçiş']
  ];
  VIZ.kl13c_evre = el => SEKIL.adim(el, {
    ...boyut, baslik:'Naklin üç evresinde venöz dönüş', oto:false,
    adimlar: evreler.map(([ad, durum, sonuc], i) => ({
      ad, metin: KL13C_OKUMA.evre[i],
      ciz(S) {
        const x = S.w / 2;
        const yol = [[43, 91], [S.w-43, 91]];
        let c = S.t(x, 30, durum, orta);
        if (i === 1) {
          c += S.cizgi([[43,91],[x-16,91]], {renk:'basic', w:5}) +
            S.cizgi([[x+16,91],[S.w-43,91]],{renk:'muted',kesik:true}) +
            S.cizgi([[x-6,77],[x-6,105]],{renk:'crit',w:5}) +
            S.cizgi([[x+6,77],[x+6,105]],{renk:'crit',w:5});
        } else c += S.ok(yol, {renk:i === 0?'basic':'clin', w:i === 0?3:6, kesik:i === 0});
        return c + S.t(x, 157, sonuc, orta);
      }
    }))
  });
  VIZ.kl13c_donus = el => karar(el, 'donus', 'Reperfüzyonun sonuçları', [
    ['Ani hipotansiyon', ['Soğuk, asidotik,','potasyumdan zengin dönüş'], ['Sağ kalp işlev bozukluğu','Aritmi veya arrest']],
    ['Greft işlevsizliği', ['Endotel işlev bozukluğu','Yetersiz reperfüzyon'], ['İskemi-reperfüzyon hasarı','Nadiren primer işlevsizlik']],
    ['Fibrinoliz', ['Doku plazminojen aktivatörü ↑','Fibrinoliz inhibitörleri ↓'], ['Hiperfibrinolizi','viskoelastik testle ara']]
  ]);
  VIZ.kl13c_inceleme = el => karar(el, 'inceleme', 'Nakil sonrası değerlendirme', [
    ['Greft işlevi', 'Karaciğer nasıl çalışıyor?', ['PT, bilirubin, laktat','ve aminotransferazlar']],
    ['Damar açıklığı', 'Greft yeterince kanlanıyor mu?', ['Hepatik arterde akım','Tromboz için görüntüleme']],
    ['Böbrek hasarı', 'Böbrek işlevi neden bozuldu?', ['Hipotansiyon ve kava klempi','İlaçların böbrek etkileri']],
    ['Nörolojik değişim', 'Yeni nörolojik bulgu', ['Kanama ve ensefalopati','Sodyum ve ilaç toksisitesi']]
  ]);
  VIZ.kl13c_izlem = el => karar(el, 'izlem', 'Ameliyat sonrası karar', [
    ['Alıcının hava yolu', ['Rahat, iş birliğine açık,','stabil ve kanamasız alıcı'], ['Erken ekstübasyonu','değerlendir']],
    ['Greft dolaşımı', ['Greftin işlevini izle'], ['Hepatik arter açıklığı','ve akımını kontrol et']],
    ['Verici analjezisi', ['TAP ve rektus kılıf bloğu','ile kesi analjezisi'], ['Rahat vericide ameliyat','sonunda ekstübasyon']]
  ]);
})();
