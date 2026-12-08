VERI.sorular = VERI.sorular || {};
VERI.sorular['an07a-1'] = {
  no: 1, kok: 'Bony boundaries and relations of the thoracic inlet', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 295–297]]',
  onermeler: [
    {t:'The anteroposterior diameter of the opening is greater than its transverse diameter.', d:false, n:'The transverse diameter is about 10 cm and the anteroposterior diameter 5 cm. [[K5 s. 295]]'},
    {t:'The upper border of the manubrium lies at the level of the T2–T3 disc.', d:true, n:'The level of this border changes very little in quiet breathing. [[K5 s. 295]]'},
    {t:'The subclavian vein lies in the groove behind the scalene tubercle.', d:false, n:'The vein runs in the groove immediately anterior to the tubercle. [[K5 s. 295–296]]'},
    {t:'Sibson\'s fascia extends from the transverse process of C7 to the first rib.', d:true, n:'The fascia attaches to the inner border of the rib and covers the cervical pleura. [[K5 s. 296]]'},
    {t:'A complete cervical rib usually compresses the plexus.', d:false, n:'The plexus is often prefixed and runs away from the accessory rib, so compression is uncommon. [[K5 s. 297]]'}
  ]
};
VERI.sorular['an07a-2'] = {
  no: 2, kok:'Antecubital fossa from superficial to deep', kagit:'Paper A · Anatomy', kaynak:'[[K5 s. 298–302]]',
  onermeler:[
    {t:'Brachioradialis is the inferolateral boundary of the fossa.', d:true, n:'Pronator teres forms the opposite inferomedial boundary. [[K5 s. 298]]'},
    {t:'The median nerve lies medial to the brachial artery.', d:true, n:'From medial to lateral, the median nerve is seen first, then the brachial artery. [[K5 s. 298]]'},
    {t:'The median cubital vein lies deep to the bicipital aponeurosis.', d:false, n:'The vein is superficial and the aponeurosis separates it from the brachial artery. [[K5 s. 298]] [[K5 s. 302]]'},
    {t:'The medial cutaneous nerve sometimes crosses deep to the median cubital vein.', d:true, n:'The nerve usually crosses superficial to the vein and can be injured during venepuncture. [[K5 s. 298]]'},
    {t:'The vessel that divides in the M pattern is the cephalic vein.', d:false, n:'Just distal to the fossa, the median forearm vein divides into two branches. [[K5 s. 302]]'}
  ]
};
VERI.sorular['an07a-3'] = {
  no:3, kok:'Anatomical features affecting vascular access', kagit:'Paper A · Anatomy', kaynak:'[[K5 s. 300–303]]',
  onermeler:[
    {t:'A superficial ulnar artery always stays beneath the deep fascia.', d:false, n:'It may become subcutaneous at the elbow or in the proximal forearm. [[K5 s. 302]]'},
    {t:'A superficial radial artery is seen in about 2% of cases.', d:false, n:'The frequency is 14% for a superficial radial artery and 2% for a superficial ulnar artery. [[K5 s. 302]]'},
    {t:'When a superficial ulnar artery is present, the common interosseous artery usually arises from the radial artery.', d:true, n:'This origin explains why the main blood supply to the forearm muscles can be preserved after an injection into a superficial ulnar artery. [[K5 s. 302–303]]'},
    {t:'The cephalic vein joins the venae comitantes of the brachial artery to form the axillary vein.', d:false, n:'The vessel that joins the venae comitantes is the basilic vein; the cephalic vein drains into the axillary vein. [[K5 s. 300]]'},
    {t:'An end-artery is the preferred choice for arterial cannulation.', d:false, n:'The ideal choice is an artery whose territory can be shown to have adequate collateral flow. [[K5 s. 303]]'}
  ]
};

