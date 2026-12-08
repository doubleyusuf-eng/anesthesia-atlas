(function () {
  'use strict';
  const VIZ = window.VIZ;
  const fmt = (v, digits = 1) => v.toLocaleString('en-GB', { maximumFractionDigits: digits });
  const center = { a: 'middle', c: 'b' };
  const options = (id, ad, pairs) => ({ id, ad, liste: pairs.map(([d, label]) => ({ d, ad: label })) });
  const frame = { vb: [600, 230], vbDar: [360, 230] };
  const colors = { He: 'clin', 'O₂': 'basic', Xe: 'warn', 'N₂': 'muted', 'H₂O': 'accent' };

  function atom(S, x, y, r, color) {
    return S.daire(x, y, r, { renk: color, dolgu: color, w: 1 })
      + '<circle cx="' + (x - r * .28) + '" cy="' + (y - r * .35) + '" r="' + r * .25 + '" fill="var(--paper)" opacity=".7"/>';
  }
  function molecule(S, x, y, gas, r, angle) {
    const ball = (dx, dy, size) => atom(S, dx, dy, size, colors[gas]);
    let shape;
    if (gas === 'H₂O') shape = ball(0, 0, r) + atom(S, -r, r * .72, r * .56, 'muted') + atom(S, r, r * .72, r * .56, 'muted');
    else if (gas === 'N₂' || gas === 'O₂') shape = ball(-r * .66, 0, r) + ball(r * .66, 0, r);
    else shape = ball(0, 0, gas === 'Xe' ? r * 1.4 : r * .8);
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + angle + ')">' + shape + '</g>';
  }

  // Aynı duvar üzerinde gelen ve yansıyan yolun eğimleri eşit büyüklüktedir.
  function bounce(u) {
    const phase = ((u % 2) + 2) % 2;
    return phase <= 1 ? phase : 2 - phase;
  }
  function position(i, t, w, h, margin = 7) {
    return [margin + (w - 2 * margin) * bounce(.31 + i * .719 + t * (.17 + i % 4 * .021)),
      margin + (h - 2 * margin) * bounce(.43 + i * .437 + t * (.24 + i % 3 * .031))];
  }
  function chamber(S, x, y, w, h) {
    const wall = S.kutu(x, y, w, h, { r: 8, dolgu: 'basic-soft', renk: 'muted', w: 2 });
    const rail = (dy) => S.kutu(x - 3, y + dy, w + 6, 6, { r: 2, dolgu: 'muted', renk: 'muted' });
    return wall + rail(-3) + rail(h - 3);
  }

  VIZ.fk09a_ideal = (el) => SEKIL.sahne(el, {
    ...frame, baslik: 'Molecular motion and collisions with the wall in an ideal gas', hareket: true,
    secenek: options('olcek', 'Scale to follow', [ ['tek', 'Single molecule'], ['gaz', 'Gas as a whole'] ]),
    ciz(S, t, p) {
      const x = 22, y = 34, w = S.w - 44, h = 150;
      let s = chamber(S, x, y, w, h);
      for (let i = 0; i < 15; i++) {
        const track = Array.from({ length: 29 }, (_, j) => {
          const [px, py] = position(i, t - (28 - j) * (i === 0 && p.olcek === 'tek' ? .09 : .009), w, h, i === 0 ? 7 : 5);
          return [x + px, y + py];
        });
        const selected = i === 0 && p.olcek === 'tek';
        const [cx, cy] = track[28];
        s += '<g opacity="' + (p.olcek === 'tek' && !selected ? .35 : 1) + '">'
          + S.cizgi(track, { renk: selected ? 'accent' : 'basic', w: selected ? 2.5 : 1.5, kesik: selected })
          + atom(S, cx, cy, selected ? 6 : 4, selected ? 'accent' : 'basic') + '</g>';
      }
      return s + S.t(S.w / 2, 217, p.olcek === 'tek' ? 'Dashed trail · path of the selected molecule' : 'Gas sample · all particles', center);
    },
    metin: p => p.olcek === 'tek' ? 'When a molecule strikes the wall, the direction of its velocity changes. In an elastic collision its kinetic energy is conserved. [[K6 s. 159]]'
      : 'Individual particles move in different directions. The measured gas pressure is the combined result of the particles striking the wall. [[K6 s. 159]] [[K6 s. 163]]'
  });

  const cloud = [ [-.43,-.39], [.09,-.5], [.48,-.2], [-.05,-.12], [-.52,.04], [.34,.19], [-.24,.4], [.09,.55] ];
  VIZ.fk09a_balon = (el) => SEKIL.sahne(el, {
    ...frame, baslik: 'Three balloons under the same conditions', hareket: true,
    secenek: options('amount', 'In each balloon', [ ['1','1 mol'], ['0.5','0,5 mol'] ]),
    ciz(S, t, p) {
      return ['He', 'O₂', 'Xe'].map((gas, i) => {
        const cx = S.w * (i + .5) / 3, scale = (S.dar ? .77 : 1) * Math.cbrt(+p.amount);
        const hue = S.renk(colors[gas]);
        let s = '<g transform="translate(' + cx + ' 89) scale(' + scale + ')">'
          + '<path d="M0 81 Q-5 96 3 105 T0 124" fill="none" stroke="var(--muted)"/>'
          + '<path d="M0 78 C-7 62 -65 42 -65 -12 C-65 -91 65 -91 65 -12 C65 42 7 62 0 78 Z M0 76 l-5 9 q5 3 10 0 Z" fill="' + hue + '" fill-opacity=".15" stroke="' + hue + '" stroke-width="2.5"/>'
          + '<path d="M-49 -29 Q-44 -49 -24 -54" fill="none" stroke="' + hue + '" stroke-width="4" stroke-linecap="round" opacity=".45"/>';
        cloud.filter((_, j) => p.amount === '1' || j % 2 === 0).forEach(([dx, dy], j) => {
          s += molecule(S, dx * 72 + 5 * Math.sin(t + j), dy * 80 + 4 * Math.cos(t + 2 * j), gas, 4.6, j * 41 + t * 12);
        });
        return s + '</g>' + S.t(cx, S.dar ? 211 : 226, gas + ' · ' + fmt(22.4 * p.amount) + ' L', center);
      }).join('');
    },
    metin: p => 'At STP, each balloon contains ' + fmt(+p.amount) + ' mol of gas ' + fmt(22.4 * p.amount) + ' L. Halving the number of particles in each balloon halves its volume. [[K6 s. 160]]'
  });
  VIZ.fk09a_kutle = (el) => SEKIL.grafik(el, {
    baslik: 'From mass of N₂O to amount of substance', vb: [560, 260], vbDar: [350, 250],
    x: { min: 0, max: 44, ad: 'Mass of N₂O (g)', adimlar: [0, 11, 22, 33, 44] },
    y: { min: 0, max: 1, ad: 'n (mol)', adimlar: [0, 0.5, 1] },
    param: [{ id: 'm', ad: 'Mass', min: 0, max: 44, adim: 1, deger: 11, birim: 'g' }],
    egriler: [{ f: (m) => m / 44, renk: 'basic' }],
    dikey: (p) => [{ x: p.m }], noktalar: (p) => [{ x: p.m, y: p.m / 44 }],
    okuma: (p) => {
      const n = p.m / 44;
      return fmt(p.m) + ' g / (44 g/mol) ≈ ' + fmt(n, 3) + ' mol, that is about ' +
        fmt(n * 6.02, 2) + ' × 10<sup>23</sup> molecules. [[K6 s. 160–162]]';
    }
  });

  VIZ.fk09a_yogunluk = (el) => SEKIL.sahne(el, {
    ...frame, baslik: 'Weighing equal volumes of gas on a balance',
    secenek: options('hava', 'Air in the right-hand container', [ ['nemli','Humid'], ['kuru','Dry'] ]),
    ciz(S, t, p) {
      const mid = S.w / 2, arm = S.dar ? 83 : 153, wet = p.hava === 'nemli', rise = wet ? 12 : 0;
      const w = S.dar ? 116 : 164;
      let s = S.cizgi([ [mid - 24,202], [mid,151], [mid + 24,202], [mid - 24,202] ], { dolgu:'muted',renk:'muted' })
        + S.cizgi([ [mid-arm,154+rise], [mid+arm,154-rise] ], {renk:'ink',w:5})
        + S.daire(mid,154,6,{dolgu:'paper',renk:'muted'});
      for (let i = 0; i < 2; i++) {
        const cx = mid + (i ? arm : -arm), y = 154 + (i ? -rise : rise);
        s += chamber(S,cx-w/2,y-87,w,72)
          + S.cizgi([ [cx-w/2-6,y-12], [cx+w/2+6,y-12] ],{renk:'ink',w:4})
          + S.cizgi([ [cx,y-12], [cx,y] ],{renk:'ink',w:4});
        const gases = ['O₂','N₂','N₂','N₂', i && wet ? 'H₂O':'N₂'];
        gases.forEach((gas,j) => {
          const u = j < 3 ? (j+.5)/3 : (j-2)/3;
          s += molecule(S,cx+(u-.5)*w,y-(j<3?65:37),gas,6.5,j*33);
        });
        s += S.t(cx,38,i && wet ? 'Humid air' : 'Dry air',center);
      }
      return s;
    },
    metin: p => p.hava === 'kuru' ? 'The two gas samples have the same volume, number of molecules and composition (one fifth O₂, four fifths N₂). The balance is level. [[K6 s. 162–163]]'
      : 'On the right, one H₂O (18 g/mol) replaces one N₂ (28 g/mol). The right pan rises because its gas sample has less mass at the same volume. [[K6 s. 162–163]]'
  });

  VIZ.fk09a_dalton = (el) => SEKIL.sahne(el, {
    ...frame, baslik:'Pressure of He and O₂ at constant volume', hareket:true,
    secenek: options('kap','Contents of the container',[ ['karisim','O₂ and He'], ['oksijen','He removed'] ]),
    ciz(S,t,p) {
      const w = S.dar ? 164 : 300, x = S.dar ? 13 : 28, y = 56, h = 104;
      const gx = S.dar ? 278 : 468, gy = 96, r = S.dar ? 47 : 61;
      let s = S.cizgi([ [x+w,129],[gx,129],[gx,gy] ],{renk:'muted',w:8}) + chamber(S,x,y,w,h);
      for(let i=0;i<12;i++){
        const gas = i%2 ? 'He' : 'O₂';
        if (gas==='He' && p.kap==='oksijen') continue;
        const [dx,dy] = position(i,t*(gas==='He'?2.8:1),w,h);
        s += molecule(S,x+dx,y+dy,gas,4.7,i*37+t*17);
      }
      s += S.daire(gx,gy,r,{renk:'muted',dolgu:'paper',w:5});
      const pt = (u,rad) => [gx+Math.cos((.8+1.4*u)*Math.PI)*rad,gy+Math.sin((.8+1.4*u)*Math.PI)*rad];
      for(let j=0;j<=12;j++) s+=S.cizgi([pt(j/12,r-6),pt(j/12,r-(j%3?10:15))],{renk:'muted'});
      s += S.ok([ [gx,gy],pt(p.kap==='karisim'?1:.5,r-16) ],{renk:'accent',w:3}) + atom(S,gx,gy,4,'accent');
      return s + S.t(gx,gy+33,'Pressure',center)
        + S.t(x+w/2,199,p.kap==='karisim'?'O₂ + He':'O₂',center)
        + S.t(gx,199,p.kap==='karisim'?'P(O₂) + P(He)':'P(O₂)',center);
    },
    metin:p=> p.kap==='karisim'?'The needle shows the total pressure of the two gases. In the example the numbers of He and O₂ particles are equal. [[K6 s. 163]]'
      :'When the helium is removed, only O₂ strikes the wall. At constant volume and temperature the partial pressure of O₂ is preserved. [[K6 s. 163]]'
  });

  const humidity = { id:'su', ad:'Water vapour pressure', min:1.3, max:6.3, adim:.1, deger:1.3, birim:'kPa' };
  const total = 101.3;
  const oxygen = su => .209*(total-su);
  const shares = su => [su,oxygen(su),total-su-oxygen(su)];
  const labels = ['H₂O','O₂','Other gases'];
  const palette = [0x24a9a2,0x456fe0,0xc58a43];
  const read = p => shares(p.su).map((v,i)=>labels[i]+' '+fmt(v)+' kPa').join(' · ')+' · Total 101.3 kPa. [[K6 s. 164–166]]';

  VIZ.fk09a_dalton3b = el => {
    let fallback;
    const stop = SEKIL.uc(el,{
      baslik:'Partial pressures in humid air', param:[humidity],
      gorus:{target:[0,.42,0],dist:2.45,theta:.28,phi:1.27,fitAspect:1.15},
      kur(K,G) {
        const { THREE:T, put, glass, MAT, std } = K;
        const side=.66, cx=-.18, cy=.40, base=.07;
        const cube = new T.BoxGeometry(side,side,side);
        put(G,new T.Mesh(cube,glass(0xe6f3f7,.09)),cx,cy,0);
        put(G,new T.LineSegments(new T.EdgesGeometry(cube),new T.LineBasicMaterial({color:0x627887})),cx,cy,0);
        const box = (x,y,z,mat) => new T.Mesh(new T.BoxGeometry(x,y,z),mat);
        put(G,box(.71,.04,.71,MAT.dark),cx,base-.02,0);
        put(G,box(.23,.04,.23,MAT.dark),.37,base-.02,0);
        const count=240, dummy=new T.Object3D(), sphere=new T.SphereGeometry(.014,10,8);
        const groups=palette.map(color=>{
          const mesh=new T.InstancedMesh(sphere,std(color,.42),count);
          mesh.frustumCulled=false;
          G.add(mesh);
          return mesh;
        });
        const bars=palette.map(color=>put(G,box(.18,1,.18,std(color,.5)),.37,0,0));
        const paths=Array.from({length:count},()=>Array.from({length:3},()=>[Math.random()*2,(Math.random()-.5)*1.2]));
        return {upd(dt,t,p){
          const part=shares(p.su);
          const water=Math.round(count*part[0]/total), oxy=Math.round(count*part[1]/total);
          const used=[0,0,0];
          paths.forEach((path,i)=>{
            const k=i<water?0:i<water+oxy?1:2;
            const pos=path.map(([offset,speed])=>(bounce(offset+t*speed)-.5)*(side-.032));
            dummy.position.set(cx+pos[0],cy+pos[1],pos[2]); dummy.updateMatrix();
            groups[k].setMatrixAt(used[k]++,dummy.matrix);
          });
          let bottom=base;
          bars.forEach((bar,i)=>{
            const h=part[i]/total*.76;
            bar.scale.y=h; bar.position.y=bottom+h/2; bottom+=h;
            groups[i].count=used[i]; groups[i].instanceMatrix.needsUpdate=true;
          });
        }};
      },
      yedek(container) {
        const draw = () => {
          const su=Number(el.querySelector('[data-k="su"]').value), part=shares(su);
          container.innerHTML='<svg viewBox="0 0 360 155" role="img" aria-label="Contribution of the gases to the total pressure">'+part.map((v,i)=>{
            const left=part.slice(0,i).reduce((a,b)=>a+b,0);
            return '<rect x="'+(14+332*left/total)+'" y="28" width="'+332*v/total+'" height="40" fill="#'+palette[i].toString(16)+'"/>'
              +'<text x="14" y="'+(91+23*i)+'" fill="var(--ink)">'+labels[i]+' · '+fmt(v)+' kPa</text>';
          }).join('')+'</svg>';
        };
        const play=el.querySelector('.sk-oyn');
        if(play) play.hidden=true;
        el.addEventListener('input',draw); fallback=()=>el.removeEventListener('input',draw); draw();
      }, metin:read
    });
    return ()=>{ if(fallback) fallback(); stop(); };
  };

  VIZ.fk09a_nem = el => SEKIL.grafik(el,{
    baslik:'Oxygen partial pressure during humidification',vb:[600,276],vbDar:[360,280],
    x:{min:1.3,max:6.3,ad:'H₂O partial pressure (kPa)',adimlar:[1.3,3.8,6.3]},
    y:{min:19.8,max:21,ad:'O₂ (kPa)',adimlar:[20,21]},
    param:[humidity], egriler:[{f:oxygen,renk:'basic'}],
    noktalar:p=>[{x:p.su,y:oxygen(p.su)}],
    dikey:p=>[{x:p.su}], yatay:p=>[{y:oxygen(p.su)}],
    okuma:p=>'O₂ partial pressure = 0.209 × ('+fmt(total)+' − '+fmt(p.su)+') ≈ '+fmt(oxygen(p.su))+' kPa. [[K6 s. 164–166]]'
  });
})();
