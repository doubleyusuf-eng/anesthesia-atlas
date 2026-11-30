(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, adlar) => ({id:'durum', ad, liste:adlar.map((ad,i)=>({ad,d:String(i)}))});
  const etiket = {a:'middle', c:'b'};
  const dizi = (n, ciz) => Array.from({length:n}, (_,i)=>ciz(i)).join('');
  const yol = (S,d,dolgu='none',renk='ink',w=1.8) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const boru = (S,d,w=12) => yol(S,d,'none','muted',w+3)+yol(S,d,'none','paper',w);
  const damla = (S,x,y,r) => `<g transform="translate(${x} ${y}) scale(${r})">`+
    yol(S,'M0 -1.6 C-.25 -.75 -1 0 -.87 .56 Q-.72 1.4 .18 1.28 Q1.65 1 .65 -.42 Z','basic-soft','basic',.22)+'</g>';
  const akis = (S,pts,t,ayar={}) => S.akis(pts,t,{renk:'basic',hiz:.21,r:2.8,...ayar});
  function sahne(el, cfg) {
    return SEKIL.sahne(el,{...cfg,vb:[460,235],vbDar:[360,235],hareket:true,
      ciz:(S,t,p)=>`<g transform="translate(${(S.w-360)/2} 0)">${cfg.ciz(S,t,p)}</g>`});
  }

  VIZ.fk07_bulut = el => sahne(el,{
    baslik:'Yükselen nemli hava',secenek:secim('Hava kütlesi',['Yüksekte','Yüzeyde']),
    metin:p=>p.durum==='1'?'Işınımla ısınan sudan buharlaşan su, yüzeyin üzerindeki havaya katılır. [[K6 s. 122–123]]':'Yükselip genişleyen hava soğur. [[K6 s. 123]] Su buharı havadaki toz üzerinde yoğuşunca bulut damlacıkları görünür hâle gelir. [[K6 s. 123]]',
    ciz:(S,t,p)=>{
      const ust=p.durum==='0';
      let s=yol(S,'M5 180 Q35 166 68 178 T133 177 T201 176 T267 177 T355 174 V224 H5Z','basic-soft','basic');
      for(const x of [18,100,201,279]) s+=yol(S,`M${x} 193 q14 -5 26 0 t24 0`,'none','basic',1);
      s+=S.daire(42,50,17,{dolgu:'warn-soft',renk:'warn'})+
        dizi(8,i=>`<g transform="rotate(${i*45} 42 50)">${yol(S,'M42 20v7','none','warn',2)}</g>`);
      s+=S.ok([ [52,79],[87,153] ],{renk:'warn'})+S.t(28,112,'Işınım');
      s+=yol(S,'M99 166 Q124 134 132 92 T164 26 M174 166 Q156 125 186 84 T255 23','none','line');
      for(const dx of [0,16,32]) s+=akis(S,[ [112+dx,173],[133+dx,137],[134+dx,109],[148+dx,81], [169+dx,55] ],t+dx/20,{n:5});
      if(ust){
        s+=yol(S,'M153 64 Q132 51 149 38 Q156 28 170 32 Q177 10 198 19 Q218 0 236 23 Q261 16 271 38 Q295 43 285 59 Q278 68 255 65Z','basic-soft','basic');
        s+=dizi(7,i=>S.daire(161+i*17,47+5*Math.sin(i*2),4,{dolgu:'paper',renk:'basic'})+
          S.daire(161+i*17,47+5*Math.sin(i*2),1,{dolgu:'muted',renk:'muted'}));
      }
      return s+S.t(223,101,ust?'Yoğuşma':'Su buharı')+S.t(180,216,'Su yüzeyi',etiket);
    }
  });

  VIZ.fk07_ciy = el => sahne(el,{
    baslik:'Regnault higrometresi',secenek:secim('Gümüş yüzey',['Çiyden önce','İlk çiy']),
    metin:p=>p.durum==='0'?'Hava kabarcıkları eterden geçer. [[K6 s. 126]] Buharlaşan eter ısı çektikçe gümüş tüp soğur. [[K6 s. 126]]':'Gümüşün dışındaki ilk su damlası görüldüğünde termometreden çiy noktası okunur. [[K6 s. 126]]',
    ciz:(S,t,p)=>{
      const ciy=p.durum==='1';
      let s=yol(S,'M111 48 Q161 38 212 48 L209 171 Q205 201 161 204 Q118 201 114 172Z','chip','muted',3);
      s+=yol(S,'M119 110 Q145 103 171 110 T204 109 L202 171 Q197 190 163 196 Q126 192 122 170Z','warn-soft','warn');
      s+=boru(S,'M54 30 H119 Q137 30 137 47 V161',7);
      s+=yol(S,'M173 28 Q177 18 181 28 V154 Q190 171 177 177 Q165 173 173 154Z','paper','muted');
      s+=yol(S,`M177 167V${ciy?94:72}`,'none','clin',3)+dizi(9,i=>yol(S,`M181 ${36+i*11}h5`,'none','muted',1));
      s+=dizi(5,i=>{const u=(t*.37+i/5)%1;return S.daire(137+Math.sin(u*8)*4,161-u*52,2+u*3,{dolgu:'paper',renk:'warn'});});
      s+=akis(S,[ [155,105],[149,82],[156,59],[151,29],[160,17] ],t,{n:4,renk:'warn'});
      if(ciy) s+=damla(S,213,132,6);
      return s+S.t(24,19,'Hava')+S.t(67,138,'Eter',{a:'middle'})+yol(S,'M88 134h34','none','warn',1)+
        S.t(226,ciy?136:111,ciy?'İlk su damlası':'Gümüş yüzey')+S.t(180,226,'Regnault higrometresi',etiket);
    }
  });

  VIZ.fk07_ter = el => sahne(el,{
    baslik:'Deri yüzeyinde terin buharlaşması',secenek:secim('24 °C’de bağıl nem',['%0','%100']),
    metin:p=>p.durum==='0'?'Ter buharlaşırken deriden ısı alır. [[K6 s. 127]] Kitabın 24 °C örneğinde hissedilen sıcaklık 21 °C’dir. [[K6 s. 127]]':'Doymuş havada terin buharlaşmasıyla soğuma durur. [[K6 s. 127]] Aynı 24 °C ortam 27 °C gibi hissedilir. [[K6 s. 127]]',
    ciz:(S,t,p)=>{
      const kuru=p.durum==='0';
      let s=yol(S,'M12 123 Q60 115 112 124 T212 122 T348 121 V211 Q251 220 181 212 T12 215Z','clin-soft','clin');
      s+=yol(S,'M12 134 Q35 127 57 137 T104 138 T154 135 T209 137 T263 133 T312 134 T348 131','none','clin',2);
      const bez='M150 123 C148 142 164 144 153 157 C147 166 122 167 129 184 C136 199 167 192 165 177 C164 162 136 161 136 178 C136 191 157 194 170 184 C182 171 163 159 153 170 C144 181 161 187 172 178';
      s+=boru(S,bez,4);
      s+=yol(S,'M132 123 Q140 111 150 111 Q160 112 172 123Z','basic-soft','basic');
      if(kuru){
        for(const dx of [-17,0,17]) s+=akis(S,[ [150,110],[150+dx,87],[152+dx*2,59],[159+dx*2,38] ],t+dx/9+3,{n:3});
        s+=S.ok([ [98,149],[100,110],[111,87] ],{renk:'warn'})+S.t(55,91,'Isı');
      } else s+=yol(S,'M165 122 Q184 116 201 119 Q215 105 228 114 Q237 119 252 119 L253 122 Q202 129 165 122Z','basic-soft','basic');
      return s+S.t(180,23,kuru?'Hissedilen 21 °C':'Hissedilen 27 °C',etiket)+S.t(210,180,'Ter bezi')+yol(S,'M177 177h28','none','muted',1);
    }
  });

  VIZ.fk07_cevrim = el => sahne(el,{
    baslik:'HMEF içinde su ve ısı aktarımı',secenek:secim('Soluk evresi',['Ekspirasyon','İnspirasyon']),
    metin:p=>p.durum==='0'?'Hastadan çıkan nemli gazda su, higroskopik yüzeyde yoğuşur. [[K6 s. 128]] Açığa çıkan ısı elemanı ısıtır. [[K6 s. 128]]':'Devreden gelen kuru gaz, ılık ve nemli elemandan geçer. [[K6 s. 128]] Su buharlaşır ve hastaya ulaşan gaz ısı ve nem kazanır. [[K6 s. 128]]',
    ciz:(S,t,p)=>{
      const eksp=p.durum==='0';
      let s=yol(S,'M13 97 H68 C85 97 87 62 108 61 H249 Q266 63 276 87 Q280 97 293 97 H347 V131 H293 Q280 131 274 143 Q262 167 248 168 H108 Q91 168 80 143 Q75 131 68 131 H13Z','paper','muted',3);
      s+=yol(S,'M112 66H202V163H112Z','warn-soft','warn');
      s+=dizi(7,i=>yol(S,`M113 ${74+i*13} q12 -6 24 0 t23 0 t23 0 t17 0`,'none','warn',1.6));
      s+=yol(S,'M215 66 l4 95 5 -95 5 95 5 -95 5 95 5 -95','none','muted',2);
      for(const y of [108,123]){
        s+=akis(S,[ [18,y],[98,y],[183,y],[255,y],[342,y] ],t,{ters:!eksp,n:8,renk:'muted',r:2});
        s+=akis(S,[ [18,y-4],[85,y-4],[119,y-4],[142,y+(y===108?-17:17)] ],t,{ters:!eksp,n:5,r:3.6});
      }
      s+=dizi(4,i=>damla(S,140+i*15,88+(i%2)*44,2.8+1.6*(eksp?1:-1)*Math.sin(t*2)));
      return s+S.t(20,84,'Hasta')+S.t(340,84,'Devre',{a:'end'})+
        S.ok(eksp?[ [85,34],[273,34] ]:[ [273,34],[85,34] ],{renk:'basic'})+
        S.t(151,195,'Higroskopik eleman',etiket)+S.t(253,195,'Filtre',{a:'middle'});
    }
  });

  // Her iki kesitte de aynı banyo, hortum ve hasta ucu kullanılır.
  function banyo(S,t,aktif,sicaklik){
    let s=yol(S,'M22 84 Q22 73 34 73 H111 Q125 73 125 87 V155 Q125 168 111 169 H37 Q22 168 22 154Z','paper','muted',3);
    s+=yol(S,'M27 112 Q42 107 59 112 T91 112 T120 110 V154 Q119 164 111 164 H39 Q27 163 27 153Z','basic-soft','basic');
    s+=boru(S,'M11 47 H45 Q53 47 53 56 V147',7);
    s+=dizi(5,i=>{const u=(t*.43+i/5)%1;return S.daire(53+Math.sin(u*7)*3,148-37*u,1.6+3*u,{dolgu:'paper',renk:'basic'});});
    const hortum='M102 74 V57 Q102 48 114 48 H143 C168 48 174 108 202 108 S239 47 262 47 H344';
    s+=boru(S,hortum,12);
    s+=akis(S,[ [103,68],[106,49],[145,49],[158,63],[180,98],[200,108],[216,103],[235,76],[249,52],[264,47],[341,47] ],t,{n:9});
    s+=yol(S,'M197 115v14h-9l3 35q10 8 21 0l4-35h-10v-14','paper','muted',2);
    s+=yol(S,'M192 153q9 -3 19 0l-2 10q-8 5 -15 0Z','basic-soft','basic',1);
    s+=damla(S,202,119+(t*.4%1)*30,2.7);
    if(aktif){
      s+=yol(S,'M29 173 H119 L115 184 H33Z','warn-soft','warn');
      s+=yol(S,'M38 178 h8 l4 -3 6 6 6 -6 6 6 6 -6 6 6 6 -6 6 6 5 -3 h10','none','warn');
      s+=yol(S,'M304 28h7v18l-3 6 -4 -6Z','warn-soft','warn');
      s+=S.cizgi([ [308,27],[350,27],[350,211],[75,211],[75,185] ],{renk:'warn',kesik:true,w:1.4});
      s+=S.daire(198,206,9,{dolgu:'paper',renk:'warn'})+yol(S,'M198 206l4 -5','none','warn',2);
      s+=S.t(198,232,'Termostat',etiket);
    }
    return s+S.t(85,103,sicaklik?sicaklik+' °C':'Su',etiket)+
      S.t(11,29,'Kuru gaz')+S.t(345,75,'Hasta ucu',{a:'end'})+
      S.t(202,188,'Su tutucu',etiket);
  }
  VIZ.fk07_banyo = el => sahne(el,{
    baslik:'Gaz yolu ve su tutucu',secenek:secim('Düzenek',['Pasif','Aktif']),
    metin:p=>p.durum==='0'?'Kabarcıklarla taşınan gaz su buharı kazanır. [[K6 s. 129]] Hortumda soğuyup yoğuşan su, alçak noktadaki tutucuda toplanır. [[K6 s. 129–131]]':'Isıtıcı banyoyu sıcak tutar. [[K6 s. 129]] Termistörün sıcaklık bilgisi termostata geri besleme olarak döner ve su sıcaklığını ayarlar. [[K6 s. 130]]',
    ciz:(S,t,p)=>banyo(S,t,p.durum==='1')
  });
  VIZ.fk07_sicaklik = el => sahne(el,{
    baslik:'Aktif banyoda sıcaklık ayarı',
    param:[{id:'banyo',ad:'Banyo sıcaklığı',min:40,max:60,adim:20,deger:40,birim:'°C'}],
    metin:p=>p.banyo===40?'Yaklaşık 40 °C’de yanık riski daha düşüktür. [[K6 s. 130]] Banyo mikroorganizmaların üremesine elverişli olabilir. [[K6 s. 130]]':'60 °C’de bakteriyel kontaminasyon riski azalır. [[K6 s. 130]] Termistör, termostata geri besleme sağlayarak hastanın hava yolunun yanmasını önler. [[K6 s. 130]]',
    ciz:(S,t,p)=>{
      const ilik=p.banyo===40;
      let s=banyo(S,t,true,p.banyo);
      if(ilik){
        s+=dizi(5,i=>`<g transform="translate(${72+(i%3)*15} ${130+Math.floor(i/3)*18}) rotate(${i*35})">`+
          yol(S,'M-3 -2q-4 2 0 4h5q4 -2 0 -4Z','clin-soft','clin',1.3)+'</g>');
      }else{
        s+=S.daire(308,43,16,{dolgu:'none',renk:'warn',w:2});
        s+=S.t(279,19,'Termistör',{a:'middle',renk:'warn'});
      }
      return s;
    }
  });

  const caplar=['5–10 µm','3–<5 µm','1–<3 µm','<1 µm','1 µm’nin çok altı'];
  const birikim=['Üst hava yolu','Derin hava yolu','Alveol','Alveol','Ekshalasyon'];
  const capNotlari=['Üst hava yollarına çökelme eğilimi baskındır.','5 µm altında yerçekimi etkisi azalır, damlacıklar akciğerde daha derine ilerler.','3 µm altındaki damlacıklar alveollere ulaşabilir.','Kitap 1 µm altındaki damlacıkları alveoler iletim için ideal kabul eder.','Çap 1 µm’nin çok altına indiğinde parçacık solukla geri çıkabilir.'];
  VIZ.fk07_damla = el => sahne(el,{
    baslik:'Damlacığın hava yolundaki seyri',secenek:secim('Damlacık çapı',caplar),
    metin:p=>capNotlari[+p.durum]+' [[K6 s. 132]]',
    ciz:(S,t,p)=>{
      const i=+p.durum;
      let s=yol(S,'M49 87 L45 73 Q38 72 41 67 L33 64 Q29 62 37 54 L46 39 Q53 14 83 18 Q116 19 119 53 Q118 71 102 82 L104 114 L74 114 L73 91 Q57 98 49 87Z','clin-soft','muted');
      s+=yol(S,'M45 49q6 -4 12 -1 M95 58q9 -8 10 1t-8 11','none','muted',1.6);
      s+=yol(S,'M37 64 Q56 51 79 57 Q92 60 91 75 L91 111','none','paper',8);
      s+=yol(S,'M83 110 Q67 99 52 116 Q30 141 28 184 Q28 197 48 193 L76 182 Q87 177 85 154Z M101 110 Q118 102 131 120 Q147 140 158 181 Q161 194 145 193 L112 182 Q99 175 101 155Z','clin-soft','clin');
      s+=boru(S,'M91 93 V132 M91 132 Q80 139 65 151 L48 174 M91 132 Q104 138 118 151 L137 173',7);
      s+=boru(S,'M118 151l16 4 9 9 M65 151l-15 2 -9 10',3);
      for(let j=0;j<5;j++)s+=yol(S,`M87 ${101+j*6}h8`,'none','muted',1);
      s+=S.cizgi([ [138,169],[203,98] ],{kesik:true,renk:'line'})+S.cizgi([ [141,178],[205,172] ],{kesik:true,renk:'line'});
      s+=yol(S,'M194 130 L215 130 Q214 108 232 107 Q229 83 249 84 Q267 72 276 92 Q297 82 306 102 Q327 99 332 120 Q349 135 332 150 Q332 170 311 173 Q307 190 286 181 Q271 196 255 184 Q231 190 227 169 Q213 167 215 147 H194','clin-soft','clin',2.3);
      s+=yol(S,'M232 107q11 0 14 10 M276 92q-6 10 -4 19 M306 102q-10 5 -11 15 M332 150q-11 1 -18 -8 M286 181q-4 -9 2 -17 M255 184q5 -13 -1 -21','none','clin');
      const ust=[ [27,62],[52,58],[72,58],[86,64] ];
      const derin=ust.concat([ [91,77],[91,132],[104,140],[118,151],[134,155] ]);
      const tam=derin.concat([ [142,164] ]);
      const hedef=i===0?ust:i===1?derin:tam;
      const geri=i===4;
      s+=akis(S,hedef,t,{n:5,r:[4,3,2.5,2,1.7][i],ters:geri,renk:'accent'});
      if(i>=2)s+=akis(S,[ [196,139],[223,139],[248,132],[278,130],[303,113] ],t,{n:5,ters:geri,renk:'accent'});
      if(geri)s+=S.ok([ [61,42],[21,47] ],{renk:'accent'});
      return s+S.t(269,62,'Alveoller',etiket)+S.t(180,222,birikim[i],etiket);
    }
  });

  const besleme=['Negatif basınç','Motorlu','Bağımsız kaynak'];
  VIZ.fk07_koruma = el => sahne(el,{
    baslik:'Respiratörde hava kaynağı',secenek:secim('Hava beslemesi',besleme),
    metin:p=>['Kullanıcı soluk alırken ortam havası, yüze sıkı oturan parçanın filtresinden geçer. [[K6 s. 133–134]]','Motorlu sistemde fan ortam havasını filtreden geçirerek kullanıcıya iletir. [[K6 s. 134]]','Solunum aygıtı, boru hattı, tüp veya kompresör gibi bağımsız bir kaynaktan solunum kalitesinde hava gerektirir. [[K6 s. 134]]'][+p.durum],
    ciz:(S,t,p)=>{
      const i=+p.durum;
      let s=yol(S,'M315 179 Q302 161 311 143 Q337 122 339 88 Q339 47 310 34 Q279 19 254 35 Q232 47 234 72 L220 92 Q215 98 230 99 L227 109 Q233 115 229 120 Q227 138 245 139 L253 166 L232 181 Q276 200 315 179Z','clin-soft','muted');
      s+=yol(S,'M235 70q7 -5 14 0 M305 91q15 -10 13 5t-12 15','none','muted');
      s+=yol(S,'M225 84 Q261 81 318 73 M236 133 Q278 122 319 109','none','muted',3);
      s+=yol(S,'M232 78 Q223 81 214 93 Q197 103 202 121 Q210 137 237 139 Q246 131 242 120 Q229 110 232 78Z','basic-soft','basic',2.4);
      if(i===0){
        s+=dizi(5,j=>yol(S,`M${205+j*3} ${108-j*2}l9 17`,'none','basic',1));
        s+=akis(S,[ [61,109],[138,110],[200,113],[227,109] ],t,{n:9});
        s+=S.t(96,85,'Ortam havası',etiket)+S.t(181,165,'Yüze oturan filtre',etiket);
      }else{
        s+=boru(S,'M110 123 C139 123 130 168 158 165 S177 120 204 119',10);
        s+=akis(S,[ [109,123],[122,128],[137,159],[153,165],[169,158],[183,132],[197,121],[227,112] ],t,{n:6});
        if(i===1){
          s+=yol(S,'M26 99 Q26 88 39 88 H91 Q106 88 110 106 L114 135 H36 Q26 135 26 123Z','chip','muted');
          s+=yol(S,'M33 96l3 31 4 -31 4 31 4 -31 4 31','none','basic');
          s+=`<g transform="translate(82 112) rotate(${t*110})">`+
            dizi(4,j=>`<g transform="rotate(${90*j})">${yol(S,'M0 0 Q-7 -7 -4 -16 Q7 -19 7 -12 Q6 -6 0 0Z','basic-soft','basic',1)}</g>`)+'</g>';
          s+=S.t(69,163,'Filtre ve fan',etiket)+S.ok([ [7,112],[23,112] ],{renk:'basic'});
        }else{
          s+=yol(S,'M50 92 Q48 78 63 72 V63 H76 V72 Q91 78 89 92 V166 Q88 176 69 176 Q50 176 50 166Z','basic-soft','basic',2.4);
          s+=boru(S,'M69 64 V54 H92 V117 Q92 123 110 123',5);
          s+=S.daire(88,55,9,{dolgu:'paper',renk:'muted'})+yol(S,'M88 55l4 -4','none','ink',1);
          s+=S.t(69,202,'Hava tüpü',etiket);
        }
      }
      return s;
    }
  });
  VIZ.fk07_oran = el => SEKIL.grafik(el, {
    vb:[540,270],vbDar:[360,248], baslik:'Sabit sıcaklıkta bağıl nem',
    x:{min:0,max:44,ad:'Su içeriği (mg/L)',adimlar:[0,44]},
    y:{min:0,max:100,ad:'Bağıl nem (%)',adimlar:[0,100]},
    param:[{id:'su',ad:'Su içeriği',min:0,max:44,adim:1,deger:44,birim:'mg/L'}],
    egriler:[{f:x=>100*x/44,renk:'basic'}],
    noktalar:p=>[{x:p.su,y:100*p.su/44}],
    dikey:p=>[{x:p.su}], yatay:p=>[{y:100*p.su/44}],
    okuma:p=>`Doyma değeri 44 mg/L iken ${p.su} mg/L su içeren gazın bağıl nemi %${(100*p.su/44).toLocaleString('tr-TR',{maximumFractionDigits:1})} olur. [[K6 s. 123–124]] [[K6 s. 127]]`
  });

  const nokta = (x,y,ad,metin) => ({x,y,ad,metin});
  VIZ.fk07_higrometre = el => SEKIL.cizim(el,{
    baslik:'Yaş ve kuru hazneli higrometre',giris:'Ortam sıcaklığı için çıplak hazneyi, buharlaşmanın etkisi için fitille sarılmış hazneyi inceleyin. [[K6 s. 124–125]]',
    gorunumler:[{ad:'Önden',resim:'img/fizik/07-higrometre.webp',en:1024,boy:1536,noktalar:[
      nokta(400,1065,'Kuru hazne','Çıplak cam termometre ortam sıcaklığını verir. [[K6 s. 124]]'),
      nokta(624,1055,'Yaş hazne','Suyla doymuş fitildeki buharlaşma bu hazneyi soğutur. [[K6 s. 124]]'),
      nokta(618,1170,'Fitil','Fitil, yaş termometrenin haznesini suyla ıslak tutar. [[K6 s. 124–125]]'),
      nokta(624,651,'Yaş sütun','Dengede kuru ve yaş hazne okumalarından psikrometrik çizelgeyle bağıl nem bulunur. [[K6 s. 124]]')
    ]}]
  });
  VIZ.fk07_hmef = el => SEKIL.cizim(el,{
    baslik:'HMEF boyuna kesiti',giris:'Kesitte gazın içinden geçtiği higroskopik elemanı ve filtreyi bulun. [[K6 s. 128–129]]',
    gorunumler:[{ad:'Kesit',resim:'img/fizik/07-hmef.webp',en:1024,boy:437,noktalar:[
      nokta(510,68,'Kapalı gövde','HMEF solunum sisteminin hasta ucuna yakın yerleştirilir. [[K6 s. 128]]'),
      nokta(418,219,'Higroskopik eleman','Ekspirasyon gazındaki su bu yüzeyde yoğuşur ve eleman ısı kazanır. [[K6 s. 128]]'),
      nokta(683,224,'Filtre','Kitap devre kontaminasyonuna karşı eklenen filtrenin boyutunu 0,2 µm olarak verir. [[K6 s. 129]]')
    ]}]
  });
  VIZ.fk07_jet = el => SEKIL.cizim(el,{
    baslik:'Jet nebülizörün çalışma kesiti',giris:'Basınçlı gazın ve sıvı ilacın yollarını kapiller ağzında buluşturun. [[K6 s. 132]]',
    gorunumler:[{ad:'Yandan kesit',resim:'img/fizik/07-jet.webp',en:1024,boy:683,noktalar:[
      nokta(379,114,'Gaz çıkış deliği','Basınçlı gaz küçük delikten geçerek kapiller ağız üzerinde hızla akar. [[K6 s. 132]]'),
      nokta(513,305,'Kapiller tüp','Tüp sıvıya dalar, ağızdaki düşük basınç sıvıyı tüpten çeker. [[K6 s. 132]]'),
      nokta(578,593,'Sıvı ilaç','Nebülize edilecek ilaç sıvı hâlde taşınır. [[K6 s. 132]]'),
      nokta(763,101,'Damlacıklar','Taşıyıcı gaz ilaç damlacıklarını aerosol olarak sürükler. [[K6 s. 131–132]]')
    ]}]
  });
})();
