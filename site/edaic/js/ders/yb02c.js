(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortada = { a: 'middle', c: 'b' };
  const bicim = n => n.toLocaleString('tr-TR', { maximumFractionDigits: 1 });
  const secim = (id, ad, adlar) => ({
    id, ad, liste: adlar.map((ad, i) => ({ d: String(i), ad })),
  });

  function iyonYolu(S, t, x, bas, son, iyon, renk) {
    const yol = [ [x, bas], [x, son] ];
    return S.ok(yol, { renk, w: 3 }) + S.akis(yol, t, { renk, n: 2, hiz: .35 }) +
      S.t(x, bas < son ? bas - 9 : bas + 19, iyon, { ...ortada, renk });
  }

  VIZ.yb02c_etki = el => SEKIL.sahne(el, {
    baslik: 'Alkalozda hücre zarını geçen iyonlar', vb: [560, 244], vbDar: [360, 244], hareket: true,
    secenek: secim('iyon', 'İzlenen iyon', ['Birlikte', 'H⁺ çıkışı', 'K⁺ girişi']),
    ciz: (S, t, p) => {
      const w = S.w;
      let s = '<path d="M4 113 Q' + w/2 + ' 75 ' + (w-4) + ' 113 V232 H4Z" fill="var(--c-basic-soft)"/>';
      // Eğri çift katmanın hidrofilik başları dışa, kuyrukları birbirine bakar.
      for (let x = 10; x < w-6; x += 12) {
        const y = 91 + 18 * ((x-w/2)/(w/2)) ** 2;
        for (const yon of [1, -1]) {
          const bas = yon === 1 ? y : y + 32;
          s += S.cizgi([ [x-2,bas], [x-4,bas+7*yon], [x-1,bas+14*yon] ], { renk: 'basic', w: 1.5 }) +
            S.cizgi([ [x+2,bas], [x+4,bas+8*yon], [x+3,bas+14*yon] ], { renk:'basic', w:1.5 }) +
            S.daire(x,bas,4.4,{dolgu:'basic-soft',renk:'basic'});
        }
      }
      if (p.iyon !== '2') s += iyonYolu(S,t,w*.34,176,48,'H⁺','clin');
      if (p.iyon !== '1') s += iyonYolu(S,t,w*.66,52,179,'K⁺','accent');
      return s + S.t(10,23,'Hücre dışı', {c:'b'}) + S.t(10,219,'Hücre içi',{c:'b'});
    },
    metin: p => [
      'Alkalozda H⁺ hücreden çıkarken K⁺ hücreye girer. [[K7 s. 2233]]',
      'H⁺ hücre içinden hücre dışı sıvıya geçer. [[K7 s. 2233]]',
      'K⁺ hücre içine geçtiğinde plazma potasyumu düşebilir. [[K7 s. 2233]]',
    ][p.iyon],
  });

  VIZ.yb02c_klorur = el => SEKIL.sahne(el, {
    baslik: 'Tübül epitelinde net iyon taşınması', vb: [560,278], vbDar:[360,278], hareket:true,
    secenek: secim('tip','Metabolik alkaloz',['Hacim kaybı','Mineralokortikoid artışı']),
    ciz: (S,t,p) => {
      const w = S.w, sayi = S.dar ? 6 : 10, en = (w-8)/sayi;
      let s = '';
      for (let i=0; i<sayi; i++) {
        const x=4+i*en;
        s += '<g transform="translate('+x+' 81)"><path d="M0 8 Q'+en/2+' -4 '+en+' 8 L'+(en-2)+' 41 Q'+(en+2)+' 62 '+en+' 88 Q'+en/2+' 97 0 88 L2 57Z" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="1.5"/><ellipse cx="'+en*.26+'" cy="66" rx="7" ry="10" fill="var(--c-basic)" opacity=".48"/></g>';
      }
      const tasima = p.tip === '0' ?
        [ ['Na⁺',true], ['HCO₃⁻',true], ['H⁺',false], ['K⁺',false] ] :
        [ ['Na⁺',true], ['H⁺',false], ['K⁺',false] ];
      tasima.forEach(([ad,emilim],i) => {
        s += iyonYolu(S,t,w*(i+.5)/tasima.length,emilim?61:193,emilim?195:59,ad,emilim?'basic':'clin');
      });
      return s + S.t(8,23,'Tübül lümeni',{c:'b'}) + S.t(8,243,'İnterstisyum',{c:'b'}) +
        S.t(w-7,23,p.tip==='0'?'İdrar Cl⁻ <10 mEq/L':'İdrar Cl⁻ >20 mEq/L',{a:'end',c:'b',renk:'clin'});
    },
    metin: p => p.tip === '0'
      ? 'Hacim kaybında Na⁺ ve HCO₃⁻ geri emilimi, H⁺ ve K⁺ sekresyonu artar. İdrar klorürü tipik olarak düşüktür. [[K7 s. 2236]]'
      : 'Mineralokortikoid etkisi Na⁺ tutulumunu, H⁺ ve K⁺ sekresyonunu artırır. Hücre dışı hacim genişlerken idrar klorürü tipik olarak yüksek kalır. [[K7 s. 2237]]',
  });

  function karar(S, soru, evet, hayir) {
    const x=S.w/2, kol=S.w/4, y=71, r=130;
    const elmas=[ [x,8], [x+r,y], [x,134], [x-r,y], [x,8] ];
    let s=S.cizgi(elmas,{renk:'basic',dolgu:'basic-soft'}) + S.t(x,y-4,soru,ortada);
    [evet,hayir].forEach((sonuc,i) => {
      const yon=i?1:-1, hedef=x+yon*kol;
      s+=S.ok([ [x+yon*r,y], [x+yon*(r+16),y], [x+yon*(r+16),151], [hedef,151], [hedef,185] ],{renk:'basic'}) +
        S.t(hedef+8,175,i?'Hayır':'Evet',{c:'b',renk:'basic'}) +
        S.kutu(hedef-kol+5,190,2*kol-10,54,{yazi:sonuc,dolgu:'paper',renk:'basic'});
    });
    return s;
  }
  VIZ.yb02c_tani = el => SEKIL.adim(el, {
    baslik:'Kan gazında karar dalları',vb:[520,254],vbDar:[360,254],oto:false,
    adimlar:[
      { ad:'Ön tanı', ciz:S=>karar(S,['PaCO₂ değişimi','pH’ı açıklıyor mu?'],['Solunumsal bileşeni','belirle'],['HCO₃⁻ değişimini','incele']), metin:'Arteriyel pH ile asidemiyi veya alkalemiyi belirleyin. PaCO₂ ve HCO₃⁻ değişimleriyle ön tanıyı kurun. [[K7 s. 2238–2239]]' },
      { ad:'Yön', ciz:S=>karar(S,['PaCO₂ ve HCO₃⁻','zıt yönde mi?'],['Karma bozukluğu','tanı'],['Kompansasyon','miktarına bak']), metin:'Zıt yöndeki değişimler karma bozukluğu gösterir. [[K7 s. 2239]]' },
      { ad:'Büyüklük', ciz:S=>karar(S,['Yanıt beklenen','büyüklükte mi?'],['Basit bozuklukla','uyumu değerlendir'],['Karma bozukluğu','tanı']), metin:'Kompansasyon beklenenden az veya fazlaysa ikinci bir primer süreç vardır. [[K7 s. 2239]]' },
      { ad:'Metabolik tip', ciz:S=>karar(S,['Metabolik bileşen','asidoz mu?'],['Plazma anyon','açığını hesapla'],['Alkalozda idrar','klorürünü ölç']), metin:'Metabolik bileşen saptandığında asidoz için plazma anyon açığını, alkaloz için idrar klorürünü değerlendirin. [[K7 s. 2239]]' },
    ],
  });

  const beklenen = (x, katsayi) => 24 - (40-x)*katsayi/10;
  VIZ.yb02c_beklenen = el => SEKIL.grafik(el, {
    baslik:'Akut ve kronik solunumsal alkalozda beklenen bikarbonat',vb:[580,290],vbDar:[360,290],
    x:{min:11,max:40,ad:'PaCO₂ (mmHg)',adimlar:[11,23,35,40]},
    y:{min:10,max:26,ad:'HCO₃⁻ (mEq/L)',adimlar:[12,16,20,24]},
    secenek:secim('tip','Kompansasyon',['Akut','Kronik']),
    param:[{id:'co2',ad:'PaCO₂',birim:'mmHg',min:11,max:40,deger:23,adim:1}],
    egriler:[{f:x=>beklenen(x,2),renk:'basic',ad:'Akut',adYer:.22},
      {f:x=>beklenen(x,4),renk:'clin',kesik:true}],
    dikey:p=>[{x:p.co2}],
    ek:(S,p,X,Y)=>S.t(X(18),Y(beklenen(18,4))+21,'Kronik',{...ortada,renk:'clin'}),
    noktalar:p=>[{x:p.co2,y:beklenen(p.co2,p.tip==='0'?2:4),renk:p.tip==='0'?'basic':'clin'}],
    okuma:p=>'PaCO₂ '+p.co2+' mmHg olduğunda '+(p.tip==='0'?'akut':'kronik')+' yanıtta beklenen HCO₃⁻ '+bicim(beklenen(p.co2,p.tip==='0'?2:4))+' mEq/L’dir. [[K7 s. 2239]][[K7 s. 2242–2243]]',
  });
  VIZ.yb02c_ornek = el => SEKIL.cizim(el, {
    baslik: 'Havası çıkarılmış kapalı kan gazı şırıngası',
    giris: 'Kapalı örneği inceleyin veya buz üzerindeki görünümü seçin. [[K7 s. 2240]]',
    gorunumler: [{ ad: 'Yandan görünüm', resim: 'img/yogun/02c-kan-gazi.webp', en: 1024, boy: 1208, kirp: [0,205,1024,270],
      noktalar: [
        { x: 65, y: 344, ad: 'Kapak', metin: 'Hava kabarcıkları çıkarıldıktan sonra şırınganın ucu kapatılır. [[K7 s. 2240]]' },
        { x: 340, y: 344, ad: 'Kan örneği', metin: 'Örnek mümkün olduğunca çabuk analiz edilmelidir. [[K7 s. 2240]]' },
        { x: 706, y: 342, ad: 'Şırınga gövdesi', metin: 'Örnek genellikle heparin kaplı şırıngaya alınır. [[K7 s. 2240]] Fazla heparin PaCO₂’yi seyrelmeyle orantılı düşürür. [[K7 s. 2241]]' },
      ],
    }, {
      ad:'Buz üzerinde', resim:'img/yogun/02c-kan-gazi.webp', en:1024, boy:1208, kirp:[0,683,1024,525],
      noktalar:[
        { x:163, y:946, ad:'Kapalı uç', metin:'Hava kabarcıkları uzaklaştırıldıktan sonra örneğin atmosferle temasını sınırlamak için uç kapatılır. [[K7 s. 2240]]' },
        { x:461, y:941, ad:'Kan örneği', metin:'Örnek en kısa sürede analiz edilir. [[K7 s. 2240]]' },
        { x:548, y:1024, ad:'Buz', metin:'Kitap, kan hücrelerinin gaz tüketimini sınırlamak için kapalı örneğin buz üzerine konmasını tarif eder. [[K7 s. 2240]]' },
      ],
    }],
  });
  const ornekler = ['İlk örnek','Diürez sonrası','24 saat içinde'];
  const seriler = [
    {ad:'HCO₃⁻',renk:'basic',veri:[7.7,18,26.8]},
    {ad:'Laktat',renk:'clin',veri:[14.4,13.2,2.7]},
  ];
  VIZ.yb02c_olgu = el => SEKIL.grafik(el, {
    baslik:'Üç kan örneğinde bikarbonat ve laktat',vb:[560,310],vbDar:[360,310],
    x:{min:-.25,max:2.25,ad:'Örnek sırası',adimlar:[]},
    y:{min:0,max:32,ad:'Konsantrasyon (mEq/L)',adimlar:[0,10,20,30]},
    secenek:secim('evre','Örnek zamanı',ornekler),
    dikey:p=>[{x:+p.evre}],
    ek:(S,p,X,Y)=>{
      let s=ornekler.map((ad,i)=>S.t(X(i),Y(0)+20,['İlk','Diürez','≤24 sa'][i],{a:'middle'})).join('');
      seriler.forEach(({ad,renk,veri},j)=>{
        const yol=veri.map((v,i)=>[X(i),Y(v)]);
        s+=S.cizgi(yol,{renk,w:3,kesik:!!j}) +
          S.t(X(1.51),Y((veri[1]+veri[2])/2)+(j?22:-12),ad,{...ortada,renk});
        yol.forEach(([x,y],i)=>{
          const aktif=i===+p.evre;
          s+=S.daire(x,y,aktif?7:4,{renk,dolgu:aktif?renk:'paper'});
          if (aktif) s+=S.t(x,y+(veri[i]<seriler[1-j].veri[i] && veri[i]>5?22:-12),bicim(veri[i]),{...ortada,renk});
        });
      });
      return s;
    },
    okuma:p=>[
      'İlk örnekte pH 7,47 iken HCO₃⁻ 7,7 mEq/L ve laktat 14,4 mEq/L’dir. [[K7 s. 2241–2242]]',
      'Diürez sonrası pH 7,52’ye ve HCO₃⁻ 18 mEq/L’ye yükselir. Laktatın hâlâ 13,2 mEq/L olması, laktik asidozu maskeleyen metabolik alkalozu düşündürür. [[K7 s. 2243–2244]]',
      'Salin içinde eritrosit verilmesini izleyen 24 saat içinde laktat 2,7 mEq/L’ye düşer. pH 7,51 ve HCO₃⁻ 26,8 mEq/L iken metabolik alkaloz belirgindir. [[K7 s. 2244]]',
    ][p.evre],
  });
})();
