(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.ag01d_dagilim = el => SEKIL.cizim(el, {
    baslik:'Distal sensory loss in diabetic polyneuropathy',
    giris:'The numbness in the coloured areas is bilateral. [[K7 s. 2017]]',
    gorunumler:[{ ad:'Anterior view', resim:'../img/agri/01d-dagilim.webp', en:1024, boy:1536,
      noktalar:[
        { x:143, y:722, ad:'Glove distribution', metin:'Symmetrical numbness in the hands may be accompanied by paraesthesia, dysaesthesia or pain. [[K7 s. 2017]]' },
        { x:630, y:1455, ad:'Stocking distribution', metin:'Sensory loss in the feet can lead to repeated trauma, and loss of proprioception to difficulty walking. [[K7 s. 2017]]' },
      ] }],
  });

  // İki alternatif her zaman görünür. Seçim, ilgili yolu ve klinik okumayı vurgular.
  function ayrim(el, baslik, soru, dallar) {
    return SEKIL.adim(el, {
      baslik, vb:[560,246], vbDar:[360,246], oto:false, adimlar:dallar,
      ortak(S, i) {
        const orta = S.w / 2, yaricap = S.dar ? 100 : 132;
        let svg = S.cizgi([ [orta,8], [orta+yaricap,64], [orta,120], [orta-yaricap,64], [orta,8] ],
          { renk:'basic', dolgu:'basic-soft' }) + S.t(orta,59,soru,{ a:'middle', c:'b' });
        dallar.forEach((dal, j) => {
          const x = S.w * (j ? .75 : .25), renk = i === j ? 'clin' : 'muted';
          const dir = j ? 1 : -1;
          svg += S.ok([ [orta + dir*yaricap*.5,92], [x,119], [x,170] ],{ renk, w:i === j ? 3 : 1.6, kesik:i !== j }) +
            S.t(x + dir*10,148,dal.yanit,{ a:j ? 'start' : 'end', renk, c:'b' }) +
            S.kutu(x - S.w*.232,176,S.w*.464,57,{ yazi:dal.son, renk, dolgu:i === j ? 'clin-soft' : 'paper' });
        });
        return svg;
      },
    });
  }

  VIZ.ag01d_tip = el => ayrim(el,'Distinguishing the two types of CRPS',['Nerve injury','documented?'],[
    { ad:'Injury not documented', yanit:'No', son:['CRPS type 1','Reflex sympathetic dystrophy'], metin:'In type 1 there is no documented nerve injury. [[K7 s. 2017]]' },
    { ad:'Injury documented', yanit:'Yes', son:['CRPS type 2','Causalgia'], metin:'In type 2 nerve injury is documented. Burning pain and autonomic findings can occur in both types. [[K7 s. 2017–2018]]' },
  ]);

  function yol(d, dolgu, cizgi='none', kalinlik=1.5) {
    return `<path d="${d}" fill="${dolgu}" stroke="${cizgi}" stroke-width="${kalinlik}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  const evreler = [
    { d:'oncu', ad:'Prodromal pain', zaman:'48–72 hours before', metin:'Pain often begins in the affected dermatome 48–72 hours before the rash. [[K7 s. 2019]]' },
    { d:'vezikul', ad:'Rash', zaman:'1–2 weeks', metin:'Vesicles clustered on an erythematous base extend along the dermatome. The rash usually lasts 1–2 weeks. [[K7 s. 2019]]' },
    { d:'phn', ad:'Possible neuralgia', zaman:'Months–years', metin:'Even after the rash has healed, severe radicular pain can persist in the same area for months or years. [[K7 s. 2020]]' },
  ];
  VIZ.ag01d_seyir = el => SEKIL.sahne(el, {
    baslik:'Appearance of the same dermatome during the course of zoster', vb:[520,267], vbDar:[360,267], hareket:true, sure:4,
    secenek:{ id:'evre', ad:'Clinical stage', liste:evreler },
    ciz(S,t,p) {
      const dokuntu = p.evre === 'vezikul';
      const beden = 'M115 14 Q119 30 102 36 C83 44 51 40 39 64 Q30 82 26 115 L19 173 Q26 181 41 179 L56 114 Q61 137 65 160 Q73 187 62 215 L59 226 Q130 239 201 226 Q189 195 194 173 Q204 138 205 114 L220 179 Q236 181 242 173 L234 108 Q230 66 217 55 Q204 44 181 41 Q145 39 145 14';
      let svg = '<g transform="translate('+ (S.w/2-130) +',0)">' +
        yol(beden,'var(--c-basic-soft)','var(--c-basic)') +
        '<g opacity=".13">'+yol('M46 65 Q72 55 110 46 Q100 69 94 94 Q70 87 60 71 Z M214 65 Q187 55 150 46 Q160 69 166 94 Q190 87 201 71 Z','var(--c-basic)') +
        yol('M62 117 Q72 158 91 176 Q83 144 83 124 Z M197 117 Q188 158 168 176 Q177 144 177 124 Z','var(--c-basic)')+'</g>' +
        yol('M130 42 Q127 91 130 135 T129 218 M73 61 Q70 95 95 108 Q105 98 111 69 M187 61 Q190 95 165 108 Q155 98 149 69','none','var(--muted)',1.3);
      const alan = 'M134 122 Q166 125 202 111 L200 131 Q164 147 134 140 Z';
      svg += '<g opacity="'+ (dokuntu ? .46 : .27+.16*(1+Math.sin(t*Math.PI/2))) +'">'+yol(alan,'var(--crit)')+'</g>';
      if (dokuntu) {
        for (const [x,y] of [ [141,133], [159,132], [180,127], [194,123] ]) {
          for (const [dx,dy,r] of [ [0,-3,3.6], [-4,2,2.8], [4,2,3.2] ]) {
            svg += S.daire(x+dx,y+dy,r,{ dolgu:'crit-soft', renk:'crit', w:1 }) +
              S.daire(x+dx-1,y+dy-1,.8,{ dolgu:'paper', renk:'paper', w:.4 });
          }
        }
      }
      return svg+'</g>'+S.t(S.w/2,255,evreler.find(e=>e.d===p.evre).zaman,{ a:'middle', c:'b' });
    },
    metin:p=>'The colour shows the affected area. '+evreler.find(e=>e.d===p.evre).metin,
  });

  const ataklar = [
    { d:'gerilim', ad:'Tension-type', sure:'Hours–days', metin:'Squeezing pain is mostly bilateral. Tension in the neck muscles may accompany it. [[K7 s. 2022]]' },
    { d:'migren', ad:'Migraine', sure:'4–72 h', metin:'Throbbing pain is usually unilateral. Photophobia and nausea may accompany it. [[K7 s. 2022–2023]]' },
    { d:'kume', ad:'Cluster', sure:'30–120 min', metin:'Unilateral pain around the eye may be accompanied by ipsilateral lacrimation or ptosis. [[K7 s. 2023]]' },
  ];
  VIZ.ag01d_atak = el => SEKIL.sahne(el, {
    baslik:'Typical locations of headache', vb:[520,258], vbDar:[360,258],
    secenek:{ id:'atak', ad:'Syndrome', liste:ataklar },
    ciz(S,t,p) {
      const sec = ataklar.find(a=>a.d===p.atak);
      const yuz = 'M61 87 C55 37 82 14 117 14 C157 13 182 40 178 87 L174 128 Q170 155 146 179 Q133 194 118 194 Q103 193 86 176 Q66 157 62 128 Z';
      const alan = {
        gerilim:'M61 68 Q118 53 178 68 L178 86 Q117 71 61 86 Z',
        migren:'M119 16 C152 14 181 43 178 87 L175 111 Q148 88 123 79 Q116 52 119 16 Z',
        kume:'M126 98 C129 84 164 82 171 99 Q177 117 156 128 Q130 133 124 113 Z',
      };
      const detay = 'M74 91 Q84 85 104 93 M132 93 Q151 85 164 92 M74 105 Q89 94 103 105 Q91 113 74 105 M134 105 Q149 94 163 105 Q148 113 134 105 M117 106 Q116 119 111 132 Q117 137 125 132 M102 154 Q117 149 134 154 Q119 160 102 154';
      return '<g transform="translate('+(S.w/2-120)+',0)">' +
        yol('M90 171 Q94 200 80 208 L42 220 Q116 235 197 220 L155 207 Q143 198 148 171','var(--c-basic-soft)','var(--c-basic)') +
        yol('M63 93 C43 81 53 130 66 129 M175 94 C197 81 185 131 173 129','var(--c-basic-soft)','var(--c-basic)') +
        yol(yuz,'var(--c-basic-soft)','var(--c-basic)') +
        '<g opacity=".15">'+yol('M68 81 Q73 40 112 24 Q83 47 83 78 Z M172 81 Q167 44 147 34 Q166 62 160 84 Z M67 117 Q77 132 98 130 Q88 153 91 169 Q72 146 67 117 Z M169 117 Q159 132 140 130 Q150 153 147 169 Q164 148 169 117 Z','var(--c-basic)')+'</g>' +
        yol('M111 104 Q113 110 109 123 M124 104 Q125 114 128 125 M84 204 Q105 208 117 218 Q129 209 154 204','none','var(--muted)',1) +
        '<g opacity=".55">'+yol(alan[p.atak],'var(--crit)')+'</g>'+yol(detay,'none','var(--c-basic)',1.8)+'</g>'+
        S.t(S.w/2,249,sec.sure,{ a:'middle', c:'b' });
    },
    metin:p=>ataklar.find(a=>a.d===p.atak).metin,
  });

  VIZ.ag01d_yuz = el => SEKIL.cizim(el, {
    baslik:'Typical sites of temporal and trigeminal facial pain',
    giris:'Temporal arteritis can cause pain in the temple. In trigeminal neuralgia, pain may be felt in the cheek and jaw. [[K7 s. 2024]]',
    gorunumler:[{ ad:'Lateral view', resim:'../img/agri/01d-yuz.webp', en:1024, boy:1024, noktalar:[
      { x:498,y:365,ad:'Temple',metin:'In temporal arteritis the scalp is often tender. Involvement of the ophthalmic artery threatens vision. [[K7 s. 2024]]' },
      { x:295,y:579,ad:'Cheek · V2',metin:'Brief, unilateral, electric-shock-like attacks of pain can occur in the territory of the maxillary branch. [[K7 s. 2024]]' },
      { x:217,y:808,ad:'Jaw · V3',metin:'Touching a trigger point in the territory of the mandibular branch can start an attack of pain. [[K7 s. 2024]]' },
    ] }],
  });

  VIZ.ag01d_temas = el => SEKIL.cizim(el, {
    baslik:'Vascular contact at the exit of the trigeminal root from the brainstem',
    giris:'The superior cerebellar artery can cause neuralgia by compressing the trigeminal nerve as it emerges from the brainstem. [[K7 s. 2024]]',
    gorunumler:[{
      ad:'Close-up of the root exit', resim:'../img/agri/01d-trigeminal.webp', en:1024, boy:683,
      noktalar:[
        { x:545, y:183, ad:'Superior cerebellar artery', metin:'Compression of the trigeminal nerve by this artery can lead to neuralgia. [[K7 s. 2024]]' },
        { x:695, y:274, ad:'Trigeminal nerve', metin:'In neuralgia the pain is usually in the V2 or V3 distribution. [[K7 s. 2024]]' },
        { x:456, y:261, ad:'Contact at the root exit', metin:'Compression may be seen where the nerve emerges from the brainstem. [[K7 s. 2024]]' },
      ],
    }],
  });

  VIZ.ag01d_karin = el => ayrim(el,'Response to the TAP block',['Did the TAP block','reduce the pain?'],[
    { ad:'Relief present', yanit:'Yes', son:['Treatment directed','at the abdominal wall'], metin:'Pain relief suggests an abdominal wall origin. Anterior cutaneous nerve block or trigger point injection can be considered. [[K7 s. 2024–2025]]' },
    { ad:'No relief', yanit:'No', son:['Evaluate visceral and','central causes'], metin:'If the local anaesthetic provides no relief during its expected duration of action, either origin remains possible. [[K7 s. 2025]]' },
  ]);

  VIZ.ag01d_basamak = el => ayrim(el,'Route of administration in cancer pain',['Is the oral route effective and','usable?'],[
    { ad:'Oral route suitable', yanit:'Yes', son:['Choose an oral','analgesic by severity'], metin:'Most patients receive oral treatment at regular intervals, with additional short-acting medication available for breakthrough pain. [[K7 s. 2025]]' },
    { ad:'Oral route inadequate', yanit:'No', son:['Switch to','parenteral treatment'], metin:'Refractory pain, inability to take drugs by mouth or inadequate enteral absorption requires parenteral treatment. [[K7 s. 2025]]' },
  ]);
})();
