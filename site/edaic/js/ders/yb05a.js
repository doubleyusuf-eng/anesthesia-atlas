(() => {
  const VIZ = window.VIZ;
  const boyut = {vb:[560,165], vbDar:[320,165]};
  const orta = {a:'middle',c:'b'};
  const sec = (ad,adlar) => ({id:'secim',ad,liste:adlar.map((ad,i)=>({ad,d:String(i)}))});
  function baglanti(S,ust,alt) {
    const x = S.w/2;
    return S.kutu(x-133,12,266,45,{yazi:ust,renk:'basic',dolgu:'basic-soft'}) +
      S.ok([ [x,59],[x,92] ],{renk:'clin'}) +
      S.kutu(x-133,95,266,50,{yazi:alt,renk:'clin',dolgu:'clin-soft'});
  }
  VIZ.yb05a_hipoksi = el => SEKIL.sahne(el,{...boyut,baslik:'Hipoksinin sınıflandırılması',
    secenek:sec('Hipoksi türü',YB05A.hipoksi.map(row=>row[0])),
    ciz(S,t,p) {
      const [ad,basamak] = YB05A.hipoksi[p.secim];
      return baglanti(S,ad+' hipoksi',basamak);
    },metin:p=>YB05A.hipoksi[p.secim][2]
  });
  VIZ.yb05a_karar = el => SEKIL.sahne(el,{...boyut,baslik:'Hastanın gereksinimine göre cihaz seçimi',
    secenek:sec('Gereksinim',YB05A.karar.map(row=>row[0])),
    ciz:(S,t,p)=>baglanti(S,YB05A.karar[p.secim][1],YB05A.karar[p.secim][2]),metin:p=>YB05A.karar[p.secim][3]
  });
  VIZ.yb05a_bebek = el => SEKIL.sahne(el,{...boyut,baslik:'Kanül akımı ve hipofarengeal oksijen',
    secenek:sec('Kanül akımı',YB05A.bebek.map(row=>row[0]+' L/dk')),
    ciz(S,t,p) {
      const x = n=>42+n*(S.w-84)/3, y = row=>121-Number(row[1].replace(',','.'))*123;
      const idx = Number(p.secim);
      let c = S.t(S.w/2,18,'Ölçülen ortalama FiO₂',orta);
      YB05A.bebek.forEach((row,i)=>{
        const renk=i===idx?'clin':'line';
        c+=S.kutu(x(i)-16,y(row),32,121-y(row),{renk,dolgu:i===idx?'clin-soft':'paper',r:3})+
          S.t(x(i),y(row)-6,row[1],orta)+S.t(x(i),145,row[0],{a:'middle'});
      });
      return c+S.t(S.w/2,163,'Kanül akımı (L/dk)',{a:'middle'});
    },metin:p=>{
      const [akim,fio]=YB05A.bebek[p.secim];
      return `Bebekte ${akim} L/dk kanül akımında hipofarenksten ölçülen ortalama FiO₂ ${fio} bulunmuştur. [[K7 s. 2509]]`;
    }
  });
  function cihaz(el,ad,resim,boy,noktalar,giris) {
    return SEKIL.cizim(el,{baslik:ad,giris,gorunumler:[{ad,resim,en:1024,boy,
      noktalar:noktalar.map(([x,y,ad,metin])=>({x,y,ad,metin}))}]});
  }
  VIZ.yb05a_maske = el => cihaz(el,'Geri solumasız maske','img/yogun/05a-maske.webp',1536,YB05A.maske,'Torbayı, bağlantısını ve ekspirasyon kapağını bulun. [[K7 s. 2510]]');
  VIZ.yb05a_jet = el => cihaz(el,'Venturi maskesi','img/yogun/05a-venturi.webp',1536,YB05A.jet,'Oksijen girişinden hava sürükleme penceresine ilerleyin. [[K7 s. 2512]]');
  VIZ.yb05a_baslik = el => cihaz(el,'Yenidoğan başlığı','img/yogun/05a-baslik.webp',512,YB05A.baslik,'Gaz girişini ve boyun açıklığını bulun. [[K7 s. 2514–2515]]');
  VIZ.yb05a_akim = el => SEKIL.sahne(el,{...boyut,baslik:'Venturi maskesinde iki akım',
    secenek:sec('Ayardaki FiO₂',YB05A.venturi.map(row=>'FiO₂ '+row[0])),
    ciz(S,t,p) {
      const [,giris,toplam] = YB05A.venturi[p.secim];
      const w = (S.w-48)/97;
      function cubuk(y,ad,akim,renk) {
        return S.t(24,y,ad)+S.t(S.w-24,y,akim+' L/dk',{a:'end',c:'b'})+
          S.kutu(24,y+10,(S.w-48),18,{dolgu:'paper',r:2})+
          S.kutu(24,y+10,akim*w,18,{renk,dolgu:renk,r:2});
      }
      return cubuk(32,'Oksijen girişi',giris,'basic')+cubuk(108,'Toplam çıkış',toplam,'clin');
    },metin:p=>{
      const [fio,giris,toplam]=YB05A.venturi[p.secim];
      return `FiO₂ ${fio} ayarında en az ${giris} L/dk oksijen girişiyle toplam akım ${toplam} L/dk’dır. [[K7 s. 2512]]`;
    }
  });
  VIZ.yb05a_sis = el => SEKIL.sahne(el,{...boyut,baslik:'T-parçasında inspiratuvar akım yeterliliği',
    secenek:sec('Distal uçta sis',['Sis sürüyor','Sis kayboluyor']),
    ciz(S,t,p) {
      const x=S.w/2, yeter=p.secim==='0';
      return S.t(10,25,'Nebülizör')+S.t(S.w-10,25,'Distal uç',{a:'end'})+
        S.cizgi([ [18,60],[S.w-18,60] ],{renk:'line',w:20})+
        S.cizgi([ [x,60],[x,120] ],{renk:'line',w:20})+
        S.ok([ [20,60],[x,60],[x,120] ],{renk:'basic',w:3})+
        S.t(x,151,'Hastanın inspirasyonu',orta)+
        (yeter?S.ok([ [x+10,60],[S.w-12,60] ],{renk:'clin',kesik:true,w:3}):'')+
        S.t(S.w-10,92,yeter?'Sis var':'Sis yok',{a:'end'});
    },metin:p=>p.secim==='0'?'Fazla gaz ve görünür sis distal açıklıktan çıkar, inspirasyonda bu çıkışı gözleyin. [[K7 s. 2513–2514]]':
      'İnspirasyon sırasında distal sis kaybolursa cihazın akımı talebi karşılamıyordur. [[K7 s. 2514]]'
  });
  VIZ.yb05a_gaz = el => SEKIL.sahne(el,{...boyut,baslik:'Gaz tedavilerinin hedefleri',
    secenek:sec('Tedavi',YB05A.gaz.map(row=>row[0])),
    ciz:(S,t,p)=>baglanti(S,YB05A.gaz[p.secim][1],YB05A.gaz[p.secim][2]),metin:p=>YB05A.gaz[p.secim][3]
  });
  VIZ.yb05a_atel = el => SEKIL.adim(el,{...boyut,oto:false,baslik:'Absorpsiyon atelektazisinin gelişimi',
    adimlar:YB05A.atel.map(([ad,ust,alt,metin])=>({ad,metin,ciz:S=>baglanti(S,ust,alt)}))
  });
})();
