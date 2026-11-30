(function () {
  'use strict';
  const VIZ = window.VIZ;
  const rad = Math.PI / 180;
  const kritik = Math.asin(1 / 1.5) / rad;
  const derece = aci => aci.toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + '°';
  const secim = (ad, adlar) => ({ id: 'secili', ad, liste: adlar.map(ad => ({ d: ad, ad })) });
  const ortala = { a: 'middle', c: 'b' };

  // Kısa enine çizgiler eş fazdaki dalga cephelerini gösterir.
  function dalga(S, bas, son, aralik, faz, renk) {
    const dx = son[0] - bas[0], dy = son[1] - bas[1];
    const boy = Math.hypot(dx, dy), ux = dx / boy, uy = dy / boy;
    let svg = S.cizgi([bas, son], { renk, w: 11, soluk: true }) +
      S.ok([bas, son], { renk, w: 2.4 });
    for (let d = faz * aralik; d < boy; d += aralik) {
      if (d < 5 || d > boy - 5) continue;
      const x = bas[0] + d * ux, y = bas[1] + d * uy;
      svg += S.cizgi([ [x - 5 * uy, y + 5 * ux], [x + 5 * uy, y - 5 * ux] ], { renk, w: 2 });
    }
    return svg;
  }

  function isinlar(S, t, gelis, cikis, yansir, camdan) {
    const x = S.w / 2, y = 148, boy = 107;
    const nokta = (a, r) => [x + r * Math.sin(a * rad), y - r * Math.cos(a * rad)];
    const gelen = camdan ? 180 + gelis : -gelis;
    const giden = camdan && !yansir ? cikis : 180 - cikis;
    const merkez = [x, y], sag = S.w - 8;
    const yay = (a, b, r, renk) => S.cizgi(Array.from({ length: 25 }, (_, i) =>
      nokta(a + (b - a) * i / 24, r)), { renk, w: 2 });
    const faz = t * 0.9, girisAraligi = camdan ? 15 : 22.5;
    return S.cizgi([ [8,y], [sag,y], [sag,274], [8,274], [8,y] ],
      { dolgu:'basic-soft', renk:'basic', w:1 }) +
      S.t(16, 39, 'Hava · n ≈ 1', {c:'b'}) + S.t(16, 265, 'Cam · n ≈ 1,5', {c:'b'}) +
      S.cizgi([ [x,32], [x,261] ], { renk:'muted', kesik:true, w:1.5 }) +
      S.t(x, 22, 'Normal', {a:'middle', c:'m'}) +
      yay(camdan ? 180 : 0, gelen, 37, 'accent') +
      yay(camdan && !yansir ? 0 : 180, giden, 49, 'clin') +
      dalga(S, nokta(gelen,boy), merkez, girisAraligi, (faz + boy / girisAraligi) % 1, 'accent') +
      dalga(S, merkez, nokta(giden,boy), camdan && !yansir ? 22.5 : 15, faz % 1, 'clin');
  }
  VIZ.fk15a_snell = el => SEKIL.sahne(el, {
    baslik: 'Havadan cama geçen ışın', hareket: true, vb: [510, 287], vbDar: [346, 287],
    param: [{ id: 'aci', ad: 'Geliş açısı', min: 0, max: 89, adim: 1, deger: 30, birim: '°' }],
    ciz: (S, t, p) => isinlar(S, t, p.aci, Math.asin(Math.sin(p.aci * rad) / 1.5) / rad, false, false),
    metin: p => 'Geliş ' + derece(p.aci) + ' · Kırılma ' + derece(Math.asin(Math.sin(p.aci * rad) / 1.5) / rad) +
      ' (hava ≈ 1, cam ≈ 1,5). [[K6 s. 261–262]]'
  });

  const esikler = ['Kritik açının altında', 'Kritik açıda', 'Kritik açının üstünde'];
  function esikIsini(secili) {
    if (secili === esikler[1]) return { gelis: kritik, cikis: 90, yansir: false };
    if (secili === esikler[2]) {
      const gelis = (kritik + 90) / 2;
      return { gelis, cikis: gelis, yansir: true };
    }
    const gelis = kritik / 2;
    return { gelis, cikis: Math.asin(1.5 * Math.sin(gelis * rad)) / rad, yansir: false };
  }
  VIZ.fk15a_esik = el => SEKIL.sahne(el, {
    baslik: 'Camdan havaya geçişte kritik açı', hareket: true, vb: [510, 287], vbDar: [346, 287],
    secenek: secim('Geliş açısını seçin', esikler),
    ciz: (S, t, p) => {
      const a = esikIsini(p.secili);
      return isinlar(S, t, a.gelis, a.cikis, a.yansir, true);
    },
    metin: p => {
      const a = esikIsini(p.secili);
      const sonuc = a.yansir ? 'Işın bütünüyle cama geri yansır' :
        p.secili === esikler[1] ? 'Kırılan ışın yüzey boyunca gider (90°)' : 'Işın havaya ' + derece(a.cikis) + ' açıyla çıkar';
      return 'Geliş ' + derece(a.gelis) + ' · ' + sonuc + '. [[K6 s. 261–264]]';
    }
  });

  // Ters okumada çıkış açısı seçilir. Eğrinin son noktası kritik geliş açısıdır.
  VIZ.fk15a_egri = el => SEKIL.grafik(el, {
    baslik: 'Camdan havaya kırılmanın sınırı', vb: [530, 285], vbDar: [332, 260],
    x: { min: 0, max: kritik, ad: 'Camdaki geliş açısı (°)', adimlar: [0, 15, 30] },
    y: { min: 0, max: 90, ad: 'Havadaki kırılma açısı (°)', adimlar: [0, 45, 90] },
    param: [{ id: 'cikis', ad: 'Havadaki kırılma açısı', min: 0, max: 90, adim: 1, deger: 45, birim: '°' }],
    egriler: [{ f: x => Math.asin(Math.min(1, 1.5 * Math.sin(x * rad))) / rad }],
    noktalar: p => [{ x: Math.asin(Math.sin(p.cikis * rad) / 1.5) / rad, y: p.cikis }],
    ek: (S, p, X, Y) => {
      const x = X(Math.asin(Math.sin(p.cikis * rad) / 1.5) / rad), y = Y(p.cikis);
      return S.cizgi([ [X(0), y], [x,y], [x,Y(0)] ], { renk:'clin', w:1.3, kesik:true }) +
        S.t(X(kritik),Y(0)+20,derece(kritik).replace('°',''),{a:'end',c:'k'});
    },
    okuma: p => 'Havada ' + derece(p.cikis) + ' için camdaki geliş açısı ≈ ' +
      derece(Math.asin(Math.sin(p.cikis * rad) / 1.5) / rad) + '. [[K6 s. 261–264]]'
  });

  const katlar = ['Çekirdek', 'Cam kaplama', 'Birincil koruyucu'];
  const renkler = ['accent', 'basic', 'muted'];
  const katMetni = [
    'Işık, saydam silika çekirdekte çekirdek–kaplama sınırından art arda tam iç yansıma yaparak ilerler. [[K6 s. 264–265]]',
    'Kırılma indisi çekirdekten düşük cam kaplama, ışığın yansıdığı sınırı oluşturur. [[K6 s. 265]]',
    'En dıştaki plastik katman kırılgan cam kaplamayı korur. [[K6 s. 265]]'
  ];
  function yol(S, d, dolgu, renk, w = 1.5) {
    return '<path d="' + d + '" fill="' + S.renk(dolgu) + '" stroke="' + S.renk(renk) +
      '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function silindir(S, x, son, y, r, govde, kenar) {
    const rx = r * 0.34;
    return yol(S, 'M' + x + ' ' + (y-r) + 'H' + son + 'a' + rx + ' ' + r +
      ' 0 0 1 0 ' + (2*r) + 'H' + x + 'a' + rx + ' ' + r + ' 0 0 1 0 ' + (-2*r) + 'Z',
      govde, kenar) +
      '<ellipse cx="' + son + '" cy="' + y + '" rx="' + rx + '" ry="' + r +
      '" fill="' + S.renk(govde) + '" stroke="' + S.renk(kenar) + '"/>' +
      S.cizgi([ [x+5, y-r*0.64], [son-3, y-r*0.64] ], {renk:kenar, soluk:true});
  }

  VIZ.fk15a_lif = el => SEKIL.sahne(el, {
    baslik: 'Katmanları açılmış lif ve ışığın çekirdekteki yolu', hareket:true,
    vb:[560,284], vbDar:[352,284], secenek:secim('Katmanı seçin', katlar),
    ciz: (S,t,p) => {
      const w = S.w, i = katlar.indexOf(p.secili);
      const bitis = [w-30, w*0.68, w*0.39], yaricap = [13,25,37];
      const bas = [bitis[1],bitis[2],26];
      let svg = '';
      for (let k=2; k>=0; k--) {
        svg += silindir(S, bas[k], bitis[k], 84, yaricap[k],
          ['clin-soft','basic-soft','chip'][k], renkler[k]);
      }
      const x = (bas[i]+bitis[i])/2;
      svg += S.t(x,23,katlar[i],ortala) +
        S.cizgi([ [x,29], [x,84-yaricap[i]+3] ], {renk:renkler[i]}) +
        S.t(14,158,'Boyuna kesit', {c:'b'});
      for (let k=2; k>=0; k--) {
        const r = [15,25,33][k];
        svg += S.kutu(15,219-r,w-30,r*2,{r:0, dolgu:['clin-soft','basic-soft','chip'][k],renk:renkler[k],w:1});
      }
      const pts = [219,204,234,204,234,219].map((y,k) =>
        [15+(w-30)*[0,0.125,0.375,0.625,0.875,1][k],y]);
      return svg + S.ok(pts,{renk:'accent'}) + S.akis(pts,t,{renk:'accent',n:3,hiz:0.17,r:3.5});
    },
    metin:p => katMetni[katlar.indexOf(p.secili)]
  });

  const olcumler = ['Verici çıkışı','Tekrarlayıcı girişi','Tekrarlayıcı çıkışı'];
  VIZ.fk15a_iletim = el => SEKIL.sahne(el, {
    baslik:'Optik bağlantıda darbe şiddeti', vb:[560,273], vbDar:[352,273], hareket:true,
    secenek:secim('Sinyalin izlendiği yer', olcumler),
    ciz:(S,t,p) => {
      const w=S.w, orta=w/2, sol=44, sag=w-44, y=90;
      let svg = S.t(sol,33,'Verici',ortala) + S.t(orta,33,'Tekrarlayıcı',ortala) + S.t(sag,33,'Alıcı',ortala);
      // Elektrik izleri optik bağlantının iki ucunda sinyal biçimini gösterir.
      for (const x of [sol,sag]) {
        const iz = Array.from({length:49},(_,k)=>{
          const u=k/48;
          return [x-27+54*u,54-8*Math.sin(Math.PI*u)*Math.sin(5*Math.PI*u)];
        });
        svg += S.cizgi(iz,{renk:'accent',w:2}) +
          S.ok(x===sol ? [ [x,62],[x,75] ] : [ [x,75],[x,62] ],{renk:'muted',w:1});
      }
      // Metal bağlantı bilezikleri arasındaki iki optik segment.
      for (const [a,b] of [ [sol+13,orta-21], [orta+21,sag-13] ]) {
        svg += silindir(S,a,b,y,7,'basic-soft','basic');
        for (let k=0;k<4;k++) {
          const u=(t*0.22+k/4)%1, x=a+(b-a)*u;
          svg += '<g opacity="'+(1-0.77*u)+'">'+S.cizgi([ [x-2,y],[x+2,y] ],{renk:'clin',w:5})+'</g>';
        }
      }
      for (const [x,r] of [ [sol,13], [orta,21], [sag,13] ]) {
        svg += silindir(S,x-r,x+r,y,13,'chip','muted');
        for (const dx of [-r+3,r-4]) svg += S.cizgi([ [x+dx,y-11],[x+dx,y+11] ],{renk:'muted'});
      }
      const i=olcumler.indexOf(p.secili), x=[sol+20,orta-27,orta+27][i];
      svg += S.cizgi([ [x,99],[x,121],[orta,121],[orta,136] ],{renk:'clin',kesik:true,w:1.4}) +
        S.t(18,161,'Optik darbe şiddeti',{c:'b'}) +
        S.cizgi([ [22,176],[22,236],[w-18,236] ],{renk:'muted',w:1.2}) +
        S.t(w-18,259,'Zaman',{a:'end'});
      const iz=[ [23,235] ], yuk=i===1 ? 15 : 46;
      for (const [a,b] of [ [0.08,0.15],[0.25,0.32],[0.35,0.42],[0.63,0.7],[0.78,0.85] ]) {
        const x1=23+a*(w-45), x2=23+b*(w-45);
        iz.push([x1,235],[x1,235-yuk],[x2,235-yuk],[x2,235]);
      }
      iz.push([w-20,235]);
      return svg+S.cizgi(iz,{renk:'clin',w:2.6});
    },
    metin:p => ({
      'Verici çıkışı':'Verici, analog elektrik sinyalini sayısal kızılötesi lazer darbelerine çevirir. [[K6 s. 264]]',
      'Tekrarlayıcı girişi':'Lif boyunca ilerleyen darbelerin şiddeti azalır. [[K6 s. 264]]',
      'Tekrarlayıcı çıkışı':'Yaklaşık her 200 km’de bir tekrarlayıcı sinyali güçlendirir. [[K6 s. 264]] Alıcıdaki dedektör ışığı yeniden elektrik sinyaline çevirir. [[K6 s. 264]]'
    })[p.secili]
  });

  // Dairesel demette A desenini örnekle. Her çıkış ucuna tek bir giriş bağlanır.
  const uclar = [];
  const desen = ['00100','01010','10001','11111','10001','10001','10001'];
  for (let sat=-4; sat<=4; sat++) {
    for (let sut=-4; sut<=4; sut++) {
      if (sat*sat+sut*sut<=17) uclar.push({sut,sat,acik:desen[sat+3]?.[sut+2]==='1'});
    }
  }
  const izlenen = uclar.findIndex(u => u.sat===-3 && u.sut===0);
  VIZ.fk15a_demet = el => SEKIL.sahne(el, {
    baslik:'A desenini örnekleyen lifler ve iki uçtaki yerleşim', hareket:true,
    vb:[580,220], vbDar:[352,210], secenek:secim('Lif demeti',['Düzenli','Düzensiz']),
    ciz:(S,t,p) => {
      const w=S.w, r=S.dar?53:68, sol=r+9, sag=w-sol, y=110, adim=r/5;
      const cikis=i=>p.secili==='Düzenli'?i:(i*17+11)%uclar.length;
      let svg='';
      for(let k=-3;k<=3;k++){
        const h=k*r/5, hedef=p.secili==='Düzenli'?h:((k+6)%7-3)*r/5;
        svg+=yol(S,'M'+sol+' '+(y+h)+' C'+(w*0.43)+' '+(y+h+25)+' '+(w*0.57)+' '+(y+hedef+25)+' '+sag+' '+(y+hedef),'none','basic',4);
      }
      const cizYuz=(x,son)=>{
        let yuz=S.daire(x,y,r,{dolgu:'chip',renk:'muted',w:3});
        uclar.forEach((u,i)=>{
          const yer=uclar[son?cikis(i):i];
          yuz+=S.daire(x+yer.sut*adim,y+yer.sat*adim,adim*0.43,{
            dolgu:i===izlenen?'clin':u.acik?'accent':'paper', renk:u.acik?'ink':'line',w:0.8});
        });
        return yuz;
      };
      const a=uclar[izlenen], b=uclar[cikis(izlenen)];
      const start=[sol+a.sut*adim,y+a.sat*adim], end=[sag+b.sut*adim,y+b.sat*adim];
      const pts=Array.from({length:33},(_,k)=>{
        const u=k/32;
        return [S.lerp(sol+Math.sqrt(r*r-(start[1]-y)**2)-1,sag-Math.sqrt(r*r-(end[1]-y)**2)+1,u),S.lerp(start[1],end[1],u)+14*Math.sin(Math.PI*u)];
      });
      return svg+S.cizgi(pts,{renk:'clin',w:3})+S.akis(pts,t,{renk:'clin',n:2,hiz:0.25,r:3})+
        cizYuz(sol,false)+cizYuz(sag,true)+
        S.t(sol,24,'Giriş yüzü',ortala)+S.t(sag,24,'Çıkış yüzü',ortala);
    },
    metin:p=>p.secili==='Düzenli'?'Her lif görüntünün bir öğesini taşır. [[K6 s. 266]] Uçların dizilişi korunduğunda A harfi çıkışta da okunur. [[K6 s. 266]]':
      'Aynı lifler ışık taşır, ancak çıkışta yerleri değiştiği için A harfi seçilemez. [[K6 s. 266]] Düzensiz demet aydınlatmada kullanılır. [[K6 s. 266]]'
  });

  VIZ.fk15a_transduser = el => SEKIL.cizim(el, {
    baslik: 'Kateter ucundaki basınç algılayıcısının boyuna kesiti',
    giris: 'Işığın yansıtıcı zarla buluştuğu ucu bulun. [[K6 s. 265–266]]',
    gorunumler: [{ ad: 'Boyuna kesit', resim: 'img/fizik/15a-transduser.webp', en: 1024, boy: 342, kirp: [180, 48, 840, 256], noktalar: [
      { x: 571, y: 177, ad: 'Optik lif demeti', metin: 'Lifler zarın üzerine ışık taşır ve yansıyan ışığı geri iletir. [[K6 s. 265–266]]' },
      { x: 960, y: 173, ad: 'Yansıtıcı metal zar', metin: 'Dış basınç zarı eğdiğinde geri dönen ışığın şiddeti değişir. [[K6 s. 265]]' }
    ] }]
  });
  VIZ.fk15a_bronkoskop = el => SEKIL.cizim(el, {
    baslik: 'Fiberoptik bronkoskop ve distal ucu',
    giris: 'Distal uçtaki yolları bulun, sonra genel görünümde görüntünün gözlemciye ulaştığı yeri seçin. [[K6 s. 266–267]]',
    gorunumler: [{ ad: 'Distal uç', resim: 'img/fizik/15a-bronkoskop.webp', en: 1024, boy: 683, kirp: [160, 38, 840, 630], noktalar: [
      { x: 378, y: 261, ad: 'Görüntü penceresi', metin: 'Görüntü düzenli demetin distal yüzüne odaklanır. [[K6 s. 266]]' },
      { x: 577, y: 273, ad: 'Aydınlatma penceresi', metin: 'Düzensiz lif demeti dış kaynaktan gelen ışığı hava yoluna taşır. [[K6 s. 266–267]]' },
      { x: 457, y: 472, ad: 'Aspirasyon kanalı', metin: 'Bu kanaldan mukus aspire edilebilir veya biyopsi forsepsi ilerletilebilir. [[K6 s. 267]]' },
      { x: 829, y: 138, ad: 'Dış kılıf', metin: 'Esnek, su geçirmez kılıf iç bileşenleri vücut sıvılarından korur. [[K6 s. 267]]' }
    ] }, { ad: 'Genel görünüm', resim: 'img/fizik/15a-govde.webp', en: 1024, boy: 683, noktalar: [
      { x: 43, y: 46, ad: 'Oküler', metin: 'Görüntü okülerden izlenebilir. [[K6 s. 267]]' },
      { x: 82, y: 234, ad: 'Kontrol tekerleği', metin: 'Tekerlek çevrilince gövde içindeki ince teller distal uçtaki esnek bölümün yönünü değiştirir. [[K6 s. 267]]' },
      { x: 747, y: 107, ad: 'Işık kılavuzu', metin: 'Dış kaynaktan gelen ışık görüş alanına iletilir. [[K6 s. 266]]' },
      { x: 555, y: 630, ad: 'Gövde', metin: 'Gövde, görüntü demeti, ışık kılavuzu ve yardımcı tüpleri bir arada tutar. [[K6 s. 266]]' },
      { x: 995, y: 543, ad: 'Yönlendirilebilir uç', metin: 'Ucu bükmek, bronş ağacında seçilen dalın izlenmesini sağlar. [[K6 s. 267]]' }
    ] }]
  });
})();
