VERI.sorular = VERI.sorular || {};
VERI.sorular['an03a-1'] = {
  no: 1, kok: 'Cervical vertebrae and nerves', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 109–113]]',
  onermeler: [
    { t: 'The posterior arch of C1 bears a bifid spinous process.', d: false, n: 'In C1 a small posterior tubercle takes the place of the spinous process. [[K5 s. 110]]' },
    { t: 'The superior articular facets of C2 face upwards and laterally.', d: true, n: 'The large, oval superior facets on either side of the body of the axis face upwards and laterally. [[K5 s. 111]]' },
    { t: 'The vertebral artery enters the cervical transverse foramina at C7.', d: false, n: 'The artery enters at C6; only accessory vertebral venules pass through the small transverse foramen of C7. [[K5 s. 111]]' },
    { t: 'The anterior tubercle of C6 lies in front of the common carotid artery.', d: false, n: 'The common carotid artery lies in front of the tubercle and can be compressed against it. [[K5 s. 110]]' },
    { t: 'The C8 nerve emerges above the T1 vertebra.', d: true, n: 'C1–C7 emerge above their own vertebrae, whereas C8 emerges above the first thoracic vertebra. [[K5 s. 113]]' }
  ]
};
VERI.sorular['an03a-2'] = {
  no: 2, kok: 'Articulation with the ribs and the thoracic arch', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 113–115]]',
  onermeler: [
    { t: 'T1 has a complete facet for the head of the first rib.', d: true, n: 'Because C7 has no matching demifacet, the complete superior costal facet of T1 receives the head of the first rib. [[K5 s. 114]]' },
    { t: 'T9 always articulates with the head of the tenth rib.', d: false, n: 'T9 often does not articulate with the head of the tenth rib and has only a superior demifacet. [[K5 s. 114–115]]' },
    { t: 'The transverse process of T11 has no facet for a rib tubercle.', d: true, n: 'At T11, the rib articulates with the circular facet on the vertebral body. [[K5 s. 114]]' },
    { t: 'The typical thoracic superior articular facets face posteriorly and laterally.', d: true, n: 'The superior facet faces backwards and laterally, and the opposing inferior facet faces forwards and medially. [[K5 s. 114]]' },
    { t: 'The descending aorta flattens the right side of the bodies of T5–T8.', d: false, n: 'The descending aorta presses on the left side of these four vertebral bodies. [[K5 s. 113]]' }
  ]
};
VERI.sorular['an03a-3'] = {
  no: 3, kok: 'Anatomical basis of lumbar puncture', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 114–120]]',
  onermeler: [
    { t: 'In forward flexion the lumbar interlaminar space narrows.', d: false, n: 'Flexion widens the space and exposes a larger part of the ligamentum flavum. [[K5 s. 115]] [[K5 s. 117]]' },
    { t: 'The longest lumbar transverse process is that of L3.', d: true, n: 'The length increases up to L3 and then decreases. [[K5 s. 114]]' },
    { t: 'The anterior height of the L5 body exceeds its posterior height.', d: true, n: 'This wedge shape contributes to the lumbosacral angle. [[K5 s. 115]]' },
    { t: 'In the adult the spinal cord may sometimes extend as far as L3.', d: true, n: 'It most often ends at the L1 level, but may reach L2 or even L3. [[K5 s. 119]]' },
    { t: 'The space just below the intercristal line is usually L4/5.', d: true, n: 'The line usually crosses the body of L4; the space above is taken as L3/4 and the space below as L4/5. [[K5 s. 118–119]]' }
  ]
};

