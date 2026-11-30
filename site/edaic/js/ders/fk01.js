(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const sec = (ad, adlar) => ({ id: 'kip', ad, liste: adlar.map(ad => ({ d: ad, ad })) });
  const boyut = { vb: [520, 215], vbDar: [360, 215] };

  function kure(S, x, y, r, renk, simge = '') {
    return S.daire(x, y, r, { dolgu: renk + '-soft', renk, w: 2 })
      + `<path d="M${x-r*.73} ${y-r*.12} Q${x-r*.66} ${y-r*.67} ${x-r*.12} ${y-r*.74}" fill="none" stroke="${S.renk(renk)}" opacity=".55" stroke-width="2" stroke-linecap="round"/>`
      + (simge ? S.t(x, y + 5, simge, orta) : '');
  }

  VIZ.fk01_atom = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'Rutherford modelinde helyum izotopları', hareket: true,
    param: [{ id: 'n', ad: 'Nötron sayısı', min: 1, max: 2, adim: 1, deger: 2 }],
    ciz(S, t, { n }) {
      const x = S.w * .26, y = 101, buyuk = S.w * .76;
      let s = S.cizgi([ [x+9,y-5], [buyuk-38,59] ], { renk: 'muted', kesik: true, w: 1 })
        + S.cizgi([ [x+9,y+5], [buyuk-38,143] ], { renk: 'muted', kesik: true, w: 1 });
      for (const egim of [-36, 36]) {
        const aci = t * .85 + (egim < 0 ? 0 : Math.PI);
        s += `<g transform="translate(${x} ${y}) rotate(${egim})"><ellipse rx="76" ry="37" fill="none" stroke="${S.renk('basic')}" opacity=".7"/>`;
        const ex = 76*Math.cos(aci), ey = 37*Math.sin(aci);
        s += `<g transform="translate(${ex} ${ey}) rotate(${-egim})">${kure(S,0,0,10,'accent','−')}</g></g>`;
      }
      s += kure(S,x,y,8,'clin') + S.daire(buyuk,y,60,{renk:'line',dolgu:'bg'})
        + kure(S,buyuk-13,y-16,19,'clin','+') + kure(S,buyuk+15,y-14,18,'basic','0')
        + (n === 2 ? kure(S,buyuk-15,y+14,18,'basic','0') : '')
        + kure(S,buyuk+10,y+14,19,'clin','+');
      return s + S.t(x,188,'Helyum-' + (2+n),orta) + S.t(buyuk,188,'Çekirdek',orta);
    },
    metin: ({ n }) => `İki proton atom numarasını belirler (Z = 2). ${n === 1 ? 'Bir nötronla kütle numarası 3' : 'İki nötronla kütle numarası 4'} olur. [[K6 s. 19–20]]`,
  });

  VIZ.fk01_bag = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'Elektron paylaşımı ve aktarımı', hareket: true, sure: 8,
    secenek: sec('Bağ', ['Kovalent', 'İyonik']),
    ciz(S,t,{kip}) {
      const x = S.w/2, y = 105, ortak = kip === 'Kovalent';
      const a = x - (ortak ? 42 : 80), b = 2*x-a;
      const u = S.clamp((t-1)/3,0,1);
      let s = `<defs><radialGradient id="fk01-bulut"><stop stop-color="${S.renk('basic')}" stop-opacity=".55"/><stop offset=".65" stop-color="${S.renk('basic')}" stop-opacity=".22"/><stop offset="1" stop-color="${S.renk('basic')}" stop-opacity="0"/></radialGradient></defs>`;
      for (const merkez of (ortak ? [x] : [a,b])) {
        s += `<ellipse cx="${merkez}" cy="${y}" rx="${ortak ? 94 : 65}" ry="53" fill="url(#fk01-bulut)"/>`;
      }
      if (ortak) {
        s += kure(S,a,y,16,'clin','+') + kure(S,b,y,16,'clin','+');
        for (const faz of [0,Math.PI]) {
          s += kure(S,x+20*Math.cos(t+faz),y+16*Math.sin(t+faz),9,'accent','−');
        }
        return s + S.t(x,189,'Ortak elektron bulutu',orta);
      }
      s += S.ok([ [a+20,y-9], [x,y-28], [b-26,y-10] ],{renk:'muted',kesik:true})
        + kure(S,a,y,24,'clin',u > 0 ? 'Na⁺' : 'Na')
        + kure(S,b,y,24,'basic',u >= 1 ? 'Cl⁻' : 'Cl')
        + kure(S,S.lerp(a-32,b+32,u),y-25-28*Math.sin(u*Math.PI),9,'accent','−');
      return s + S.t(x,189,u >= 1 ? 'Karşıt yüklü iyonlar' : 'Dış kabuk elektronu',orta);
    },
    metin: ({ kip }) => kip === 'Kovalent' ? 'Ortak elektron bulutunu iki çekirdek birden çeker. [[K6 s. 21]]' : 'Elektronu veren sodyum katyon, alan klor anyon olur. [[K6 s. 21]]',
  });

  const haller = {
    Katı: 'Yakın ve düzenli tanecikler denge konumları çevresinde titreşir. [[K6 s. 22]]',
    Sıvı: 'Yakın tanecikler birbirlerinin yanından kayarak yer değiştirir. [[K6 s. 22]]',
    Gaz: 'Birbirinden uzak moleküller bağımsız hareket eder ve rastgele çarpışır. [[K6 s. 22]]',
    Plazma: 'Çok yüksek sıcaklıkta ayrılan elektronlar ve pozitif yükler bir arada hareket eder. [[K6 s. 25]]',
  };
  VIZ.fk01_hal = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'Maddenin görünümü ve tanecik hareketi', hareket: true,
    secenek: sec('Madde hâli', Object.keys(haller)), metin: p => haller[p.kip],
    ciz(S,t,{kip}) {
      const x = S.w*.23, lens = S.w*.73, kati = kip === 'Katı', sivi = kip === 'Sıvı', plazma = kip === 'Plazma';
      const renk = S.renk(plazma ? 'clin' : 'basic');
      let s = `<g transform="translate(${x} 0)"><path d="M-50 49 H-41 V147 Q-41 156 -31 156 H31 Q41 156 41 147 V49 H49" stroke="${S.renk('muted')}" stroke-width="3" fill="none"/>`;
      if (kati) {
        s += `<path d="M-28 112 l17 -11 41 7 v37 l-15 9 -43 -7Z" fill="${S.renk('basic-soft')}" stroke="${renk}"/><path d="M-28 112 l42 7 16 -11 M14 119 v35" fill="none" stroke="${renk}"/>`;
      } else {
        const yuzey = sivi ? 115 : 53;
        s += `<path d="M-39 ${yuzey} q39 5 78 0 V146 Q39 154 31 154 H-31 Q-39 154 -39 146Z" fill="${renk}" fill-opacity="${sivi ? .3 : .10}"/>`;
      }
      s += '</g>' + S.cizgi([ [x+19,129],[lens-55,56] ],{renk:'muted',kesik:true,w:1})
        + S.cizgi([ [x+19,135],[lens-55,151] ],{renk:'muted',kesik:true,w:1})
        + S.daire(lens,104,73,{renk:'basic',dolgu:'bg'});
      for (let i=0;i<16;i++) {
        let dx,dy;
        if (sivi) {
          // İç ve dış tanecik grupları birbirlerinin yanından kayar.
          const ic = i < 5, adet = ic ? 5 : 11;
          const aci = 2*Math.PI*i/adet + t*(ic ? .42 : -.26);
          const yaricap = (ic ? 17 : 37) + 2*Math.sin(t+i);
          dx = yaricap*Math.cos(aci);
          dy = yaricap*Math.sin(aci)*.88;
        } else if (kati) {
          dx = (i%4-1.5)*21 + Math.sin(t*5+i);
          dy = (Math.floor(i/4)-1.5)*20 + Math.cos(t*5+i);
        } else {
          // Her tanecik dairesel örnek alanını farklı bir kiriş boyunca geçer.
          const aci = i*2.4, uzaklik = 50*Math.sin(i*9.3);
          const sinir = Math.sqrt(58*58-uzaklik*uzaklik);
          const yol = (2*Math.abs((t*(.22+i*.009)+i*.61)%2-1)-1)*sinir;
          dx = yol*Math.cos(aci)-uzaklik*Math.sin(aci);
          dy = yol*Math.sin(aci)+uzaklik*Math.cos(aci);
        }
        if (!kati && !sivi && !plazma && i%2) continue;
        s += kure(S,lens+dx,104+dy,plazma ? 8 : kati || sivi ? 9 : 6,plazma && i%2 ? 'clin' : 'basic',plazma ? (i%2 ? '+' : '−') : '');
      }
      return s + S.t(x,200,kip,orta) + S.t(lens,200,'Tanecik görünümü',orta);
    },
  });

  const enerji = dt => 4.18 * dt;
  VIZ.fk01_isi = el => SEKIL.grafik(el, {
    baslik: 'Bir gram sıvı suda sıcaklık artışının enerji karşılığı', vb: [500, 240], vbDar: [360, 240],
    x: { min: 0, max: 1, ad: 'Sıcaklık artışı (°C)', adimlar: [0, 1] },
    y: { min: 0, max: 4.18, ad: 'Q (J)', adimlar: [0] },
    param: [{ id: 'dt', ad: 'Sıcaklık artışı', min: 0, max: 1, adim: 0.01, deger: 1, birim: '°C' }],
    egriler: [{ f: enerji }], yatay: () => [{ y: 4.18 }],
    ek: (S, p, X, Y) => S.t(X(0) + 7, Y(4.18) + 20, '4,18 J'), noktalar: ({ dt }) => [{ x: dt, y: enerji(dt) }],
    okuma: ({ dt }) => '1 g su için ΔT = ' + dt.toLocaleString('tr-TR') + ' °C ve Q = ' + enerji(dt).toLocaleString('tr-TR', { maximumFractionDigits: 4 }) + ' J. [[K6 s. 23]]',
  });

  const evreler = {
    'Katı ısınır': 'Oda sıcaklığındaki parafin ısı aldıkça erime noktasına yaklaşır. [[K6 s. 23]]',
    'Erime': 'Yaklaşık 59 °C’de eklenen ısı katı parafini eritir. Son katı parça eriyene kadar sıcaklık sabit kalır. [[K6 s. 23]]',
    'Sıvı ısınır': 'Erime tamamlandığında eklenen ısı sıvının sıcaklığını yükseltir. [[K6 s. 23]]',
    'Buharlaşma': 'Sıvı parafin buhara dönüşürken ısı almayı sürdürür ve sıcaklığı sabit kalır. [[K6 s. 23]]',
  };
  const sinirlar = [0, .25, .5, .75, 1];
  function sicaklik(u) {
    if (u < .25) return .08 + 1.28*u;
    if (u < .5) return .4;
    return .4 + Math.min(u-.5,.25)*1.68;
  }
  VIZ.fk01_plato = el => SEKIL.grafik(el, {
    vb: [540,285], vbDar: [360,265], baslik: 'Parafinde ısınma ve hâl değişimi',
    x: { min: 0, max: 1, ad: 'Eklenen ısı (şematik)' },
    y: { min: 0, max: 1, ad: 'Sıcaklık (°C)' },
    secenek: sec('Evre',Object.keys(evreler)),
    egriler: [{ f: sicaklik, renk: 'muted' }],
    ek(S,{kip},X,Y) {
      const i = Object.keys(evreler).indexOf(kip), a = sinirlar[i], b = sinirlar[i+1];
      const secili = [ [X(a),Y(sicaklik(a))], [X(b),Y(sicaklik(b))] ];
      return S.cizgi([ [X(0),Y(.4)], [X(.25),Y(.4)] ],{renk:'muted',kesik:true,w:1})
        + S.cizgi(secili,{renk:'accent',w:5})
        + S.daire(...secili[0],4,{renk:'accent',dolgu:'paper'})
        + S.daire(...secili[1],4,{renk:'accent',dolgu:'accent'})
        + S.t(X(.375),Y(.4)-12,'≈59 °C',orta)
        + S.t(X(.375),Y(.4)+25,'Erime',orta)
        + S.t(X(.99),Y(.82)-12,'Buharlaşma',{a:'end',c:'b'});
    },
    okuma: ({kip}) => evreler[kip],
  });

  VIZ.fk01_faz = el => SEKIL.sahne(el, {
    vb: [500,275], vbDar: [360,275], baslik: 'Suyun basınç–sıcaklık diyagramı',
    secenek: sec('Sınır', ['Üçlü nokta', 'Erime çizgisi', 'Kritik nokta']),
    ciz(S,t,{kip}) {
      const x = S.w*.35, kritik = S.w-26, sag = kritik;
      const katiGaz = `M42 215 Q${x-35} 201 ${x} 164`;
      const siviGaz = `Q${kritik-53} 132 ${kritik} 47`;
      const erime = `M${x} 164 L${x-23} 36`;
      function bolge(d,renk) {
        return `<path d="${d}Z" fill="${S.renk(renk)}" fill-opacity=".16"/>`;
      }
      function sinir(d,renk,w) {
        return `<path d="${d}" fill="none" stroke="${S.renk(renk)}" stroke-width="${w}"/>`;
      }
      return bolge(katiGaz+` L${x-23} 36 H42`,'basic')
        + bolge(`M${x} 164 ${siviGaz} V36 H${x-23}`,'clin')
        + bolge(katiGaz+` ${siviGaz} V215`,'warn')
        + sinir(katiGaz+' '+siviGaz,'muted',2)
        + sinir(erime,kip === 'Erime çizgisi' ? 'accent' : 'muted',3)
        + S.ok([ [42,220],[42,30] ]) + S.ok([ [42,220],[sag+6,220] ])
        + S.t(42,23,'Basınç (bar)') + S.t(S.w/2,257,'Sıcaklık (°C)',orta)
        + S.t((42+x-23)/2,119,'Katı',orta) + S.t((kritik+x)/2-9,89,'Sıvı',orta)
        + S.t(kritik-32,191,'Gaz',orta)
        + S.daire(x,164,kip === 'Üçlü nokta' ? 7 : 4,{renk:'paper',dolgu:kip === 'Üçlü nokta' ? 'accent' : 'muted'})
        + S.daire(kritik,47,kip === 'Kritik nokta' ? 7 : 4,{renk:'paper',dolgu:kip === 'Kritik nokta' ? 'accent' : 'muted'})
        + (kip === 'Kritik nokta' ? S.t(kritik+8,24,'374 °C · 218 bar',{a:'end',c:'b'}) : '');
    },
    metin: ({ kip }) => ({
      'Üçlü nokta': 'Üç sınırın kesiştiği noktada buz, su ve buhar dengededir. [[K6 s. 25–27]]',
      'Erime çizgisi': 'Basınç arttıkça suyun katı–sıvı sınırı daha düşük sıcaklığa kayar. [[K6 s. 26]]',
      'Kritik nokta': 'Sıvı–gaz sınırı su için 374 °C ve 218 bar değerinde sonlanır. [[K6 s. 26]]',
    })[kip],
  });

  VIZ.fk01_caydanlik = el => SEKIL.cizim(el, {
    baslik: 'Çaydanlığın ağzından çıkan su hangi hâlde?', giris: 'İki bölgeye sırayla dokunun.',
    gorunumler: [{ ad: 'Yandan', resim: 'img/fizik/01-caydanlik.webp', en: 1024, boy: 525,
      noktalar: [
        { x: 471, y: 251, ad: 'Görünmeyen buhar', metin: 'Çaydanlığın ağzının hemen dışında su gaz fazındadır ve gözle görülmez. [[K6 s. 27]]' },
        { x: 762, y: 154, ad: 'Görünen damlacıklar', metin: 'Beyaz bulutu, buhar yoğuşunca oluşan küçük sıvı su damlacıkları oluşturur. [[K6 s. 27]]' },
      ],
    }],
  });
})();
