(function () {
  'use strict';
  const VIZ = window.VIZ;
  const merkez = { a: 'middle', c: 'b' };

  // Aynı molekül ailesinde atom konumları sabittir. Bağlar atom dizinlerini kullanır.
  // Bağ kaydının son iki alanı bağ derecesi ve varsa kama yönüdür.
  const amp = {
    atoms: [
      [72, 0, "N"], [36, 0, "C"], [18, -31, "N"], [-18, -31, "C"], [-36, 0, "N"], [-18, 31, "C"],
      [18, 31, "C"], [29, 65, "N"], [0, 87, "C"], [-29, 65, "N"], [-63, 77, "C"], [-92, 55, "O"],
      [-122, 77, "C"], [-156, 65, "C"], [-163, 30, "O"], [-198, 19, "P"], [-186, -15, "O"], [-209, 53, "O"],
      [-232, 8, "O"], [-110, 111, "C"], [-132, 140, "O"], [-74, 111, "C"], [-53, 140, "O"],
    ],
    bonds: [
      [0, 1, 1, 0], [1, 2, 1, 0], [2, 3, 2, 0], [3, 4, 1, 0], [4, 5, 2, 0], [5, 6, 1, 0],
      [6, 7, 1, 0], [7, 8, 2, 0], [8, 9, 1, 0], [10, 9, 1, 1], [10, 11, 1, 0], [11, 12, 1, 0],
      [12, 13, 1, 1], [13, 14, 1, 0], [14, 15, 1, 0], [15, 16, 2, 0], [15, 17, 1, 0], [15, 18, 1, 0],
      [12, 19, 1, 0], [19, 20, 1, 6], [19, 21, 1, 0], [21, 22, 1, 6], [6, 1, 2, 0], [21, 10, 1, 0],
      [9, 5, 1, 0],
    ],
  };
  const katekol = {
    atoms: [
      [126, 31, "N"], [90, 31, "C"], [72, 0, "C"], [36, 0, "C"], [18, -31, "C"], [-18, -31, "C"],
      [-36, 0, "C"], [-72, 0, "O"], [-18, 31, "C"], [-36, 62, "O"], [18, 31, "C"],
    ],
    bonds: [
      [0, 1, 1, 0], [1, 2, 1, 0], [2, 3, 1, 0], [3, 4, 1, 0], [4, 5, 2, 0], [5, 6, 1, 0],
      [6, 7, 1, 0], [6, 8, 2, 0], [8, 9, 1, 0], [8, 10, 1, 0], [10, 3, 2, 0],
    ],
  };
  const fenobarbiton = {
    atoms: [
      [97, -11, "C"], [64, -23, "C"], [36, 0, "C"], [64, 23, "C"], [57, 59, "C"], [85, 82, "C"],
      [119, 69, "C"], [125, 34, "C"], [97, 11, "C"], [18, -31, "C"], [36, -62, "O"], [-18, -31, "N"],
      [-36, 0, "C"], [-72, 0, "O"], [-18, 31, "N"], [18, 31, "C"], [36, 62, "O"],
    ],
    bonds: [
      [0, 1, 1, 0], [1, 2, 1, 0], [2, 3, 1, 0], [3, 4, 2, 0], [4, 5, 1, 0], [5, 6, 2, 0],
      [6, 7, 1, 0], [7, 8, 2, 0], [2, 9, 1, 0], [9, 10, 2, 0], [9, 11, 1, 0], [11, 12, 1, 0],
      [12, 13, 2, 0], [12, 14, 1, 0], [14, 15, 1, 0], [15, 16, 2, 0], [15, 2, 1, 0], [8, 3, 1, 0],
    ],
  };
  const pentobarbiton = {
    atoms: [
      [97, -11, "C"], [64, -23, "C"], [36, 0, "C"], [64, 23, "C"], [57, 59, "C"], [97, 11, "C"],
      [125, 34, "C"], [159, 22, "C"], [18, -31, "C"], [36, -62, "O"], [-18, -31, "N"], [-36, 0, "C"],
      [-72, 0, "O"], [-18, 31, "N"], [18, 31, "C"], [36, 62, "O"],
    ],
    bonds: [
      [0, 1, 1, 0], [1, 2, 1, 0], [2, 3, 1, 0], [3, 4, 1, 0], [3, 5, 1, 0], [5, 6, 1, 0],
      [6, 7, 1, 0], [2, 8, 1, 0], [8, 9, 2, 0], [8, 10, 1, 0], [10, 11, 1, 0], [11, 12, 2, 0],
      [11, 13, 1, 0], [13, 14, 1, 0], [14, 15, 2, 0], [14, 2, 1, 0],
    ],
  };
  const midazolam = {
    atoms: [
      [69, -69, "C"], [87, -38, "C"], [122, -34, "N"], [129, 2, "C"], [98, 19, "C"], [72, -5, "N"],
      [36, 0, "C"], [18, -31, "C"], [-18, -31, "C"], [-36, 0, "C"], [-72, 0, "Cl"], [-18, 31, "C"],
      [18, 31, "C"], [31, 65, "C"], [7, 91, "C"], [-28, 83, "C"], [-53, 109, "C"], [-42, 144, "C"],
      [-7, 152, "C"], [17, 125, "C"], [52, 133, "F"], [66, 75, "N"], [95, 55, "C"],
    ],
    bonds: [
      [0, 1, 1, 0], [1, 2, 2, 0], [2, 3, 1, 0], [3, 4, 2, 0], [4, 5, 1, 0], [5, 6, 1, 0],
      [6, 7, 1, 0], [7, 8, 2, 0], [8, 9, 1, 0], [9, 10, 1, 0], [9, 11, 2, 0], [11, 12, 1, 0],
      [12, 13, 1, 0], [13, 14, 1, 0], [14, 15, 2, 0], [15, 16, 1, 0], [16, 17, 2, 0], [17, 18, 1, 0],
      [18, 19, 2, 0], [19, 20, 1, 0], [13, 21, 2, 0], [21, 22, 1, 0], [5, 1, 1, 0], [12, 6, 2, 0],
      [19, 14, 1, 0], [22, 4, 1, 0],
    ],
  };
  const morfin = {
    atoms: [
      [72, 0, "C"], [19, 0, "N"], [10, -17, "C"], [-10, -17, "C"], [-36, 0, "C"], [-25, -34, "C"],
      [8, -49, "C"], [12, -85, "C"], [-17, -106, "C"], [-50, -91, "C"], [-79, -112, "O"], [-54, -55, "C"],
      [-83, -34, "O"], [-72, 0, "C"], [-90, 31, "C"], [-126, 31, "O"], [-72, 62, "C"], [-36, 62, "C"],
      [-18, 31, "C"], [18, 31, "C"], [-4, 2, "C"],
    ],
    bonds: [
      [0, 1, 1, 0], [1, 2, 1, 0], [2, 3, 1, 0], [3, 4, 1, 0], [4, 5, 1, 6], [5, 6, 2, 0],
      [6, 7, 1, 0], [7, 8, 2, 0], [8, 9, 1, 0], [9, 10, 1, 0], [9, 11, 2, 0], [11, 12, 1, 0],
      [12, 13, 1, 0], [13, 14, 1, 0], [14, 15, 1, 6], [14, 16, 1, 0], [16, 17, 2, 0], [17, 18, 1, 0],
      [18, 19, 1, 0], [19, 20, 1, 6], [19, 1, 1, 0], [13, 4, 1, 6], [18, 4, 1, 6], [11, 5, 1, 0],
      [20, 6, 1, 0],
    ],
  };
  function etiket(S, x, y, ad, renk = 'ink') {
    return '<g class="a08a-atom">' + S.t(x, y + 5, ad, { ...merkez, renk }) + '</g>';
  }

  function molekul(S, model, ayar = {}) {
    const { gizli = [], vurgu = [], adlar = {}, x = 0, y = 0, olcek = 1 } = ayar;
    let baglar = '', atomlar = '';
    for (const [i, j, derece, kama] of model.bonds) {
      if (gizli.includes(i) || gizli.includes(j)) continue;
      const [ax, ay] = model.atoms[i], [bx, by] = model.atoms[j];
      const uzunluk = Math.hypot(bx - ax, by - ay);
      const nx = (ay - by) / uzunluk, ny = (bx - ax) / uzunluk;
      const renk = vurgu.includes(i) && vurgu.includes(j) ? 'clin' : 'ink';
      const ciz = (a,b,w = 2) => S.cizgi([a,b], { renk,w });
      if (kama === 6) {
        for (let k = 1; k <= 7; k++) {
          const u = k / 7, cx = ax + u * (bx - ax), cy = ay + u * (by - ay);
          baglar += ciz([cx - 3*u*nx, cy - 3*u*ny], [cx + 3*u*nx, cy + 3*u*ny], 1.3);
        }
      } else if (kama === 1) {
        baglar += S.cizgi([ [ax,ay], [bx-3*nx,by-3*ny], [bx+3*nx,by+3*ny], [ax,ay] ], { renk, dolgu:renk,w:1 });
      } else {
        for (const d of derece === 2 ? [-2.2,2.2] : [0]) {
          baglar += ciz([ax+d*nx,ay+d*ny], [bx+d*nx,by+d*ny]);
        }
      }
    }
    model.atoms.forEach(([ax,ay,atom], i) => {
      if (gizli.includes(i)) return;
      const ad = adlar[i] ?? (atom === 'C' ? '' : atom);
      if (ad) atomlar += etiket(S, ax, ay, ad, vurgu.includes(i) ? 'clin' : 'ink');
    });
    return '<g transform="translate('+ (S.w/2+x)+' '+y+') scale('+olcek+')">'+baglar+atomlar+'</g>';
  }

  function sahne(el, baslik, secim, adlar, ciz, metin, ek = {}) {
    return SEKIL.sahne(el, {
      baslik, vb:[500,270], vbDar:[360,270],
      secenek:{id:'secim', ad:secim, liste:adlar.map(ad => ({d:ad, ad}))},
      ciz:(S,t,p) => ciz(S,p.secim,t), metin:p => metin(p.secim), ...ek,
    });
  }

  VIZ.a08a_tasarim = el => sahne(el, 'Grupo funcional y agua', 'Extremo de cadena',
    ['Hidroxilo', 'Amina', 'Hidrocarburo'], (S, ad, t) => {
      const x = S.w / 2 - 22, y = 129, polar = ad !== 'Hidrocarburo';
      const u = (1 + Math.cos(t * Math.PI / 4)) / 2;
      const iskelet = [ [x-99,y+15], [x-75,y], [x-52,y+15], [x-28,y] ];
      if (polar) iskelet.push([x,y+15]);
      let s = S.cizgi(iskelet, {w:3});
      if (polar) s += etiket(S,x+5,y+15,ad === 'Amina' ? 'NH₂' : 'OH','clin');
      for (const [i, aci] of [-1.22,0,1.16].entries()) {
        const mesafe = polar ? 48 + 28*u : 94 + 5*Math.sin(t+i);
        const wx = x+5 + mesafe*Math.cos(aci), wy = y+15 + mesafe*Math.sin(aci);
        const alici = i === 1 && polar;
        const don = aci + (polar ? (alici ? 0 : Math.PI-.91) : t*.35+i);
        const nokta = a => [wx+17*Math.cos(a), wy+17*Math.sin(a)];
        const h1 = nokta(don-.91), h2 = nokta(don+.91);
        if (polar && u < .6) s += S.cizgi([ [x+5+15*Math.cos(aci),y+15+15*Math.sin(aci)], alici ? [wx,wy] : h2 ], {kesik:true,renk:'basic',w:1.4});
        s += S.cizgi([h1,[wx,wy],h2], {renk:'basic',w:3})
          + S.daire(wx,wy,9,{renk:'basic',dolgu:'basic-soft'})
          + S.daire(...h1,6,{renk:'basic',dolgu:'paper'}) + S.daire(...h2,6,{renk:'basic',dolgu:'paper'});
      }
      return s + S.t(S.w/2+70,241,'Agua (H₂O)',{...merkez,renk:'basic'});
    }, ad => (ad === 'Hidrocarburo' ? 'Un esqueleto apolar interactúa débilmente con el agua.' :
      (ad === 'Amina' ? 'Amina' : 'Hidroxilo')+' (grupo funcional) puede aumentar la solubilidad al interactuar con el agua.')+' [[K3 s. 89]]',
    {hareket:true,sure:8});

  VIZ.a08a_nukleotid = el => sahne(el,'Adenina → nucleótido','Estructura',
    ['Nucleótido','Nucleósido','Base'], (S,ad) => {
      const baz = ad === 'Base', fosfat = ad === 'Nucleótido';
      const gizli = amp.atoms.map((_,i)=>i).filter(i => baz ? i >= 10 : !fosfat && i >= 15 && i <= 18);
      const vurgu = amp.atoms.map((_,i)=>i).filter(i => baz ? i < 10 : fosfat ? i >= 14 && i <= 18 : i >= 10);
      return molekul(S,amp,{gizli,vurgu,x: baz ? -16 : fosfat ? 75 : 43,y:78,olcek:.93,
        adlar:{0:'NH₂',9:baz?'NH':'N',14:fosfat?'O':'HO',17:'OH',18:'HO',20:'HO',22:'OH'}})
        + S.t(S.w/2,245,baz?'Adenina':fosfat?'Adenosina + fosfato':'Adenina + ribosa',merkez);
    },ad=>({'Base':'La adenina es una base púrica.','Nucleósido':'Al unir la ribosa a la base se forma adenosina.',
      'Nucleótido':'Al unir un fosfato al azúcar de la adenosina se forma un nucleótido.'}[ad])+' [[K3 s. 90]]');

  VIZ.a08a_katekol = el => sahne(el,'Catecol y etilamina','Qué estructura seguir',['Catecol','Etilamina'],(S,ad)=>{
    const halka = ad === 'Catecol', x = -24, y = 120;
    return molekul(S,katekol,{x,y,vurgu:halka?[3,4,5,6,7,8,9,10]:[0,1,2,3],adlar:{0:'NH₂',7:'HO',9:'OH'}})
      + S.t(S.w/2+x+72,y-13,'β',merkez) + S.t(S.w/2+x+90,y+54,'α',merkez);
  },ad=>(ad === 'Catecol' ? 'Dos hidroxilos adyacentes definen el anillo de catecol. La COMT reconoce esta estructura.' :
    'Del extremo amino hacia el anillo, primero viene el carbono α y después el carbono β.')+' [[K3 s. 91]]');

  VIZ.a08a_barbiturat = el => sahne(el,'Núcleo barbitúrico','Fármaco',['Fenobarbital','Pentobarbital','Tiopental'],(S,ad)=>{
    const fen = ad === 'Fenobarbital', tiyo = ad === 'Tiopental';
    const model = fen ? fenobarbiton : pentobarbiton;
    const adlar = fen ? {11:'NH',14:'NH'} : {10:'NH',13:'NH',12:tiyo?'S':'O'};
    return molekul(S,model,{x:-27,y:131,adlar,vurgu:fen?[0,1,2,3,4,5,6,7,8,12,13]:[0,1,2,3,4,5,6,7,11,12]})
      + S.t(S.w/2+12,119,'5',{c:'k',renk:'clin'});
  },ad=>({'Fenobarbital':'El fenobarbital porta un grupo ceto. En el quinto carbono hay un anillo de fenilo.',
    'Pentobarbital':'En el pentobarbital se conserva el grupo ceto. La cadena lateral del quinto carbono es distinta de la del fenobarbital.',
    'Tiopental':'Compare con el pentobarbital. En el tiopental, el grupo tio (=S) sustituye al grupo ceto (=O).'}[ad])+' [[K3 s. 92]]');

  VIZ.a08a_midazolam = el => sahne(el,'Equilibrio del anillo del midazolam','Medio',['Ampolla','Plasma'],(S,ad)=>{
    const acik = ad === 'Ampolla';
    // Ketonda karbonil O ve amin ucu ayrıdır. Kapalı biçimde bu konumda C=N vardır.
    const model = acik ? {
      atoms:midazolam.atoms.map((a,i)=>i === 21 ? [104,90,'N'] : a).concat([ [49,87,'O'] ]),
      bonds:midazolam.bonds.filter(([i,j]) => i !== 13 || j !== 21).concat([ [13,23,2,0] ]),
    } : midazolam;
    return molekul(S,model,{x:-22,y:94,olcek:.95,adlar:acik?{21:'NH₂'}:{},vurgu:acik?[13,23,21,22]:[13,21]});
  },ad=>(ad === 'Ampolla' ? 'En la ampolla, el anillo de siete miembros está abierto. Esta forma es soluble en agua.' :
    'En el plasma, el anillo se cierra. La forma cerrada es más liposoluble.')+' [[K3 s. 93]]');

  VIZ.a08a_ester = el => sahne(el,'Orientación de los dos enlaces éster','Fármaco',['Atracurio','Mivacurio'],(S,ad)=>{
    const atra = ad === 'Atracurio', x = S.w/2, y = 120;
    let s = '';
    for (const yon of [-1,1]) {
      const p = (a,b) => [x+yon*a,y+b];
      const ciz = (pts,renk='ink',kesik=false) => S.cizgi(pts.map(([a,b])=>p(a,b)),{renk,kesik});
      // Bitişik iki halka ve azottan zincire devam eden kısaltılmış bölüm.
      s += ciz([ [105,0],[115,-17],[135,-17],[145,0],[135,17],[115,17],[105,0] ])
        + ciz([ [135,-17],[145,-34],[165,-34],[175,-17],[165,0],[145,0] ])
        + ciz([ [141,-17],[149,-29] ]) + ciz([ [162,-28],[169,-17] ]) + ciz([ [162,-5],[149,-5] ])
        + ciz([ [105,0],[99,-21] ]) + ciz([ [115,17],[118,35] ])
        + ciz([ [105,0],[78,11] ],'muted',true)
        + ciz([ [78,11],[55,0],[29,13],[16,6] ],'clin');
      const carbon = atra ? 55 : 29, h = atra ? 0 : 13;
      s += ciz([ [carbon-2,h],[carbon-2,h-30] ],'clin') + ciz([ [carbon+2,h],[carbon+2,h-30] ],'clin')
        + etiket(S,...p(carbon,h-34),'O','clin') + etiket(S,...p(atra?29:55,atra?13:0),'O','clin')
        + etiket(S,...p(105,0),'N⁺') + etiket(S,...p(118,39),'R');
    }
    s += S.cizgi([ [x-16,y+6],[x+16,y+6] ],{kesik:true,renk:'muted'});
    if (atra) s += S.ok([ [x-105,y+64],[x+105,y+64] ],{cift:true,renk:'basic'})
      + S.t(x,y+88,'N⁺–N⁺  ≈ 1 nm',merkez);
    return s;
  },ad=>(ad === 'Atracurio'?'En el atracurio, la orientación de los enlaces éster facilita la degradación de Hofmann.':
    'En el mivacurio, los enlaces éster tienen sentido opuesto y no permiten la degradación de Hofmann.')+' R: grupo lateral; las líneas discontinuas indican tramos acortados de la cadena. [[K3 s. 93]]');

  VIZ.a08a_morfin = el => sahne(el,'Glucurónidos de la morfina','Punto de unión',['posición 3','posición 6'],(S,ad)=>{
    const uc = ad === 'posición 3', idx = uc ? 10 : 15, [ox,oy] = morfin.atoms[idx];
    const x = S.w/2+36,y = 155;
    return molekul(S,morfin,{x:36,y,adlar:{10:uc?'O':'HO',15:uc?'HO':'O'},vurgu:uc?[9,10]:[14,15]})
      + S.cizgi([ [x+ox-9,y+oy],[x+ox-25,y+oy] ],{renk:'clin'})
      + S.t(x+ox-29,y+oy+5,'GlcA',{a:'end',c:'b',renk:'clin'})
      + S.t(x+ox+3,y+oy-13,uc?'3':'6',{c:'k',renk:'clin'});
  },ad=>(ad === 'posición 3'?'El grupo glucuronilo (GlcA) se une al oxígeno fenólico. El 3-glucurónido de la morfina es inactivo.':
    'El grupo glucuronilo (GlcA) se une al oxígeno alcohólico. El 6-glucurónido de la morfina es activo.')+' [[K3 s. 94]]');
})();