const AN07A_SEKILLER = (() => {
  const sekiller = {};
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  function gorunum(dosya, ad, boy, noktalar, kirp) {
    return { ad, resim: '../img/anatomi/07a-' + dosya + '.webp', en: 1024, boy, noktalar, kirp };
  }

  sekiller.giris = {
    baslik: 'Bony boundaries of the thoracic inlet',
    giris: 'Start at the body of T1 behind and follow the ribs on each side to the manubrium in front. [[K5 s. 295]]',
    gorunumler: [gorunum('giris', 'From above', 683, [
      nokta(510, 249, 'Body of T1', 'The vertebral body projects forwards, indenting the posterior border of the opening. [[K5 s. 295]]'),
      nokta(905, 305, 'First rib', 'The two first ribs and their cartilages form the lateral boundaries of the inlet. [[K5 s. 295]]'),
      nokta(304, 557, 'Costal cartilage', 'The cartilage of the first rib completes the bony boundary anteriorly as far as the manubrium. [[K5 s. 295]]'),
      nokta(522, 545, 'Upper border of the manubrium', 'The anterior border lies 4 cm below the posterior border and corresponds to the T2–T3 disc. [[K5 s. 295]]')
    ])]
  };

  sekiller.servikal = {
    baslik: 'Rudimentary cervical rib and its fibrous continuation',
    giris: 'Follow the band that runs from the tip of the short bony projection to the first rib, and the plexus passing over it. [[K5 s. 297]]',
    gorunumler: [gorunum('servikal', 'Root of the neck', 683, [
      nokta(363, 294, 'Costal process', 'Most often, a fibrous band forms the continuation of the enlarged costal process of C7. [[K5 s. 297]]'),
      nokta(482, 345, 'Fibrous band', 'The band reaches the first rib just beyond the scalene tubercle and can compress the lower part of the plexus. [[K5 s. 297]]'),
      nokta(602, 379, 'Brachial plexus', 'Compression over the band can cause paraesthesia along the ulnar border of the forearm and hand, and weakness and wasting of the small muscles of the hand. [[K5 s. 297]]'),
      nokta(409, 556, 'First rib', 'Its inner border is the attachment of the suprapleural membrane. [[K5 s. 296]]'),
      nokta(395, 471, 'Dome of the pleura', 'The apex rises about 4 cm above the medial third of the clavicle and can be punctured during brachial plexus block and subclavian vein cannulation. [[K5 s. 296]]')
    ])]
  };

  sekiller.fossa = {
    baslik: 'Deep structures of the right antecubital fossa',
    giris: 'From right to left in the picture, list the median nerve, artery, tendon and radial nerve. [[K5 s. 298]]',
    gorunumler: [gorunum('fossa', 'From the front', 1536, [
      nokta(698, 438, 'Median nerve', 'When the muscle walls are separated, it is the most medial of the four deep structures. [[K5 s. 298]]'),
      nokta(604, 578, 'Brachial artery', 'It runs lateral to the median nerve and medial to the biceps tendon, and divides into two terminal branches at the level of the radial neck. [[K5 s. 298]]'),
      nokta(434, 699, 'Biceps tendon', 'The brachial artery lies on one side of the tendon and the radial nerve on the other. [[K5 s. 298]]'),
      nokta(218, 661, 'Radial nerve', 'It is the most lateral deep structure and gives off its posterior interosseous branch. [[K5 s. 298]]'),
      nokta(162, 996, 'Brachioradialis', 'It forms the inferolateral boundary of the fossa. [[K5 s. 298]]'),
      nokta(731, 1128, 'Pronator teres', 'It forms the inferomedial boundary of the triangle. [[K5 s. 298]]')
    ])]
  };

  sekiller.ven = {
    baslik: 'Superficial veins of the elbow',
    giris: 'Follow the vein in the middle of the forearm upwards to distinguish the two patterns. [[K5 s. 301–302]]',
    gorunumler: [
      gorunum('ven', 'Oblique H', 683, [
        nokta(146, 311, 'Cephalic vein', 'It usually gives off the median cubital vein about 2.5 cm distal to the lateral epicondyle. [[K5 s. 301]]'),
        nokta(253, 337, 'Median cubital vein', 'It is the connection running upwards and medially between the cephalic and basilic veins. [[K5 s. 301]]'),
        nokta(357, 174, 'Basilic vein', 'The median cubital vein joins it about 2.5 cm above the elbow crease. [[K5 s. 301]]')
      ], [0, 0, 500, 683]),
      gorunum('ven', 'M variant', 683, [
        nokta(753, 506, 'Median forearm vein', 'This vessel, which divides just distal to the elbow, lies at the centre of the M shape. [[K5 s. 302]]'),
        nokta(697, 399, 'Branch to the cephalic vein', 'One of the branches reaches the cephalic vein on the lateral side of the forearm. [[K5 s. 300]] [[K5 s. 302]]'),
        nokta(810, 394, 'Branch to the basilic vein', 'The other branch joins the basilic vein, which drains the ulnar side of the forearm. [[K5 s. 300]] [[K5 s. 302]]')
      ], [512, 0, 512, 683])
    ]
  };

  sekiller.arter = {
    baslik: 'Aponeurosis separating vein and artery at the elbow',
    giris: 'Find the fan-shaped aponeurosis between the deep brachial artery and the superficial vein. [[K5 s. 302]]',
    gorunumler: [gorunum('arter', 'From the front', 1121, [
      nokta(451, 636, 'Median cubital vein', 'The vein runs over the fascial roof, which is reinforced by the bicipital aponeurosis. [[K5 s. 298]]'),
      nokta(598, 693, 'Bicipital aponeurosis', 'It spreads downwards and medially from the distal biceps and its tendon and blends with the deep fascia covering the flexor origins. [[K5 s. 302]]'),
      nokta(561, 410, 'Brachial artery', 'This layer separates the artery, which passes beneath the aponeurosis, from the superficial vein and acts as a shield during blood sampling. [[K5 s. 302]]'),
      nokta(462, 455, 'Biceps tendon', 'The tendon also contributes to the origin of the aponeurosis. [[K5 s. 302]]')
    ])]
  };

  sekiller.kosta = {
    baslik: 'Upper surface of the first rib from front to back',
    giris: 'In the close-up, start from the vein on the left and find where the tendon separating vein and artery reaches the bone. [[K5 s. 295–296]]',
    gorunumler: [gorunum('kosta', 'Detail of the upper surface', 683, [
      nokta(124, 405, 'Subclavian vein', 'It crosses the bone in the groove immediately in front of the scalenus anterior tendon. [[K5 s. 295–296]]'),
      nokta(275, 301, 'Scalenus anterior tendon', 'The tendon of the muscle attaches to the scalene tubercle on the inner border of the first rib. [[K5 s. 295]]'),
      nokta(412, 413, 'Subclavian artery', 'It lies in the groove behind the tubercle and crosses the rib just in front of the plexus. [[K5 s. 296]] [[K5 s. 298]]'),
      nokta(589, 378, 'Lower trunk of the plexus', 'The lower trunk, carrying C8 and T1 fibres, lies in the same groove as the artery. [[K5 s. 296]]'),
      nokta(845, 214, 'Scalenus medius', 'Its attachment lies just behind the groove shared by the artery and the lower trunk. [[K5 s. 296]]')
    ])]
  };
  return sekiller;
})();

