(function () {
  'use strict';
  const VIZ = window.VIZ;
  function bilgi(d) {
    return d.metin + '<details class="ag01f-yanit"><summary>Clinical question</summary><p>' + d.soru + '</p></details>';
  }
  function konum(x, y, ad, metin) { return {x, y, ad, metin}; }
  function gorunum(ad, resim, boy, noktalar) {
    return {ad, resim, en:1024, boy, noktalar};
  }

  VIZ.ag01f_amac = el => SEKIL.sahne(el, {
    baslik:'Propagation of an impulse along an afferent nerve fibre', vb:[380,170], vbDar:[380,170],
    hareket:true, secenek:{id:'durum', ad:'Afferent conduction', liste:[
      {d:'acik',ad:'Conduction intact'}, {d:'blok',ad:'Local anaesthetic block'}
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
        S.t(12,31,'Periphery',{c:'b'}) + S.t(365,31,'Towards the CNS',{a:'end',c:'b'}) +
        S.t(193,155,blok?'Local anaesthetic zone':'Afferent impulse',{a:'middle',c:'b',renk:blok?'clin':'basic'});
    },
    metin:p=>(p.durum==='blok'?'The impulse reaches the local anaesthetic zone. The block interrupts conduction from this point towards the CNS.':'The moving dots show the nociceptive impulse travelling from the periphery towards the CNS.') +
      ' [[K7 s. 2042]]<details class="ag01f-yanit"><summary>Questions on the aims of blocks</summary>' +
      AG01F_DALLAR.amac.map(d=>'<p>'+d.soru+'</p>').join('') + '</details>'
  });

  VIZ.ag01f_dallar = el => SEKIL.cizim(el,{
    baslik:'Trigeminal ganglion and the three main branches', giris:'The three branches arising from the ganglion leave the skull by separate routes. [[K7 s. 2043–2045]]',
    gorunumler:[gorunum('Lateral view','../img/agri/01f-dallar.webp',936,[
      konum(628,420,'Gasserian ganglion','The crescent-shaped sensory ganglion in Meckel\'s cave divides into three branches. [[K7 s. 2043]]'),
      konum(419,359,'Ophthalmic branch',bilgi(AG01F_DALLAR.dallar[0])),
      konum(439,474,'Maxillary branch',bilgi(AG01F_DALLAR.dallar[1])),
      konum(540,573,'Mandibular branch',bilgi(AG01F_DALLAR.dallar[2]))
    ])]
  });
  VIZ.ag01f_gasser = el => SEKIL.cizim(el,{
    baslik:'Alignment landmarks for the Gasserian block', giris:'Find the surface landmarks of the same side in the two views. [[K7 s. 2045]]',
    gorunumler:[
      gorunum('Frontal view','../img/agri/01f-onden.webp',1024,[
        konum(640,451,'Pupil','In the frontal view, use the pupil as the alignment landmark. [[K7 s. 2045]]'),
        konum(615,738,'Corner of the mouth','The entry site is about 3 cm lateral to the corner of the mouth, at the level of the upper second molar. [[K7 s. 2045]]')
      ]),
      gorunum('Lateral view','../img/agri/01f-profil.webp',1024,[
        konum(466,513,'Middle of the zygomatic arch','In the lateral view, use the midpoint of the zygomatic arch to align with the target. [[K7 s. 2045]]'),
        konum(473,660,'Ramus of the mandible','The deep path passes between the ramus and the maxilla, outside the oral cavity. [[K7 s. 2045]]')
      ])
    ]
  });
  VIZ.ag01f_komsu = el => SEKIL.cizim(el,{
    baslik:'Motor targets of the adjacent nerves', giris:'If a glossopharyngeal block spreads to a neighbouring nerve, which structure is paralysed on the same side? [[K7 s. 2049]]',
    gorunumler:[gorunum('Motor targets','../img/agri/01f-komsu.webp',342,[
      konum(120,161,'Vocal cord · vagus',bilgi(AG01F_DALLAR.komsu[0])),
      konum(463,155,'Trapezius · accessory',bilgi(AG01F_DALLAR.komsu[1])),
      konum(820,208,'Tongue · hypoglossal',bilgi(AG01F_DALLAR.komsu[2]))
    ])]
  });
  VIZ.ag01f_ense = el => SEKIL.cizim(el,{
    baslik:'Arrangement of the occipital nerves on the nuchal line',
    giris:'Follow the greater occipital nerve, the artery and the lesser occipital nerve from the midline towards the ear. [[K7 s. 2050]]',
    gorunumler:[gorunum('Posterior view','../img/agri/01f-ense.webp',683,[
      konum(588,349,'Greater occipital nerve',bilgi(AG01F_DALLAR.ense[0])),
      konum(646,273,'Occipital artery','At the superior nuchal line, the greater occipital nerve lies just medial to the artery, which can often be palpated. [[K7 s. 2050]]'),
      konum(710,378,'Lesser occipital nerve',bilgi(AG01F_DALLAR.ense[1]))
    ])]
  });

  VIZ.ag01f_yayilim = el => SEKIL.sahne(el,{
    baslik:'Thoracic branches and lumbar levels', vb:[390,305], vbDar:[390,305],
    secenek:{id:'bolge', ad:'Region and aim', liste:AG01F_DALLAR.yayilim.map(d=>({d:d.ad,ad:d.ad}))},
    ciz(S,t,p) {
      const torakal=p.bolge==='Thoracic', genis=p.bolge==='Therapeutic lumbar block';
      const alan = (d) => `<path d="${d}" fill="var(--c-clin)" fill-opacity=".28" stroke="var(--c-clin)" stroke-width="2.5" stroke-dasharray="5 3"/>`;
      if (torakal) {
        return '<image href="../img/agri/01f-toraks.webp" x="5" y="10" width="380" height="254"/>' +
          alan('M245 98 Q252 89 265 105 Q277 119 303 110 Q319 109 311 120 Q289 133 275 127 Q278 145 294 157 Q303 169 291 168 Q267 155 261 133 Q253 120 246 115Z') +
          S.t(195,290,'Dorsal and ventral rami',{a:'middle',c:'b'});
      }
      return '<image href="../img/agri/01f-omur.webp" x="76" y="5" width="238" height="253"/>' +
        alan(genis?'M234 76 C241 48 262 60 266 87 C274 116 270 148 282 183 C289 202 288 224 275 221 C258 211 249 183 241 174 C228 154 223 141 233 122 Q241 103 234 76Z':'M235 132 Q242 122 253 135 Q273 154 269 169 Q265 181 253 166 Q228 148 235 132Z') +
        S.t(195,290,genis?'Possible spread to adjacent levels':'Single level · 2 mL',{a:'middle',c:'b'});
    },
    metin:p=>bilgi(AG01F_DALLAR.yayilim.find(d=>d.ad===p.bolge)) +
      '<small>The coloured area shows the block distribution schematically. [[K7 s. 2053–2054]]</small>'
  });

  function resim(el, ad, dosya, baslik, boy, noktalar) {
    return SEKIL.cizim(el, {baslik, giris:AG01F_RESIM[ad][0],
      gorunumler:[{ad:baslik, resim:dosya,en:1024,boy,
        noktalar:noktalar.map(([x,y,etiket],i)=>({x,y,ad:etiket,metin:AG01F_RESIM[ad][i]}))}]
    });
  }
  VIZ.ag01f_yuz = el => resim(el,'yuz','../img/agri/01f-yuz.webp','Bony landmarks of the face',1121,[
    [670,375,'Supraorbital notch'],[669,622,'Infraorbital foramen'],[645,977,'Mental foramen']
  ]);
  VIZ.ag01f_skapula = el => resim(el,'skapula','../img/agri/01f-skapula.webp','Scapula, posterior view',1064,[
    [550,162,'Suprascapular notch'],[225,165,'Suprascapular fossa']
  ]);
  VIZ.ag01f_pozisyon = el => resim(el,'pozisyon','../img/agri/01f-pozisyon.webp','Cervical block position',683,[
    [415,162,'Head direction'],[509,604,'Upright trunk']
  ]);
})();
