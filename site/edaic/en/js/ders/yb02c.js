(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortada = { a: 'middle', c: 'b' };
  const bicim = n => n.toLocaleString('en-GB', { maximumFractionDigits: 1 });
  const secim = (id, ad, adlar) => ({
    id, ad, liste: adlar.map((ad, i) => ({ d: String(i), ad })),
  });

  function iyonYolu(S, t, x, bas, son, iyon, renk) {
    const yol = [ [x, bas], [x, son] ];
    return S.ok(yol, { renk, w: 3 }) + S.akis(yol, t, { renk, n: 2, hiz: .35 }) +
      S.t(x, bas < son ? bas - 9 : bas + 19, iyon, { ...ortada, renk });
  }

  VIZ.yb02c_etki = el => SEKIL.sahne(el, {
    baslik: 'Ions crossing the cell membrane in alkalosis', vb: [560, 244], vbDar: [360, 244], hareket: true,
    secenek: secim('iyon', 'Ion tracked', ['Together', 'H⁺ efflux', 'K⁺ influx']),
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
      return s + S.t(10,23,'Extracellular', {c:'b'}) + S.t(10,219,'Intracellular',{c:'b'});
    },
    metin: p => [
      'In alkalosis, H⁺ leaves the cell while K⁺ enters it. [[K7 s. 2233]]',
      'H⁺ moves from the cell interior into the extracellular fluid. [[K7 s. 2233]]',
      'When K⁺ moves into the cell, plasma potassium may fall. [[K7 s. 2233]]',
    ][p.iyon],
  });

  VIZ.yb02c_klorur = el => SEKIL.sahne(el, {
    baslik: 'Net ion transport across the tubular epithelium', vb: [560,278], vbDar:[360,278], hareket:true,
    secenek: secim('tip','Metabolic alkalosis',['Volume depletion','Mineralocorticoid excess']),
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
      return s + S.t(8,23,'Tubular lumen',{c:'b'}) + S.t(8,243,'Interstitium',{c:'b'}) +
        S.t(w-7,23,p.tip==='0'?'Urine Cl⁻ <10 mEq/L':'Urine Cl⁻ >20 mEq/L',{a:'end',c:'b',renk:'clin'});
    },
    metin: p => p.tip === '0'
      ? 'With volume depletion, Na⁺ and HCO₃⁻ reabsorption and H⁺ and K⁺ secretion increase. Urinary chloride is typically low. [[K7 s. 2236]]'
      : 'Mineralocorticoid action increases Na⁺ retention and H⁺ and K⁺ secretion. Urinary chloride typically stays high while extracellular volume expands. [[K7 s. 2237]]',
  });

  function karar(S, soru, evet, hayir) {
    const x=S.w/2, kol=S.w/4, y=71, r=130;
    const elmas=[ [x,8], [x+r,y], [x,134], [x-r,y], [x,8] ];
    let s=S.cizgi(elmas,{renk:'basic',dolgu:'basic-soft'}) + S.t(x,y-4,soru,ortada);
    [evet,hayir].forEach((sonuc,i) => {
      const yon=i?1:-1, hedef=x+yon*kol;
      s+=S.ok([ [x+yon*r,y], [x+yon*(r+16),y], [x+yon*(r+16),151], [hedef,151], [hedef,185] ],{renk:'basic'}) +
        S.t(hedef+8,175,i?'No':'Yes',{c:'b',renk:'basic'}) +
        S.kutu(hedef-kol+5,190,2*kol-10,54,{yazi:sonuc,dolgu:'paper',renk:'basic'});
    });
    return s;
  }
  VIZ.yb02c_tani = el => SEKIL.adim(el, {
    baslik:'Decision tree for blood gas interpretation',vb:[520,254],vbDar:[360,254],oto:false,
    adimlar:[
      { ad:'Preliminary diagnosis', ciz:S=>karar(S,['PaCO₂ change','Does it explain the pH?'],['Respiratory component',''],['HCO₃⁻ change','']), metin:'Use the arterial pH to identify acidaemia or alkalaemia. Establish a preliminary diagnosis from the PaCO₂ and HCO₃⁻ changes. [[K7 s. 2238–2239]]' },
      { ad:'Direction', ciz:S=>karar(S,['PaCO₂ and HCO₃⁻','in opposite directions?'],['Diagnose a','mixed disorder'],['Compensation','check the degree']), metin:'Changes in opposite directions indicate a mixed disorder. [[K7 s. 2239]]' },
      { ad:'Magnitude', ciz:S=>karar(S,['Is the magnitude','as expected?'],['Assess consistency','with a simple disorder'],['Diagnose a','mixed disorder']), metin:'If compensation is less or greater than expected, a second primary process is present. [[K7 s. 2239]]' },
      { ad:'Metabolic type', ciz:S=>karar(S,['Metabolic component','acidosis?'],['Calculate plasma','anion gap'],['In alkalosis,','measure urinary chloride']), metin:'When a metabolic component is identified, assess the plasma anion gap for acidosis and urinary chloride for alkalosis. [[K7 s. 2239]]' },
    ],
  });

  const beklenen = (x, katsayi) => 24 - (40-x)*katsayi/10;
  VIZ.yb02c_beklenen = el => SEKIL.grafik(el, {
    baslik:'Expected bicarbonate in acute and chronic respiratory alkalosis',vb:[580,290],vbDar:[360,290],
    x:{min:11,max:40,ad:'PaCO₂ (mmHg)',adimlar:[11,23,35,40]},
    y:{min:10,max:26,ad:'HCO₃⁻ (mEq/L)',adimlar:[12,16,20,24]},
    secenek:secim('tip','Compensation',['Acute','Chronic']),
    param:[{id:'co2',ad:'PaCO₂',birim:'mmHg',min:11,max:40,deger:23,adim:1}],
    egriler:[{f:x=>beklenen(x,2),renk:'basic',ad:'Acute',adYer:.22},
      {f:x=>beklenen(x,4),renk:'clin',kesik:true}],
    dikey:p=>[{x:p.co2}],
    ek:(S,p,X,Y)=>S.t(X(18),Y(beklenen(18,4))+21,'Chronic',{...ortada,renk:'clin'}),
    noktalar:p=>[{x:p.co2,y:beklenen(p.co2,p.tip==='0'?2:4),renk:p.tip==='0'?'basic':'clin'}],
    okuma:p=>'PaCO₂ '+p.co2+' mmHg: '+(p.tip==='0'?'akut':'chronic')+' response, expected HCO₃⁻ '+bicim(beklenen(p.co2,p.tip==='0'?2:4))+' mEq/L. [[K7 s. 2239]][[K7 s. 2242–2243]]',
  });
  VIZ.yb02c_ornek = el => SEKIL.cizim(el, {
    baslik: 'Sealed blood gas syringe with the air removed',
    giris: 'Inspect the sealed syringe or select the view showing it on ice. [[K7 s. 2240]]',
    gorunumler: [{ ad: 'Side view', resim: '../img/yogun/02c-kan-gazi.webp', en: 1024, boy: 1208, kirp: [0,205,1024,270],
      noktalar: [
        { x: 65, y: 344, ad: 'Cap', metin: 'After the air bubbles are removed, the tip of the syringe is sealed. [[K7 s. 2240]]' },
        { x: 340, y: 344, ad: 'Blood sample', metin: 'The sample should be analysed as soon as possible. [[K7 s. 2240]]' },
        { x: 706, y: 342, ad: 'Syringe barrel', metin: 'The sample is usually drawn into a heparin-coated syringe. [[K7 s. 2240]] Excess heparin lowers PaCO₂ in proportion to the dilution. [[K7 s. 2241]]' },
      ],
    }, {
      ad:'On ice', resim:'../img/yogun/02c-kan-gazi.webp', en:1024, boy:1208, kirp:[0,683,1024,525],
      noktalar:[
        { x:163, y:946, ad:'Sealed tip', metin:'Once the air bubbles are removed, the tip is sealed to limit contact of the sample with the atmosphere. [[K7 s. 2240]]' },
        { x:461, y:941, ad:'Blood sample', metin:'The sample is analysed as soon as possible. [[K7 s. 2240]]' },
        { x:548, y:1024, ad:'Ice', metin:'The book describes placing the sealed sample on ice to limit gas consumption by blood cells. [[K7 s. 2240]]' },
      ],
    }],
  });
  const ornekler = ['First sample','After diuresis','Within 24 hours'];
  const seriler = [
    {ad:'HCO₃⁻',renk:'basic',veri:[7.7,18,26.8]},
    {ad:'Lactate',renk:'clin',veri:[14.4,13.2,2.7]},
  ];
  VIZ.yb02c_olgu = el => SEKIL.grafik(el, {
    baslik:'Bicarbonate and lactate in three blood samples',vb:[560,310],vbDar:[360,310],
    x:{min:-.25,max:2.25,ad:'Sample sequence',adimlar:[]},
    y:{min:0,max:32,ad:'Concentration (mEq/L)',adimlar:[0,10,20,30]},
    secenek:secim('evre','Sample time',ornekler),
    dikey:p=>[{x:+p.evre}],
    ek:(S,p,X,Y)=>{
      let s=ornekler.map((ad,i)=>S.t(X(i),Y(0)+20,['First','Diuresis','≤24 sa'][i],{a:'middle'})).join('');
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
      'In the first sample, with a pH of 7.47, HCO₃⁻ is 7.7 mEq/L and lactate is 14.4 mEq/L. [[K7 s. 2241–2242]]',
      'After diuresis, pH rises to 7.52 and HCO₃⁻ to 18 mEq/L. The persistently high lactate of 13.2 mEq/L suggests that metabolic alkalosis is masking the lactic acidosis. [[K7 s. 2243–2244]]',
      'Within 24 hours of transfusion of red cells in saline, lactate falls to 2.7 mEq/L. With a pH of 7.51 and HCO₃⁻ of 26.8 mEq/L, the metabolic alkalosis is evident. [[K7 s. 2244]]',
    ][p.evre],
  });
})();