function an07aResimAnahtari(id) {
  const gorunumler = AN07A_SEKILLER[id].gorunumler;
  const listeler = gorunumler.map(g => {
    const ad = gorunumler.length > 1 ? '<h4>' + g.ad + '</h4>' : '';
    const maddeler = g.noktalar.map(n => '<li><b>' + n.ad + '.</b> ' + n.metin + '</li>').join('');
    return ad + '<ol>' + maddeler + '</ol>';
  });
  return '<details class="an07a-ayrinti"><summary>Read the figure as text</summary>' + listeler.join('') + '</details>';
}

SAYFALAR['dersler/anatomi/07a'] = {
  sekiller: AN07A_SEKILLER,
  grup:'dersler', eyebrow:'Anatomy · Chapter 7 · Lesson 07a', baslik:'Thoracic inlet and antecubital fossa',
  lede:'How does the proximity of the plexus to the pleura affect procedural risk in the supraclavicular region, and how does the aponeurosis beneath the vein affect procedural risk at the elbow? [[K5 s. 296]] [[K5 s. 302]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${[['giris','Thoracic inlet'],['kosta','First rib'],['servikal','Cervical rib'],['fossa','Front of the elbow'],['ven','Veins'],['arter','Arteries'],['p1','Part I'],['p2','Part II'],['ozet','Summary']].map(([id,ad])=>'<button type="button" data-scroll="an07a-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="an07a-giris">
<h2>Boundaries of the thoracic inlet</h2>
<p class="intro">The body of T1 projects forwards into the opening from behind and gives the thoracic inlet its kidney shape. [[K5 s. 295]]</p>
<div class="viz"><div class="viz-head"><h3>The bony ring seen from above</h3></div><div data-viz="an07a_giris"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The two edges of the inlet are not at the same height. [[K5 s. 295]] In the view from above, compare the transverse and anteroposterior diameters; in side view, compare the levels of the body of T1 and the manubrium. [[K5 s. 295]]</p></div>
${an07aResimAnahtari('giris')}
<ul class="ozet">
<li><b>Boundaries.</b> Following the body of T1 behind, the first ribs and their cartilages at the sides, you reach the upper border of the manubrium in front. [[K5 s. 295]]</li>
<li><b>Size and slope.</b> The opening is about 10 cm transversely and 5 cm anteroposteriorly. [[K5 s. 295]] Its plane slopes downwards and forwards at about 60° to the horizontal, so the anterior border lies 4 cm below the posterior one. [[K5 s. 295]]</li>
<li><b>Breathing.</b> The upper border of the manubrium lies at the level of the T2–T3 disc and is almost fixed in quiet breathing. [[K5 s. 295]] In forced inspiration and expiration it can move by about the height of one vertebral body in either direction. [[K5 s. 295]]</li>
</ul>
<div class="an07a-kartlar"><div><h3>What passes through this narrow opening?</h3>
<p>The apices of the lungs, the trachea and the oesophagus lie here alongside the brachiocephalic artery and veins, and the left common carotid and left subclavian arteries. [[K5 s. 295]] The vagi, the cervical sympathetic chains, the phrenic nerves and the thoracic duct also pass through the inlet. [[K5 s. 295]]</p></div>
<div><h3>Which procedures are performed at the root of the neck?</h3><p>On each side, behind the inlet, the brachial plexus lies between scalenus anterior and scalenus medius. [[K5 s. 295]] Plexus and stellate ganglion blocks, and cannulation of the internal or external jugular vein, require knowledge of the relations of this region. [[K5 s. 295]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="an07a-kosta">
<h2>The first rib from front to back</h2>
<p class="intro">The scalene tubercle, where the scalenus anterior tendon attaches to the inner border, separates the groove for the vein on the upper surface from the groove for the artery. [[K5 s. 295–296]]</p>
<div class="viz"><div class="viz-head"><h3>Structures crossing the rib</h3></div><div data-viz="an07a_kosta"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Identify the muscle attachments on the bone and the vessel and nerve that pass between the muscles. [[K5 s. 295–296]] The arterial pulse is felt here in front of the plexus. [[K5 s. 298]]</p></div>
${an07aResimAnahtari('kosta')}
<ul class="ozet">
<li><b>Know the bone.</b> It is the shortest, flattest and most curved rib, with broad upper and lower surfaces and sharp inner and outer borders. [[K5 s. 295]] The single facet on its rounded head articulates with the body of T1, and the prominent tubercle at the end of the long neck articulates with the transverse process of T1. [[K5 s. 295]]</li>
<li><b>Trace the neck of the rib from medial to lateral.</b> Find in turn the sympathetic trunk, the superior intercostal artery arising from the costocervical trunk, and the large branch of the anterior primary ramus of T1 that joins the plexus. [[K5 s. 295]]</li>
<li><b>Upper surface.</b> In the groove just in front of the tubercle lies the subclavian vein, which, because of the slope of the inlet, lies well below and behind the clavicle. [[K5 s. 295–296]] The groove behind is shared by the subclavian artery and the lower trunk (C8, T1), and scalenus medius attaches just behind them. [[K5 s. 296]] The posterior groove is especially marked when the T2 contribution is large in a postfixed plexus. [[K5 s. 296]]</li>
<li><b>Other attachments.</b> Subclavius runs from the anterior end of the upper surface to the underside of the clavicle. [[K5 s. 297]] Serratus anterior and the intercostal muscles in the first intercostal space attach to the lateral border, and the lower surface faces the cervical pleura. [[K5 s. 297]]</li>
<li><b>The tent over the pleura.</b> The strong suprapleural membrane (Sibson's fascia) is stretched from the transverse process of C7 to the inner border of the first rib. [[K5 s. 296]] The apex of the pleura extends about 4 cm above the medial third of the clavicle and can be punctured during plexus block or subclavian vein cannulation. [[K5 s. 296]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="an07a-servikal">
<h2>Cervical rib and supraclavicular surface markings</h2>
<p class="intro">A cervical rib, found in about 0.5% of people, is usually silent, but the nerves and vessels passing over the bone or its fibrous extension can be compressed. [[K5 s. 297]]</p>
<div class="viz"><div class="viz-head"><h3>Short rib, fibrous band and plexus</h3></div><div data-viz="an07a_servikal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Where the short bony projection ends, keep following the band. [[K5 s. 297]] This fibrous continuation can be the segment that explains the nerve compression. [[K5 s. 297]]</p></div>
${an07aResimAnahtari('servikal')}
<ol class="ozet">
<li><b>Commonest form.</b> The elongated costal process of C7 continues as a fibrous band and reaches the first rib just beyond the scalene tubercle. [[K5 s. 297]]</li>
<li><b>True cervical rib.</b> It articulates by facets with the body and transverse process of C7 and attaches to the first rib by a fibrous connection. [[K5 s. 297]]</li>
<li><b>Complete cervical rib.</b> It may articulate or fuse with the anterior part of the first rib and provides an attachment for the scalene muscles. [[K5 s. 297]]</li>
</ol>
<div class="an07a-kartlar"><div><h3>Distribution of nerve compression</h3><p>With a complete cervical rib the plexus is often prefixed (mainly C4–C8) and stays away from the bone, so compression is uncommon. [[K5 s. 297]] A postfixed plexus (C6–T2), in contrast, may accompany a first thoracic rib that remains rudimentary and is replaced by a fibrous band. [[K5 s. 297]]</p>
<p>The lower cord of a normal plexus can be trapped over the band of an incomplete cervical rib. [[K5 s. 297]] C8–T1 paraesthesia along the ulnar border of the forearm and hand may occur, with weakness and wasting of the small muscles of the hand, especially the thenar muscles. [[K5 s. 297]]</p></div>
<div><h3>Consequences of vascular compression</h3><p>The subclavian artery arching over a complete rib may become prominent in the supraclavicular fossa and be mistaken for an aneurysm. [[K5 s. 297]] Dilatation and thrombosis can develop beyond the stenosis, followed by emboli. [[K5 s. 297]] Gangrene of the fingers may accompany coldness of the arm, cyanosis, loss of the pulse and claudication. [[K5 s. 297]]</p></div></div>
<h3>How is the plexus found from the surface?</h3>
<p>In the subclavian perivascular and Kulenkampff supraclavicular approaches, the trunks lie closest together between the skin and the first rib, and in thin people they can be rolled under the finger. [[K5 s. 297]] A relatively small amount of local anaesthetic may be enough for the whole arm, but the subclavian artery, vein and pleura are close by. [[K5 s. 297–298]] The details of plexus block are on page 171 of the book. [[K5 s. 298]]</p>
<p>The rib cannot be palpated in most people. [[K5 s. 298]] The point just above the midpoint of the clavicle, and just lateral to the finger feeling the subclavian pulse, indicates the same region. [[K5 s. 298]] The artery emerges between the scalenes and crosses the rib just in front of the plexus. [[K5 s. 298]]</p>
<a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=supraklavikuler">Nerve Block Atlas · Supraclavicular block</a>
</section>

<section class="wrap blk ders-sec" id="an07a-fossa">
<h2>Antecubital fossa: boundaries, roof and deep contents</h2>
<p class="intro">The triangle in front of the elbow is where vessels and nerves pass into the forearm. [[K5 s. 298]]</p>
<div class="viz"><div class="viz-head"><h3>Deep dissection of the right elbow</h3></div><div data-viz="an07a_fossa"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">First find the two muscle borders, then mark the biceps tendon. [[K5 s. 298]] Using the tendon as a reference, you can see that the radial nerve and brachial artery lie on opposite sides. [[K5 s. 298]]</p></div>
${an07aResimAnahtari('fossa')}
<ul class="ozet">
<li><b>Three boundaries.</b> The base is the line joining the two humeral epicondyles; pronator teres forms the inferomedial border and brachioradialis the inferolateral border. [[K5 s. 298]]</li>
<li><b>Roof.</b> The median cubital vein lies on the deep fascia, which is supported by the bicipital aponeurosis. [[K5 s. 298]] The medial cutaneous nerve of the forearm usually crosses this vein superficially, sometimes deeply, and can be damaged during puncture. [[K5 s. 298]] Laterally run the cephalic vein and the lateral cutaneous nerve of the forearm; medially runs the basilic vein. [[K5 s. 298]]</li>
<li><b>When the muscle walls are separated.</b> The order from medial to lateral is median nerve, brachial artery, biceps tendon, radial nerve. [[K5 s. 298]] The brachial artery divides into radial and ulnar branches at the radial neck, and the radial nerve gives off its posterior interosseous branch. [[K5 s. 298]]</li>
<li><b>Clinical use.</b> Elbow trauma can endanger the brachial artery. [[K5 s. 298]] Here a superficial vein can be sought, an artery cannulated and the four nerves to the forearm blocked; in venous procedures there is a risk of inadvertent injection into an artery or nerve. [[K5 s. 298]]</li>
</ul>
<details class="an07a-ayrinti"><summary>Which other structures can be identified in the deep dissection and the section through the apex?</summary>
<p>In the dissection, biceps and brachialis, the common flexor origin medially and the ulnar nerve can also be followed. [[K5 s. 299]]</p>
<p>In the transverse section through the apex, supinator, pronator teres, brachioradialis, the biceps tendon, the median and ulnar nerves, the posterior interosseous nerve, and the radial and ulnar arteries are seen around the radius and ulna. [[K5 s. 300]]</p>
<p>The section also shows the radial and ulnar flexors of the wrist, the superficial and deep flexors of the fingers, extensor carpi radialis longus, extensor carpi ulnaris and extensor digitorum. [[K5 s. 300]]</p></details>
</section>

<section class="wrap blk ders-sec" id="an07a-ven">
<h2>Superficial veins in front of the elbow</h2>
<p class="intro">An oblique connection between the cephalic and basilic veins gives an H appearance, whereas division of the median forearm vein into two can form the M pattern. [[K5 s. 301–302]]</p>
<div class="viz"><div class="viz-head"><h3>Compare the H and M patterns</h3></div><div data-viz="an07a_ven"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">To name a vein in front of the elbow, trace it from its origin to the vessel it joins. [[K5 s. 301–302]] In both patterns the outer vessel is the cephalic vein and the inner one the basilic vein. [[K5 s. 299–301]]</p></div>
${an07aResimAnahtari('ven')}
<div class="an07a-kartlar"><div><h3>Cephalic vein · from the radial side to the axilla</h3>
<p>It collects blood from the radial side of the forearm, rises on the lateral side of the fossa and follows the lateral groove of biceps. [[K5 s. 300]] At the lower border of pectoralis major it passes beneath the deep fascia, runs in the deltopectoral groove, pierces the clavipectoral fascia and drains into the axillary vein. [[K5 s. 300]]</p>
<p>The deltopectoral groove is an easily identifiable site where the vein can be exposed surgically for infusion through the superior vena cava. [[K5 s. 300]] The sharp turn where it passes through the fascia and the valve often found at the junction frequently prevent a catheter from advancing into the axillary vein and superior vena cava. [[K5 s. 300]] A higher success rate has been reported by the right cephalic route. [[K5 s. 300]]</p></div>
<div><h3>Basilic vein · from the ulnar side to the axilla</h3><p>It drains the ulnar side of the forearm, rises on the medial side of biceps and pierces the deep fascia in the middle of the arm. [[K5 s. 300]] At the lower border of the axilla it joins the venae comitantes of the brachial artery to form the axillary vein. [[K5 s. 300]]</p></div></div>
<ul class="ozet">
<li><b>H connection.</b> The median cubital vein (median basilic or median cephalic vein) usually leaves the cephalic vein about 2.5 cm distal to the lateral epicondyle. [[K5 s. 301]] It runs upwards and medially and joins the basilic vein 2.5 cm above the elbow crease. [[K5 s. 301]]</li>
<li><b>Deep connection.</b> The median cubital vein, which receives many tributaries from the front of the forearm, gives off the deep median vein, which pierces the fascial roof and drains into the venae comitantes of the brachial artery. [[K5 s. 302]]</li>
<li><b>M variant.</b> Of the two branches arising from the median forearm vein just distal to the fossa, one goes to the cephalic and the other to the basilic vein. [[K5 s. 302]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="an07a-arter">
<h2>Bicipital aponeurosis and arterial variations</h2>
<p class="intro">The bicipital aponeurosis normally separates the median cubital vein from the brachial artery, but a superficial ulnar artery running subcutaneously lies outside this protection. [[K5 s. 302]]</p>
<div class="viz"><div class="viz-head"><h3>Layers of vein, aponeurosis and artery</h3></div><div data-viz="an07a_arter"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Identify the edge of the aponeurosis in relation to the superficial vein and the underlying artery. This edge is palpable with the forearm flexed and supinated. [[K5 s. 302]]</p></div>
${an07aResimAnahtari('arter')}
<p>The flat aponeurosis arises from the medial border of the distal biceps and its tendon, spreads downwards and medially and blends with the deep fascia covering the origin of the forearm flexors. [[K5 s. 302]] Its slightly thickened upper border is easily palpated with the forearm flexed and supinated. [[K5 s. 302]] Barber-surgeons who took blood from the elbow veins called this layer, which protects the artery beneath, the <i>grâce à Dieu</i> (“thanks be to God”) fascia. [[K5 s. 302]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Vessel arising in the upper arm</th><th scope="col">Course and clinical significance</th></tr></thead><tbody>
<tr><th scope="row">Superficial brachial artery · 1% [[K5 s. 302]]</th><td>The origin may be as high as the axilla. [[K5 s. 302]] The main trunk continues in the forearm as the common interosseous artery, while the superficial brachial artery is the common stem that divides into radial and ulnar branches at a variable level. [[K5 s. 302]]</td></tr>
<tr><th scope="row">Superficial radial artery · 14% [[K5 s. 302]]</th><td>It has little practical importance because it follows the course of the normal radial artery. [[K5 s. 302]]</td></tr>
<tr><th scope="row">Superficial ulnar artery · 2% [[K5 s. 302]]</th><td>It almost always descends superficial to the common flexor origin, curves round the lateral border of flexor carpi ulnaris and returns to its usual relations in the distal forearm. [[K5 s. 302]] Along its course it may stay under the deep fascia or become subcutaneous at the elbow or in the proximal forearm. [[K5 s. 302]]</td></tr>
</tbody></table></div>
<p>The subcutaneous variant lies immediately beneath the median cubital vein, is not protected by the aponeurosis and carries the highest risk of accidental arterial puncture. [[K5 s. 302]] In this case the common interosseous branch usually arises from the radial artery, so after an injection into a superficial ulnar artery the main blood supply of the forearm muscles is usually preserved. [[K5 s. 302–303]]</p>
<h3>Choosing a site for arterial cannulation</h3>
<ul class="ozet"><li><b>Purpose.</b> Continuous pressure monitoring, repeated arterial blood sampling, or inability to measure blood pressure non-invasively are reasons for cannulation. [[K5 s. 303]]</li>
<li><b>Flow.</b> An artery that can take a small cannula should be away from the surgical field and the focus of disease, and its flow should not be affected by the procedure or the disease. [[K5 s. 303]] Because of the risk of embolism, an artery directly supplying the brain is avoided, an end-artery should be avoided if possible, and adequate collateral flow to the tissue should be demonstrable. [[K5 s. 303]]</li>
<li><b>Options.</b> The radial artery at the wrist or the dorsalis pedis on the dorsum of the foot is most often chosen; the ulnar and posterior tibial arteries can also be used. [[K5 s. 303]] If no more distal site is available, cannulation of a large end-artery such as the brachial, axillary or femoral artery may be acceptable. [[K5 s. 303]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="an07a-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="an07a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an07a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an07a-3"></div></div></section>
<section class="wrap blk ders-sec" id="an07a-p2"><h2>Part II · SOE 1 · Applied anatomy</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>You are planning venous access in front of the elbow. How do you recognise the superficial vessels? Which structures may lie beneath the vein you choose?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Take the interepicondylar line as the base and show brachioradialis laterally and pronator teres medially. [[K5 s. 298]]</li>
<li>In the H pattern the median cubital vein rises from the cephalic vein to the basilic vein; in the M pattern the median forearm vein gives branches to both sides. [[K5 s. 301–302]]</li>
<li>The medial cutaneous nerve can cross the median cubital vein either superficially or deeply, so it is at risk during puncture. [[K5 s. 298]]</li>
<li>Deep to the aponeurosis lies the brachial artery, with the median nerve medial to the artery and the biceps tendon lateral to it. [[K5 s. 298]] [[K5 s. 302]]</li>
<li>If a superficial ulnar artery runs subcutaneously, it may lie immediately beneath the vein with no protective aponeurosis between them. [[K5 s. 302]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw a triangle in front of the elbow and place the median cubital vein, aponeurosis and brachial artery from superficial to deep. [[K5 s. 298]] [[K5 s. 302]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> Why can a cephalic catheter become stuck as it passes into the axillary vein? [[K5 s. 300]] What is the relationship between the pulse and the plexus in the supraclavicular region? [[K5 s. 298]] Where is the dome of the pleura in relation to the clavicle? [[K5 s. 296]]</div></div></section>
<section class="wrap blk ders-sec" id="an07a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Following the thoracic inlet from back to front, you descend from T1 to the manubrium about 4 cm lower. [[K5 s. 295]]</li>
<li>On the first rib, the vein lies in front of the scalenus anterior attachment, and the artery and lower trunk lie behind it. [[K5 s. 295–296]]</li>
<li>A fibrous band can compress the lower plexus, while stenosis of an artery passing over a cervical rib can predispose to distal emboli. [[K5 s. 297]]</li>
<li>In front of the elbow, medial to the biceps tendon, the brachial artery comes first and then the median nerve. [[K5 s. 298]]</li>
<li>The aponeurosis beneath the vein covers the brachial artery, whereas a superficial ulnar artery running subcutaneously is vulnerable to puncture. [[K5 s. 302]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="07a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/06e">← Glossopharyngeal, vagus, accessory and hypoglossal nerves</a><a href="#/dersler/anatomi/07b">Next: Orbit and its contents →</a></nav></section>`
};
