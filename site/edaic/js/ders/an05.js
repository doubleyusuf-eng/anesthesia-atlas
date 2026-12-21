(() => {
  const isaretler = {
    cikis: [
      [510, 133, 'Beyin sapı', 'Beyin sapı kraniyal çıkışı tanımak için başlangıç işaretidir. [[K5 s. 239–240]] Göz ve bezlere III, VII ve IX. sinirlerle giden liflerle, toraks ve karına vagusla inen lifleri ayırın. [[K5 s. 239–240]]'],
      [557, 564, 'Sempatik zincir', 'Torakal omuriliğin lateral gri sütunundan gelen lif bu zincire bir beyaz dal üzerinden girer. [[K5 s. 228]] Bu lifin ilk gangliyona girmesi, sinapsın mutlaka orada olacağı anlamına gelmez. [[K5 s. 229]] Lif zincir boyunca yukarı veya aşağı ilerleyerek giriş düzeyinden uzakta sinaps yapabilir. [[K5 s. 229–231]]'],
      [450, 1051, 'Lomber zincir', 'Lomber gangliyonlardan çıkan lifler spinal sinirlere, aortik ve hipogastrik pleksuslara dağılır. [[K5 s. 233]]'],
      [525, 1340, 'Sakral zincir', 'Sempatik trunkus ön sakral deliklerin medialinde aşağı iner. [[K5 s. 229]]'],
      [510, 1461, 'İmpar gangliyon', 'Yukarıda sağda ve solda ayrı izlenen trunkuslar burada orta hatta yaklaşır. [[K5 s. 229]] Koksiksin önünde birleştikleri tek gangliyon zincirin kaudal sınırını işaretler. [[K5 s. 229]]'],
    ],
    ramuslar: [
      [720, 519, 'Spinal sinirin ön dalı', 'T1–L2’den çıkan miyelinli pregangliyonik lifler ön primer dala, ardından beyaz bağlantı dalına geçer. [[K5 s. 228]]'],
      [486, 448, 'Beyaz bağlantı dalı', 'Pregangliyonik lif spinal sinirden beyaz dal yoluyla zincire girer. [[K5 s. 228]]'],
      [518, 440, 'Gri bağlantı dalı', 'Postgangliyonik lif gri dal üzerinden spinal sinire döner. [[K5 s. 229–230]]'],
      [527, 366, 'Sempatik gangliyon', 'Lif burada sinaps yapabilir, zincirde başka bir düzeye ilerleyebilir ya da periferik gangliyona geçebilir. [[K5 s. 229–230]]'],
      [536, 567, 'Gangliyonlar arası yol', 'Başka bir düzeyde sinaps yapacak pregangliyonik lif zincir boyunca yükselir veya alçalır. [[K5 s. 229]]'],
    ],
    boyun: [
      [449, 199, 'Üst servikal gangliyon', 'C2–C3 düzeyindeki bu uzun gangliyon ilk dört servikal gangliyonun birleşmesinden oluşur. [[K5 s. 231]]'],
      [445, 392, 'Orta servikal gangliyon', 'Küçük gangliyon C6 düzeyinde bulunabilir ve tiroid bezine inferior tiroid arteri boyunca bir dal gönderir. [[K5 s. 232]]'],
      [431, 605, 'Alt servikal gangliyon bölgesi', 'Önce birinci kaburgayı bulun, sonra zinciri kaburga boynunun önünden yukarı izleyin. [[K5 s. 229]] C7–T1 disk aralığındaki alt servikal gangliyon kişilerin %80’inde ilk torakal gangliyonla birleşir ve stellat gangliyon adını alır. [[K5 s. 232]]'],
      [519, 652, 'Subklavyen arter', 'Alt ve orta gangliyonlar arasındaki subklavyen ansa arterin alt kenarını dolaşıp önünden yükselir. [[K5 s. 232]]'],
      [463, 753, 'Birinci kaburga', 'Boyundan inen zincir bu kaburganın boynunun önünden geçerek toraksa girer. [[K5 s. 229]]'],
      [603, 325, 'Karotis kılıfı bölgesi', 'Sempatik zincir kılıfın arka duvarının hemen arkasında seyreder. [[K5 s. 229]]'],
    ],
    lomber: [
      [385, 72, 'İnferior vena kava', 'Sağ gangliyonun ön komşusu inferior vena kavadır. [[K5 s. 233]]'],
      [627, 70, 'Aort', 'Sol lomber gangliyonun önünü abdominal aort örter. [[K5 s. 233]]'],
      [366, 142, 'Sağ lomber gangliyon', 'Gangliyon gevşek retroperitoneal dokuda, vertebra gövdesinin anterolateral yüzündedir. [[K5 s. 233]]'],
      [644, 145, 'Sol lomber gangliyon', 'Gangliyon ile vertebra gövdesi arasına kalın anterior bağ girer. [[K5 s. 233]]'],
      [810, 235, 'Psoas major', 'Zincirin bulunduğu oluk kas ile vertebra gövdesi arasındadır. [[K5 s. 229]]'],
      [493, 226, 'Vertebra gövdesi', 'Kitap lomber sempatik blok için L2 veya L3 gövdesinin anterolateral kenarını tarif eder. [[K5 s. 235]]'],
    ],
    kalp: [
      [501, 311, 'Aort kavsi', 'Yüzeyel pleksus kavsin konkavitesinde, derin pleksus arkasındadır. [[K5 s. 236]]'],
      [494, 506, 'Yüzeyel kardiyak ağ bölgesi', 'Sol üst kardiyak sinir ve sol vagusun alt kardiyak dalı bu bölgede birleşir. [[K5 s. 236]]'],
      [506, 424, 'Trakea bifurkasyonu', 'Derin kardiyak pleksusun yerini belirleyen arka komşu karina, ön komşu aort kavsidir. [[K5 s. 236]]'],
      [570, 561, 'Pulmoner arter', 'Yüzeyel pleksus pulmoner arterin önündedir. [[K5 s. 236]]'],
    ],
    colyak: [
      [288, 200, 'İnferior vena kava', 'Vena kava sağ çölyak gangliyonunun ön komşusudur. [[K5 s. 236]]'],
      [451, 299, 'Sağ çölyak gangliyon', 'İki çölyak gangliyon da diyafram krusları üzerinde yer alır. [[K5 s. 236]]'],
      [568, 303, 'Sol çölyak gangliyon', 'Sol gangliyonun ön komşuları pankreas ve splenik arterdir. [[K5 s. 236]]'],
      [510, 333, 'Çölyak arter kökü', 'Çölyak pleksus L1 hizasında bu kökü kuşatır. [[K5 s. 236]]'],
      [504, 476, 'Abdominal aort', 'Çölyak pleksusun devamı aortun ön yüzünde aortik pleksus olarak aşağı iner. [[K5 s. 236]]'],
      [824, 347, 'Adrenal bez', 'Medullaya ulaşan pregangliyonik lifler çölyak gangliyondan sinaps yapmadan geçer. [[K5 s. 230]]'],
    ],
    bagirsak: [
      [353, 408, 'Meissner pleksusu', 'Bağırsak duvarındaki submukozal gangliyon ağı Meissner pleksusudur. [[K5 s. 240]]'],
      [443, 538, 'Auerbach pleksusu', 'Kesitte derinde görülen sinir ağı Auerbach’ın miyenterik pleksusudur. [[K5 s. 240]] Buraya kadar uzanan vagal efferent lifin başlangıcı alt medulladadır, ikinci nöron ise hedefiyle aynı organın duvarında yer alır. [[K5 s. 240]]'],
    ],
    pelvis: [
      [650, 212, 'Pelvik splanknik lifler', 'Çıkış S2–S3 ön dallarındandır, bazen S4 de katılır. [[K5 s. 241]]'],
      [560, 341, 'Pelvik pleksus', 'Pelvik splanknik sinirler sempatik pelvik pleksusa katılır ve lifler buradan pelvik organlara dağılır. [[K5 s. 237]]'],
      [377, 411, 'Mesane', 'Sakral parasempatik lifler mesane duvarını uyarırken iç sfinkteri inhibe eder. [[K5 s. 241]]'],
      [477, 243, 'Rektum', 'Sakral çıkış rektum kaslarına motor, iç anal sfinktere inhibitör lifler verir. [[K5 s. 241]]'],
    ],
  };
  // Numara yönleri, işaretin altındaki ince lifleri açıkta bırakır.
  const yonler = {
    cikis: ['r','r','l','r','l'], ramuslar: ['d','l','r','r','r'],
    boyun: ['l','l','l','r','d','r'], lomber: ['l','r','ld','rd','d','d'],
    kalp: ['u','l','r','r'], colyak: ['l','l','r','u','r','r'],
    bagirsak: ['u','d'], pelvis: ['r','r','l','l'],
  };
  const boylar = {
    cikis: 1536, ramuslar: 683, boyun: 936, lomber: 683,
    kalp: 891, colyak: 683, bagirsak: 683, pelvis: 683,
  };

  // Kırpmalar ve noktalar aynı 1024 piksel genişlikteki levhaya göre tanımlıdır.
  function gorunum(dosya, ad, kirp, sira, acik = false) {
    const tumu = isaretler[dosya];
    const secilen = sira ? sira.map(i => tumu[i]) : tumu;
    return {
      ad, kirp, resim: 'img/anatomi/05-' + dosya + (acik ? '-acik' : '') + '.webp', en: 1024, boy: boylar[dosya],
      noktalar: secilen.map(([x, y, ad, metin], k) => {
        const i = sira ? sira[k] : k;
        if (acik) [x, y] = {1:[452,326], 2:[571,326], 3:[512,310]}[i];
        return { x, y, ad, metin, yon: yonler[dosya][i] };
      }),
    };
  }

  function levha(el, baslik, giris, ...gorunumler) {
    const temizle = SEKIL.cizim(el, { baslik, giris, gorunumler });
    const res = el.querySelector('.sk-cz-res');
    function bagla() {
      const i = el.querySelector('[data-g][aria-pressed="true"]').dataset.g;
      const {x:x0, y:y0, width:w, height:h} = res.querySelector('svg').viewBox.baseVal;
      const r = Math.max(w,h) / 30;
      res.querySelectorAll('.sk-cz-p').forEach((g,k) => {
        const {x,y,yon} = gorunumler[i].noktalar[k];
        const dx = yon.includes('r') ? 1 : yon.includes('l') ? -1 : 0;
        const dy = yon.includes('d') ? 1 : yon === 'u' ? -1 : 0;
        const a = Math.min(x0+w-r*1.4, Math.max(x0+r*1.4, x+dx*r*2.6));
        const b = Math.min(y0+h-r*1.4, Math.max(y0+r*1.4, y+dy*r*2.6));
        const boy = g.classList.contains('on') ? r*1.12 : r;
        g.innerHTML = `<path d="M${a} ${b}L${x} ${y}" stroke="white" stroke-width="${r*.24}"/>
          <path d="M${a} ${b}L${x} ${y}" stroke="CanvasText" stroke-width="${r*.11}"/>
          <circle cx="${x}" cy="${y}" r="${r*.22}" style="stroke-width:${r*.09}"/>
          <circle cx="${a}" cy="${b}" r="${boy}" style="stroke-width:${r*.13}"/>
          <text x="${a}" y="${b+r*.45}" text-anchor="middle" style="font-size:${r*1.25}px">${k+1}</text>`;
      });
    }
    bagla();
    const izle = new MutationObserver(bagla);
    izle.observe(res, {childList:true});
    return () => { izle.disconnect(); temizle(); };
  }

  VIZ.an05_cikis = el => levha(el, 'Otonom yolların istasyonları',
    'Sempatik zincirin omurga yanındaki seyrini, sakrumdaki birleşmesini ve vagal liflerin organ duvarındaki sonlanmasını inceleyin. [[K5 s. 228–229]] [[K5 s. 240]]',
    gorunum('cikis', 'Beyin sapı ve toraks', [270, 0, 490, 700], [0, 1]),
    gorunum('cikis', 'Lomber zincir', [300, 870, 420, 400], [2]),
    gorunum('cikis', 'Sakral birleşme', [327, 1160, 365, 376], [3, 4]),
    gorunum('pelvis', 'Sakral çıkış', [405, 100, 390, 350], [0, 1]),
    gorunum('bagirsak', 'Vagal sonlanma', [105, 255, 560, 420]));

  VIZ.an05_ramuslar = el => levha(el, 'Spinal sinir ve sempatik trunkus',
    'Ön dalı kaburga boyunca, bağlantı dallarını ise gangliyon ile ön dal arasında izleyin. [[K5 s. 226]] [[K5 s. 228–230]]',
    gorunum('ramuslar', 'Spinal sinir', null, [0, 3, 4]),
    gorunum('ramuslar', 'Beyaz ve gri dal', [365, 295, 340, 260], [1, 2, 3]));

  VIZ.an05_boyun = el => levha(el, 'Boyunda sempatik zincir',
    'Karotis kılıfının arkasındaki zinciri izleyin. Birinci kaburga boynu, toraksa geçişin kemik işaretidir. [[K5 s. 229]]',
    gorunum('boyun', 'Servikal zincir', null, [0, 1, 2, 5]),
    gorunum('boyun', 'Toraks girişi', [220, 493, 540, 375], [2, 3, 4]));

  VIZ.an05_lomber = el => levha(el, 'Lomber zincir ve büyük damarlar',
    'Kaudalden bakışta ön taraf yukarıdadır. Hastanın sağındaki kava ile solundaki aortun arkasında birer gangliyon bulunur. [[K5 s. 233–234]]',
    gorunum('lomber', 'Aksiyel kesit', null),
    gorunum('lomber', 'Sağ · kava', [130, 0, 405, 300], [0, 2, 5]),
    gorunum('lomber', 'Sol · aort', [465, 0, 420, 300], [1, 3, 4]));

  VIZ.an05_kalp = el => levha(el, 'Kardiyak pleksusların komşuları',
    'Kavsin konkavitesindeki yüzeyel ağı bulun. Karina, kavsin arkasındaki derin ağın yerini tarif eder. [[K5 s. 236]]',
    gorunum('kalp', 'Mediasten', null, [0, 2, 3]),
    gorunum('kalp', 'Kavis altı', [280, 240, 465, 387], [0, 1, 2, 3]));

  VIZ.an05_colyak = el => levha(el, 'Çölyak arter ve gangliyonları',
    'Aorttan çıkan çölyak arterin kökünü ve kökün iki yanındaki sarı gangliyonları bulun. [[K5 s. 236–237]]',
    gorunum('colyak', 'Retroperiton', null, [0, 3, 4, 5]),
    gorunum('colyak', 'Arter kökü', [260, 190, 465, 285], [1, 3, 2]),
    gorunum('colyak', 'Dallar kaldırılınca', [285, 160, 455, 320], [1, 3, 2], true));

  VIZ.an05_bagirsak = el => levha(el, 'Bağırsak duvarında iki sinir ağı',
    'Lümen tarafındaki villuslardan dışa doğru ilerleyerek önce submukozal, ardından miyenterik ağı bulun. [[K5 s. 240]]',
    gorunum('bagirsak', 'Duvar kesiti', null),
    gorunum('bagirsak', 'Sinir ağları', [207, 308, 390, 330]));

  VIZ.an05_pelvis = el => levha(el, 'Sakral çıkış ve pelvik organlar',
    'Sakrumdan çıkan lifleri pelvik pleksusa kadar izleyin. Mesane ve rektum bu ağdan dallar alır. [[K5 s. 237]] [[K5 s. 241]]',
    gorunum('pelvis', 'Pelvik organlar', null, [2, 3, 1]),
    gorunum('pelvis', 'Sakral lifler', [405, 106, 390, 338], [0, 1, 3]));
})();
