(function () {
  'use strict';
  const VIZ = window.VIZ;
  const alan = { vb: [680, 208], vbDar: [340, 402], hareket: true };
  const sec = (ad, adlar) => ({
    id: 'secim', ad, liste: adlar.map(ad => ({ ad, d: ad })),
  });
  const goreli = ad => [{
    id: 'oran', ad, min: 0, max: 1, deger: 0.5, adim: 0.01,
  }];
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  VIZ.fk11b_terazi = el => SEKIL.cizim(el, {
    baslik: 'Sıfır sapmalı analizörün terazisi',
    giris: 'Oksijen yokken iki küre mıknatısın kutupları üzerinde durur. [[K6 s. 200]]',
    gorunumler: [{ ad: 'Örnek haznesi', resim: 'img/fizik/11b-terazi.webp', en: 1024, boy: 683,
      noktalar: [
        nokta(512, 199, 'Burulma askısı', 'Askı, küreleri birleştiren kolu taşır ve kolun dönmesine olanak verir. [[K6 s. 200]]'),
        nokta(289, 309, 'Azot dolu küre', 'Kolun iki ucundaki küreler zayıf diyamanyetik azot içerir. [[K6 s. 200]]'),
        nokta(400, 313, 'Bağlantı kolu', 'Küreler kutuplardan uzaklaşınca kol döner. [[K6 s. 200]]'),
        nokta(512, 311, 'Ayna', 'Kola bağlı ayna döndüğünde yansıttığı ışık noktası ölçekte yer değiştirir. [[K6 s. 200]]'),
        nokta(736, 400, 'Mıknatıs kutbu', 'Oksijen güçlü mıknatısın alanına çekilir. [[K6 s. 199–200]]'),
      ] }],
  });

  VIZ.fk11b_yakit = el => SEKIL.cizim(el, {
    baslik: 'Galvanik yakıt hücresinin kesiti',
    giris: 'Katottan anoda doğru ilerleyen hidroksit iyonlarının geçtiği elektroliti bulun. [[K6 s. 202–203]]',
    gorunumler: [{ ad: 'Kesit', resim: 'img/fizik/11b-yakit.webp', en: 1024, boy: 512,
      noktalar: [
        nokta(381, 214, 'Altın ağ katot', 'Oksijen katotta tepkimeye girerek hidroksit iyonlarının oluşmasını sağlar. [[K6 s. 202]]'),
        nokta(493, 315, 'Potasyum hidroksit', 'Elektrolit çözeltisi katot ile anodu ayırır ve hidroksit iyonları bu çözeltide anoda ilerler. [[K6 s. 202–203]]'),
        nokta(604, 405, 'Kurşun anot', 'Elektron akışı sırasında anot zamanla küçülür. [[K6 s. 203]]'),
      ] }],
  });

  // İki görünüm aynı ölçekte kalır; telefonda ikinci görünüm alta geçer.
  function ikili(S, ilk, ikinci) {
    const tasima = S.dar ? '0 198' : '344 0';
    const ayir = S.dar ? 'M18 197H322' : 'M339 16V185';
    return ilk + yol(ayir, 'line') + '<g transform="translate(' + tasima + ')">' + ikinci + '</g>';
  }
  function yol(d, kenar = 'muted', ic = 'none', kalin = 2) {
    const boya = c => c === 'none' ? c : 'var(--' + (['basic','basic-soft','clin','clin-soft'].includes(c) ? 'c-' : '') + c + ')';
    return '<path d="' + d + '" fill="' + boya(ic) + '" stroke="' + boya(kenar) + '" stroke-width="' + kalin + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  const bas = (S, ad) => S.t(14, 23, ad, { c: 'b' });
  const et = (S, x, y, ad) => S.t(x, y, ad, { a: 'middle' });
  const tekrar = (n, f) => Array.from({length:n}, (_, i) => f(i)).join('');
  const ak = (S, pts, t, renk, n = 4) => S.akis(pts, t, {renk, n, hiz:0.22, r:3.5});
  const dalga = (x, y, boy, genlik, periyot, faz) => Array.from({length:101}, (_, i) => {
    const dx = boy * i / 100;
    return [x + dx, y - genlik * Math.sin(dx / periyot * 2 * Math.PI - faz)];
  });

  VIZ.fk11b_darbe = el => SEKIL.sahne(el, {
    ...alan, baslik:'Gaz yolları ve basınç sinyali', secenek:sec('Manyetik alan', ['Darbeli', 'Kapalı']),
    param:goreli('Örneğin referansa göre O₂ fazlası (göreli)'),
    metin:p => p.secim === 'Kapalı' ? 'Alan kapalıyken darbeye bağlı basınç sinyali kaybolur. [[K6 s. 201]]'
      : 'Yaklaşık 100 Hz ile anahtarlanan alanın basınç sinyali, örnek ve referansın oksijen kısmi basınç farkına bağlıdır. Hareket yavaşlatılmıştır. [[K6 s. 201]]',
    ciz:(S,t,p) => {
      const faz = t * 3, genlik = p.secim === 'Darbeli' ? p.oran : 0;
      const buk = 15 * genlik * Math.sin(faz);
      const tup = 'M22 69H142Q164 69 164 94V143Q164 153 178 153H301M306 69H186Q164 69 164 94';
      return ikili(S,
        bas(S,'Gazların birleştiği bölge') + yol(tup,'muted','none',19) + yol(tup,'basic-soft','none',15)
        + yol('M71 60V40H145M258 60V40H182','muted')
        + S.kutu(143,28,41,25,{r:9,dolgu:'paper',renk:'muted'})
        + yol('M164 29Q'+(164+buk)+' 40 164 52','clin')
        + yol('M130 85H144V109H130V85M184 85H198V109H184Z','accent','none',10)
        + ak(S,[ [22,69],[147,69],[164,90],[164,143],[179,153],[300,153] ],t,'basic')
        + ak(S,[ [306,69],[181,69],[164,90],[164,143],[179,153],[300,153] ],t,'clin')
        + et(S,45,95,'Örnek') + et(S,267,95,'Referans') + et(S,102,135,'Kutuplar') + et(S,253,180,'Gaz çıkışı'),
        bas(S,'Dönüştürücü çıkışı') + et(S,167,55,'Basınç farkı (göreli)')
        + yol('M30 64V155H310M30 111H310','line')
        + S.cizgi(dalga(30,111,276,39*genlik,68,-faz),{renk:'clin',w:3})
        + et(S,243,182,'Zaman →'));
    },
  });

  VIZ.fk11b_devre = el => SEKIL.sahne(el, {
    ...alan, baslik:'Elektrokimyasal hücre', secenek:sec('İzlenecek yol',['Dış devrede akım','Elektrolitte katyon']),
    metin:p => p.secim === 'Dış devrede akım' ? 'Konvansiyonel akım katottan ampul üzerinden anoda yönelir. [[K6 s. 201]]'
      : 'Anotta elektron kaybeden metal atomları katyon hâlinde çözeltiye geçip katoda yönelir. [[K6 s. 201]]',
    ciz:(S,t,p) => {
      const dis = p.secim === 'Dış devrede akım';
      const tel = [ [261,110],[261,56],[76,56],[76,110] ];
      return ikili(S, bas(S,'Kapalı devre') + S.cizgi(tel,{renk:'muted'})
        + yol('M35 88V154Q35 166 48 166H287Q300 166 300 154V88','muted')
        + yol('M38 110Q73 105 107 110T177 110T246 110T297 110V153Q297 163 286 163H49Q38 163 38 153Z','basic','basic-soft',1)
        + yol('M70 87H82V148H70Z','muted','line') + yol('M254 87H268V148H254Z','accent','accent-soft')
        + S.daire(168,55,18,{dolgu:'warn-soft',renk:'warn'}) + yol('M151 56L160 59L164 48L171 61L176 51L185 55','warn')
        + (dis ? ak(S,tel,t,'clin',7) : ak(S,[ [84,133],[247,133] ],t,'basic',5))
        + et(S,76,189,'Anot') + et(S,262,189,'Katot'),
        bas(S,dis?'Konvansiyonel akım':'Anot yüzeyi') + (dis ?
          yol('M38 134H88V95H243V134H296','muted','none',4)
          + S.daire(165,94,29,{dolgu:'warn-soft',renk:'warn'}) + yol('M139 95L152 102L158 84L167 104L175 84L183 98L192 95','warn')
          + S.ok([ [245,65],[204,65] ],{renk:'clin'}) + ak(S,[ [296,134],[243,134],[243,95],[88,95],[88,134],[38,134] ],t,'clin')
          + et(S,60,167,'Anoda') + et(S,264,167,'Katottan') :
          yol('M30 58H97L91 77L99 98L90 121L96 146H30Z','muted','line')
          + tekrar(6,i=>S.daire(47+i%2*22,76+Math.floor(i/2)*25,8,{dolgu:'paper',renk:'muted'}))
          + tekrar(3,i=>{const x=104+((t*24+i*61)%183);return S.daire(x,96,12,{renk:'basic',dolgu:'basic-soft'})+et(S,x,101,'+');})
          + S.ok([ [118,135],[288,135] ],{renk:'basic'}) + et(S,205,168,'Çözeltide katoda doğru')));
    },
  });

  VIZ.fk11b_ornek = el => SEKIL.sahne(el, {
    ...alan,baslik:'Kan yolunda hata kaynakları',secenek:sec('Hata kaynağı',['Kabarcık','Pıhtı','Membran']),
    metin:p=>({Kabarcık:'Kan gazları kabarcıktaki havayla dengelenir. Kabarcıksız örnek alınıp hemen analiz edilmelidir. [[K6 s. 204]]',
      Pıhtı:'Antikoagülan, analizörün dar akış yolunu tıkayabilecek pıhtıların oluşmasını önler. [[K6 s. 204]]',
      Membran:'Membranda biriken kan proteinleri ölçümü bozabilir. Membran düzenli değiştirilir. [[K6 s. 204]]'})[p.secim],
    ciz:(S,t,p)=>{
      const kab=p.secim==='Kabarcık', pi=p.secim==='Pıhtı';
      const pihti='M148 87Q157 74 166 84T187 84Q201 91 190 103T170 107Q152 115 148 100Z';
      return ikili(S,bas(S,'Örnekten analizöre')
        + yol('M10 78V124M10 100H46M45 83V118','muted','none',5)
        + yol('M42 73H194L210 90H230V110H210L194 126H42Z','muted','paper')
        + yol('M59 78H192L208 94H228V106H208L192 121H59Z','none','crit-soft')
        + yol('M50 78H60V121H50Z','muted','line')
        + tekrar(8,i=>yol('M'+(77+i*14)+' 75v'+(i%2?6:10),'muted', 'none',1))
        + yol('M231 95H309M231 105H309','muted')
        + (kab?S.daire(169,98,14,{renk:'basic',dolgu:'paper'}):'')
        + S.ok([ [90,146],[299,146] ],{renk:'crit'}) + et(S,165,174,'Enjektör → örnek kanalı'),
        bas(S,kab?'Kan–hava arayüzü':pi?'Dar örnek kanalı':'Sensör yüzeyi')
        + (kab? yol('M22 62H311V146H22Z','line','crit-soft')+S.daire(172,104,35,{renk:'basic',dolgu:'paper'})
          + ak(S,[ [94,96],[168,96] ],t,'basic')+ak(S,[ [166,118],[91,118] ],t,'clin')
          +et(S,170,177,'Gaz alışverişi') :
          pi?yol('M20 60H110L145 82H315V109H145L110 137H20Z','muted','crit-soft')+yol(pihti,'crit','crit')
          +ak(S,[ [30,97],[135,97] ],t,'crit')+et(S,171,177,'Pıhtı lümeni tıkar') :
          yol('M28 71H308V121H28Z','line','crit-soft')+yol('M28 122H308V129H28Z','basic','basic-soft')
          +yol('M103 131H232L216 154H119Z','muted','line')
          +tekrar(12,i=>{const y=117-((i%3===0)?(1-(t*0.32+i/12)%1)*34:0);return yol('M'+(53+i*19)+' '+y+'q3 -9 7 -2t6 -2','clin','none',4);})
          +et(S,169,180,'Proteinle kaplanan membran')));
    },
  });

  VIZ.fk11b_akim = el => SEKIL.sahne(el,{
    ...alan,baslik:'Oksijenin katoda ulaşması',secenek:sec('Hücre',['Clark','Yakıt hücresi']),
    param:goreli('Göreli oksijen kısmi basıncı'),
    metin:p=>p.secim==='Clark'?'Membranı geçen O₂ platin katotta indirgenir. Yaklaşık 0,6 V sabit gerilimde ölçülen akım örneğin oksijen kısmi basıncını yansıtır. [[K6 s. 204–205]]'
      :'Altın ağda oksijen alımı arttıkça hücrenin ürettiği akım doğru orantılı artar. Dış gerilim kaynağı gerekmez. [[K6 s. 202–203]]',
    ciz:(S,t,p)=>{
      const cl=p.secim==='Clark', adet=Math.ceil(p.oran*7);
      const x=43+251*p.oran,y=155-96*p.oran;
      return ikili(S,bas(S,cl?'Clark elektrodu':'Galvanik hücre')
        +yol('M49 86H286V151Q286 160 276 160H59Q49 160 49 151Z','muted','basic-soft')
        +(cl?yol('M54 147H282V157H54Z','basic','paper')
          +yol('M93 86V123Q93 129 103 129H121V119H104V86Z','muted','line')
          +yol('M215 86H225V146H215Z','muted','line') :
          yol('M56 146H280V152H56Z','warn','warn-soft')+tekrar(26,i=>yol('M'+(58+i*8.5)+' 151l5 -5','warn','none',1))
          +yol('M57 87H279V99H57Z','muted','line'))
        +yol(cl?'M99 85V53H145M186 53H220V85':'M65 87V53H145M186 53H301V148H282','muted')
        + (cl?yol('M154 43V64M163 48V59M145 53H154M163 53H186','muted'):S.daire(166,53,19,{renk:'accent',dolgu:'paper'})+et(S,166,59,'A'))
        +(cl?et(S,213,43,'≈ 0,6 V'):'')
        +et(S,cl?99:102,cl?144:78,cl?'Ag/AgCl':'Kurşun anot')+et(S,cl?251:165,cl?131:139,cl?'Pt':'Altın ağ')
        +et(S,164,115,cl?'KCl':'KOH')
        +tekrar(adet,i=>{const xx=cl?206+(i%4)*7:81+i*24;const yy=181-((t*12+i*6)%34);return S.daire(xx,yy,3,{dolgu:'basic',renk:'basic'});})
        +et(S,92,186,cl?'Kanda O₂':'Gazda O₂'),
        bas(S,'Akım (göreli)')+yol('M43 47V155H302','muted')+yol('M43 155L294 59','accent','none',3)
        +S.cizgi([ [43,y],[x,y],[x,155] ],{renk:'muted',kesik:true})+S.daire(x,y,6,{dolgu:'accent',renk:'accent'})
        +et(S,182,183,'O₂ kısmi basıncı (göreli)'));
    },
  });

  VIZ.fk11b_cam = el => SEKIL.sahne(el,{
    ...alan,baslik:'İyon duyarlı yüzey ve referans',secenek:sec('Ölçüm',['Sanz','Severinghaus','Diğer iyonlar']),
    metin:p=>({Sanz:'Cam yüzeyin örnekteki H⁺ ile teması, iç tampon sabitken ölçülen potansiyeli belirler. [[K6 s. 205–206]]',
      Severinghaus:'CO₂ membranı geçer. Bikarbonat tamponunda oluşan H⁺, cam yüzeyde algılanır. [[K6 s. 206–207]]',
      'Diğer iyonlar':'Referans elektrot korunur. Ölçüm yüzeyi K⁺, Ca²⁺ veya Na⁺ için seçici olabilir. [[K6 s. 207]]'})[p.secim],
    ciz:(S,t,p)=>{
      const co=p.secim==='Severinghaus', dig=p.secim==='Diğer iyonlar';
      return ikili(S,bas(S,'Elektrotların kesiti')
        +yol('M94 76V52H146M184 52H251V76','muted')+S.daire(165,52,18,{renk:'accent',dolgu:'paper'})+et(S,165,58,'V')
        +yol('M63 75H125V123Q125 153 94 155Q63 153 63 123Z','basic','basic-soft')
        +yol('M228 75H274V142L258 150V158H244V150L228 142Z','muted','basic-soft')
        +yol('M94 74V126M251 74V128','muted','none',4)
        +S.t(266,68,'Ag/AgCl')+et(S,251,143,'KCl')
        +yol('M29 155H300V181H29Z','line',co?'basic-soft':'crit-soft')
        +(co?yol('M29 183H300V193H29Z','none','crit-soft')+yol('M29 181H300','basic','none',3):'')
        +et(S,166,174,co?'Bikarbonat tamponu':'Kan örneği'),
        bas(S,co?'Membrandan cama':dig?'Seçici yüzey':'Cam–kan teması')
        +yol('M26 62H307V98H26Z','line','basic-soft')
        +yol('M26 99Q165 110 307 99','basic','none',5)
        +et(S,165,86,dig?'Ölçüm elektrodu':'İç tampon')
        +(co?yol('M26 113H307V155H26Z','none','basic-soft')
          +yol('M26 157H307','basic','none',3)+et(S,221,143,'HCO₃⁻ + H⁺')
          +ak(S,[ [83,177],[83,133],[142,133] ],t,'clin')+et(S,131,185,'Kanda CO₂') :
          tekrar(5,i=>{const x=52+i*56, y=124+7*Math.sin(t+i);return et(S,x,y,dig?'K⁺':'H⁺');})
          +et(S,167,170,dig?'Kan örneği':'Kan örneği')));
    },
  });

  VIZ.fk11b_kolon = el => SEKIL.sahne(el,{
    ...alan,baslik:'Kolonda ayrılma ve kromatogram',secenek:sec('İzlenen bileşiğin sabit faza ilgisi',['Daha az','Daha fazla']),
    param:goreli('İzlenen bileşiğin göreli derişimi'),
    metin:p=>(p.secim==='Daha az'?'Sabit faza ilgisi az olan bileşik önce çıkar.':'Sabit faza ilgisi fazla olan bileşik kolondan daha geç çıkar.')+' Pikin yüksekliği derişime bağlıdır. [[K6 s. 208]]',
    ciz:(S,t,p)=>{
      const gec=p.secim==='Daha fazla', sure=gec?7:3, zaman=(t+1.5)%9;
      const bant=(cikis,renk,n)=>zaman>=cikis?'':tekrar(n,i=>{
        const x=48+232*zaman/cikis+(i%4-1.5)*4;
        return S.daire(x,103+(i%3-1)*6,2.8,{renk,dolgu:renk});});
      const egri=(merkez,h,renk)=>S.cizgi(Array.from({length:141},(_,i)=>{
        const s=i*9/140;return [37+i*1.92,150-h*Math.exp(-Math.pow((s-merkez)/0.48,2)/2)];}),{renk,w:3});
      return ikili(S,bas(S,'Kapiler kolonun bir kesiti')
        +yol('M24 83H288V122H24','muted','basic-soft')
        +yol('M24 89H288M24 116H288','warn','none',4)
        +yol('M40 49L52 45L69 76L61 81Z','muted','paper')+yol('M63 78L70 91','muted')
        +yol('M288 79H307L318 89V116L307 125H288Z','muted','line')
        +bant(5,'basic',9)+bant(sure,'clin',Math.ceil(p.oran*18))
        +et(S,199,69,'Sabit faz filmi')+S.ok([ [32,148],[135,148] ],{renk:'basic'})
        +et(S,87,177,'Taşıyıcı gaz')+et(S,286,154,'Dedektör'),
        bas(S,'Dedektör sinyali (şematik)')+yol('M37 48V150H310','muted')
        +egri(5,56,'basic')+egri(sure,p.oran*90,'clin')
        +yol('M'+(37+zaman/9*269)+' 53V148','line')
        +S.daire(46,181,4,{renk:'clin',dolgu:'clin'})+S.t(57,186,'İzlenen bileşik')+et(S,263,185,'Zaman →'));
    },
  });

  VIZ.fk11b_sapma = el => SEKIL.sahne(el,{
    ...alan,baslik:'İyon demetinin ayrılması',secenek:sec('İyon kütlesi',['Daha hafif','Daha ağır']),
    metin:p=>(p.secim==='Daha hafif'?'Hafif iyonun yörüngesi daha keskin bükülür.':'Ağır iyonun yörüngesi daha geniş bir yay çizer.')+' İyonlar yük/kütle oranına göre ayrılır ve dedektör dizisinde toplanır. [[K6 s. 208]]',
    ciz:(S,t,p)=>{
      const hafif=p.secim==='Daha hafif';
      const yay=r=>Array.from({length:45},(_,i)=>{
        const a=i/44*Math.PI/2;return [47+r*Math.sin(a),151-r*(1-Math.cos(a))];});
      const kisa=yay(63),uzun=yay(97);
      return ikili(S,bas(S,'İyon kaynağı ve hızlandırma')
        +yol('M21 85H78L95 70H169V135H95L78 121H21Z','muted','basic-soft')
        +yol('M83 50H95L101 58L107 48L114 58L121 48L128 57H141','warn','none',3)
        +ak(S,[ [111,64],[111,102] ],t,'basic')
        +et(S,62,111,'Gaz')+et(S,164,55,'e⁻')
        +tekrar(3,i=>yol('M'+(188+i*29)+' 69v27m0 15v28','muted','none',5))
        +S.ok([ [117,104],[303,104] ],{renk:'clin'})+ak(S,[ [116,104],[305,104] ],t,'clin')
        +et(S,97,166,'İyonlaşma')+et(S,241,166,'Elektrik alan'),
        bas(S,'Sabit manyetik alan') + yol('M37 42H194V166H37Z','line','basic-soft')
        +tekrar(24,i=>yol('M'+(52+i%6*25)+' '+(54+Math.floor(i/6)*30)+'l4 4m-4 0l4 -4','line','none',1))
        +S.cizgi(kisa,{renk:hafif?'clin':'muted',kesik:!hafif})
        +S.cizgi(uzun,{renk:hafif?'muted':'clin',kesik:hafif})
        +[ [110,88],[144,54] ].map(([x,y],i)=>yol('M'+(x-9)+' '+(y+2)+'v-10h18v10','muted',i===Number(!hafif)?'clin-soft':'paper',3)).join('')
        +ak(S,hafif?kisa:uzun,t,'clin')+S.ok([ [8,151],[46,151] ],{renk:'clin'})
        +et(S,259,64,'Ağır iyon')+yol('M158 52H211','muted')
        +et(S,259,104,'Hafif iyon')+yol('M123 86L195 99H211','muted')
        +et(S,181,188,'İyon toplayıcıları'));
    },
  });

  VIZ.fk11b_raman = el => SEKIL.sahne(el,{
    ...alan,baslik:'Saçılan ışığın ölçümü',secenek:sec('Saçılma',['Raman','Elastik']),
    metin:p=>p.secim==='Raman'?'Raman saçılmasında salınan foton farklı enerjiye sahiptir. Çizimde dalga boyu uzamış olarak şematik gösterilmiştir. Saçılan ışık lazer demetine dik ölçülür. [[K6 s. 209]]'
      :'Elastik saçılmada gelen ve saçılan fotonun dalga boyu aynıdır. [[K6 s. 209]]',
    ciz:(S,t,p)=>{
      const raman=p.secim==='Raman',faz=t*3;
      return ikili(S,bas(S,'Optik düzenek')
        +yol('M21 106H86L98 114V128L86 136H21Z','muted','line')
        +tekrar(7,i=>yol('M'+(28+i*8)+' 110v21','muted','none',1))
        +yol('M136 91L151 80H219L232 91V145L220 157H150L136 145Z','basic','basic-soft')
        +yol('M99 121H306','basic','none',3)
        +yol('M183 120V66',raman?'clin':'basic','none',3)
        +yol('M165 70Q184 62 201 70Q184 77 165 70Z','basic','basic-soft')
        +yol('M165 38H201V54L194 61H172L165 54Z','muted','line')
        +ak(S,[ [101,121],[300,121] ],t,'basic',6)+ak(S,[ [183,119],[183,63] ],t,raman?'clin':'basic',3)
        +yol('M184 110H195V120','muted','none',1)
        +et(S,254,56,'Dedektör')+et(S,60,167,'Argon lazeri')+et(S,185,183,'Gaz haznesi'),
        bas(S,'Dalga boyunu karşılaştırın')
        +S.t(25,59,'Gelen ışık')+S.cizgi(dalga(25,84,278,12,33,faz),{renk:'basic',w:2.5})
        +S.t(25,129,'Saçılan ışık')+S.cizgi(dalga(25,155,278,12,raman?50:33,faz*(raman?33/50:1)),{renk:raman?'clin':'basic',w:2.5}));
    },
  });
})();
