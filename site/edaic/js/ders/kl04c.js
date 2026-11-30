(function () {
  'use strict';
  const VIZ = window.VIZ;
  const mid = { a: 'middle', c: 'b' };
  const path = (S, d, fill, stroke, width = 2) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  function tube(S, d, color, width) {
    return path(S, d, 'none', color, width) + path(S, d, 'none', color + '-soft', width - 4);
  }

  VIZ.kl04c_induksiyon = (el) => SEKIL.adim(el, {
    baslik: 'Uyaran sonrası hemodinamik yanıt', vb: [560, 336], vbDar: [360, 336], oto: false,
    ortak(S, i) {
      const x = S.w / 2, left = x - (S.dar ? 96 : 145), right = 2 * x - left;
      const decision = (cx, y, label, active) => path(S,
        `M${cx} ${y-33} l84 33 -84 33 -84 -33 Z`, active ? 'accent-soft' : 'paper', active ? 'accent' : 'muted')
        + S.t(cx, y-3, label, { ...mid, c:'k b', lh:15 });
      const edge = (points, selected) => S.ok(points, { renk: selected ? 'accent' : 'muted', w: selected ? 3 : 1.5 });
      const action = (cx,y,words,selected) => S.kutu(cx-76,y,152,43,{ yazi:words, yc:'k b', renk:selected?'accent':'line', dolgu:selected?'accent-soft':'paper' });
      return decision(x,42,['KB veya KH','aniden arttı mı?'],true)
        + edge([ [x-84,42],[left,42],[left,102] ], i===0)
        + edge([ [x+84,42],[right,42],[right,125] ], i!==0)
        + S.t(left+5,88,'Evet') + S.t(right-5,88,'Hayır',{a:'end'})
        + action(left,104,['Ek anestezik ver,','yeniden değerlendir'],i===0)
        + decision(right,160,['KB düşüşü','>%20 mi?'],i!==0)
        + edge([ [right,193],[right,254] ],i===1)
        + edge([ [right-84,160],[left,160],[left,254] ],i===2)
        + S.t(right-5,235,'Evet',{a:'end'}) + S.t(left+5,235,'Hayır')
        + action(right,257,['Genellikle','vazopresör ver'],i===1)
        + action(left,257,['Sonraki uyaranı','değerlendir'],i===2);
    },
    adimlar: [
      {ad:'Ani artış', metin:'Kalp hızı (KH) veya kan basıncında (KB) ani artış yüzeyel anesteziyi düşündürür. Sonraki uyarandan önce ek anestezik gerekebilir. [[K7 s. 841]]'},
      {ad:'Belirgin düşüş', metin:'Kan basıncı %20’den fazla düştüğünde genellikle vazopresör gerekir. [[K7 s. 841]]'},
      {ad:'Diğer yanıt', metin:'Ani artış olmadan değerlerin sabit kalması veya daha küçük bir düşüş göstermesi hastanın sonraki uyarana hazır olabileceğini düşündürür. [[K7 s. 841]]'}
    ]
  });
  /* ---------- 2) Heparin doz-yanıt eğrisi (Şekil 22-14) ---------- */
  // Şekil 22–14'ün işaretleri eksenlerden yaklaşık okunmuştur.
  const bazalACT = 110, ilkACT = 410, ilkDoz = 3;
  const doz = act => ilkDoz * (act - bazalACT) / (ilkACT - bazalACT);
  const okunanACT = p => p.mod === 'kalan' ? p.act : p.hedef;
  VIZ.kl04c_heparin = (el) => SEKIL.grafik(el, {
    baslik: 'Heparin doz–ACT doğrusu ve düşey eksen okuması',
    vb: [620, 320], vbDar: [380, 350],
    x: {min:0, max:500, ad:'ACT (sn)', adimlar:[0,100,200,300,400,500]},
    y: {min:0, max:4, ad:'Toplam heparin (mg/kg)', adimlar:[0,1,2,3,4]},
    secenek:{id:'mod',ad:'Okuma',liste:[{d:'kalan',ad:'Kalan etkinlik'},{d:'ek',ad:'Ek doz'}]},
    param:[{id:'act',ad:'Son ölçülen ACT',min:110,max:410,adim:10,deger:350,birim:'sn'},
      {id:'hedef',ad:'Hedef ACT',min:420,max:480,adim:10,deger:480,birim:'sn'}],
    egriler:[{f:x=>x>=bazalACT ? doz(x) : NaN, renk:'basic'}],
    ek:(S,p,X,Y)=>{
      const c=okunanACT(p), d=doz(c);
      let s=S.cizgi([ [X(c),Y(0)],[X(c),Y(d)],[X(0),Y(d)] ],{renk:'clin',kesik:true});
      if(p.mod==='ek') {
        s+=S.cizgi([ [X(ilkACT),Y(ilkDoz)],[X(c),Y(ilkDoz)] ],{renk:'muted',kesik:true})
          + S.ok([ [X(c),Y(ilkDoz)],[X(c),Y(d)] ],{renk:'clin',cift:true});
      }
      return s+S.t(X(c)+7,Y(d)+19,'C',{c:'b',renk:'clin'});
    },
    noktalar:p=>[{x:bazalACT,y:0,ad:'A'},{x:ilkACT,y:ilkDoz,ad:'B'},{x:okunanACT(p),y:doz(okunanACT(p)),renk:'clin'}],
    okuma:p=>{
      const c=okunanACT(p), mg=value=>value.toFixed(1).replace('.',',');
      return p.mod==='kalan'
        ? `A bazal ACT’yi, B ilk doz sonrası ölçümü gösterir. Son ACT ${c} sn ise C’den sola okunarak kalan heparin etkinliği yaklaşık <b>${mg(doz(c))} mg/kg</b> olarak kestirilir. [[K7 s. 850–851]]`
        : `Hedef ACT ${c} sn için doğru üzerindeki toplam doz yaklaşık ${mg(doz(c))} mg/kg’dır. C ile B arasındaki düşey fark, <b>${mg(doz(c)-ilkDoz)} mg/kg</b> ek doza karşılık gelir. [[K7 s. 851]]`;
    }
  });

  /* ---------- 3) KPB kanülasyon resmi (SEKIL.cizim) ---------- */
  VIZ.kl04c_kanulasyon = (el) => SEKIL.cizim(el, {
    baslik: 'KPB kanülasyon yerleri ve devre bağlantısı',
    giris: 'Şematik çizim. Kanüllerin, klemplerin ve KPB devre bileşenlerinin yerleşimini incelemek için numaralı noktalara dokunun. [[K7 s. 847–852]]',
    gorunumler: [{
      ad: 'Kalp ve KPB devresi',
      resim: 'img/klinik/04c-kpb-devre.webp',
      en: 1024, boy: 765,
      noktalar: [
        { x: 343, y: 260, ad: 'Arteriyel giriş kanülü (çıkan aorta)', metin: 'Genellikle önce çıkan aortaya yerleştirilir; sistolik KB 90–100 mmHg’ye düşürülür, hiç hava kabarcığı kalmamalıdır ve jet akımı diseksiyon ya da innominat akıma yol açabilir. [[K7 s. 847]]' },
        { x: 282, y: 294, ad: 'Aort çapraz klempi', metin: 'Çıkan aortaya arteriyel giriş kanülünün proksimalinde konur; ağır aort yetersizliğinde acil klemp ve kardiyopleji gerekebilir. [[K7 s. 848]][[K7 s. 852]]' },
        { x: 277, y: 332, ad: 'Antegrad kardiyopleji kateteri', metin: 'Aort çapraz klempinin proksimalindeki aort kökünden koroner dolaşıma kardiyopleji verir. [[K7 s. 852]]' },
        { x: 268, y: 456, ad: 'İki aşamalı venöz kanül (RA + IVC)', metin: 'Sağ atriyal apendiksten konur; bir açıklığı sağ atriyumda, diğer ucu inferior vena kavadadır (KABG ve aort kapak için genellikle yeterlidir). [[K7 s. 847–848]]' },
        { x: 205, y: 460, ad: 'Retrograd kardiyopleji kateteri', metin: 'Sağ atriyumdan koroner sinüse ilerletilerek miyokarda retrograd kardiyopleji sağlar. [[K7 s. 852]]' },
        { x: 912, y: 650, ad: 'Venöz rezervuar', metin: 'KPB başlatıldığında düzey yükselmeli ve akım artırılmalıdır; düzey düşerse kanül yeri, klemp, kıvrılma veya hava kilidi kontrol edilir. [[K7 s. 848]]' },
        { x: 912, y: 474, ad: 'Ana pompa', metin: 'Erişkinde akım kademeli 2–2,5 L/dk/m² (50–60 mL/kg/dk) düzeyine çıkarılır; 20°C derin hipotermide 1,2 L/dk/m² yeterli olabilir. [[K7 s. 849]][[K7 s. 851]]' },
        { x: 912, y: 336, ad: 'Membran oksijenatör / ısı değiştirici', metin: 'KPB sırasında %0,5–0,75 izofluran oksijenatörden verilebilir; yeniden ısıtmada giriş kanı çekirdekten >2°C sıcak olmamalıdır. [[K7 s. 854]]' },
        { x: 925, y: 188, ad: 'Arteriyel hat filtresi', metin: 'Giriş hattı basıncı <300 mmHg kalmalıdır; >300 mmHg tıkalı filtre, hat tıkanması veya aort diseksiyonunu gösterebilir. [[K7 s. 850]]' }
      ]
    }]
  });


  VIZ.kl04c_baslatma = (el) => SEKIL.sahne(el, {
    baslik: 'Venöz drenaj ve rezervuar dengesi', vb:[540,256], vbDar:[360,256], hareket:true,
    secenek:{id:'donus',ad:'Venöz dönüş',liste:[{d:'acik',ad:'Serbest'},{d:'dar',ad:'Kısıtlı'}]},
    ciz(S,t,p) {
      const open = p.donus==='acik', x=S.w/2-30, pump=S.w-60;
      const phase = Math.min(t/5,1);
      const level = 137 + (open ? -36 : 35)*phase;
      const inlet = `M18 83 H${x-45} Q${x-27} 83 ${x-27} 100 V119`;
      const out = `M${x} 195 V210 Q${x} 220 ${x+12} 220 H${pump-27} Q${pump-14} 220 ${pump-14} 203 V165`;
      let s=tube(S,inlet,'basic',14)+tube(S,out,'clin',14)
        +tube(S,`M${pump+18} 152 H${S.w-10}`,'clin',14);
      s+=path(S,`M${x-42} 66 h84 v93 q0 14 -17 21 l-20 14 h-10 l-20 -14 q-17 -7 -17 -21 Z`,'paper','basic',3);
      // Alt koni boşalsa bile çizilen serbest yüzey gövde sınırları içinde kalır.
      const z=Math.min(level,156);
      s+=path(S,`M${x-39} ${z} q20 -3 39 0 t39 0 V158 q0 12 -16 19 l-20 14 h-6 l-20 -14 q-16 -7 -16 -19 Z`,'clin-soft','clin');
      s+=tube(S,`M${x-44} 83 h11 q9 0 9 10 v9`,'basic',9)
        +S.akis([ [x-24,104],[x-24,z] ],t,{renk:'basic',r:2,n:open?3:1,hiz:open?.4:.1});
      for(let k=0;k<4;k++) s+=path(S,`M${x+28} ${88+k*17} h10`,'none','basic',1);
      s+=S.akis([ [18,83],[x-48,83] ],t,{renk:'basic',n:open?5:2,hiz:open?.35:.09,r:3})
        +S.akis([ [x+10,220],[pump-28,220] ],t,{renk:'clin',n:4,hiz:.3,r:3});
      if(!open) s+=path(S,`M${x-69} 68 l8 11 7 -11 M${x-69} 97 l8 -11 7 11`,'none','warn',4);
      s+=S.daire(pump,158,31,{renk:'clin',dolgu:'paper',w:3})
        +path(S,`M${pump-16} 177 a24 24 0 1 1 38 -24`,'none','clin',5)
        +`<g transform="rotate(${t*75} ${pump} 158)">`
        +path(S,`M${pump-14} 158 h28`,'none','muted',9)
        +S.daire(pump-14,158,7,{renk:'clin'})+S.daire(pump+14,158,7,{renk:'clin'})+'</g>';
      return s+S.t(15,54,'Venöz hat',{c:'b'})+S.t(x,42,'Rezervuar',mid)
        +S.t(pump,103,'Pompa',mid)+S.t(x,248,open?'Düzey yükselir ↑':'Düzey düşer ↓',mid);
    },
    metin:p=>p.donus==='acik'?'Arteriyel giriş doğrulanıp venöz klemp açılınca rezervuar dolar. Yeterli dönüşle pompa akımı kademeli artırılır. [[K7 s. 848]]':'Venöz dönüş pompa çıkışına yetişemezse düzey düşer. Pompa yavaşlatılır ve kanül konumu, klemp, kıvrılma ve hava kilidi kontrol edilir. [[K7 s. 848]]'
  });

  VIZ.kl04c_gaz = (el) => SEKIL.sahne(el, {
    baslik:'Hasta sıcaklığında kan gazı ve serebral akım', vb:[540,220], vbDar:[360,220], hareket:true,
    secenek:{id:'mod',ad:'Sıcaklık ve yöntem',liste:[{d:'baz',ad:'37°C'},{d:'alfa',ad:'25°C · α-stat'},{d:'ph',ad:'25°C · pH-stat'}]},
    ciz(S,t,p) {
      const cold=p.mod==='alfa', extra=p.mod==='ph', x=S.w/2, w=S.w;
      const h=cold?11:extra?23:17;
      const trunk=`M24 114 C${x-34} 114 ${x-18} 125 ${x+10} 111`;
      const upper=`M${x} 115 Q${x+31} 107 ${x+50} 82 T${w-20} 65`;
      const lower=`M${x} 115 Q${x+28} 111 ${x+58} 131 T${w-20} 150`;
      let s=tube(S,upper,'clin',h*.78)+tube(S,lower,'clin',h*.85)+tube(S,trunk,'clin',h);
      for(const y of [65,150]) {
        const pts=[ [x,115],[x+25,y===65?102:118],[x+55,y===65?78:130],[w-65,y===65?65:148],[w-21,y] ];
        s+=S.akis(pts,t,{n:cold?3:extra?8:5,r:2.8,renk:'clin',hiz:cold?.13:extra?.33:.2});
      }
      s+=S.akis([ [24,114],[x-45,117],[x,115] ],t,{n:cold?3:extra?7:4,renk:'clin',r:3,hiz:cold?.14:extra?.34:.22});
      // Liflerin içinden gaz, çevresinden kan geçer. Kılıf ve iki gaz kolektörü kesitte görünür.
      const bx=26,bw=S.dar?80:106;
      s+=tube(S,`M${bx+bw/2} 56 V80`,'basic',10)
        +path(S,`M${bx} 89 Q${bx} 77 ${bx+13} 77 H${bx+bw-13} Q${bx+bw} 77 ${bx+bw} 89 V139 Q${bx+bw} 151 ${bx+bw-14} 151 H${bx+14} Q${bx} 151 ${bx} 139 Z`,'clin-soft','clin')
        +path(S,`M${bx+3} 90 h${bw-6} M${bx+3} 137 h${bw-6}`,'none','basic');
      for(let k=1;k<=7;k++) {
        const fx=bx+k*bw/8;
        s+=tube(S,`M${fx} 91 v45`,'basic',4);
      }
      if(extra) s+=S.akis([ [bx+bw/2,57],[bx+bw/2,134] ],t,{renk:'basic',n:4,r:3,hiz:.28});
      s+=S.t(bx+bw/2,172,'Oksijenatör',{a:'middle',c:'k'});
      return s+S.t(14,36,extra?'Gaz + CO₂':'Gaz girişi',{c:'b'})+S.t(w-16,37,'Serebral dolaşım',{a:'end',c:'b'})
        +S.t(x,196,`PaCO₂ ${cold?'≈23':'40'} mmHg   ·   pH ${cold?'7,60':'7,40'}`,mid);
    },
    metin:p=>p.mod==='baz'?'Başlangıç örneğinde hasta sıcaklığı 37°C, PaCO₂ 40 mmHg ve pH 7,40’tır. [[K7 s. 853]]':p.mod==='alfa'?'25°C’de toplam CO₂ içeriği değişmeden PaCO₂ yaklaşık 23 mmHg’ye düşer. Serebral akım azalan metabolik gereksinimi izler ve otoregülasyon korunur görünür. [[K7 s. 852–854]]':'25°C’de sıcaklığa göre düzeltilmiş hedefleri korumak için CO₂ eklenebilir. Serebral akım oksijen gereksiniminin üzerine çıkar ve arrest öncesi beynin daha eşit soğumasını sağlayabilir. [[K7 s. 853]]'
  });

  VIZ.kl04c_koruma = (el) => SEKIL.cizim(el,{
    baslik:'Epiaortik ultrasonla ateromun değerlendirilmesi',
    giris:'Çıkan aortun uzunlamasına kesitinde probun konumunu ve ateromun lümenle ilişkisini inceleyin. [[K7 s. 855]]',
    gorunumler:[{ad:'Uzunlamasına kesit',resim:'img/klinik/04c-epiaortik.webp',en:1024,boy:683,noktalar:[
      {x:666,y:345,ad:'Epiaortik prob',metin:'Epiaortik ekokardiyografi, koroner baypasta aort ateromu açısından yüksek riskli hastaları belirlemede en duyarlı ve özgül yöntemdir. [[K7 s. 855]]'},
      {x:340,y:312,ad:'Aterom plağı',metin:'Aortun manipülasyonunu ve klemplenme sayısını azaltmak ateromatöz emboli riskini düşürebilir. [[K7 s. 855]]'},
      {x:575,y:480,ad:'Çıkan aort duvarı',metin:'Aort yüzeyindeki greft bağlantılarının sayısını sınırlamak ve dikişsiz proksimal anastomoz kullanmak emboliyi azaltmaya yardımcı olabilir. [[K7 s. 855]]'}
    ]}]
  });

  VIZ.kl04c_ayrilma = (el) => SEKIL.sahne(el,{
    baslik:'Akciğer şişirilirken pulmoner venöz dönüş',vb:[540,270],vbDar:[360,270],hareket:true,
    secenek:{id:'akc',ad:'Akciğer',liste:[{d:'once',ad:'Şişirme öncesi'},{d:'sonra',ad:'Şişirme sırasında'}]},
    ciz(S,t,p) {
      const inflated=p.akc==='sonra', x=S.w/2-165;
      const lungScale=inflated?1.06:.88;
      let s=`<g transform="translate(${x} 0)">`;
      s+=`<g transform="translate(126 116) scale(${lungScale}) translate(-126 -116)">`
        +path(S,'M107 40 C93 38 61 62 43 97 C28 127 19 176 25 205 Q65 197 107 203 C124 195 129 171 118 146 Q104 128 119 113 C135 91 127 46 107 40Z','basic-soft','basic',2.8)
        +path(S,'M37 167 Q72 149 112 88','none','basic',1.4)
        +tube(S,'M139 60 Q141 88 105 107 L77 139','basic',10)
        +tube(S,'M106 107 Q103 89 92 76','basic',6)
        +tube(S,'M92 125 Q79 129 61 127','basic',6)+'</g>';
      const vessel='M64 168 Q88 155 108 146 Q139 134 157 123 Q174 112 210 113';
      s+=tube(S,vessel,'clin',inflated?11:17)+tube(S,'M77 91 Q94 119 122 137','clin',8);
      s+=path(S,'M207 78 Q227 62 246 77 Q264 90 259 111 Q257 122 252 128 C286 128 292 149 284 175 Q274 214 246 235 Q216 210 202 181 Q188 155 211 131 Q193 117 194 102 Q193 89 207 78Z','clin-soft','clin',3)
        +path(S,'M209 132 Q219 139 227 149 L229 134 M250 129 Q245 144 238 148','none','clin',3)
        +path(S,'M260 146 Q281 161 249 214 Q221 188 213 165','none','clin',2);
      s+=S.akis([ [72,164],[111,145],[155,124],[180,115],[214,113] ],t,{n:inflated?6:2,hiz:inflated?.29:.09,r:3,renk:'clin'});
      for(let i=0;i<(inflated?2:6);i++){
        const bx=i<3?212+i*11:225+(i-3)*11, by=i<3?95+(i%2)*7:161+(i%2)*9;
        s+=S.daire(bx,by+Math.sin(t+i)*2,4,{dolgu:'paper',renk:'basic'});
      }
      return s+S.t(64,24,'Akciğer',mid)+S.t(247,48,'Sol atriyum',mid)
        +S.t(152,198,['Pulmoner','ven'],{a:'middle',c:'k'})+S.t(247,259,'Sol ventrikül',mid)+'</g>';
    },
    metin:p=>p.akc==='once'?'Aort klempi açılırken sol atriyum ve ventrikülde hava kalabilir. TEE kalan havayı gösterir. [[K7 s. 855–856]]':'Akciğerlerin şişirilmesi pulmoner damarları sıkıştırır. Sol kalbe dönen kan havanın çıkarılmasını kolaylaştırır. İlk şişirme cerrahi alan gözlenerek yapılır, aşırı genişleme internal mammaryan arter greftini etkileyebilir. [[K7 s. 856]]'
  });
})();
