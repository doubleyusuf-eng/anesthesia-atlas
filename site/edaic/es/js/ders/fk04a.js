(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sayi = (v, basamak = 2) => v.toLocaleString('es-ES', { maximumFractionDigits: basamak });
  const sicaklik = { id: 't', ad: 'T del agua', min: 15, max: 16, adim: 0.1, deger: 16, birim: '°C' };
  const ozisi = { su: 4.18, demir: 0.450 };
  VIZ.fk04a_isi = (el) => SEKIL.grafik(el, {
    baslik: 'Calentar un gramo de sustancia', vb: [560, 280], vbDar: [340, 255],
    x: { min: 15, max: 16, ad: 'T final (°C)', adimlar: [15, 15.5, 16] },
    y: { min: 0, max: 4.18, ad: 'Calor (J)', adimlar: [0, 4.18] },
    secenek: { id: 'madde', ad: 'Sustancia', liste: [{ d: 'su', ad: 'Agua' }, { d: 'demir', ad: 'Hierro' }] },
    param: [{ ...sicaklik, ad: 'T final' }],
    egriler: [{ f: (t, p) => ozisi[p.madde] * (t - 15) }],
    noktalar: (p) => [{ x: p.t, y: ozisi[p.madde] * (p.t - 15) }],
    okuma: (p) => 'Con una temperatura inicial de 15 °C, 1 g de ' + (p.madde === 'su' ? 'Agua' : 'Hierro').toLowerCase() +
      ' requiere ' + sayi(ozisi[p.madde]) + ' × ' + sayi(p.t - 15) + ' = <b>' +
      sayi(ozisi[p.madde] * (p.t - 15), 3) + ' J</b>. [[K6 s. 57]]',
  });

  VIZ.fk04a_olcek = (el) => SEKIL.sahne(el, {
    baslik: 'Tres escalas de temperatura con el mismo nivel de líquido', vb: [580, 300], vbDar: [360, 300],
    param: [{ id: 't', ad: 'Temperatura', min: 0, max: 100, deger: 50, adim: 1, birim: '°C' }],
    ciz: (S, t, p) => {
      const y = 228 - 1.68 * p.t;
      const olcekler = [
        { ad: 'Kelvin', alt: 273, ust: 373, deger: p.t + 273, birim: 'K' },
        { ad: 'Celsius', alt: 0, ust: 100, deger: p.t, birim: '°C' },
        { ad: 'Fahrenheit', alt: 32, ust: 212, deger: 32 + 1.8 * p.t, birim: '°F' },
      ];
      const merkez = i => (i + 0.5) * S.w / 3 - 14;
      let svg = S.cizgi([ [merkez(0), y], [merkez(2), y] ], { renk: 'accent', kesik: true, soluk: true });
      for (const [i, skala] of olcekler.entries()) {
        const x = merkez(i);
        svg += S.t(x + 10, 20, skala.ad, { a: 'middle', c: 'b' });
        svg += `<g transform="translate(${x} 0)">
          <path d="M-8 239V47a8 8 0 0 1 16 0v192a16 16 0 1 1-16 0Z" fill="var(--c-basic-soft)" stroke="var(--muted)" stroke-width="2"/>
          <path d="M-4 243V${y}q4 -3 8 0v${243-y}a11 11 0 1 1-8 0Z" fill="var(--accent)"/>
          <path d="M-5 49v178" stroke="var(--paper)" stroke-width="1.5"/>
        </g>`;
        for (let j = 0; j <= 10; j++) {
          const h = 228 - j * 16.8;
          svg += S.cizgi([ [x + 10,h],[x + (j % 5 ? 16 : 22),h] ], { renk: 'muted', w: 1.4 });
        }
        svg += S.t(x + 25, 65, skala.ust) + S.t(x + 25, 233, skala.alt) +
          S.t(x + 10, 291, sayi(skala.deger) + ' ' + skala.birim, { a: 'middle', c: 'b', renk: 'accent' });
      }
      return svg;
    },
    metin: (p) => '<b>' + p.t + ' °C</b> equivale aproximadamente a ' + (p.t + 273) + ' K y a ' + sayi(32 + 1.8 * p.t) + ' °F. [[K6 s. 58–59]]',
  });

  VIZ.fk04a_termometre = (el) => SEKIL.cizim(el, {
    baslik: 'Dilatación del líquido en un tubo de vidrio',
    giris: 'Seleccione el líquido, el extremo de la columna y el tubo de vidrio. [[K6 s. 58]]',
    gorunumler: [{ ad: 'Sección lateral', resim: '../img/fizik/04a-termometre.webp', en: 1024, boy: 342,
      noktalar: [
        { x: 73, y: 173, ad: 'Líquido', metin: 'En un termómetro de vidrio puede utilizarse mercurio como sustancia sensible a la temperatura. [[K6 s. 58]]' },
        { x: 689, y: 169, ad: 'Extremo de la columna', metin: 'Al dilatarse el líquido, cambia el punto del tubo de vidrio al que llega la columna. [[K6 s. 58]]' },
        { x: 875, y: 157, ad: 'Tubo de vidrio', metin: 'La dilatación del líquido se observa dentro del tubo de vidrio. [[K6 s. 58]]' },
      ] }],
  });

  // Aynı fincan kesiti, temas yüzeyini ve fincan çevresindeki ortamı görünür kılar.
  function fincan() {
    return `<g stroke-width="2">
      <path d="M118 72Q156 59 151 87Q149 107 121 112l-1 -8q22 -8 23 -18q1 -14 -22 -6Z" fill="var(--c-basic-soft)" stroke="var(--c-basic)"/>
      <path d="M22 66Q71 51 122 66l-6 58q-3 18 -21 19H50q-19 -2 -22 -20Z" fill="var(--c-basic-soft)" stroke="var(--c-basic)"/>
      <ellipse cx="72" cy="66" rx="50" ry="9" fill="var(--paper)" stroke="var(--c-basic)"/>
      <ellipse cx="72" cy="67" rx="43" ry="5" fill="var(--warn)" stroke="none"/>
      <path d="M34 81l4 37q2 12 12 14" fill="none" stroke="var(--paper)" stroke-width="4"/>
    </g>`;
  }
  function dalga(S, x1, x2, y, t, renk, w = 2) {
    const noktalar = Array.from({ length: 65 }, (_, i) => [
      x1 + (x2 - x1) * i / 64, y + 4 * Math.sin(2 * Math.PI * (i / 16 - t))
    ]);
    return S.ok(noktalar, { renk, w });
  }
  const aktarimMetni = {
    iletim: 'Desde la base de la taza hasta la mesa, la energía pasa entre las partículas en contacto. [[K6 s. 59–60]]',
    tasinim: 'El aire calentado por la taza asciende. El aire más frío del entorno ocupa su lugar. [[K6 s. 60–61]]',
    isinim: 'Las superficies también se irradian mutuamente en el vacío. La transferencia neta de energía va de la superficie caliente a la fría. [[K6 s. 61]]',
    sogurma: 'El cuerpo negro absorbe toda la radiación incidente. Los cuerpos oscuros son los mejores absorbentes. El cuerpo blanco absorbe menos. [[K6 s. 62]]',
  };
  VIZ.fk04a_aktarim = (el) => SEKIL.sahne(el, {
    baslik: 'Observe el flujo de calor', vb: [480, 240], vbDar: [360, 240], hareket: true, sure: 4,
    secenek: { id: 'yol', ad: 'Fenómeno', liste: [
      { d: 'iletim', ad: 'Conducción' }, { d: 'tasinim', ad: 'Convección' },
      { d: 'isinim', ad: 'Radiación' }, { d: 'sogurma', ad: 'Absorción' },
    ] },
    ciz: (S, t, p) => {
      const orta = S.w / 2;
      if (p.yol === 'sogurma') {
        return ['Cuerpo negro', 'Superficie blanca'].map((ad, i) => {
          const x = S.w * (i ? 0.74 : 0.26);
          let cizim = `<path d="M${x-52} 160l14 -10h94l-15 10Z" fill="${i ? '#fafaf6' : '#202122'}" stroke="var(--muted)"/>
            <path d="M${x-52} 160h93v16h-93Z" fill="${i ? '#f3f2ec' : '#272829'}" stroke="var(--muted)"/>`;
          cizim += `<g transform="translate(${x} 152) rotate(60)">` + dalga(S,-98,0,0,t,'warn') + '</g>';
          if (i) cizim += `<g transform="translate(${x} 152) rotate(-60)">` + dalga(S,0,78,0,t,'basic') + '</g>';
          return cizim + S.t(x, 211, ad, { a: 'middle', c: 'b' });
        }).join('') + S.t(orta, 30, 'Radiación incidente', { a: 'middle' });
      }
      if (p.yol === 'isinim') {
        const sag = S.w - 50;
        let svg = '';
        for (const [x, renk] of [ [50,'warn'],[sag,'basic'] ]) {
          svg += `<ellipse cx="${x}" cy="119" rx="20" ry="58" fill="${S.renk(renk + '-soft')}" stroke="${S.renk(renk)}" stroke-width="2"/>
            <ellipse cx="${x+4}" cy="119" rx="13" ry="52" fill="${S.renk(renk)}"/>`;
        }
        return svg + dalga(S,73,sag-24,101,t,'warn',3) + dalga(S,sag-24,73,139,t,'basic') +
          S.t(orta, 60, 'Vacío', { a: 'middle' }) + S.t(50, 207, 'Caliente', { a: 'middle' }) +
          S.t(sag, 207, 'Frío', { a: 'middle' });
      }
      if (p.yol === 'tasinim') {
        const x = orta - 76;
        let svg = `<g transform="translate(${x} 69)">` + fincan() + '</g>';
        for (const yon of [-1, 1]) {
          const giris = [ [orta + yon*145,121],[orta + yon*124,134],[orta + yon*87,134],[orta + yon*49,117] ];
          const cikis = [ [orta + yon*42,113],[orta + yon*28,93],[orta + yon*21,68],[orta + yon*28,43] ];
          for (const [yol, renk] of [ [giris,'basic'],[cikis,'warn'] ]) {
            svg += S.ok(yol, { renk, w: 1.5 }) + S.akis(yol,t,{ renk, n: 4 });
          }
        }
        return svg + S.t(orta, 25, 'Aire calentado', { a: 'middle', c: 'b' });
      }
      let svg = fincan() + S.cizgi([ [11,145],[155,145],[145,158],[11,158],[11,145] ], { renk:'muted', dolgu:'basic-soft' });
      const cx = S.w - (S.dar ? 90 : 125);
      svg += S.cizgi([ [95,144],[cx-61,95] ], { renk:'muted', w:1, kesik:true }) +
        S.cizgi([ [95,146],[cx-61,175] ], { renk:'muted', w:1, kesik:true });
      svg += S.daire(cx,129,70,{ dolgu:'paper',renk:'line' });
      for (let satir=0; satir<4; satir++) {
        for (let sutun=0; sutun<5; sutun++) {
          const faz = t * 2 * Math.PI + sutun * 1.4 - satir;
          const sicak = satir < 2;
          const x = cx + (sutun-2)*20 + Math.sin(faz)*(sicak ? 3 : 1.5);
          const y = 129 + (satir-1.5)*19 + Math.cos(faz)*2;
          svg += S.daire(x,y,7,{ dolgu:sicak?'warn-soft':'basic-soft', renk:sicak?'warn':'basic' });
        }
      }
      return svg + S.ok([ [cx+49,111],[cx+49,148] ],{renk:'accent'}) +
        S.t(76,196,'Taza y mesa',{a:'middle'}) + S.t(cx,224,'Sup. de contacto',{a:'middle',c:'b'});
    },
    metin: (p) => aktarimMetni[p.yol],
  });

  VIZ.fk04a_battaniye = (el) => SEKIL.cizim(el, {
    baslik: 'Manta de aire caliente', giris: 'Siga el recorrido del aire desde el ventilador hasta la manta. [[K6 s. 61]]',
    gorunumler: [{ ad: 'Dispositivo', resim: '../img/fizik/04a-battaniye.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 98, y: 287, ad:'Ventilador', metin:'El ventilador impulsa el aire caliente hacia la manta. [[K6 s. 61]]' },
        { x: 308, y: 302, ad:'Conducto de aire', metin:'El aire caliente llega por este trayecto a la manta inflable. [[K6 s. 61]]' },
        { x: 745, y: 235, ad:'Manta inflable', metin:'El aire caliente que atraviesa la manta calienta al paciente por convección. [[K6 s. 61]]' },
      ] }],
  });

  // Yatay konum ve eğri yükseklikleri şematiktir. K6 sayısal spektral güç vermez.
  const spektrum = {
    vucut: { tepe: 0.80, bas: 0.37, kuyruk: 0.24, yukseklik: 0.27, renk: 'basic', ad: 'Cuerpo', metin: 'A la temperatura corporal, la emisión está en el infrarrojo.' },
    akkor: { tepe: 0.56, bas: 0.20, kuyruk: 0.40, yukseklik: 0.56, renk: 'clin', ad: 'Cuerpo al rojo', metin: 'Por encima de 800 K empieza la incandescencia en el extremo rojo de la banda visible.' },
    gunes: { tepe: 0.30, bas: 0.01, kuyruk: 0.64, yukseklik: 0.94, renk: 'accent', ad: 'Sol', metin: 'A unos 5000 K, la emisión abarca la banda visible. El Sol se ve blanco por esta amplia distribución de longitudes de onda.' },
  };
  function spektralProfil(x, kaynak) {
    // Kısa dalga boyu tarafı dik, uzun dalga boyu tarafı kuyrukludur.
    const genislik = x < kaynak.tepe ? kaynak.tepe - kaynak.bas : kaynak.kuyruk;
    const oran = 1 + (x - kaynak.tepe) / genislik;
    return oran > 0 ? kaynak.yukseklik * Math.exp(5 * (1 - 1 / oran - Math.log(oran))) : 0;
  }
  VIZ.fk04a_spektrum = (el) => SEKIL.grafik(el, {
    baslik: 'Distribución espectral de potencia según la temperatura', vb: [580,310], vbDar: [360,285],
    x: { min: 0, max: 1.35, ad: 'Longitud de onda →' },
    y: { min: 0, max: 1.12, ad: 'Potencia espectral (esq.)' },
    secenek: { id: 'kaynak', ad: 'Fuente resaltada', liste: Object.entries(spektrum).map(([d,k]) => ({ d, ad:k.ad })) },
    bolgeler: () => [{ x1:0.17, x2:0.38, renk:'basic-soft' }],
    egriler: Object.entries(spektrum).flatMap(([id,k]) => [
      { f:x=>spektralProfil(x,k), renk:'muted', kesik:true, w:1.3, goster:p=>p.kaynak!==id },
      { f:x=>spektralProfil(x,k), renk:k.renk, w:3.5, goster:p=>p.kaynak===id },
    ]),
    ek: (S,p,X,Y) => {
      const k = spektrum[p.kaynak];
      return S.t(X(0.275),Y(1.04),'Visible',{a:'middle',c:'k'}) +
        S.t(X(0.81),Y(1.04),'Infrarrojo',{a:'middle',c:'k'}) +
        S.t(X(0.17),Y(0)+19,'380',{a:'middle',c:'k'}) +
        S.t(X(0.38),Y(0)+19,'700 nm',{a:'middle',c:'k'}) +
        S.daire(X(k.tepe),Y(k.yukseklik),5,{dolgu:k.renk,renk:'paper'});
    },
    okuma: p => spektrum[p.kaynak].metin + ' [[K6 s. 63–64]]',
  });

  const goreliGuc = (t) => (t / 5000) ** 4;
  VIZ.fk04a_guc = (el) => SEKIL.grafik(el, {
    baslik:'Potencia relativa emitida por el cuerpo negro', vb:[560,285], vbDar:[350,260],
    x:{min:0,max:5000,ad:'T absoluta (K)',adimlar:[0,800,5000]},
    y:{min:0,max:1,ad:'Potencia relativa',adimlar:[0,1]},
    param:[{id:'t',ad:'Cuerpo negro',min:0,max:5000,adim:1,deger:800,birim:'K'}],
    egriler:[{f:goreliGuc}], noktalar:(p)=>[{x:p.t,y:goreliGuc(p.t)}],
    okuma:(p)=> 'Respecto a la potencia que emite la misma superficie a 5000 K: <b><i>P</i>/<i>P</i><sub>5000</sub> = (' + p.t + '/5000)⁴ = ' +
      (p.t > 0 && goreliGuc(p.t) < 0.00001 ? goreliGuc(p.t).toExponential(2).replace('.', ',') : sayi(goreliGuc(p.t), 6)) + '</b>. [[K6 s. 62–63]]',
  });
})();
