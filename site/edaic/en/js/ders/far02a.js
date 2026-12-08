(function () {
  'use strict';
  const VIZ = window.VIZ;
  // Ortak görsel dil: ilaç taneciği, çift konturlu damar ve eritrosit.
  function path(S, d, fill, stroke, width = 1.6) {
    return '<path d="' + d + '" fill="' + S.renk(fill) + '" stroke="' + S.renk(stroke) +
      '" stroke-width="' + width + '" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function tube(S, d, width, edge = 'crit', lumen = 'crit-soft') {
    return path(S, d, 'none', edge, width + 3) + path(S, d, 'none', lumen, width);
  }
  function label(S, x, y, name, anchor = 'start') {
    return S.t(x, y, name, { a: anchor, c: 'b k' });
  }
  function drug(S, x, y, r = 4) {
    return S.daire(x, y, r, { dolgu: 'clin', renk: 'paper', w: 1 });
  }
  function stream(S, points, t, n, speed = 0.18, r = 4) {
    return S.akis(points, t, { renk: 'clin', n, hiz: speed, r });
  }
  function blood(S, points, t, n = 5, speed = 0.12) {
    let result = '';
    for (let i = 0; i < n; i++) {
      const [x, y] = S.boyunca(points, (t * speed + (i + 0.3) / n) % 1);
      result += '<g transform="translate(' + x + ' ' + y + ') rotate(-16)">' +
        path(S, 'M-7 0C-7-6 7-6 7 0S-7 6-7 0Z', 'crit-soft', 'crit') +
        path(S, 'M-3 0Q0 2 3 0', 'none', 'crit', 1) + '</g>';
    }
    return result;
  }
  function scene(el, title, choices, draw, readings) {
    return SEKIL.sahne(el, {
      baslik: title, vb: [386, 235], vbDar: [360, 235], hareket: true, sure: 10,
      secenek: { id: 'mode', ad: title, liste: choices.map((ad, i) => ({ ad, d: String(i) })) },
      ciz: (S, t, p) => '<g transform="translate(' + (S.w - 360) / 2 + ' 0)">' +
        draw(S, window.VIZ_YARDIM.RM ? 3.5 : t, Number(p.mode)) + '</g>',
      metin: p => readings[Number(p.mode)]
    });
  }

  VIZ.a02a_oral = el => scene(el, 'Drug and site of absorption',
    ['Aspirin', 'Propranolol', 'Vecuronium / glycopyrronium'], (S, t, mode) => {
      let membrane = '';
      for (let y = 48; y < 200; y += 12) {
        for (const side of [-1, 1]) {
          const x = 180 + side * 18;
          membrane += path(S, 'M' + x + ' ' + (y - 2) + 'l' + (-side * 8) + ' -1l' + (-side * 6) + ' 3m' +
            (side * 14) + ' 1l' + (-side * 8) + ' 2l' + (-side * 5) + ' -1', 'none', 'basic', 1.4) +
            S.daire(x, y, 4.4, { renk: 'basic', dolgu: 'basic-soft' });
        }
      }
      const blocked = mode === 2;
      const route = blocked ? [ [49,108],[143,108],[132,128],[72,144] ] : [ [49,108],[155,108],[205,108],[310,108] ];
      let particles = '';
      for (let i = 0; i < 5; i++) {
        const [x,y] = S.boyunca(route, (t * 0.14 + i / 5) % 1);
        particles += drug(S,x,y,blocked ? 8 : 5);
        if (blocked) particles += S.t(x,y+4,'+', { a:'middle', renk:'paper', c:'k' });
      }
      return membrane + S.ok(route, {renk:'line'}) + particles +
        label(S,18,29,['Gastric lumen','Duodenal lumen','Gut lumen'][mode]) +
        label(S,342,29,'Intracellular','end') + label(S,180,222,'Lipid bilayer','middle');
    }, [
      'The uncharged fraction of aspirin begins to cross the membrane in the acidic stomach. Because of the large surface area of the villi, most of the total absorption takes place in the small intestine. [[K3 s. 9–10]]',
      'Propranolol is largely ionised in the stomach. In the duodenum the uncharged fraction increases and can cross the membrane. [[K3 s. 9]]',
      'Particles with a plus sign represent a drug carrying a permanent charge. The salts of vecuronium and glycopyrronium are not absorbed from the gastrointestinal tract. [[K3 s. 9]]'
    ]);

  VIZ.a02a_ilk = el => scene(el, 'Site of first-pass loss',
    ['Gut wall', 'Liver'], (S,t,mode) => {
      const wall = 'M10 130Q30 138 32 103C33 65 46 65 48 104Q50 130 58 120C66 113 59 73 72 72C86 72 76 120 90 124Q100 129 103 103C108 79 119 90 117 115Q117 132 136 133L136 157L10 157Z';
      const portal = 'M20 147Q95 147 135 145C170 144 175 103 212 107';
      const out = 'M267 105Q295 111 343 80';
      return path(S,wall,'basic-soft','basic') + tube(S,portal,11) + tube(S,out,12) +
        path(S,'M199 113C185 92 192 69 214 62C238 53 245 68 266 65Q287 61 302 69Q296 83 278 89Q265 97 252 122Q245 133 232 128Q218 122 199 139Z','warn-soft','warn',2) +
        tube(S,'M209 107Q228 112 244 91M224 108Q237 113 248 113',4) +
        stream(S,[ [74,41],[72,101],[73,142] ],t,4) +
        stream(S,[ [74,145],[135,145],[158,133],[183,112],[212,106],[235,101] ],t,mode ? 6 : 2) +
        stream(S,[ [263,105],[291,103],[320,92],[341,80] ],t,2) +
        S.daire(mode ? 238 : 74, mode ? 101 : 103, 13, {dolgu:'none',renk:'accent',kesik:true}) +
        label(S,12,24,'Gut lumen') + label(S,231,47,'Liver') +
        label(S,344,59,'To the blood','end') + label(S,19,180,'Wall') + label(S,152,169,'Portal vein') +
        label(S,180,220,'Fʙ = Fᴀ × Fɢ × Fʜ','middle');
    }, [
      'F<sub>A</sub> is the fraction absorbed. If metabolism occurs in the mucosa, only F<sub>G</sub> of this fraction reaches the portal vein. GTN can be metabolised in the gut wall. [[K3 s. 10–11]]',
      'F<sub>H</sub> is the fraction of the drug arriving in the portal blood that leaves the liver unchanged. As hepatic metabolism increases, the oral dose reaching the systemic circulation decreases. [[K3 s. 10–11]]'
    ]);

  // Sayısal ölçeği bulunmayan Şekil 2.1 için boyutsuz çizim koordinatları.
  const iv = x => Math.exp(-4.6*x);
  const oral = x => 0.72*(Math.exp(-3.9*x)-Math.exp(-13*x));
  VIZ.a02a_alan = el => SEKIL.grafik(el, {
    baslik:'Areas under the oral and intravenous curves for equal doses', vb:[530,275], vbDar:[360,260],
    x:{min:0,max:1,ad:'Time'}, y:{min:0,max:1.05,ad:'Plasma concentration'},
    secenek:{id:'yol',ad:'Show area',liste:[{d:'oral',ad:'Oral · numerator'},{d:'iv',ad:'IV · denominator'}]},
    ek:(S,p,X,Y) => {
      const oralArea = p.yol === 'oral';
      const points = fn => Array.from({length:121}, (_,i) => [X(i/120),Y(fn(i/120))]);
      const a = points(oral), b = points(iv);
      return S.cizgi([ [X(0),Y(0)], ...(oralArea ? a : b), [X(1),Y(0)] ], {
        dolgu:oralArea ? 'clin-soft' : 'basic-soft', renk:'none'
      }) + S.cizgi(b,{renk:'basic',w:3,kesik:oralArea}) + S.cizgi(a,{renk:'clin',w:3,kesik:!oralArea}) +
        label(S,X(.065),Y(iv(.065))-8,'IV') + label(S,X(.22),Y(oral(.22))+20,'Oral') +
        label(S,X(.96),Y(.89),'F = AUCₒᵣₐₗ / AUCᵢᵥ','end');
    },
    okuma:p => (p.yol === 'oral' ? 'The shaded area shows the total exposure after the oral dose and the numerator of the ratio.' :
      'After an IV bolus the concentration is initially high. The area under the IV curve is the denominator of the ratio.') + ' [[K3 s. 10–11]]'
  });

  VIZ.a02a_er = el => scene(el,'Hepatic extraction',
    ['Propofol / lidocaine','Phenytoin / diazepam','Low binding and capacity'],(S,t,mode) => {
      const channel = 'M18 66C105 50 182 76 239 65S319 59 343 63';
      let proteins = '';
      for (const x of (mode === 2 ? [66] : [66,145,235])) {
        proteins += '<g transform="translate('+x+' 62)">' +
          path(S,'M-9 3Q-14-5-5-7Q0-14 6-7Q14-9 14-1Q16 7 7 6Q1 14-4 7Z','warn-soft','warn') +
          drug(S,9,-4,3.7)+'</g>';
      }
      let residual = '';
      if (mode !== 0) for (const [x,y] of [ [135,135],[161,150],[178,132],[188,161],[138,166] ]) residual += drug(S,x,y);
      return tube(S,channel,36) + proteins +
        path(S,'M48 159Q48 103 97 99Q187 91 270 103Q322 108 321 154Q323 196 273 199Q169 212 85 197Q48 191 48 159Z','basic-soft','basic',2) +
        path(S,'M256 150C259 128 285 128 291 149C294 173 264 179 256 150Z','paper','basic') +
        path(S,'M111 154Q111 169 121 167L127 159Q139 158 138 177Q126 194 109 184Q97 176 101 161Z','warn-soft','warn') +
        stream(S,[ [42,74],[110,70],[124,95],[119,130],[121,161] ],t,mode ? 2 : 7,mode ? .09 : .22) + residual +
        label(S,20,25,'Plasma') + label(S,158,25,'Protein-bound drug') +
        label(S,12,222,'Hepatocyte') + label(S,124,222,'Enzyme','middle');
    },[
      'Free drug is taken up into the hepatocyte and rapidly metabolised. Bound drug in the plasma is released. Because the gradient is maintained, extraction is determined largely by blood flow. [[K3 s. 12]]',
      'Protein binding is high (>90%). If enzyme capacity is exceeded, drug accumulates in the cell, the gradient falls and extraction decreases. [[K3 s. 12]]',
      'Metabolic capacity and protein binding are low. Changes in blood flow or binding do not affect the total amount metabolised. [[K3 s. 12]]'
    ]);

  VIZ.a02a_mukoza = el => scene(el,'From the mucosa to the venous circulation',
    ['Sublingual','Rectal'],(S,t,rectal) => {
      const tissue = rectal
        ? 'M66 31C60 61 48 84 58 108Q80 144 54 184L74 191Q108 150 81 101C74 84 95 57 90 31ZM157 31Q178 64 173 97C167 126 143 145 147 190L121 190Q116 146 145 96Q152 67 135 31Z'
        : 'M19 109C36 95 65 58 110 55C155 50 173 74 163 89C150 112 99 95 81 104Q66 114 76 121Q100 131 164 116L172 147Q80 173 30 137Z';
      const flow = rectal ? [ [112,86],[143,98],[162,104],[195,120],[231,158],[313,162] ] :
        [ [111,114],[124,128],[155,141],[197,149],[251,161],[313,162] ];
      const vessel = rectal ? 'M161 104Q200 114 219 146T313 162' : 'M124 136Q194 149 251 161Q285 166 313 162';
      let illustration = path(S,tissue,'basic-soft','basic',2);
      if (rectal) {
        illustration += path(S,'M100 103Q89 93 103 69Q114 56 123 77Q132 97 118 104Z','clin-soft','clin');
      } else {
        illustration += path(S,'M36 109Q82 55 126 65M44 113Q90 75 120 76','none','basic',1) +
          path(S,'M98 113Q106 106 118 110Q128 115 119 119Q103 122 98 113Z','clin-soft','clin');
      }
      return illustration + tube(S,vessel,14) + stream(S,flow,t,rectal ? 3 : 7,rectal ? .09 : .20) +
        label(S,18,22,rectal ? 'Rectum' : 'Tongue') + label(S,340,198,'Systemic venous return','end');
    },[
      'A drug placed under the tongue passes from the mucosa into the venous blood. Buccal and nasal routes also bypass the portal circulation. Onset is rapid and bioavailability is higher. [[K3 s. 12]]',
      'The rectal route can avoid first-pass metabolism. The absorptive surface is relatively small and the passage of the dose into the blood may be slow or incomplete. [[K3 s. 12]]'
    ]);

  VIZ.a02a_kan = el => scene(el,'Tissue depot and perfusion',
    ['Flow inadequate','Flow restored'],(S,t,flow) => {
      let fibres = '';
      for (let i=0;i<4;i++) {
        fibres += '<g transform="translate(12 '+(32+i*23)+') rotate(-4)">' +
          path(S,'M0 14Q45-1 90 4L298 7Q320 9 336 16Q312 23 272 22L53 22Q17 22 0 14Z','warn-soft','warn',1);
        for(let x=32;x<314;x+=16) fibres += path(S,'M'+x+' 7l-3 12','none','warn',.8);
        fibres += '</g>';
      }
      const capillary = 'M17 171C111 171 161 152 229 164Q289 174 341 164';
      const route = [ [16,171],[92,168],[171,160],[228,164],[285,169],[340,164] ];
      let depot = '';
      const left = flow ? Math.max(0,1-t/5) : 1;
      for (let i=0;i<18;i++) {
        const x=123+Math.cos(i*2.4)*Math.sqrt(i)*6, y=91+Math.sin(i*2.4)*Math.sqrt(i)*4;
        if (!flow || i<left*18) depot += drug(S,x,y);
        else {
          const elapsed = t-(1-i/18)*5;
          if(elapsed<4) {
            const pt=S.boyunca([ [x,y],[146,125],[163,161],[227,165],[340,164] ],elapsed/4);
            depot += drug(S,...pt);
          }
        }
      }
      return fibres + tube(S,capillary, flow ? 23 : 11) + blood(S,route,t,flow ? 5 : 2,flow ? .18 : .018) +
        depot + label(S,18,22,'Muscle fibres') + label(S,340,211,'Capillary blood','end');
    },[
      'During hypotension or vasoconstriction, an IM drug may remain in the muscle. An additional dose given because the effect is delayed may also accumulate in the muscle. [[K3 s. 12–13]]',
      'When perfusion returns, the accumulated drug enters the blood and the plasma level may suddenly rise into the toxic range. A similar bolus effect may be seen in subcutaneous tissue. [[K3 s. 13]]'
    ]);

  VIZ.a02a_deri = el => scene(el,'Local and systemic effects of drugs applied to the skin',
    ['Local effect','Systemic effect'],(S,t,systemic) => {
      const skin='M17 81Q70 77 123 82T230 82T343 81L343 185Q298 195 248 184T145 186T17 188Z';
      const ridge='M17 81Q70 77 123 82T230 82T343 81V97Q327 90 318 108T295 102T271 103T247 101T221 102T196 102T172 104T146 102T120 101T95 100T68 101T43 100T17 99Z';
      const vessel='M28 171Q77 178 107 164C134 151 146 129 158 143Q169 160 187 162Q247 182 332 160';
      let skinView = path(S,skin,'warn-soft','warn') + path(S,ridge,'basic-soft','basic') +
        tube(S,vessel,12);
      const prep = systemic ? 'M73 72Q111 67 155 73L155 80Q114 75 73 79Z' :
        'M77 79Q84 71 96 71Q107 57 118 70Q138 67 149 80Z';
      skinView += path(S,prep,'clin-soft','clin',2);
      for(const x of [92,111,130]) {
        const route = systemic ? [ [x,79],[x+3,108],[x+12,129],[148,143],[163,153],[188,163],[242,170],[325,162] ] :
          [ [x,80],[x+2,97],[x+8,116] ];
        skinView += stream(S,route,t,systemic ? 3 : 2,systemic ? .09 : .16,3.4);
      }
      return skinView + label(S,113,49,systemic ? 'Transdermal patch' : 'Topical preparation','middle') +
        label(S,339,65,'Epidermis','end') + label(S,335,141,'Dermis','end') + label(S,341,217,'Capillary bed','end');
    },[
      'The target of topical steroids and of local anaesthetics applied before a procedure is the skin. [[K3 s. 13]]',
      'Patches release the drug slowly and at a constant rate. The drug crosses the skin to reach the circulation and first-pass metabolism is bypassed. The target of fentanyl and nitrates is systemic. [[K3 s. 13]]'
    ]);

  VIZ.a02a_akciger = el => scene(el,'Site of aerosol deposition',
    ['Smaller than 1 µm','Larger'],(S,t,large) => {
      const branches = [
        ['M53 43Q53 80 84 92Q109 103 128 110',22],
        ['M85 92Q83 128 53 159',13],
        ['M125 109Q145 88 165 57',11],
        ['M126 110Q160 126 197 145Q220 154 238 151',14],
        ['M173 133Q169 157 155 177',8]
      ];
      const airways = branches.map(([d,w]) => path(S,d,'none','basic',w+3)).join('') +
        branches.map(([d,w]) => path(S,d,'none','basic-soft',w)).join('');
      const sac = 'M236 143Q239 126 247 129Q246 109 261 110Q270 108 274 121Q285 109 295 118Q305 126 299 137Q317 136 318 149Q319 161 307 165Q313 178 300 184Q289 189 281 177Q272 191 261 185Q251 181 252 170Q237 177 232 163L228 158';
      const trajectory = large ? [ [52,43],[55,68],[65,83],[79,94],[90,104] ] :
        [ [52,43],[55,68],[68,85],[89,94],[127,111],[171,132],[202,146],[236,151],[274,149],[299,153] ];
      return airways + path(S,sac,'basic-soft','basic',2) +
        path(S,'M247 129Q255 130 259 137M274 121Q268 132 273 136M299 137Q289 137 288 143M307 165Q295 166 293 159M281 177Q282 167 277 163M252 170Q255 159 263 158','none','basic') +
        tube(S,'M249 102Q286 91 308 115Q347 152 317 184Q295 210 262 195',6) +
        stream(S,trajectory,t,large ? 3 : 8,.15,large ? 6 : 3.1) +
        drug(S,...trajectory[trajectory.length-1],large ? 6 : 3.1) +
        label(S,18,25,'Airway') + label(S,340,84,'Capillary','end') +
        label(S,43,190,'Bronchial branches') + label(S,280,224,'Alveoli','middle');
    },[
      'Droplets smaller than 1 µm in diameter (which can be produced with an ultrasonic nebuliser) can reach the alveolus. Drug reaching the alveolar surface can pass from there into the systemic circulation. [[K3 s. 14]]',
      'Larger droplets are deposited on the airway mucosa from the larynx down to the bronchioles. Part of the dose is swallowed from the pharynx and hardly any reaches the alveolus. [[K3 s. 14]]'
    ]);

  VIZ.a02a_blok = el => scene(el,'Epidural drug and two routes of passage',
    ['Sodium bicarbonate','Adrenaline / felypressin'],(S,t,constricted) => {
      const nerve='M16 76Q94 59 177 70T343 73L343 104Q267 110 183 101T16 106Z';
      const vessel=constricted ? 'M18 183Q60 169 108 176Q169 191 213 178Q268 163 342 177L342 202Q281 189 219 195Q170 202 105 193Q53 190 18 209Z' :
        'M18 173Q71 160 122 170T226 168T342 169L342 201Q287 190 229 200T122 201T18 206Z';
      let result=path(S,nerve,'basic-soft','basic',2) + path(S,vessel,'crit-soft','crit',2);
      for(const x of [37,81,125,169,213,257,301]) result += path(S,'M'+x+' 84q12 -4 27 0','none','basic',1);
      for(let i=0;i<(constricted ? 12 : 6);i++) result += drug(S,113+i%6*19,134+Math.floor(i/6)*10+Math.sin(i)*4);
      result += stream(S,[ [142,133],[149,117],[151,103],[152,87] ],t,constricted ? 1 : 4,.18) +
        stream(S,[ [195,141],[211,163],[222,184],[260,183],[327,185] ],t,constricted ? 1 : 5,constricted ? .06 : .16);
      return result + label(S,19,50,'Nerve fibre') + label(S,338,132,'Epidural space','end') +
        label(S,338,229,constricted ? 'Constricted vessel' : 'Vessel','end');
    },[
      'Bicarbonate raises the pH. As the uncharged fraction of local anaesthetic increases, passage across the nerve membrane is easier and the block starts earlier. [[K3 s. 14–15]]',
      'Adrenaline or felypressin constricts the vessel. Loss of drug from the epidural space into the circulation is reduced and the block lasts longer. [[K3 s. 15]]'
    ]);
})();
