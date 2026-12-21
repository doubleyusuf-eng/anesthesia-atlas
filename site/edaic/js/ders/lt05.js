(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sayi = n => n.toLocaleString('tr-TR', { maximumFractionDigits: 1 });

  function dalOku(S,yol, x, y, ad, secili) {
    const renk = secili ? 'basic' : 'muted';
    return S.ok(yol,{renk,w:secili ? 3.6 : 1.5,kesik:!secili})
      + S.t(x,y,ad,{a:'middle',c:'k b',renk});
  }
  function hedef(S,grup,sonuc,x,y,i) {
    const w = S.dar ? 140 : Math.min(182,S.w/(grup.sorular.length+1)-12), etkin = sonuc === i;
    return S.kutu(x-w/2,y-29,w,58,{r:14,renk:etkin?'clin':'line',
      dolgu:etkin?'clin-soft':'paper',w:etkin?3:1.5,
      yazi:grup.sonuclar[i][0],yc:etkin?'b k':'k'});
  }

  // Her düğümün ilk yanıtı bir eyleme, ikincisi sonraki soruya gider.
  function dallar(S, grup, sonuc) {
    const n = grup.sorular.length, dar = S.dar;
    const aralik = S.w / (n + 1), r = dar ? 84 : Math.min(106, aralik/2 - 21);
    let svg = '';
    grup.sorular.forEach(([soru,yan,ileri],i)=>{
      const x = dar ? 88 : (i+.5)*aralik, y = dar ? 56+i*142 : 60;
      const son = i === n-1, etkin = i <= sonuc;
      svg += S.cizgi([ [x-r,y],[x,y-51],[x+r,y],[x,y+51],[x-r,y] ],
        {renk:etkin?'basic':'line',dolgu:etkin?'basic-soft':'paper',w:etkin?2.5:1.5})
        + S.t(x,y-4,soru,{a:'middle',c:'k b'});
      if (dar) {
        svg += dalOku(S,[ [x+r,y],[214,y] ],193,y-10,yan,i===sonuc) + hedef(S,grup,sonuc,286,y,i)
          + dalOku(S,[ [x,y+51],[x,y+(son?96:90)] ],x+37,y+76,ileri,i<sonuc);
        if (son) svg += hedef(S,grup,sonuc,x,y+126,n);
      } else {
        svg += dalOku(S,[ [x,y+51],[x,169] ],x+29,145,yan,i===sonuc) + hedef(S,grup,sonuc,x,200,i);
        const yol = son ? [ [x+r,y],[x+aralik,y],[x+aralik,169] ] :
          [ [x+r,y],[x+aralik-r-1,y] ];
        svg += dalOku(S,yol,x+aralik/2+(son?r/2:0),y-9,ileri,i<sonuc);
        if (son) svg += hedef(S,grup,sonuc,x+aralik,200,n);
      }
    });
    return svg;
  }

  function sec(panel) {
    const kutular = Array.from(panel.querySelectorAll('select'));
    const ilk = kutular.findIndex(k=>k.selectedIndex===0);
    const sonuc = ilk<0 ? kutular.length : ilk;
    kutular.forEach((k,j)=>{ k.disabled=j>sonuc; });
    return sonuc;
  }

  function algoritma(el,baslik,gruplar) {
    const alan = document.createElement('div');
    alan.className = 'lt05-secim';
    const paneller = gruplar.map(g=>{
      const panel = document.createElement('div');
      panel.innerHTML = g.sorular.map(([soru,yan,ileri])=>
        '<label>'+soru.join(' ')+'<select><option>'+yan+'</option><option selected>'+ileri+'</option></select></label>'
      ).join('');
      alan.append(panel);
      return panel;
    });
    const temizle = SEKIL.adim(el,{
      baslik,oto:false,
      vb:dar=>{
        const i = Number(el.querySelector('[data-i][aria-pressed="true"]').dataset.i);
        return dar ? [360,142*gruplar[i].sorular.length+76] : [720,240];
      },
      adimlar:gruplar.map((g,i)=>({
        ad:g.ad,
        get metin(){return g.sonuclar[sec(paneller[i])][1]+' '+g.not;},
        ciz:S=>{
          paneller.forEach((p,j)=>{p.hidden=i!==j;});
          return dallar(S,g,sec(paneller[i]));
        }
      }))
    });
    el.querySelector('.sk-ust').after(alan);
    if(gruplar.length===1) el.querySelector('.sk-ust').hidden=true;
    el.querySelector('.sk-alt').hidden=true;
    alan.onchange=()=>el.querySelector('[data-i][aria-pressed="true"]').click();
    return temizle;
  }

  VIZ.lt05_zaman = el => SEKIL.sahne(el, {
    vb:[640,195], vbDar:[360,205], baslik:'Ameliyat öncesi otuz gün',
    param:[{id:'gun', ad:'İlk görüşme · ameliyata kalan',min:1,max:30,adim:1,deger:30,birim:'gün'}],
    ciz(S,t,p) {
      const sol=20, sag=S.w-24, X=d=>sag-(sag-sol)*d/30;
      let svg=S.t(sol,27,'Değerlendirme penceresi',{c:'b'})
        + S.t(sag,27,'Ameliyat',{a:'end',c:'b'});
      for(let d=30;d>0;d--) {
        const w=(sag-sol)/30;
        svg+=S.kutu(X(d),68,w-1,34,{r:2,renk:'line',dolgu:d<=2?'clin':d<=p.gun?'basic-soft':'paper'});
      }
      const x=X(p.gun);
      svg+=S.daire(x,58,5,{dolgu:'basic',renk:'basic'})
        + S.cizgi([ [x,59],[x,105] ],{renk:'basic'})
        + S.ok([ [sag,37],[sag,66] ],{renk:'ink'})
        + S.t(sol,125,'30 gün önce',{c:'k'})
        + S.cizgi([ [X(2),104],[X(2),151],[sag-126,151] ],{renk:'clin'})
        + S.t(sag-131,156,'Son 48 saat',{a:'end',c:'b',renk:'clin'});
      const y=181;
      svg+=S.cizgi([ [x,y-7],[x,y],[sag,y],[sag,y-7] ],{renk:'basic',w:2.5})
        +S.t(Math.min((x+sag)/2,sag-40),y-8,p.gun+' gün',{a:'middle',c:'b',renk:'basic'});
      return svg;
    },
    metin:p=>'Seçilen ilk görüşmeden ameliyata '+p.gun+' gün kalır. Yüksek riskli hastayı pencerenin başında görmek tedaviyi düzenlemeye zaman kazandırır. Son 48 saatte değerlendirmeyi vakayı üstlenen anestezist günceller. [[L11 s. 6]]'
  });

  const vo2 = d => 0.43*d+9.6;
  VIZ.lt05_risk = el => SEKIL.grafik(el, {
    baslik:'DASI puanı ve tahmini oksijen tüketimi', vb:[640,305], vbDar:[360,295],
    x:{min:0,max:58.2,ad:'DASI (puan)',adimlar:[0,20,34,50,58.2]},
    y:{min:0,max:40,ad:'Tahmini VO₂ maks (mL/kg/dk)',adimlar:[0,10,20,30,40]},
    param:[{id:'d',ad:'DASI',min:0,max:58.2,adim:0.1,deger:34,birim:'puan'}],
    bolgeler:()=>[{x1:0,x2:34,renk:'clin-soft'}], dikey:()=>[{x:34,renk:'clin'}],
    egriler:[{f:vo2,renk:'basic'}], noktalar:p=>[{x:p.d,y:vo2(p.d),renk:'clin'}],
    okuma:p=>'DASI '+sayi(p.d)+' puan için tahmini VO₂ maks '+sayi(vo2(p.d))+' mL/kg/dk, tahmini kapasite '+sayi(vo2(p.d)/3.5)+' MET’tir. Taralı aralık (≤34 puan), kılavuzun aktardığı çalışmada komplikasyonlarla ilişkiliydi. [[L11 s. 10]]'
  });

  VIZ.lt05_solunum = el => SEKIL.cizim(el, {
    baslik:'Ağız açıklığı ve orofarenks muayenesi',
    giris:'Kesici dişler arasındaki açıklık ve Mallampati görünümü farklı bilgileri verir. [[L11 s. 14]]',
    gorunumler:[{ad:'Önden',resim:'img/literatur/05-havayolu.webp',en:1024,boy:936,noktalar:[
      {x:466,y:266,ad:'Üst kesici diş',metin:'Ağız açıklığı muayenesinde üst ve alt kesiciler arasındaki mesafe değerlendirilir. [[L11 s. 14]]'},
      {x:545,y:791,ad:'Alt kesici diş',metin:'Kesici dişler arasındaki açıklığın 3 cm’den az olması hava yolu değerlendirmesinde kaydedilir. [[L11 s. 14]]'},
      {x:512,y:402,ad:'Uvula',metin:'Mallampati muayenesinde orofarenksin görünürlüğü değerlendirilir. Hava yolu planı birden çok testin sonucuna dayanır. [[L11 s. 13–14]]'}
    ]}]
  });

  VIZ.lt05_antikoag = el => algoritma(el,'Oral antikoagülanlar ve kanama riski',[
    {ad:'Minör kanama riski',
      sorular:[ [ ['Günde iki','doz mu?'],'Evet','Hayır'] ],
      sonuclar:[
        [ ['Akşam dozu','atlanabilir'],'Dabigatran veya apiksabanın ameliyattan 24 saat önceki akşam dozu atlanabilir. [[L11 s. 18]]'],
        [ ['Tek dozu','sürdür'],'Günde bir kez alınan rivaroksaban veya edoksaban sürdürülür. [[L11 s. 18]]']
      ],not:'Bu dal doğrudan oral antikoagülanlar (NOAC) içindir. [[L11 s. 18]]'},
    {ad:'Düşük kanama riski',
      sorular:[ [ ['NOAC','mı?'],'Evet','Hayır'] ],
      sonuclar:[
        [ ['24 saat','ara ver'],'Doğrudan oral antikoagülan ameliyattan 24 saat önce kesilir. [[L11 s. 18]]'],
        [ ['Düşük INR','veya kısa ara'],'K vitamini antagonisti (VKA) düşük INR ile sürdürülebilir veya kısa süre kesilebilir. [[L11 s. 18]]']
      ],not:''},
    {ad:'Yüksek kanama riski',
      sorular:[
        [ ['Mekanik kapak','ve VKA?'],'Evet','Hayır'],
        [ ['Tromboz riski','yüksek mi?'],'Hayır','Evet'],
        [ ['Erteleme','mümkün mü?'],'Evet','Hayır']
      ],
      sonuclar:[
        [ ['VKA için','köprüle'],'Mekanik kapak nedeniyle VKA kullanan hasta doğrudan köprüleme dalına girer. [[L11 s. 18]]'],
        [ ['NOAC’a 48 sa','ara ver'],'Düşük tromboz riskinde 48 saatlik ara yalnız NOAC için gösterilmiştir. [[L11 s. 18]]'],
        [ ['Cerrahiyi','ertele'],'Tromboz riski yüksekse önce cerrahiyi erteleme olanağı değerlendirilir. [[L11 s. 18]]'],
        [ ['VKA / NOAC','köprüle'],'Erteleme mümkün değilse kılavuzun Şekil 1’i VKA veya NOAC için köprülemeyi gösterir. [[L11 s. 18]]']
      ],not:'Son 3 ayda inme, yüksek venöz tromboemboli nüks riski, sol ventrikül apeks trombüsü ve inme riski çok yüksek atriyal fibrilasyon yüksek risk dalına girer. [[L11 s. 18]]'}
  ]);

  VIZ.lt05_ikili = el => algoritma(el,'İkili antiplatelet tedavi ve cerrahi',[
    {ad:'İkili tedavi',
      sorular:[
        [ ['Kanama riski','yüksek mi?'],'Hayır','Evet'],
        [ ['Tromboz riski','yüksek mi?'],'Hayır','Evet'],
        [ ['Zamana','duyarlı mı?'],'Hayır','Evet']
      ],
      sonuclar:[
        [ ['DAPT’yi','sürdür'],'Kanama riski yüksek değilse ikili tedavi sürdürülür. [[L11 s. 20]]'],
        [ ['ASA’yı sürdür','P2Y₁₂’yi kes'],'Kanama riski yüksek, tromboz riski düşükse aspirin sürdürülür ve P2Y₁₂ inhibitörü kesilir. [[L11 s. 20]]'],
        [ ['Cerrahiyi','ertele'],'Her iki risk yüksekse zamana duyarlı olmayan cerrahi ertelenir. [[L11 s. 20]]'],
        [ ['GPI / kangrelor','ile köprüle'],'Her iki risk yüksek ve cerrahi zamana duyarlıysa Şekil 2, GPI veya kangrelor ile köprülemeyi gösterir. [[L11 s. 20]]']
      ],not:'PCI üzerinden 6 aydan veya akut koroner sendromdan sonra 12 aydan az geçmiş olması ya da yüksek stent trombozu riski, yüksek tromboz riski dalını seçtirir. [[L11 s. 20]]'}
  ]);

  VIZ.lt05_bakim = el => SEKIL.cizim(el, {
    baslik:'Ameliyat öncesi görüşmede yürüyüşün gözlenmesi',
    giris:'Yürüme performansı ve denge fiziksel kırılganlık muayenesinin parçalarıdır. [[L11 s. 22–23]]',
    gorunumler:[{ad:'Yandan',resim:'img/literatur/05-kirilganlik.webp',en:1024,boy:683,noktalar:[
      {x:222,y:609,ad:'Yürüyüş',metin:'Yürümede yavaşlama fiziksel kırılganlığın bulgularından biridir. [[L11 s. 22–23]]'},
      {x:337,y:287,ad:'Hasta',metin:'Günlük etkinlik, tükenmişlik ve istemsiz kilo kaybı da değerlendirilir. [[L11 s. 23]]'},
      {x:785,y:188,ad:'Değerlendiren klinisyen',metin:'Muayenede kırılganlık fenotipi varsa Klinik Kırılganlık Ölçeği kullanılır ve geriatri değerlendirmesi istenir. [[L11 s. 7]]'}
    ]}]
  });

  VIZ.lt05_mide = el => algoritma(el,'GLP-1 agonisti, son doz ve işlem günü',[
    {ad:'Son doz',
      sorular:[
        [ ['Günlük','doz mu?'],'Evet','Hayır'],
        [ ['Glisemik','kontrol mü?'],'Evet','Hayır']
      ],
      sonuclar:[
        [ ['Önceki gün','son doz'],'Günlük oral veya subkutan tedavide işlem günü doz atlanır. [[L11 s. 7, 26–27]]'],
        [ ['En az 1 hafta','önce'],'Glisemik kontrol için haftalık enjeksiyonun son dozu işlemden en az bir hafta önce verilir. [[L11 s. 26–27]]'],
        [ ['En az 2 hafta','önce'],'Obezite için haftalık enjeksiyonun son dozu işlemden en az iki hafta önce verilir. [[L11 s. 26–27]]']
      ],not:'Her iki uygulamada da işlemden önceki 24 saat için berrak sıvı diyeti düşünülür. [[L11 s. 7, 26]]'},
    {ad:'İşlem günü',
      sorular:[
        [ ['Acil, erteleme','olanaksız mı?'],'Evet','Hayır'],
        [ ['Mide US','mümkün mü?'],'Hayır','Evet'],
        [ ['US’de katı içerik','/ aşırı sıvı var mı?'],'Evet','Hayır']
      ],
      sonuclar:[
        [ ['Hızlı seri','entübasyon'],'Ertelenemeyen acil girişimde aspirasyon riskini açıklayın ve hızlı seri indüksiyonla endotrakeal entübasyon uygulayın. [[L11 s. 7, 26–27]]'],
        [ ['Riski açıkla','Hızlı seri uygula'],'Mide ultrasonu yapılamıyorsa kılavuz metni aspirasyon riskini açıklamayı ve hızlı seri indüksiyonla entübasyonu tarif eder. [[L11 s. 27]]'],
        [ ['Aspirasyon','riskini görüş'],'Ultrasonda katı içerik veya aşırı sıvı saptanırsa sedasyon veya genel anesteziyle devam kararından önce yüksek aspirasyon riskini hastayla görüşün. [[L11 s. 7, 26]]'],
        [ ['İçerik','saptanmadı'],'Ultrasonda katı madde veya aşırı sıvı aranır. [[L11 s. 27]]']
      ],not:'Gastrointestinal belirtilerin yokluğu dolu mideyi dışlamaz. [[L11 s. 7, 26–27]]'}
  ]);

  VIZ.lt05_keton = el => SEKIL.sahne(el, {
    baslik:'Proksimal tübülün fırçamsı kenarında sodyum ve glukoz taşınması',
    vb:[640,280],vbDar:[360,280],hareket:true,sure:6,
    secenek:{id:'durum',ad:'Taşıyıcı',liste:[{d:'blok',ad:'SGLT2 inhibisyonu'},{d:'acik',ad:'Geri emilim'}]},
    ciz(S,t,p) {
      const x=S.w/2, blok=p.durum==='blok';
      let svg=S.t(12,24,'Tübül lümeni',{c:'b'});
      // Apikal yüzeyi tek konturda çizen mikrovilluslar, ortada taşıyıcıya yer bırakır.
      let zar='M0 165';
      for(let k=2;k<S.w-12;k+=14){
        if(Math.abs(k-x)<38) continue;
        zar+=' L'+k+' 165 v-29 q0 -10 5 -10 t5 10 v29';
      }
      svg+='<path d="'+zar+' H'+S.w+' V275 H0 Z" fill="'+S.renk('basic-soft')+'" stroke="'+S.renk('basic')+'" stroke-width="1.8"/>';
      for(const yon of [-1,1]) {
        svg+='<g transform="translate('+x+' 157) scale('+yon+' 1)"><path d="M6 -26 C18 -38 36 -20 28 -4 C21 9 34 22 19 33 Q9 41 6 26 Q13 8 4 -3 Q-4 -13 6 -26Z" fill="'+S.renk('clin-soft')+'" stroke="'+S.renk('clin')+'" stroke-width="3"/></g>';
      }
      const yol=blok?[ [x-84,50],[x-15,93],[x+12,112],[x+98,57] ]:[ [x-84,50],[x-12,102],[x,147],[x,184],[x+45,215] ];
      svg+=S.ok(yol,{renk:'muted',w:1.5,kesik:true});
      for(let i=0;i<3;i++){
        const [gx,gy]=S.boyunca(yol,(t/6+i/3)%1);
        svg+=S.daire(gx-5,gy-5,4,{dolgu:'basic',renk:'basic'})
          +'<path d="m'+(gx+3)+' '+gy+' 3 -5 h6 l3 5 -3 5 h-6Z" fill="'+S.renk('accent')+'"/>';
      }
      if(blok) svg+='<path d="M'+(x-12)+' 125 q-7 -15 3 -18 q6 -2 12 6 l12 -4 q11 0 7 10 l-6 10 -10 -2 -6 8Z" fill="'+S.renk('warn')+'" stroke="'+S.renk('ink')+'"/>';
      svg+=S.t(12,258,'Proksimal tübül hücresi',{c:'b'})
        +S.t(x+40,190,'SGLT2',{c:'k b',renk:'clin'})
        +S.t(S.w-10,24,'Na⁺  ●    Glukoz  ⬢',{a:'end',c:'k'});
      return svg;
    },
    metin:p=>p.durum==='blok'
      ?'Taşıyıcı inhibe edildiğinde sodyum ve glukoz geri emilimi azalır. Kan glukozu görece normal kalırken ketoasidoz gelişebilir. [[L11 s. 27]]'
      :'Proksimal tübüldeki SGLT2, filtre edilmiş sodyum ve glukozun lümenden geri emilmesine aracılık eder. [[L11 s. 27]]'
  });
})();
