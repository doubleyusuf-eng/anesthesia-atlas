(function () {
  'use strict';
  const VIZ = window.VIZ;
  function bilgi(d) {
    return d.metin + '<details class="ag01f-yanit"><summary>Klinik soru</summary><p>' + d.soru + '</p></details>';
  }
  function konum(x, y, ad, metin) { return {x, y, ad, metin}; }
  function gorunum(ad, resim, boy, noktalar) {
    return {ad, resim, en:1024, boy, noktalar};
  }

  VIZ.ag01f_amac = el => SEKIL.sahne(el, {
    baslik:'Afferent sinir lifinde uyarının ilerleyişi', vb:[380,170], vbDar:[380,170],
    hareket:true, secenek:{id:'durum', ad:'Afferent iletim', liste:[
      {d:'acik',ad:'İletim açık'}, {d:'blok',ad:'Lokal anestezik blok'}
    ]},
    ciz(S,t,p) {
      const blok = p.durum === 'blok';
      const yol = [ [20,96],[55,91],[78,92],[138,92],[202,92] ];
      if (!blok) yol.push([285,92],[355,92]);
      const kilif = '<defs><linearGradient id="ag01f-miyelin" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="var(--c-basic)"/><stop offset=".28" stop-color="var(--paper)"/><stop offset=".55" stop-color="var(--c-basic-soft)"/><stop offset="1" stop-color="var(--c-basic)"/></linearGradient></defs>';
      const sinir = `<g fill="none" stroke="var(--c-basic)" stroke-linecap="round">
        <path d="M9 55 Q23 55 34 71 T70 91 M12 75 Q26 73 34 71 M11 112 Q25 110 40 99 M17 131 Q25 114 37 103 M15 94 Q33 89 48 92 T78 92" stroke-width="2.4"/>
        <path d="M7 47 Q11 56 18 57 M9 68 Q16 76 22 75 M7 102 L18 94 M6 123 Q12 115 19 111 M28 132 Q25 121 28 115" stroke-width="1.25"/>
        <path d="M54 92 Q71 91 89 92 H363" stroke-width="5"/></g>`;
      let miyelin = '';
      for (let x=72; x<349; x+=41) {
        miyelin += `<g transform="translate(${x} 92)">
          <path d="M0 -5 Q2 -12 8 -12 C18 -10 26 -14 32 -11 Q37 -10 37 0 Q37 11 32 12 C23 10 16 14 7 12 Q1 11 0 5Z" fill="url(#ag01f-miyelin)" stroke="var(--c-basic)" stroke-width="1.3"/>
          <ellipse cx="3" cy="0" rx="3.2" ry="8.2" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="1"/>
          <ellipse cx="3" cy="0" rx="1.7" ry="3.5" fill="var(--c-basic)"/>
          <path d="M7 -10 Q2 -1 7 10 M11 -10 Q6 0 11 10 M15 -9 Q11 1 15 9" fill="none" stroke="var(--c-basic)" stroke-width=".9" opacity=".75"/>
        </g>`;
      }
      const ilac = blok ? '<path d="M169 67 C157 55 180 47 199 52 S230 51 239 65 C250 83 235 116 216 126 S177 126 166 110 Q155 91 169 67Z" fill="var(--c-clin)" fill-opacity=".23" stroke="var(--c-clin)" stroke-dasharray="4 3"/>' : '';
      return kilif + sinir + miyelin + ilac + S.akis(yol,t,{n:4,hiz:.22,r:4,renk:'accent'}) +
        S.t(12,31,'Perifer',{c:'b'}) + S.t(365,31,'Merkeze doğru',{a:'end',c:'b'}) +
        S.t(193,155,blok?'Lokal anestezik alanı':'Afferent uyarı',{a:'middle',c:'b',renk:blok?'clin':'basic'});
    },
    metin:p=>(p.durum==='blok'?'Uyarı lokal anestezik alanına ulaşır. Blok bu noktadan merkeze iletimi keser.':'Hareketli noktalar nosiseptif uyarının periferden merkeze iletimini gösterir.') +
      ' [[K7 s. 2042]]<details class="ag01f-yanit"><summary>Blok amaçlarıyla ilgili sorular</summary>' +
      AG01F_DALLAR.amac.map(d=>'<p>'+d.soru+'</p>').join('') + '</details>'
  });

  VIZ.ag01f_dallar = el => SEKIL.cizim(el,{
    baslik:'Trigeminal gangliyon ve üç ana dal', giris:'Gangliyondan çıkan üç dal kafatasını ayrı yollardan terk eder. [[K7 s. 2043–2045]]',
    gorunumler:[gorunum('Yandan','img/agri/01f-dallar.webp',936,[
      konum(628,420,'Gasser gangliyonu','Meckel boşluğundaki yarımay biçimli duysal gangliyon üç dala ayrılır. [[K7 s. 2043]]'),
      konum(419,359,'Oftalmik dal',bilgi(AG01F_DALLAR.dallar[0])),
      konum(439,474,'Maksiller dal',bilgi(AG01F_DALLAR.dallar[1])),
      konum(540,573,'Mandibular dal',bilgi(AG01F_DALLAR.dallar[2]))
    ])]
  });
  VIZ.ag01f_gasser = el => SEKIL.cizim(el,{
    baslik:'Gasser bloğunda hizalama işaretleri', giris:'İki görünümde aynı tarafın yüzey işaretlerini bulun. [[K7 s. 2045]]',
    gorunumler:[
      gorunum('Önden','img/agri/01f-onden.webp',1024,[
        konum(640,451,'Pupilla','Önden bakışta pupilla hizası esas alınır. [[K7 s. 2045]]'),
        konum(615,738,'Ağız köşesi','Giriş yeri ağız köşesinin yaklaşık 3 cm lateralinde, üst ikinci molar düzeyindedir. [[K7 s. 2045]]')
      ]),
      gorunum('Yandan','img/agri/01f-profil.webp',1024,[
        konum(466,513,'Zigomatik arkın ortası','Yandan bakışta hedef hizasını zigomatik arkın orta noktası verir. [[K7 s. 2045]]'),
        konum(473,660,'Mandibula ramusu','Derin yol ramus ile maksilla arasından, ağız boşluğu dışında geçer. [[K7 s. 2045]]')
      ])
    ]
  });
  VIZ.ag01f_komsu = el => SEKIL.cizim(el,{
    baslik:'Komşu sinirlerin motor hedefleri', giris:'Glossofaringeal bloğa komşu sinirlerin tutulumu eklenirse hangi yapı aynı tarafta felç olur? [[K7 s. 2049]]',
    gorunumler:[gorunum('Motor hedefler','img/agri/01f-komsu.webp',342,[
      konum(120,161,'Vokal kord · vagus',bilgi(AG01F_DALLAR.komsu[0])),
      konum(463,155,'Trapez · aksesuar',bilgi(AG01F_DALLAR.komsu[1])),
      konum(820,208,'Dil · hipoglossal',bilgi(AG01F_DALLAR.komsu[2]))
    ])]
  });
  VIZ.ag01f_ense = el => SEKIL.cizim(el,{
    baslik:'Oksipital sinirlerin ense çizgisinde dizilimi',
    giris:'Orta hattan kulağa doğru büyük oksipital siniri, arteri ve küçük oksipital siniri izleyin. [[K7 s. 2050]]',
    gorunumler:[gorunum('Arkadan','img/agri/01f-ense.webp',683,[
      konum(588,349,'Büyük oksipital sinir',bilgi(AG01F_DALLAR.ense[0])),
      konum(646,273,'Oksipital arter','Üst ense çizgisinde büyük oksipital sinir, sıklıkla palpe edilebilen arterin hemen medialindedir. [[K7 s. 2050]]'),
      konum(710,378,'Küçük oksipital sinir',bilgi(AG01F_DALLAR.ense[1]))
    ])]
  });

  VIZ.ag01f_yayilim = el => SEKIL.sahne(el,{
    baslik:'Torakal dallar ve lomber düzeyler', vb:[390,305], vbDar:[390,305],
    secenek:{id:'bolge', ad:'Bölge ve amaç', liste:AG01F_DALLAR.yayilim.map(d=>({d:d.ad,ad:d.ad}))},
    ciz(S,t,p) {
      const torakal=p.bolge==='Torakal', genis=p.bolge==='Lomber tedavi';
      const alan = (d) => `<path d="${d}" fill="var(--c-clin)" fill-opacity=".28" stroke="var(--c-clin)" stroke-width="2.5" stroke-dasharray="5 3"/>`;
      if (torakal) {
        return '<image href="img/agri/01f-toraks.webp" x="5" y="10" width="380" height="254"/>' +
          alan('M245 98 Q252 89 265 105 Q277 119 303 110 Q319 109 311 120 Q289 133 275 127 Q278 145 294 157 Q303 169 291 168 Q267 155 261 133 Q253 120 246 115Z') +
          S.t(195,290,'Dorsal ve ventral dal',{a:'middle',c:'b'});
      }
      return '<image href="img/agri/01f-omur.webp" x="76" y="5" width="238" height="253"/>' +
        alan(genis?'M234 76 C241 48 262 60 266 87 C274 116 270 148 282 183 C289 202 288 224 275 221 C258 211 249 183 241 174 C228 154 223 141 233 122 Q241 103 234 76Z':'M235 132 Q242 122 253 135 Q273 154 269 169 Q265 181 253 166 Q228 148 235 132Z') +
        S.t(195,290,genis?'Komşu düzeylere olası yayılım':'Tek düzey · 2 mL',{a:'middle',c:'b'});
    },
    metin:p=>bilgi(AG01F_DALLAR.yayilim.find(d=>d.ad===p.bolge)) +
      '<small>Renkli alan blok dağılımını şematik gösterir. [[K7 s. 2053–2054]]</small>'
  });

  function resim(el, ad, dosya, baslik, boy, noktalar) {
    return SEKIL.cizim(el, {baslik, giris:AG01F_RESIM[ad][0],
      gorunumler:[{ad:baslik, resim:dosya,en:1024,boy,
        noktalar:noktalar.map(([x,y,etiket],i)=>({x,y,ad:etiket,metin:AG01F_RESIM[ad][i]}))}]
    });
  }
  VIZ.ag01f_yuz = el => resim(el,'yuz','img/agri/01f-yuz.webp','Yüzün kemik işaretleri',1121,[
    [670,375,'Supraorbital çentik'],[669,622,'İnfraorbital foramen'],[645,977,'Mental foramen']
  ]);
  VIZ.ag01f_skapula = el => resim(el,'skapula','img/agri/01f-skapula.webp','Skapula, arkadan görünüm',1064,[
    [550,162,'Supraskapular çentik'],[225,165,'Supraskapular fossa']
  ]);
  VIZ.ag01f_pozisyon = el => resim(el,'pozisyon','img/agri/01f-pozisyon.webp','Servikal blok pozisyonu',683,[
    [415,162,'Başın yönü'],[509,604,'Dik gövde']
  ]);
})();
