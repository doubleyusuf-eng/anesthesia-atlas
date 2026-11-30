(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (id, ad, list) => ({ id, ad, liste: list.map(([d, l]) => ({ d, ad: l })) });
  const sayi = n => n.toLocaleString('tr-TR', { maximumFractionDigits: 2 });
  const orta = { a: 'middle', c: 'k' };
  const yol = (S, d, renk, dolgu = 'none', w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const grup = (x, y, olcek, svg) => `<g transform="translate(${x} ${y}) scale(${olcek})">${svg}</g>`;
  const seri = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
  function nabiz(u) {
    const p = u - Math.floor(u);
    return Math.exp(-Math.pow((p - .23) / .085, 2)) + .42 * Math.exp(-Math.pow((p - .43) / .14, 2));
  }
  function monitor(S, iz = true) {
    return yol(S, 'M-31 -22 Q-34 -22 -34 -18 V15 Q-34 19 -30 19 H30 Q34 19 34 15 V-18 Q34 -22 30 -22 Z', 'muted', 'chip')
      + S.kutu(-29, -17, 58, 29, { r: 2, renk: 'line', dolgu: 'paper' })
      + yol(S, 'M-5 19 V25 L-17 28 H17 L5 25 V19', 'muted', 'chip')
      + (iz ? yol(S, 'M-24 2 H-14 L-11 -1 L-8 3 L-4 -10 L-1 7 L3 1 H9 Q13 -4 17 1 H24', 'basic') : '');
  }
  function islemci(S) {
    const bacak = seri(6, i => {
      const x = -20 + 8 * i;
      return yol(S, `M${x} -22 v-7 M${x} 22 v7 M-25 ${x} h-7 M25 ${x} h7`, 'muted', 'none', 3);
    }).join('');
    return bacak + S.kutu(-25, -23, 50, 46, { renk: 'basic', dolgu: 'basic-soft', r: 4 })
      + S.kutu(-15, -13, 30, 26, { renk: 'basic', dolgu: 'paper', r: 2 })
      + yol(S, 'M-9 6 V-5 H-3 V2 H4 V-5 H10', 'basic');
  }
  function iletim(S, hat, t, ters = false) {
    const rota = ters ? [...hat].reverse() : hat;
    return S.ok(rota, { renk: 'basic' }) + S.akis(rota, t, { n: 2, r: 4, hiz: .32 });
  }

  VIZ.fk22_kara = el => SEKIL.sahne(el, {
    baslik: 'Ölçüm zincirinde aynı nabız dalgası', vb: [540, 290], vbDar: [360, 290], hareket: true,
    secenek: sec('parazit', 'Girişim', [ ['var', 'Girişim var'], ['yok', 'Girişim yok'] ]),
    ciz(S, t, { parazit }) {
      const sol = S.dar ? 99 : 125, sag = S.w - 18;
      const ilkTepe = ((.23 - t * .4) % 1 + 1) % 1;
      const tepeX = i => sol + (sag - sol) * (ilkTepe + i) / 3;
      return ['Ham sinyal', 'Yükseltilmiş', 'Süzülmüş', 'A–D çıktısı'].map((ad, i) => {
        const y = 46 + i * 51;
        const iz = u => {
          const faz = u * 3 + t * .4;
          const gurultu = i < 2 && parazit === 'var' ? .14 * Math.sin(faz * 70) : 0;
          return [sol + u * (sag - sol), y - (i ? 29 : 10) * (nabiz(faz) + gurultu)];
        };
        return S.t(sol - 8, y, ad, { a: 'end', c: 'k' })
          + yol(S, `M${sol} ${y} H${sag}`, 'line', 'none', 1)
          + (i === 3 ? seri(56, j => {
            const [x, h] = iz(j / 55);
            return yol(S, `M${x} ${y} V${h}`, 'clin', 'none', 1) + S.daire(x,h,2,{renk:'clin',dolgu:'clin'});
          }).join('') : S.cizgi(seri(200, j => iz(j / 199)), { renk: i === 2 ? 'clin' : 'basic' }));
      }).join('')
        + S.t(sol - 8, 252, 'Atım aralığı', { a:'end', c:'k' })
        + [0, 1].map(i => yol(S, `M${tepeX(i)} 205 V255`, 'muted', 'none', 1)).join('')
        + S.ok([ [tepeX(0),247],[tepeX(1),247] ], { renk:'clin', cift:true })
        + S.t(sag, 277, 'Zaman →', { a:'end', c:'k' });
    },
    metin: p => (p.parazit === 'var' ? 'Yükseltici girişteki titreşimi de büyütür. Filtre bu bileşeni bastırır.' : 'Girişim kaldırılınca yükseltilmiş ve süzülmüş izler örtüşür.') + ' [[K6 s. 365–366]] [[K6 s. 369–370]] Algoritma sayısal nabız izinden kalp hızını türetebilir. [[K6 s. 366–367]]',
  });

  VIZ.fk22_transduser = el => SEKIL.sahne(el, {
    baslik: 'Gerinim ölçerli basınç sensörünün kesiti', vb:[410,243], vbDar:[360,243], hareket:true,
    secenek: sec('basinc','Basınç değişimi',[ ['az','Küçük değişim'],['cok','Büyük değişim'] ]),
    ciz(S,t,{basinc}) {
      const d = (basinc === 'az' ? 10 : 25) * (.25 + .75 * nabiz(t * .38));
      const kesit = yol(S,'M25 74 H54 V138 H25 Z M169 74 H192 V138 H169 Z','muted','chip')
        + yol(S,`M54 100 Q112 ${100-2*d} 169 100 L169 106 Q112 ${106-2*d} 54 106 Z`,'basic','basic-soft')
        + yol(S,`M75 ${99-.64*d} Q110 ${99-1.35*d} 148 ${99-.64*d}`,'accent','none',5)
        + yol(S,`M148 ${99-.64*d} Q163 52 185 58 H209 V86 H231`,'accent')
        + [78,111,144].map(x=>S.ok([ [x,155],[x,120-d*.55] ],{renk:'basic'})).join('')
        + S.t(111,184,'Basınç',orta) + S.t(105,34,'Bağlı gerinim ölçer',orta)
        + yol(S,`M106 40 V${88-d}`,'muted','none',1)
        + grup(275,95,1.2,monitor(S,false))
        + S.cizgi(seri(70,i=>[244+i*.89,99-(basinc==='az'?7:18)*nabiz(i/28+t*.38)]),{renk:'accent'})
        + S.t(275,165,'Elektriksel sinyal',orta);
      return grup((S.w-350)/2,14,1,kesit);
    },
    metin: ({basinc}) => (basinc==='az'?'Basınçtaki küçük değişim':'Basınçtaki daha büyük değişim') + ' algılayıcıda mekanik zorlanma doğurur. Bağlı gerinim ölçer bu zorlanmayı elektriksel sinyale çevirir. Kesitteki yüzey eğilmesi şematiktir. [[K6 s. 365–367]]',
  });
  VIZ.fk22_prob = (el) => SEKIL.cizim(el, {
    baslik: 'Geçirimli fotopletismografi probu',
    giris: 'İki yayıcıyı ve fotodiyodu bulmak için numaraları seçin. [[K6 s. 367]]',
    gorunumler: [{ ad: 'Açık prob', resim: 'img/fizik/22-optik-prob.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 566, y: 190, ad: 'Birinci yayıcı', metin: 'Probun ışık veren iki elemanından biridir. [[K6 s. 367]]' },
        { x: 723, y: 170, ad: 'İkinci yayıcı', metin: 'İkinci yayıcı da optik ölçüm için ışık sağlar. [[K6 s. 367]]' },
        { x: 627, y: 387, ad: 'Fotodiyot', metin: 'Geçirimli probda iletilen ışığı karşı taraftaki fotodiyot algılar. [[K6 s. 367]]' },
      ] }],
  });

  VIZ.fk22_kazanc = el => SEKIL.grafik(el, {
    baslik:'Yükselticinin gerilim aktarım eğrisi', vb:[560,265], vbDar:[360,265],
    x:{min:0,max:5,ad:'Giriş gerilimi (mV)',adimlar:[0,1,2,3,4,5]},
    y:{min:0,max:10,ad:'Çıkış gerilimi',adimlar:[0,2,4,6,8,10]},
    secenek:sec('g','Gerilim kazancı',[ ['2','Kazanç 2'],['1000','Kazanç 1000'] ]),
    param:[{id:'v',ad:'EKG giriş genliği',min:.1,max:5,adim:.1,deger:1,birim:'mV'}],
    egriler:[{ f:(x,p)=>p.g==='2'?2*x:x, renk:'basic' }],
    ek(S,p,X,Y) {
      const y = p.g==='2'?2*p.v:p.v;
      return S.t(X(.2),Y(9),p.g==='2'?'Ölçek · mV':'Ölçek · V',{c:'b k'})
        + S.cizgi([ [X(0),Y(y)],[X(p.v),Y(y)],[X(p.v),Y(0)] ],{kesik:true,renk:'clin'})
        + S.daire(X(p.v),Y(y),5,{dolgu:'clin',renk:'paper'});
    },
    okuma: p => `Giriş ${sayi(p.v)} mV × ${p.g} = <b>${sayi(p.v*p.g)} mV</b>${p.g==='1000'?' ('+sayi(p.v)+' V)':''}. [[K6 s. 368–369]] Giriş aralığı EKG içindir. [[K6 s. 371]]`,
  });
  const bantlar = { emg: [7, 20], ekg: [0.5, 40], eeg: [1, 20] };
  VIZ.fk22_filtre = (el) => SEKIL.grafik(el, {
    baslik: 'İdeal bant geçiren filtrenin frekans yanıtı',
    vb: [640, 268], vbDar: [360, 268],
    x: { min: 0, max: 60, ad: 'Frekans (Hz)', adimlar: [0, 7, 20, 40, 50, 60] },
    y: { min: 0, max: 1, ad: 'Kazanç', adimlar: [0, 1] },
    secenek: sec('sinyal', 'Biyosinyal', [ ['emg', 'EMG'], ['ekg', 'EKG'], ['eeg', 'EEG']]),
    param: [{ id: 'hz', ad: 'Sınanan frekans', min: 0, max: 60, adim: 0.5, deger: 50, birim: 'Hz' }],
    ek(S, { sinyal, hz }, X, Y) {
      const [a, b] = bantlar[sinyal];
      return S.cizgi([ [0,0],[a,0],[a,1],[b,1],[b,0],[60,0]].map(([x,y]) => [X(x), Y(y)]), { renk: 'accent', w: 3 })
        + S.cizgi([ [X(hz), Y(0)], [X(hz), Y(1)]], { renk: 'muted', kesik: true })
        + S.daire(X(hz), Y(hz >= a && hz <= b ? 1 : 0), 6, { dolgu: 'clin' });
    },
    okuma: ({ sinyal, hz }) => {
      const [a, b] = bantlar[sinyal];
      return sinyal.toLocaleUpperCase('tr-TR') + ' bandı ' + sayi(a) + '–' + b + ' Hz: ' + sayi(hz) + ' Hz ' +
        (hz >= a && hz <= b ? 'geçiş bandında (kazanç 1)' : 'durdurma bandında (kazanç 0)') + '. [[K6 s. 370–371]]';
    },
  });

  VIZ.fk22_ad = el => SEKIL.sahne(el, {
    baslik:'Sürekli dalgadan ikili koda', vb:[510,235], vbDar:[360,235], hareket:true, sure:8,
    secenek:sec('kaynak','Analog kaynak',[ ['ppg','Optik nabız'],['ses','Mikrofon'] ]),
    ciz(S,t,{kaynak}) {
      const sol=22, gen=S.w-48, n=25;
      const deger=u=>kaynak==='ppg'?nabiz(u*2.2):.50+.33*Math.sin(14*u)+.13*Math.sin(37*u);
      const x=u=>sol+gen*u, y=v=>120-68*v;
      const i=Math.min(n-1, Math.floor(t/8*n)), u=i/(n-1);
      const kod=Math.round(7*deger(u)).toString(2).padStart(3,'0');
      return S.t(sol,25,kaynak==='ppg'?'Fotopletismogram':'Mikrofon gerilimi',{c:'b'})
        + S.cizgi(seri(160,j=>[x(j/159),y(deger(j/159))]),{renk:'basic',w:3})
        + S.ok([ [sol,128],[S.w-12,128] ],{renk:'muted',w:1})
        + seri(n,j=>{
          const v=j/(n-1), h=y(deger(v));
          return yol(S,`M${x(v)} 128 V${h}`,j===i?'clin':'line','none',1)
            + S.daire(x(v),h,j===i?6:2.5,{renk:j===i?'clin':'basic',dolgu:j===i?'clin':'paper'});
        }).join('')
        + S.t(S.w-16,149,'Zaman',{a:'end',c:'k'})
        + S.t(sol,185,'Seçili örneğin kodu',{c:'k'})
        + kod.split('').map((bit,j)=>S.kutu(S.w-144+j*39,160,32,36,{r:3,dolgu:bit==='1'?'clin-soft':'paper',renk:'clin'})
          + S.t(S.w-128+j*39,184,bit,{...orta,c:'b'})).join('');
    },
    metin:({kaynak})=>(kaynak==='ppg'?'Puls oksimetre optik dalganın sayısal karşılığından satürasyonu hesaplar. [[K6 s. 372]]':'Mikrofonun ürettiği gerilim dalgası ikili sayı dizisi olarak saklanabilir. [[K6 s. 371–372]]'),
  });

  VIZ.fk22_ekran = el => SEKIL.sahne(el, {
    baslik:'Pikselin yandan kesiti', vb:[410,218], vbDar:[360,218], hareket:true,
    secenek:sec('tip','Piksel türü',[ ['lcd','LCD'],['led','LED'],['oled','OLED'],['plazma','Plazma'] ]),
    ciz(S,t,{tip}) {
      const levha=(x,w,renk,dolgu)=>yol(S,`M${x} 58 l12 -9 h${w} v95 l-12 9 h-${w} Z M${x} 58 h${w} l12 -9 M${x+w} 58 v95`,renk,dolgu);
      const isin=(a,b,y,renk)=>yol(S,`M${a} ${y} H${b}`,renk,'none',1)
        + S.akis([ [a,y],[b,y] ],t,{renk,n:2,r:3});
      let s='', etiket='';
      if(tip==='lcd'){
        s+=levha(24,17,'warn','warn-soft')+levha(99,16,'basic','basic-soft')+levha(180,9,'muted','chip');
        ['crit','ok','basic'].forEach((c,i)=>{
          const y=77+i*27;
          s+=isin(56,98,y,'warn')+isin(126,179,y,'warn')+yol(S,`M181 ${y-9} v18`,c,'none',5)+isin(200,302,y,c);
        });
        s+=S.t(35,181,'Arka ışık',orta)+S.t(114,200,'Sıvı kristal',orta)+S.t(188,181,'Filtre',orta);
        etiket='Geçen ışık';
      }else{
        s+=levha(95,13,'muted','chip');
        if(tip==='led') {
          ['crit','ok','basic'].forEach((c,i)=>{
            const y=75+28*i;
            s+=yol(S,`M118 ${y-8} h8 q17 8 0 16 h-8 Z`,c,c+'-soft')+isin(142,299,y,c);
          });
        }else if(tip==='oled'){
          s+=levha(118,4,'clin','clin-soft')+levha(130,4,'basic','basic-soft')+levha(142,4,'clin','clin-soft');
          [76,103,130].forEach(y=>{s+=isin(158,299,y,'warn');});
        }else {
          [75,103,131].forEach(y=>{
            s+=yol(S,`M119 ${y-10} h47 q12 10 0 20 h-47 Z`,'basic','basic-soft')
              +yol(S,`M126 ${y} l8 -4 4 7 8 -5 8 3`,'clin')+isin(181,299,y,'warn');
          });
        }
        s+=S.t(126,183,{led:'Yarı iletken diyotlar',oled:'Organik ince filmler',plazma:'Gaz hücreleri'}[tip],orta);
        etiket='Yayılan ışık';
      }
      return grup((S.w-332)/2,0,1,s+S.t(270,44,etiket,orta));
    },
    metin:({tip})=>({
      lcd:'Arka ışık, gerilimle saydamlaşan sıvı kristalden ve renk filtresinden geçer. [[K6 s. 374]]',
      led:'Pikselin kırmızı, yeşil ve mavi diyotlarını elektronik devre açıp kapatır; diyotlar küçük yapılabildiği için görüntü kalitesi yüksektir. [[K6 s. 373]]',
      oled:'Işığı ince organik filmler üretir. OLED derin kontrast verir ve güç tüketimi düşüktür. [[K6 s. 374]]',
      plazma:'Yeterli gerilim uygulandığında gaz içeren hücreler ışık yayar. Maliyeti görece düşüktür; çözünürlüğü düşük, ağırlığı ve güç tüketimi yüksektir. [[K6 s. 373]]',
    })[tip],
  });

  function klavye(S) {
    return yol(S,'M-43 -18 H35 L46 17 Q46 20 42 20 H-46 Q-50 20 -49 16 Z','muted','chip')
      + seri(3,r=>seri(8,k=>S.kutu(-36+9*k-r,-12+r*8,6,5,{r:1,renk:'muted',dolgu:'paper',w:1})).join('')).join('')
      + yol(S,'M-18 13 H20','muted');
  }
  VIZ.fk22_bilgisayar = el => SEKIL.sahne(el,{
    baslik:'Çevre birimi ve işlemci arasında veri iletimi',vb:[440,200],vbDar:[360,200],hareket:true,
    secenek:sec('aygit','Çevre birimi',[ ['klavye','Klavye'],['ekran','Monitör'],['dokun','Dokunmatik ekran'] ]),
    ciz(S,t,{aygit}) {
      const sol=69,sag=S.w-67, ekran=aygit!=='klavye';
      let s=grup(sol,82,1.03,ekran?monitor(S):klavye(S))+grup(sag,82,1.23,islemci(S));
      const hat=y=>[ [sol+55,y],[sag-45,y] ];
      if(aygit!=='ekran') s+=iletim(S,hat(71),t)+S.t(S.w/2,57,'Giriş',orta);
      if(ekran) s+=iletim(S,hat(96),t,true)+S.t(S.w/2,124,'Çıkış',orta);
      if(aygit==='dokun') s+=grup(sol,82,1,yol(S,'M3 8 Q1 5 4 4 Q6 3 8 6 L16 16 L15 12 Q18 9 21 13 Q26 11 30 18 L35 24 L27 33 L17 29 Z','clin','clin-soft'));
      return s+S.t(sol,160,{klavye:'Klavye',ekran:'Monitör',dokun:'Dokunmatik ekran'}[aygit],orta)+S.t(sag,160,'İşlemci',orta);
    },
    metin:({aygit})=>({klavye:'Tuş bilgisi işlemciye gider.',ekran:'Monitör bilgisayardan gelen sinyali görüntüler.',dokun:'Dokunma bilgisi işlemciye giderken görüntü sinyali ekrana gelir.'})[aygit]+' [[K6 s. 372]]',
  });

  function telefon(S) {
    return S.kutu(-15,-28,30,56,{renk:'muted',dolgu:'chip',r:5})
      + S.kutu(-11,-20,22,39,{r:2,dolgu:'paper'})
      + yol(S,'M-4 -24 H4 M-3 23 H3','muted');
  }
  function yonlendirici(S,kablosuz) {
    return (kablosuz?yol(S,'M-20 2 L-24 -18 M20 2 L23 -18','muted','none',3):'')
      + yol(S,'M-28 2 L-22 -6 H21 L29 2 V15 H-28 Z M-28 2 H29','muted','chip')
      + seri(4,i=>yol(S,`M${-20+11*i} 9 h5`,'basic','none',3)).join('');
  }
  VIZ.fk22_ag = el => SEKIL.sahne(el,{
    baslik:'Yerel ağ ve eşlenmiş cihazlarda paket aktarımı',vb:[430,220],vbDar:[360,220],hareket:true,
    secenek:sec('tur','Bağlantı',[ ['eth','Ethernet'],['wifi','Wi-Fi'],['bt','Bluetooth'],['ble','Bluetooth LE'] ]),
    ciz(S,t,{tur}) {
      const ag=tur==='eth'||tur==='wifi', ble=tur==='ble';
      const a=53,b=S.w/2,c=S.w-52;
      const hat=(pts)=>S.cizgi(pts,{kesik:tur!=='eth',renk:'muted',w:tur==='eth'?3:1.5})
        + (ble&&t%4>1?'':S.akis(pts,ble?t%4:t,{n:ble?1:2,hiz:ble?1:.35,r:4,renk:'clin'}));
      if(ag) return hat([ [a+29,104],[b-27,104] ])+hat([ [b+26,104],[c-30,59] ])+hat([ [b+26,104],[c-30,151] ])
        +grup(a,103,.88,monitor(S))+grup(b,99,.97,yonlendirici(S,tur==='wifi'))
        +grup(c,56,.84,monitor(S))+grup(c,153,.84,monitor(S))
        +S.t(a,152,'Hasta monitörü',orta)+S.t(b,153,'Yönlendirici',orta)+S.t(c,200,'İzlem uçları',orta);
      const sensor=yol(S,'M-28 -33 Q-7 -23 27 -30 M-28 29 Q0 20 27 28','muted')
        +yol(S,'M-23 0 Q-22 -18 0 -19 Q25 -18 23 0 Q21 16 0 18 Q-21 17 -23 0 Z','basic','basic-soft')
        +yol(S,'M-12 -2 Q-4 -10 12 -5','basic');
      return hat([ [a+35,102],[c-23,102] ])+grup(a,102,1,ble?sensor:monitor(S))+grup(c,102,1,telefon(S))
        +S.t(a,168,ble?['Giyilebilir','sensör']:'Monitör',orta)+S.t(c,168,'Eşlenen cihaz',orta)
        +S.t(b,75,ble?'Seyrek paketler':'Doğrudan bağlantı',orta);
    },
    metin:({tur})=>({
      eth:'Kablolu yerel ağ, hasta monitöründen gelen veriyi merkezî izleme taşır. [[K6 s. 374]]',
      wifi:'Wi-Fi birden fazla cihazı bağlar. Kitaptaki frekans aralığı 2–5 GHz, tipik menzil yaklaşık 20 m’dir; ortak frekanslar Bluetooth ile girişime yol açabilir, zayıf bağlantı sinyal kalitesini ve aktarım hızını düşürür. [[K6 s. 374–375]]',
      bt:'Bluetooth iki cihazı eşler. Frekans aralığı 2,402–2,480 GHz, tipik menzil yaklaşık 10 m’dir; zayıf bağlantı sinyal kalitesini ve aktarım hızını düşürür. [[K6 s. 374–375]]',
      ble:'Giyilebilir glukoz monitörü küçük veri paketlerini seyrek göndererek enerji tasarrufu sağlayabilir; bu yüzden sese uygun değildir. [[K6 s. 375]]',
    })[tur],
  });

  function hastane(S) {
    return yol(S,'M-32 22 V-5 H-18 V-28 H17 V-8 H31 V22 Z','muted','chip')
      +yol(S,'M-4 -19 H2 V-14 H7 V-8 H2 V-3 H-4 V-8 H-9 V-14 H-4 Z','basic','basic')
      +yol(S,'M-6 22 V10 H6 V22 M-25 3 h5 M21 3 h5 M-25 10 h5 M21 10 h5','muted');
  }
  VIZ.fk22_kayit = el => SEKIL.sahne(el,{
    baslik:'Elektronik kaydın erişim alanı',vb:[440,224],vbDar:[360,224],hareket:true,
    secenek:sec('tip','Kayıt türü',[ ['emr','EMR'],['ehr','EHR'] ]),
    ciz(S,t,{tip}) {
      const ortak=tip==='ehr', a=61, b=S.w/2, c=S.w-58;
      const belge=yol(S,'M-20 -26 H6 L19 -13 V25 H-20 Z M6 -26 V-13 H19','basic','paper')
        +yol(S,'M-13 -4 h23 M-13 4 h21 M-13 12 h16','muted');
      const kilit=yol(S,'M-6 0 V-6 a6 6 0 0 1 12 0 V0 M-9 0 h18 v14 h-18 Z','clin','clin-soft');
      let s=S.kutu(9,34,ortak?109:S.w-18,129,{r:17,dolgu:'basic-soft',renk:'basic',kesik:true})
        +grup(a,104,1,belge)+S.t(a,148,ortak?'Sağlık kaydı':'Hasta notu',orta)
        +S.t(20,22,ortak?'Kaydı paylaşan kurum':'Hastane iç ağı', {c:'k b'});
      if(ortak) return s+grup(a+16,115,.87,kilit)
        +iletim(S,[ [a+30,103],[b+13,103],[c-35,62] ],t)
        +iletim(S,[ [b+13,103],[c-35,150] ],t)
        +grup(c,60,.9,hastane(S))+grup(c,150,.9,hastane(S))
        +S.t(c,105,'Hastane',orta)+S.t(c,196,'Diğer kurum',orta);
      return s+iletim(S,[ [a+33,99],[c-42,99] ],t)
        +grup(c,100,.97,monitor(S,false) + yol(S,'M-20 -10 h20 M-20 -4 h38 M-20 2 h32 M-20 8 h24','basic','none',1.6))+S.t(c-5,148,'Yetkili kullanıcı',orta);
    },
    metin:({tip})=>(tip==='emr'?'Yetkili kullanıcı hasta notlarını hastanenin intranetinden okur. [[K6 s. 375]]':'Kişisel sağlık belgesi birden çok kurum ve kuruluş arasında paylaşılır; şifrelenmiş ve güvenli saklanır, her yerden erişilebilir, kurumlar arası iş birliğini sağlar. [[K6 s. 375–376]]'),
  });
})();
