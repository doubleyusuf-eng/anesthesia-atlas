(() => {
  const isaretler = {
    cikis: [
      [510, 133, 'Brainstem', 'The brainstem is the starting landmark for recognising the cranial outflow. [[K5 s. 239–240]] Distinguish the fibres going to the eye and glands with nerves III, VII and IX from those descending to the thorax and abdomen with the vagus. [[K5 s. 239–240]]'],
      [557, 564, 'Sympathetic chain', 'A fibre from the lateral grey column of the thoracic spinal cord enters this chain through a white ramus. [[K5 s. 228]] That the fibre enters the first ganglion does not mean that the synapse must be there. [[K5 s. 229]] The fibre can run up or down the chain and synapse away from its level of entry. [[K5 s. 229–231]]'],
      [450, 1051, 'Lumbar chain', 'Fibres leaving the lumbar ganglia are distributed to the spinal nerves and to the aortic and hypogastric plexuses. [[K5 s. 233]]'],
      [525, 1340, 'Sacral chain', 'The sympathetic trunk descends medial to the anterior sacral foramina. [[K5 s. 229]]'],
      [510, 1461, 'Ganglion impar', 'The trunks, followed separately on the right and left above, come close to the midline here. [[K5 s. 229]] The single ganglion in which they unite in front of the coccyx marks the caudal end of the chain. [[K5 s. 229]]'],
    ],
    ramuslar: [
      [720, 519, 'Anterior ramus of the spinal nerve', 'Myelinated preganglionic fibres from T1–L2 pass into the anterior primary ramus and then into the white ramus communicans. [[K5 s. 228]]'],
      [486, 448, 'White ramus communicans', 'The preganglionic fibre enters the chain from the spinal nerve through the white ramus. [[K5 s. 228]]'],
      [518, 440, 'Grey ramus communicans', 'The postganglionic fibre returns to the spinal nerve through the grey ramus. [[K5 s. 229–230]]'],
      [527, 366, 'Sympathetic ganglion', 'The fibre may synapse here, travel to another level in the chain, or pass on to a peripheral ganglion. [[K5 s. 229–230]]'],
      [536, 567, 'Interganglionic pathway', 'A preganglionic fibre that will synapse at another level ascends or descends along the chain. [[K5 s. 229]]'],
    ],
    boyun: [
      [449, 199, 'Superior cervical ganglion', 'This long ganglion at the C2–C3 level is formed by fusion of the first four cervical ganglia. [[K5 s. 231]]'],
      [445, 392, 'Middle cervical ganglion', 'The small ganglion may be found at the C6 level and sends a branch to the thyroid gland along the inferior thyroid artery. [[K5 s. 232]]'],
      [431, 605, 'Region of the inferior cervical ganglion', 'First find the first rib, then follow the chain upwards in front of the neck of the rib. [[K5 s. 229]] The inferior cervical ganglion at the C7–T1 disc space fuses with the first thoracic ganglion in 80% of people and is then called the stellate ganglion. [[K5 s. 232]]'],
      [519, 652, 'Subclavian artery', 'The ansa subclavia between the inferior and middle ganglia loops around the lower border of the artery and ascends in front of it. [[K5 s. 232]]'],
      [463, 753, 'First rib', 'Coming down from the neck, the chain passes in front of the neck of this rib and enters the thorax. [[K5 s. 229]]'],
      [603, 325, 'Region of the carotid sheath', 'The sympathetic chain runs immediately behind the posterior wall of the sheath. [[K5 s. 229]]'],
    ],
    lomber: [
      [385, 72, 'Inferior vena cava', 'The inferior vena cava lies anterior to the right ganglion. [[K5 s. 233]]'],
      [627, 70, 'Aorta', 'The abdominal aorta lies anterior to the left lumbar ganglion. [[K5 s. 233]]'],
      [366, 142, 'Right lumbar ganglion', 'The ganglion lies in loose retroperitoneal tissue on the anterolateral surface of the vertebral body. [[K5 s. 233]]'],
      [644, 145, 'Left lumbar ganglion', 'A thick anterior ligament lies between the ganglion and the vertebral body. [[K5 s. 233]]'],
      [810, 235, 'Psoas major', 'The groove in which the chain lies is between the muscle and the vertebral body. [[K5 s. 229]]'],
      [493, 226, 'Vertebral body', 'For lumbar sympathetic block the book describes the anterolateral edge of the L2 or L3 body. [[K5 s. 235]]'],
    ],
    kalp: [
      [501, 311, 'Aortic arch', 'The superficial plexus lies in the concavity of the arch, and the deep plexus behind it. [[K5 s. 236]]'],
      [494, 506, 'Region of the superficial cardiac plexus', 'The left superior cardiac nerve and the inferior cardiac branch of the left vagus join in this region. [[K5 s. 236]]'],
      [506, 424, 'Tracheal bifurcation', 'The deep cardiac plexus lies anterior to the carina and posterior to the aortic arch. [[K5 s. 236]]'],
      [570, 561, 'Pulmonary artery', 'The superficial plexus lies in front of the pulmonary artery. [[K5 s. 236]]'],
    ],
    colyak: [
      [288, 200, 'Inferior vena cava', 'The vena cava lies anterior to the right coeliac ganglion. [[K5 s. 236]]'],
      [451, 299, 'Right coeliac ganglion', 'Both coeliac ganglia lie on the crura of the diaphragm. [[K5 s. 236]]'],
      [568, 303, 'Left coeliac ganglion', 'The pancreas and splenic artery lie anterior to the left ganglion. [[K5 s. 236]]'],
      [510, 333, 'Root of the coeliac artery', 'The coeliac plexus surrounds this root at the L1 level. [[K5 s. 236]]'],
      [504, 476, 'Abdominal aorta', 'The continuation of the coeliac plexus descends on the anterior surface of the aorta as the aortic plexus. [[K5 s. 236]]'],
      [824, 347, 'Adrenal gland', 'Preganglionic fibres reaching the medulla pass through the coeliac ganglion without synapsing. [[K5 s. 230]]'],
    ],
    bagirsak: [
      [353, 408, 'Meissner\'s plexus', 'The network of submucosal ganglia in the bowel wall is Meissner\'s plexus. [[K5 s. 240]]'],
      [443, 538, 'Auerbach\'s plexus', 'The nerve network seen deep in the section is Auerbach\'s myenteric plexus. [[K5 s. 240]] The vagal efferent fibre reaching here begins in the lower medulla, and the second neuron lies in the wall of the same organ as its target. [[K5 s. 240]]'],
    ],
    pelvis: [
      [650, 212, 'Pelvic splanchnic fibres', 'The outflow is from the anterior rami of S2–S3, sometimes with S4. [[K5 s. 241]]'],
      [560, 341, 'Pelvic plexus', 'The pelvic splanchnic nerves join the sympathetic pelvic plexus, and fibres are distributed from here to the pelvic organs. [[K5 s. 237]]'],
      [377, 411, 'Bladder', 'Sacral parasympathetic fibres stimulate the bladder wall while inhibiting the internal sphincter. [[K5 s. 241]]'],
      [477, 243, 'Rectum', 'The sacral outflow gives motor fibres to the rectal muscles and inhibitory fibres to the internal anal sphincter. [[K5 s. 241]]'],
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
      ad, kirp, resim: '../img/anatomi/05-' + dosya + (acik ? '-acik' : '') + '.webp', en: 1024, boy: boylar[dosya],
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

  VIZ.an05_cikis = el => levha(el, 'Stations of the autonomic pathways',
    'Examine the course of the sympathetic chain beside the vertebral column, its union at the sacrum, and the termination of the vagal fibres in the organ wall. [[K5 s. 228–229]] [[K5 s. 240]]',
    gorunum('cikis', 'Brainstem and thorax', [270, 0, 490, 700], [0, 1]),
    gorunum('cikis', 'Lumbar chain', [300, 870, 420, 400], [2]),
    gorunum('cikis', 'Sacral union', [327, 1160, 365, 376], [3, 4]),
    gorunum('pelvis', 'Sacral outflow', [405, 100, 390, 350], [0, 1]),
    gorunum('bagirsak', 'Vagal termination', [105, 255, 560, 420]));

  VIZ.an05_ramuslar = el => levha(el, 'Spinal nerve and sympathetic trunk',
    'Follow the anterior ramus along the rib, and the communicating rami between the ganglion and the anterior ramus. [[K5 s. 226]] [[K5 s. 228–230]]',
    gorunum('ramuslar', 'Spinal nerve', null, [0, 3, 4]),
    gorunum('ramuslar', 'White and grey rami', [365, 295, 340, 260], [1, 2, 3]));

  VIZ.an05_boyun = el => levha(el, 'Sympathetic chain in the neck',
    'Follow the chain behind the carotid sheath. The neck of the first rib is the bony landmark for the passage into the thorax. [[K5 s. 229]]',
    gorunum('boyun', 'Cervical chain', null, [0, 1, 2, 5]),
    gorunum('boyun', 'Thoracic inlet', [220, 493, 540, 375], [2, 3, 4]));

  VIZ.an05_lomber = el => levha(el, 'Lumbar chain and great vessels',
    'Viewed from below, anterior is at the top. The right ganglion lies behind the vena cava and the left ganglion behind the aorta. [[K5 s. 233–234]]',
    gorunum('lomber', 'Axial section', null),
    gorunum('lomber', 'Right · vena cava', [130, 0, 405, 300], [0, 2, 5]),
    gorunum('lomber', 'Left · aorta', [465, 0, 420, 300], [1, 3, 4]));

  VIZ.an05_kalp = el => levha(el, 'Anatomical relations of the cardiac plexuses',
    'Find the superficial network in the concavity of the arch. Use the carina as a landmark to locate the deep plexus behind the arch. [[K5 s. 236]]',
    gorunum('kalp', 'Mediastinum', null, [0, 2, 3]),
    gorunum('kalp', 'Below the arch', [280, 240, 465, 387], [0, 1, 2, 3]));

  VIZ.an05_colyak = el => levha(el, 'Coeliac artery and ganglia',
    'Find the root of the coeliac artery arising from the aorta and the yellow ganglia on either side of the root. [[K5 s. 236–237]]',
    gorunum('colyak', 'Retroperitoneum', null, [0, 3, 4, 5]),
    gorunum('colyak', 'Arterial root', [260, 190, 465, 285], [1, 3, 2]),
    gorunum('colyak', 'With branches removed', [285, 160, 455, 320], [1, 3, 2], true));

  VIZ.an05_bagirsak = el => levha(el, 'Two nerve networks in the bowel wall',
    'Moving outwards from the villi on the luminal side, find first the submucosal and then the myenteric network. [[K5 s. 240]]',
    gorunum('bagirsak', 'Section of the wall', null),
    gorunum('bagirsak', 'Nerve networks', [207, 308, 390, 330]));

  VIZ.an05_pelvis = el => levha(el, 'Sacral outflow and pelvic organs',
    'Trace the fibres leaving the sacrum as far as the pelvic plexus. The bladder and rectum receive branches from this network. [[K5 s. 237]] [[K5 s. 241]]',
    gorunum('pelvis', 'Pelvic organs', null, [2, 3, 1]),
    gorunum('pelvis', 'Sacral fibres', [405, 106, 390, 338], [0, 1, 3]));
})();
