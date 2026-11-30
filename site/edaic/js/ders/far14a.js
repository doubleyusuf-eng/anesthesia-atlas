(function () {
  'use strict';
  const VIZ = window.VIZ;
  const color = SEKIL.renk;
  const middle = { a: 'middle', c: 'b' };
  const wave = t => Math.sin(t * Math.PI * 2);
  const group = (transform, svg) => `<g transform="${transform}">${svg}</g>`;
  const path = (d, fill, stroke, width = 2) =>
    `<path d="${d}" fill="${color(fill)}" stroke="${color(stroke)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const oval = (x, y, rx, ry, fill, stroke = 'none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color(fill)}" stroke="${color(stroke)}" stroke-width="2"/>`;

  // İki görünüm aynı ölçekte çizilir.
  function pair(S, left, right) {
    return [left, right].map(([title, svg], i) => {
      const x = S.dar ? S.w / 2 : S.w * (i ? 0.75 : 0.25);
      const y = S.dar ? 93 + i * 170 : 104;
      return group(`translate(${x} ${y})`, S.t(0, -65, title, middle) + svg);
    }).join('');
  }

  function scene(el, title, control, options, draw, caption) {
    return SEKIL.sahne(el, {
      baslik: title, vb: [640, 204], vbDar: [360, 346], hareket: true,
      secenek: { id: 'secim', ad: control, liste: options.map(([d, ad]) => ({ d, ad })) },
      ciz: (S, t, p) => draw(S, t, p.secim), metin: p => caption[p.secim]
    });
  }

  // Enine kesitte dış sınır sabit kalır; kas tonusu lümen çapını değiştirir.
  function vessel(radius, t, vein = false) {
    const flat = vein ? 0.71 : 0.83;
    const lumen = radius + wave(t * 0.65) * 0.9;
    let svg = oval(0, 5, 84, 63 * flat, 'clin-soft', 'clin')
      + oval(0, 5, 77, 57 * flat, 'clin-soft', 'clin');
    for (let i = 0; i < 16; i++) {
      const angle = i * Math.PI / 8;
      const x = (77 + lumen * 1.17 + 3) / 2 * Math.cos(angle);
      const y = 5 + ((61 + lumen) * flat + 3) / 2 * Math.sin(angle);
      svg += group(`translate(${x} ${y}) rotate(${i * 22.5 + 90})`, oval(0, 0, 5, 1.4, 'clin'));
    }
    svg += oval(0, 5, lumen * 1.17 + 3, lumen * flat + 3, 'basic-soft', 'basic')
      + oval(0, 5, lumen * 1.17, lumen * flat, 'paper');
    for (const [dx, dy, a] of [ [-0.4,-0.16,-20], [0.35,0.03,17], [-0.08,0.41,-8] ]) {
      svg += group(`translate(${dx*lumen} ${5+dy*lumen*flat}) rotate(${a})`,
        oval(0, 0, 6.5, 3.6, 'crit-soft', 'crit') + oval(0, 0, 2.8, 1.2, 'crit'));
    }
    return svg;
  }

  function terminal(t, release) {
    let svg = path('M-23 -49 L-22 -38 C-22 -25 -53 -25 -65 -8 Q-77 14 -52 20 Q-25 28 -7 22 Q0 12 8 23 Q38 28 57 17 C80 -1 46 -23 28 -28 Q20 -32 20 -49',
      'basic-soft', 'basic', 3);
    for (const [x,y] of [ [-39,3], [-13,-11], [16,-7], [40,7] ]) {
      svg += oval(x,y,8,7,'paper','basic') + oval(x-2,y,2,2,'accent') + oval(x+3,y-2,2,2,'accent');
    }
    for (let i=0; i<release; i++) {
      const u = (t*0.5 + (i+0.5)/release) % 1;
      svg += oval(Math.sin(i*2.1)*(4+49*u), 21+37*u, 3,3,'accent');
    }
    return svg + path('M-92 69 Q0 51 92 69 L92 76 Q0 61 -92 76 Z','basic-soft','basic');
  }

  function platelets(t, clustered) {
    let svg = '';
    for (const [x,y,a] of [ [-64,-19,-20], [53,-23,14], [-52,38,23], [62,38,-31], [1,7,2] ]) {
      const k = clustered ? 0.40 + 0.025 * wave(t*0.4) : 1;
      const body = path('M-16 0 Q-22 -8 -10 -10 L-8 -15 -3 -10 Q4 -12 10 -7 L16 -10 13 -4 Q23 2 13 8 L14 13 7 10 Q-6 16 -14 7 L-20 9 Z',
        'clin-soft','clin');
      svg += group(`translate(${x*k} ${y*k+6}) rotate(${a+3*wave(t*0.33)})`,
        body + oval(-3,-1,3,2,'clin') + oval(4,4,2,1.5,'clin'));
    }
    return svg;
  }

  VIZ.a14a_uyari = el => scene(el, 'Reseptör uyarısından önce ve sonra', 'Reseptör',
    [ ['a1','Postsinaptik α₁'], ['a2','Postsinaptik α₂'], ['pre','Presinaptik α₂'] ],
    (S,t,key) => {
      const before = key === 'a1' ? vessel(45,t) : key === 'a2' ? platelets(t,false) : terminal(t,11);
      const after = key === 'a1' ? vessel(24,t) : key === 'a2' ? platelets(t,true) : terminal(t,2);
      return pair(S, ['Uyarı öncesi', before], ['Uyarı sonrası', after]);
    }, {
      a1:'α₁ uyarısıyla damar düz kası kasılır ve lümen daralır. [[K3 s. 227]]',
      a2:'Postsinaptik α₂ uyarısıyla trombositler kümelenir. [[K3 s. 227]]',
      pre:'Sinir ucundaki α₂ uyarısı noradrenalin salınımını baskılar. [[K3 s. 227]]'
    });

  VIZ.a14a_fentolamin = el => scene(el, 'Damar ve sinir ucunda fentolamin etkisi', 'Durum',
    [ ['ilac','Fentolaminle'], ['once','Blokaj öncesi'] ],
    (S,t,key) => pair(S, ['Damar kesiti · α₁', vessel(key === 'ilac' ? 54 : 32,t)],
      ['Sinir ucu · α₂', terminal(t,key === 'ilac' ? 15 : 4)]), {
      ilac:'Lümen genişler ve basınç düşer. Sinir ucundan noradrenalin salınımı kolaylaşır, kalp hızı ve debisi artar. [[K3 s. 226]]',
      once:'Fentolaminin iki etkisini karşılaştırmak için blokaj öncesi damar lümenini ve noradrenalin salınımını izleyin. [[K3 s. 226]]'
    });

  function membrane() {
    let svg = '';
    for (let x=-94; x<=95; x+=9) {
      for (const [y,dir] of [ [3,1], [38,-1] ]) {
        svg += path(`M${x-1} ${y} l-2 ${dir*8} 3 ${dir*6} M${x+1} ${y} l2 ${dir*8} -2 ${dir*6}`,'none','muted')
          + oval(x,y,4,3.4,'basic-soft','basic');
      }
    }
    return svg;
  }

  function receptor() {
    let svg = '';
    for (let i=0; i<7; i++) {
      const x=-26+8*i, y=(i===2 || i===3) ? -6 : -16 + (i%2)*4;
      svg += path(`M${x-4} ${y+3} Q${x} ${y-8} ${x+5} ${y+2} L${x+8} 42 Q${x+4} 55 ${x} 45 Z`,
        i%2 ? 'basic' : 'basic-soft','basic');
      if (i<6) svg += path(i%2 ? `M${x+4} ${y} q6 -9 10 1` : `M${x+4} 47 q4 9 9 0`,'none','basic');
    }
    return svg;
  }

  function ligand(y) {
    return group(`translate(-3 ${y})`, path('M-11 -8 Q-4 -14 1 -9 L5 -5 12 -6 14 -1 6 5 2 4 -2 10 -9 6 -7 1 Z','clin-soft','clin',3));
  }

  function bound() {
    return receptor() + ligand(-17) + path('M5 -16 L12 -9','none','clin',4);
  }

  VIZ.a14a_bag = el => scene(el, 'Zarda geri dönüşümsüz bağlanma ve reseptör yenilenmesi', 'Süreç',
    [ ['bag','Kovalent bağlanma'], ['yeni','Reseptör yenilenmesi'] ],
    (S,t,key) => {
      if (key === 'bag') return pair(S,
        ['Reaktif ara ürün', membrane()+receptor()+ligand(-43 + 26*Math.min(t/2,1))],
        ['Kovalent bağ', membrane()+bound()]);
      return pair(S, ['Bloke reseptör', membrane()+bound()],
        ['Yeni α-reseptör', membrane()+'<g opacity="'+(0.22+0.78*Math.min(t/2,1))+'">'+receptor()+'</g>']);
    }, {
      bag:'Reaktif ara ürün reseptöre kovalent bağlanır. Oluşan blokaj geri dönüşümsüzdür. [[K3 s. 227]]',
      yeni:'Plazma yarılanma ömrü yaklaşık 24 saattir. Yeni α-reseptörler sentezlenirken etki 3 gün sürebilir. [[K3 s. 228]]'
    });

  function heart(t) {
    const beat = 1-0.065*Math.pow(Math.max(0,wave(t*1.45)),2);
    return group(`scale(${beat})`,
      path('M-8 -18 Q-15 -49 1 -50 Q20 -56 26 -36 L18 -31 Q11 -48 3 -40 Q-1 -33 4 -18 Z','crit-soft','crit',3)
      + path('M-37 -32 L-42 -49 -28 -52 -22 -31 M8 -19 Q15 -37 42 -40 L47 -28 Q24 -25 19 -6 Z','basic-soft','basic',3)
      + path('M-17 -28 C-36 -43 -58 -21 -48 7 C-40 29 -3 52 23 64 C33 47 48 11 40 -12 Q33 -37 11 -26 Q-3 -32 -17 -28 Z','clin-soft','clin',3)
      + path('M-14 -18 C6 -9 1 18 24 50 M-1 4 L-18 12 M5 20 L20 10','none','clin',2));
  }

  function pressure(S) {
    return path('M-59 27 A62 62 0 1 1 59 27','none','line',9)
      + path('M13 -59 A62 62 0 0 1 55 -29','none','clin',9)
      + S.ok([ [0,8], [42,-30] ], {renk:'clin',w:4})
      + oval(0,8,6,6,'clin') + S.t(0,53,'Artabilir',{a:'middle',c:'k'});
  }

  VIZ.a14a_selektif = el => scene(el, 'Selektif antagonistlerin dolaşım etkileri', 'İlaç',
    [ ['p','Prazosin · α₁'], ['y','Yohimbin · α₂'] ],
    (S,t,key) => {
      if (key === 'y') return pair(S, ['Kalp hızı ↑', heart(t)], ['Kan basıncı', pressure(S)]);
      const dilated = 32 + 20 * (0.5 - 0.5*Math.cos(Math.PI * Math.min(t/2,1)));
      return pair(S, ['Arter genişler',vessel(dilated,t)], ['Ven genişler',vessel(dilated+4,t,true)]);
    }, {
      p:'Arter ve venler genişler. Diyastolik basınç en çok düşer, refleks taşikardi çok azdır veya görülmez. [[K3 s. 228]]',
      y:'Kalp hızı ve basınç artabilir. Dolaşım yanıtı değişkendir ve ortostatik hipotansiyon gelişebilir. [[K3 s. 229]]'
    });
})();