(() => {
  const nav = [['plan','Basic plan'],['boyun','Cervical'],['gogus','Thoracic'],['bel','Lumbar'],['yuzey','Surface landmarks'],['giris','Needle path'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  const katmanlar = [
    { ad: 'Skin', metin: 'In a midline approach following local anaesthetic infiltration, the skin is the first layer to be crossed. [[K5 s. 119]]' },
    { ad: 'Subcutaneous tissue', metin: 'The subcutaneous tissue is crossed between the surface and the posterior ligaments of the spine. [[K5 s. 119]]' },
    { ad: 'Supraspinous ligament', metin: 'The supraspinous ligament is the first ligament the needle crosses after the subcutaneous tissue in a midline approach. [[K5 s. 119]]' },
    { ad: 'Interspinous ligament', metin: 'The ligament between adjacent spinous processes is crossed after the supraspinous ligament and before the ligamentum flavum. [[K5 s. 119]]' },
    { ad: 'Ligamentum flavum', metin: 'The ligamentum flavum between two laminae is the last ligament crossed on the midline route before reaching the dura. [[K5 s. 117]] [[K5 s. 119]]' },
    { ad: 'Dura', metin: 'A loss of resistance is often felt as the dura is pierced. [[K5 s. 119]] When the stylet of the spinal needle is withdrawn, cerebrospinal fluid is expected to appear at the hub. [[K5 s. 119]]' }
  ];
  const okumalar = {
    katman: 'On the sagittal section, find the space between two spinous processes. Advance from the skin towards the dura. While comparing the midline with the paramedian approach, find the two ligaments whose calcification can make needle passage difficult. [[K5 s. 119]]', 
    egri: 'Move from left to right. At which stage does the lumbar curve first appear convex anteriorly? [[K5 s. 109]]',
    atlas: 'Follow the bony ring from front to back. The inner surface of the short anterior arch receives the dens, and the groove on the posterior arch is where the artery turns towards the foramen magnum. [[K5 s. 110–112]] The depth of the two concave superior articular surfaces shows their relation to the occipital condyles sitting above the atlas. [[K5 s. 110]]',
    servikal: 'Distinguish the large central opening from the small lateral openings. The central vertebral foramen accommodates the spinal cord. On either side, the vertebral vessels pass through a foramen transversarium. [[K5 s. 109]] Moving from front to back along the outer border of the lateral opening, you find in turn the anterior tubercle, the costotransverse bar and the posterior tubercle. [[K5 s. 109–111]]',
    torasik: 'Find the two small articular surfaces on the side of the body. The upper one sits at the base of the pedicle, while the lower one lies just in front of the inferior vertebral notch. [[K5 s. 113]] Moving towards the tip of the transverse process, you now see the surface that receives not the rib head but the rib tubercle. [[K5 s. 110]] [[K5 s. 114]]',
    lomber: 'Starting from the posterior border of the body, follow one side of the foramen. Past the thick pedicle you reach the articular process, and from there the short, broad lamina. [[K5 s. 114–116]] The two laminae meet in the midline behind, and the horizontal spinous process lies in continuation of this line. [[K5 s. 109]] [[K5 s. 115–116]]',
    isaret: 'Counting upwards from the sacrum, check the vertebral body at the level of the crests. [[K5 s. 118–119]]',
    yaklasim: 'In the first two examples find the upper border of the spinous process, and in the last example the ligamentum flavum between two laminae. [[K5 s. 114–115]] [[K5 s. 117]]'
  };
  function lejant(id) {
    if (id === 'katman') return `<ul class="an03a-liste">${katmanlar.map(k => `<li><b>${k.ad}.</b> ${k.metin}</li>`).join('')}</ul>`;
    return '';
  }
  const sekil = (id, ad) => `${lejant(id)}<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="an03a_${id}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${okumalar[id]}</p></div>`;
  SAYFALAR['dersler/anatomi/03a'] = {
    katmanlar, grup: 'dersler', eyebrow: 'Anatomy · Chapter 3 · Lesson 03a', baslik: 'Cervical, thoracic and lumbar vertebrae',
    lede: 'In spinal and epidural blocks the same bony landmarks are identified first by palpation and then with the advancing needle. [[K5 s. 109]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad], i) => `<button type="button" data-scroll="an03a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="an03a-plan"><h2>Curvatures of the spine and the basic vertebral structure</h2>
<p class="intro">In the adult the neck and lumbar region are convex anteriorly, whereas the thoracic and sacral regions are concave anteriorly. [[K5 s. 109]]</p>
${sekil('egri','From a single fetal curvature to the adult spine')}
<p>Cervical and lumbar lordosis develop with posture, whereas thoracic and sacral kyphosis result from the shape of the bones. [[K5 s. 109]]</p>
<div class="an03a-kartlar">
<div class="card"><h3>Number of segments</h3><p>The spine contains seven cervical, twelve thoracic and five lumbar vertebrae. [[K5 s. 109]] The sacrum comprises five and the coccyx four fused segments. [[K5 s. 109]]</p></div>
<div class="card"><h3>Load and protection</h3><p>The mid-thoracic vertebra illustrates this basic structure. [[K5 s. 109]] The body transmits load, and the neural arch surrounds and protects the spinal cord within the vertebral foramen. [[K5 s. 109]]</p></div>
<div class="card"><h3>Parts of the arch</h3><p>On each side there is one pedicle and one lamina, with a single spinous process behind. [[K5 s. 109]] Each lamina carries a transverse process and superior and inferior articular processes bearing facets. [[K5 s. 109]]</p></div>
<div class="card"><h3>Exit of the nerve</h3><p>The pedicle notches of two adjacent vertebrae bound the intervertebral foramen. [[K5 s. 109]] The spinal nerve leaves the canal through this lateral opening. [[K5 s. 109]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="an03a-boyun"><h2>Which cervical vertebra are you holding?</h2>
<p class="intro">C3–C6 are typical cervical vertebrae, whereas C1 is a ring without a body. [[K5 s. 109–110]]</p>
${sekil('atlas','Examine the atlas from above')}
</section>
<section class="wrap blk ders-sec" id="an03a-tipik"><h2>The typical cervical vertebra and its anatomical relations</h2>
${sekil('servikal','Distinguish the central and lateral openings in C3–C6')}
<ul class="an03a-liste">
<li><b>Body and canal.</b> Behind the small, flat body lies a wide, triangular vertebral foramen. [[K5 s. 109]]</li>
<li><b>Pedicle and facets.</b> The pedicles pass backwards and laterally, and the superior and inferior notches are similar in size. [[K5 s. 109]] On the articular pillar between pedicle and lamina, the superior facet faces upwards and backwards and the inferior facet downwards and forwards. [[K5 s. 109]]</li>
<li><b>Transverse process.</b> In a thin neck the short process, palpable from the side, is pierced by the foramen transversarium through which the vertebral vessels pass. [[K5 s. 109]] Each root ends laterally in a tubercle. The costotransverse bar connects the anterior and posterior roots lateral to the foramen. [[K5 s. 109]] The anterior root and the bar are homologous with the rib and, like a rib, attach to the side of the body. [[K5 s. 109–110]]</li>
<li><b>Palpation.</b> The large anterior tubercle of C6 (Chassaignac) can be felt medial to sternocleidomastoid. [[K5 s. 110]] The common carotid artery passing in front of it can be compressed against this tubercle. [[K5 s. 110]] The typical cervical spinous process is short and bifid. [[K5 s. 110]]</li></ul>
<div class="an03a-kartlar">
<div class="card"><h3>C1 · atlas</h3><p>Each lateral mass carries superior and inferior articular surfaces, and the attachment of the transverse ligament is shown separately in Figure 91. [[K5 s. 110]] [[K5 s. 112]] The vertebral artery curves medially and upwards from the groove on the posterior arch towards the foramen magnum. [[K5 s. 110]] The posterior ramus of C1 enters the suboccipital triangle below the artery and supplies the neighbouring muscles. [[K5 s. 110]]</p></div>
<div class="card"><h3>C2 · axis</h3><p>The dens (odontoid process) rising from the top of the body rests against the facet on the anterior arch of C1, with a small bursa between them. [[K5 s. 111]] [[K5 s. 113]] The large oval superior facets at the sides of the body face upwards and laterally, and the inferior facets on the laminae face downwards and forwards. [[K5 s. 111]] The transverse process is small and not divided into tubercles; the laminae are thick and the bifid spinous process is large and strong. [[K5 s. 111]] The transverse foramen is seen within the small process. [[K5 s. 113]]</p></div>
<div class="card"><h3>C7 · vertebra prominens</h3><p>It takes its name from its strong, non-bifid spinous process. [[K5 s. 111]] The transverse process is large, but the anterior tubercle is small and sometimes absent. [[K5 s. 111]] Only accessory vertebral venules pass through its small transverse foramen, whereas the vertebral artery enters at C6. [[K5 s. 111]]</p></div></div>
<h3>Relation of the nerves to the facets and the artery</h3>
<ul class="an03a-liste"><li>The anterior primary rami of C3–C7 emerge in front of the facets and pass behind the vertebral artery. [[K5 s. 111]]</li>
<li>C1 and C2 emerge behind their own facets, and the anterior ramus of C1 passes forwards medial to the artery. [[K5 s. 111–112]]</li>
<li>Of the eight cervical nerves, C1–C7 emerge above the vertebra of the same name and C8 above T1. [[K5 s. 113]] Thereafter the spinal nerves emerge below the vertebra of the same name. [[K5 s. 113]]</li></ul></section>

<section class="wrap blk ders-sec" id="an03a-gogus"><h2>Where the rib head and tubercle articulate with the thoracic vertebra</h2>
<p class="intro">In T2–T8 the rib head articulates with demifacets on the body, and the rib tubercle with the facet on the transverse process. [[K5 s. 113–114]]</p>
${sekil('torasik','From the edge of the body to the tip of the transverse process')}
<p>The first two thoracic bodies have cervical transitional features, and the lower thoracic bodies resemble lumbar vertebrae. [[K5 s. 113]] The descending aorta flattens the left side of the bodies of T5–T8, and an aneurysm of this aortic segment erodes these four bodies. [[K5 s. 113]]</p>
<p>The vertebral foramen is small and circular. [[K5 s. 113]] The broad laminae overlap from above downwards like roof tiles. [[K5 s. 114]] The almost horizontal spinous process of T1 gives way in the mid-thoracic region to long processes sloping caudally. [[K5 s. 114]] At T11 and T12 the process again becomes nearly horizontal, shortens and takes on the square lumbar shape. [[K5 s. 114]]</p>
<div class="note plain"><b>Two points of contact for one rib.</b> Looking from the side, distinguish the facets on the body from the facets of the superior and inferior articular processes. [[K5 s. 109–110]] The facets on the body articulate with the rib head, whereas the surfaces of the articular processes lie posteriorly and are oriented differently. [[K5 s. 110]] [[K5 s. 113–114]] To recognise atypical vertebrae, first look at whether the costal facet on the body is complete or a demifacet, then at whether the transverse process bears a facet. [[K5 s. 114–115]]</div>
<h3>Atypical thoracic vertebrae</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Level</th><th>Costal articulation and distinguishing feature</th></tr></thead><tbody>
<tr><th>T1</th><td>It has a cervical-type body, a prominent superior notch and a horizontal spinous process. [[K5 s. 114]] Because C7 has no matching demifacet, there is a complete facet above for the head of the first rib, and the inferior demifacet is small. [[K5 s. 114]]</td></tr>
<tr><th>T9</th><td>It is usually of typical structure, but often does not articulate with the head of the tenth rib. [[K5 s. 114]] In such a T9 only the superior demifacet for the head of the ninth rib is seen. [[K5 s. 114–115]]</td></tr>
<tr><th>T10</th><td>It articulates only with the head of the tenth rib. [[K5 s. 114]] The superior costal facet is a demifacet unless T9 lacks the corresponding demifacet, in which case it is complete. [[K5 s. 114]] The facet on the transverse process may be absent. [[K5 s. 114]]</td></tr>
<tr><th>T11</th><td>The circular facet near the upper border of the body receives only its own rib head, and the small transverse process has no facet. [[K5 s. 114]]</td></tr>
<tr><th>T12</th><td>The lumbar-type body has a complete facet below the upper border. [[K5 s. 114]] The small transverse process has no facet and bears superior, inferior and lateral tubercles. [[K5 s. 114]] The inferior articular facet faces laterally, and the spinous process is horizontal. [[K5 s. 114]]</td></tr>
</tbody></table></div>
<p><a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=esp">Nerve Block Atlas · Erector spinae plane block</a></p></section>

<section class="wrap blk ders-sec" id="an03a-bel"><h2>The lumbar vertebra and the interlaminar window</h2>
<p class="intro">In the lumbar vertebra the laminae behind the large body do not overlap as they do in the thoracic region. [[K5 s. 114–115]]</p>
${sekil('lomber','From the body to the spinous process at L3')}
<ul class="an03a-liste">
<li><b>Small processes.</b> The accessory process lies on the posteroinferior surface of the base of the transverse process, and the mammillary process lies next to the superior articular process. [[K5 s. 115]]</li>
<li><b>The shape that distinguishes L5.</b> The body is higher in front than behind, and this wedge shape forms the lumbosacral angle. [[K5 s. 115]] The short, thick and strong transverse processes arise from both the arch and the side of the body. [[K5 s. 115–116]]</li>
<li><b>Posterior view.</b> In the articulated spine the laminae and spinous processes interlock and cover the canal except in the lower lumbar region. [[K5 s. 115]] With forward flexion the space between the laminae widens; together these features make lumbar puncture possible. [[K5 s. 115]]</li></ul>
<h3>Compare the three regions using the same landmarks</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Landmark</th><th>What should you look for from above or from the side?</th></tr></thead><tbody>
<tr><th>Body</th><td>Look for the small, flat body in the typical cervical vertebra, the heart shape and rib-head facets in the thoracic vertebra, and the large kidney-shaped body in the lumbar vertebra. [[K5 s. 109]] [[K5 s. 113–114]]</td></tr>
<tr><th>Central opening</th><td>A triangular vertebral foramen can be seen in both the cervical and lumbar regions. [[K5 s. 109]] [[K5 s. 114]] The lumbar opening is smaller than the cervical one and larger than the circular opening of the thoracic region. [[K5 s. 113–114]]</td></tr>
<tr><th>Superior articular surface</th><td>The facet faces posteriorly. In which other direction does it face? [[K5 s. 109]] [[K5 s. 114–115]] It faces upwards in the typical cervical vertebra, laterally in the thoracic vertebra and medially in the lumbar vertebra. [[K5 s. 109]] [[K5 s. 114–115]]</td></tr>
<tr><th>Posterior process</th><td>A short, two-pronged spinous process suggests a typical cervical vertebra. [[K5 s. 110]] A long process extending caudally indicates the mid-thoracic region, and a horizontal, almost rectangular shape the lumbar region. [[K5 s. 114–115]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="an03a-yuzey"><h2>Finding the level by palpation</h2>
<p class="intro">In the neck the nuchal furrow, and in the lumbar region the highest points of the iliac crests, help to find the vertebral level. [[K5 s. 111]] [[K5 s. 118–119]]</p>
${sekil('isaret','Use the nuchal furrow and the intercristal line to identify the vertebral level')}
<p>In the adult the spinal cord usually ends at L1, but may extend to L2 or even L3. [[K5 s. 119]] For this reason, a spinal needle for diagnostic or anaesthetic purposes is advanced above L3/4 only in exceptional circumstances. [[K5 s. 119]]</p></section>

<section class="wrap blk ders-sec" id="an03a-giris"><h2>From the bony space to the dural sheath</h2>
<p class="intro">In the midline approach, the slope of the spinous processes determines the direction of the needle, and lumbar flexion determines the width of the entry space. [[K5 s. 114–115]] [[K5 s. 118]]</p>
${sekil('yaklasim','Compare the mid-thoracic and lumbar spaces')}
<div class="an03a-kartlar">
<div class="card"><h3>Midline</h3><p>For lumbar puncture or spinal anaesthesia the patient usually lies on their side or sits up, flexing the lower back as far as possible in either position. [[K5 s. 118]]</p></div>
<div class="card"><h3>Paramedian approach</h3><p>In some centres a lateral approach is preferred for lumbar puncture, spinal or epidural anaesthesia. [[K5 s. 119]] It can be particularly useful if flexion is limited or if calcification of the supraspinous and interspinous ligaments makes passage difficult. [[K5 s. 119]] In upper thoracic epidurals it avoids the steep cephalad angle that the midline requires. [[K5 s. 119]]</p>
<p>In one common description the entry point is about 1.5 cm lateral to the lower border of the spinous process. [[K5 s. 120]] The needle is directed cephalad and slightly medially. [[K5 s. 120]] If it contacts the lamina, it is walked cephalad in small steps to cross the ligamentum flavum, after which the epidural or subarachnoid space can be reached. [[K5 s. 120]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="an03a-katmanlar"><h2>Tissue layers in a midline puncture</h2>
${sekil('katman','Which layer does the needle cross in the midline?')}
<h3>Imaging and clinical use</h3>
<ul class="an03a-liste"><li>One must know how resistance changes as the ligaments are crossed, and how the bones relate to the neural tissue and the dural sheath. [[K5 s. 109]] Some anaesthetists use ultrasound or X-rays to assist spinal injection. [[K5 s. 109]]</li>
<li>In a midline section, the disc and the anterior and posterior longitudinal ligaments of the bodies are seen anterior to the puncture layers. [[K5 s. 119]]</li>
<li>In chronic pain of spinal origin, the medial branch to the facet joint can be blocked with local anaesthetic. [[K5 s. 117]] If adequate relief is obtained, radiofrequency denervation may be performed, and the block needles can be followed on anteroposterior and lateral fluoroscopy. [[K5 s. 117–118]]</li>
<li>The book reports that spinal anaesthesia is used for most caesarean sections in the United Kingdom, often with intrathecal diamorphine added. [[K5 s. 119]]</li></ul></section>

<section class="wrap blk ders-sec" id="an03a-p1"><h2>Part I · Multiple true–false</h2>
<p>Assess each statement separately, then open the explanation.</p>
<div class="viz"><div data-viz="mtf" data-q="an03a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an03a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an03a-3"></div></div></section>
<section class="wrap blk ders-sec" id="an03a-p2"><h2>Part II · SOE 1 · Applied anatomy</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>You are planning a lumbar puncture in a seated adult. How do you choose the interspace? Explain why flexion helps and which structures the needle will cross on a midline approach.</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>The line joining the highest points of the two iliac crests usually indicates the body of L4. [[K5 s. 118–119]] The space above it is usually L3/4 and the space below is L4/5. [[K5 s. 119]]</li>
<li>Although the cord usually ends at L1, it may extend to L3, so the needle is inserted above L3/4 only in exceptional circumstances. [[K5 s. 119]]</li>
<li>In forward flexion the spinous processes move apart and the window between the laminae widens. [[K5 s. 115]] [[K5 s. 118]]</li>
<li>After skin and subcutaneous tissue, the supraspinous ligament, interspinous ligament, ligamentum flavum and dura are crossed in turn. [[K5 s. 119]] When the stylet is withdrawn, cerebrospinal fluid should appear at the hub. [[K5 s. 119]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Show two lumbar vertebrae from the side, and mark the ligamentum flavum between them and the dura in front of it. [[K5 s. 117–119]] Beside it, draw the slope of the mid-thoracic spinous processes. [[K5 s. 114]]</div>
<div class="note plain"><b>Further questions.</b> Why might a paramedian approach be advantageous in a patient with limited flexion? [[K5 s. 119–120]] How do you distinguish C7 from T1 in the nuchal furrow? [[K5 s. 111]] What determines whether the facet at T10 is complete or a demifacet? [[K5 s. 114]]</div></div></section>
<section class="wrap blk ders-sec" id="an03a-ozet"><h2>Summary</h2><ul class="ozet">
<li>C1 is recognised as a ring without a body, C2 by the dens, and C7 by its strong, non-bifid spinous process. [[K5 s. 110–111]]</li>
<li>The thoracic body articulates with the rib head, and the tip of the typical transverse process with the rib tubercle. [[K5 s. 113–114]]</li>
<li>Mid-thoracic spinous processes slope caudally, whereas lumbar processes run horizontally. [[K5 s. 114–115]]</li>
<li>The intercristal line usually indicates L4, and forward flexion widens the interlaminar space. [[K5 s. 115]] [[K5 s. 118–119]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="03a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/02b">← Heart development, fetal circulation and the great veins of the neck</a><a href="#/dersler/anatomi/03b">Next: Sacrum, vertebral anomalies and ligaments between vertebrae →</a></nav>
</section>`
  };
})();
