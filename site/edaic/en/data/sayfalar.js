/* Sayfa metinleri (Türkçe). [[S6 s. 7]] = kaynak işareti (data/kaynaklar.js); <div data-viz="ad"></div> = etkileşimli bileşen (js/viz.js).
   Sınav bilgileri ESAIC'in herkese açık belgelerinden özetlenmiştir; erişim tarihi 21 Kasım 2026. */
window.GRUPLAR = {
  sinav: { ad: 'Exams', sekmeler: [['genel', 'Overview'], ['part1', 'Part I'], ['part2', 'Part II'], ['ola', 'Mock exams']] },
  hazirlik: { ad: 'Preparation', sekmeler: [['bilgi', 'Expected knowledge'], ['part1', 'Part I strategy'], ['part2', 'Part II strategy'], ['gun', 'Exam day'], ['araclar', 'Tools and reading'], ['liste', 'My checklist']] },
  rehber: { ad: 'Book guide', sekmeler: [['genel', 'Book and how to use it'], ['part1', 'Part I chapters'], ['part2', 'Part II chapters'], ['sorular', 'Practice questions']] },
};

window.SAYFALAR = {};

/* ================= GİRİŞ ================= */
SAYFALAR['giris'] = {
  baslik: 'EDAIC Preparation Atlas',
  html: `
<section class="wrap ev-hero">
  <div class="ev-hero-txt">
    <p class="eyebrow" lang="en">European Diploma in Anaesthesiology and Intensive Care</p>
    <h1>EDAIC Preparation Atlas</h1>
    <p class="lede">The exam topics in short, illustrated, animated lessons. Each lesson follows a chapter of a source textbook in order, links every fact to its source by page number and ends with Part I and Part II style questions.</p>
    <div class="ev-sayilar">
      <div><b data-sayi="toplam">365</b><span>lessons</span></div>
      <div><b>9</b><span>modules</span></div>
      <div><b>MTF</b><span>questions in every lesson</span></div>
      <div><b>SOE</b><span>oral exam practice</span></div>
    </div>
    <div class="ev-cta">
      <a class="btn" href="#/dersler">Start the lessons <span aria-hidden="true">→</span></a>
      <a class="btn ghost" href="#/sinav/genel">About the exam</a>
    </div>
  </div>
  <div class="ev-kolaj" aria-label="Figures from the lessons">
    <a class="k1" href="#/dersler/klinik"><img src="../img/klinik/02c-laringoskopi.webp" alt="Section through the head, neck and airway during laryngoscopy" fetchpriority="high"><span>Clinical anaesthesiology</span></a>
    <a class="k2" href="#/dersler/anatomi"><img src="../img/anatomi/01c-glottis.webp" alt="The glottis and vocal cords seen from above"><span>Anatomy</span></a>
    <a class="k3" href="#/dersler/farmakoloji"><img src="../img/farmakoloji/09a-beyin.webp" alt="Midline section of the brain"><span>Pharmacology</span></a>
    <a class="k4" href="#/dersler/resus"><img src="../img/resus/02a-basi.webp" alt="Chest compressions on a manikin"><span>Resuscitation</span></a>
    <a class="k5" href="#/dersler/fizik"><img src="../img/fizik/06a-regulator.webp" alt="Cutaway of a pressure regulator"><span>Physics</span></a>
  </div>
</section>

<section class="wrap blk" id="moduller">
  <div class="ev-bas"><h2>Lesson modules</h2><a class="ev-tum" href="#/dersler">Full contents →</a></div>
  <p class="intro">The modules are grouped by where they are examined. The tags on each card show which paper and which oral exam cover the topic. [[S6 s. 4–9]]</p>

  <h3 class="ev-grup basic"><span>Paper A</span>Basic sciences</h3>
  <div class="ev-moduller">
    <a class="ev-mod basic" href="#/dersler/fizyoloji"><span class="ev-gorsel"><img src="../img/anatomi/01d-brons.webp" alt="The lungs, bronchial tree and vessels" loading="lazy"></span><span class="ev-sayi"><b data-sayi="FIZ_HAZIR">97</b> lessons</span><h3>Physiology</h3><p>Respiratory, cardiovascular, nervous system, kidney, liver, endocrine; pregnancy, childhood, ageing; coagulation, acid–base.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 1</span></span></a>
    <a class="ev-mod basic" href="#/dersler/farmakoloji"><span class="ev-gorsel"><img src="../img/farmakoloji/10a-ilk-gecis.webp" alt="Liver, stomach and intestine: first-pass effect" loading="lazy"></span><span class="ev-sayi"><b data-sayi="FAR_HAZIR">62</b> lessons</span><h3>Pharmacology</h3><p>Pharmacokinetics and pharmacodynamics; anaesthetics, analgesics, muscle relaxants, cardiovascular drugs, fluids, antimicrobials.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 2</span></span></a>
    <a class="ev-mod basic" href="#/dersler/fizik"><span class="ev-gorsel"><img src="../img/fizik/08b-rotametre.webp" alt="Flowmeter (rotameter)" loading="lazy"></span><span class="ev-sayi"><b data-sayi="FK_HAZIR">38</b> lessons</span><h3>Physics and clinical measurement</h3><p>Gases, vapours, flow and pressure; monitors, vaporisers, ventilators; ultrasound, electrical safety; statistics.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 2</span></span></a>
    <a class="ev-mod basic" href="#/dersler/anatomi"><span class="ev-gorsel"><img src="../img/anatomi/01c-on.webp" alt="Laryngeal cartilages seen from the front" loading="lazy"></span><span class="ev-sayi"><b data-sayi="AN_HAZIR">27</b> lessons</span><h3>Anatomy</h3><p>Airway, thorax and heart; spine and vertebral canal; peripheral, autonomic and cranial nerves; pain pathways.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 1</span></span></a>
  </div>

  <h3 class="ev-grup clin"><span>Paper B</span>Clinical</h3>
  <div class="ev-moduller">
    <a class="ev-mod clin genis" href="#/dersler/klinik"><span class="ev-gorsel"><img src="../img/klinik/02b-video-laringoskoplar.webp" alt="Videolaryngoscopes and their blades" loading="lazy"></span><span class="ev-sayi"><b data-sayi="KL_HAZIR">101</b> lessons</span><h3>Clinical anaesthesiology</h3><p>Preoperative assessment, airway, general and regional anaesthesia, obstetrics, subspecialties, complications.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 3</span></span></a>
    <a class="ev-mod clin" href="#/dersler/yogun"><span class="ev-gorsel"><img src="../img/yogun/01c-acil-basucu.webp" alt="Bedside infusion and dialysis set-up" loading="lazy"></span><span class="ev-sayi"><b data-sayi="YB_HAZIR">14</b> lessons</span><h3>Intensive care</h3><p>Circulatory and respiratory failure, sepsis, fluids and electrolytes, kidney failure, trauma, ethics.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 4</span></span></a>
    <a class="ev-mod clin" href="#/dersler/resus"><span class="ev-gorsel"><img src="../img/resus/02c-defibrilator.webp" alt="Defibrillator and electrode pads" loading="lazy"></span><span class="ev-sayi"><b data-sayi="RS_HAZIR">6</b> lessons</span><h3>Resuscitation and emergency medicine</h3><p>Basic and advanced life support, prehospital care, trauma, transport.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 4</span></span></a>
    <a class="ev-mod clin genis" href="#/dersler/agri"><span class="ev-gorsel"><img src="../img/agri/01h-scs.webp" alt="Spinal cord stimulator leads in the epidural space" loading="lazy"></span><span class="ev-sayi"><b data-sayi="AG_HAZIR">10</b> lessons</span><h3>Pain</h3><p>Pain physiology, acute and chronic pain management, interventional techniques, end-of-life care.</p><span class="where"><span class="tag clin">Paper B</span></span></a>
    <a class="ev-mod clin genis" href="#/dersler/literatur"><span class="ev-gorsel"><img src="../img/literatur/04-pron.webp" alt="Patient lying in the prone position" loading="lazy"></span><span class="ev-sayi"><b data-sayi="LT_HAZIR">10</b> lessons</span><h3>Current literature</h3><p>Open-access European and international guidelines: resuscitation, sepsis, ARDS, bleeding, delirium, PONV, acute pain.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 3–4</span></span></a>
  </div>
</section>

<section class="wrap blk">
  <h2>How a lesson works</h2>
  <ol class="ev-akis">
    <li><b>Short text</b><span>Every definition, number and clinical point of the chapter, never longer than the book.</span></li>
    <li><b>Figures and animation</b><span>A figure in every section; try it yourself with sliders and steps.</span></li>
    <li><b>Part I questions</b><span>MTF questions with five statements, each statement explained.</span></li>
    <li><b>Part II practice</b><span>Points that may come up in the oral exam, and a short summary.</span></li>
  </ol>
</section>

<section class="wrap blk ev-sinav">
  <div>
    <h2>The road to the exam</h2>
    <p class="intro">The EDAIC is a two-part end-of-training examination: Part I is written (2 × 60 MTF) and Part II is oral (4 SOEs). Turkish is one of the exam languages. [[S6 s. 3]]</p>
    <ul class="ev-linkler">
      <li><a href="#/sinav/genel"><b>Exams</b><span>How Part I and Part II are run and marked; mock exams.</span></a></li>
      <li><a href="#/hazirlik/bilgi"><b>Preparation</b><span>Strategy, exam day and tools, following ESAIC's official guide.</span></a></li>
      <li><a href="#/rehber/genel"><b>Book guide</b><span>The recommended book chapter by chapter, with practice questions.</span></a></li>
      <li><a href="#/kaynaklar"><b>Sources</b><span>The ESAIC document or book behind every fact.</span></a></li>
    </ul>
  </div>
  <div class="viz">
    <div class="viz-head"><h3>From medical degree to the EDAIC</h3><button class="btn ghost play" data-yol-play>Pause</button></div>
    <div data-viz="yol"></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Upcoming dates</h2>
  <p class="intro">Dates as stated on the ESAIC pages on 21 November 2026. Check the current page before applying.</p>
  <div class="news">
    <div class="card gold"><span class="when">Registration closes on 21 December 2026</span><h3>Part II 2027 registration is open</h3><p class="small">In-person centres in Turkey: Ankara 19–21 March, Izmir 2–4 July, Istanbul 9–10 October 2027. A limited number of extra places for Turkish will open on 15 December. [[S3]]</p></div>
    <div class="card gold"><span class="when">22 April–4 May 2027</span><h3>HOLA (home mock exam)</h3><p class="small">Individual registration opens on 6 January 2027 and closes on 10 March 2027. Same structure and scoring as Part I. [[S4]]</p></div>
    <div class="card gold"><span class="when">Saturday 11 September 2027</span><h3>Part I 2027</h3><p class="small">The registration period has not yet been announced; in 2026 registration closed on 11 June. [[S2]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <div class="note plain"><b>Independent educational resource.</b> This atlas is not affiliated with ESAIC; it is not organised or endorsed by ESAIC. The exam information is summarised from ESAIC's publicly available documents. For definitive information, ESAIC's current documents always take precedence. No real exam questions are published in the atlas.</div>
</section>`,
};

/* ================= SINAVLAR · GENEL ================= */
SAYFALAR['sinav/genel'] = {
  grup: 'sinav', eyebrow: 'Exams', baslik: 'EDAIC overview',
  lede: 'A two-part exam run by an independent examination board, aiming at a common, high standard of knowledge for anaesthesiologists across Europe. The EDAIC tests knowledge; it does not test skills or attitudes. [[S6 s. 3]] [[S7 s. 3]]',
  html: `
<section class="wrap blk">
  <div class="cols">
    <div class="card"><h3>Who organises it?</h3><p>The exam is organised by ESAIC (European Society of Anaesthesiology and Intensive Care). The EDAIC is endorsed by the European Board of Anaesthesiology (EBA) of the UEMS through CESMA. All questions are written according to the areas in the UEMS European training requirements in anaesthesiology. [[S1]]</p></div>
    <div class="card"><h3>Why sit it?</h3><p>The diploma shows that the candidate has been assessed by an independent examination board as an anaesthesiologist who has completed theoretical training. The guide lists its contribution to training programmes, promotion assessment, assessment of physicians coming from another country, and job applications. In some countries the exam is compulsory or officially recognised. [[S7 s. 3–4]] [[S1]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>The two exams side by side</h2>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th></th><th>Part I</th><th>Part II</th></tr></thead>
    <tbody>
      <tr><th>Format</th><td>Written. Two papers (Paper A and Paper B), each with 60 multiple true/false (MTF) questions. [[S2]] [[S6 s. 3]]</td><td>Oral. Four structured oral examinations (SOEs) in a single day, each 25 minutes, each with two examiners. [[S6 s. 4]]</td></tr>
      <tr><th>Content</th><td>Paper A basic sciences; Paper B clinical anaesthesia and intensive care. [[S6 s. 3]]</td><td>Two basic science SOEs in the morning, two clinical SOEs in the afternoon; same range of topics as Part I. [[S6 s. 7]] [[S7 s. 6]]</td></tr>
      <tr><th>When?</th><td>Once a year in September, simultaneously at many centres. Next: 11 September 2027. [[S2]]</td><td>Between February and December, at different centres and online. [[S3]]</td></tr>
      <tr><th>Who can sit it?</th><td>Medical school graduates, at any stage of training. [[S7 s. 8]] [[S6 s. 3]]</td><td>Candidates who have passed Part I and are either specialists or final-year trainees in a country of the WHO European Region or in Brazil. [[S7 s. 8]]</td></tr>
      <tr><th>Scoring</th><td>Each correct answer +1; wrong or blank 0. 300 points per paper. Each of the two papers must be passed separately. [[S4]] [[S6 s. 7]]</td><td>For each topic, each examiner gives 0, 1 or 2; total 80 points. Candidates must meet all three thresholds. [[S6 s. 8]]</td></tr>
      <tr><th>Language</th><td>11 languages, including Turkish; the English text is also provided alongside the chosen language. [[S2]]</td><td>10 language options, including Turkish (if demand is sufficient; places are limited per language). [[S3]]</td></tr>
      <tr><th>Result</th><td>A candidate report showing performance by paper and subject area. [[S6 s. 7]]</td><td>The same day, after the examiners' call-over; the result is final. [[S3]] [[S10 s. 2]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk">
  <h2>The annual cycle</h2>
  <p class="intro">Registrations and exams over a year. Dates are from the 2026–2027 cycle; click the label above a month to open the details.</p>
  <div class="viz"><div data-viz="takvim"></div></div>
</section>

<section class="wrap blk">
  <h2>For candidates from Turkey</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card gold"><h3>Official recognition and fee</h3><p>Turkey is among the countries where Part I is compulsory or officially recognised. Candidates registered with the national medical register in Turkey pay the reduced Part I fee. Part II is also officially recognised in Turkey, so the Part II fee is reduced as well. These fees are the same for ESAIC members and non-members. [[S1]]</p></div>
    <div class="card gold"><h3>Exam language</h3><p>Part I, Part II and OLA/HOLA can be taken in Turkish. In Part I, the original English text is provided alongside the Turkish text. In Part II, the number of places for each language is limited; additional places for the Turkish-language exam are released in a separate registration phase. [[S2]] [[S3]] [[S4]]</p></div>
    <div class="card gold"><h3>Centres</h3><p>The Part I centre list includes Ankara (computer-based), Istanbul, Izmir and Mersin. The 2027 Part II in-person centres are Ankara, Izmir and Istanbul. In Ankara and Izmir the candidate is at the centre and the examiners connect via Zoom. [[S2]] [[S3]]</p></div>
    <div class="card gold"><h3>Specialist certificate</h3><p>In ESAIC's country list, for Turkey the "Ministry of Health, Specialist Certificate, Anaesthesiology and Reanimation" and the "University Diploma, Faculty of Medicine, Anaesthesiology and Reanimation" are in the column of documents eligible for Part II. Turkey is not counted among the countries where registration must go through a national body; registration is made individually through myESAIC. [[S11]] [[S2]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Fees</h2>
  <p class="intro">The fee table on the ESAIC home page (as of 21 November 2026). Fees may change; payment is made during registration.</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Country group</th><th>Part I</th><th>Part II</th><th>OLA/HOLA</th></tr></thead>
    <tbody>
      <tr><th>Countries where the exam is compulsory or officially recognised¹ (members and non-members)</th><td class="num">180 €</td><td class="num">300 €</td><td class="num">50 €²</td></tr>
      <tr><th>European middle-income countries · ESAIC member³</th><td class="num">290 €</td><td class="num">450 €</td><td class="num">60 €</td></tr>
      <tr><th>European middle-income countries · non-member</th><td class="num">360 €</td><td class="num">510 €</td><td class="num">60 €</td></tr>
      <tr><th>Other countries · ESAIC member³</th><td class="num">380 €</td><td class="num">600 €</td><td class="num">70 €</td></tr>
      <tr><th>Other countries · non-member</th><td class="num">450 €</td><td class="num">660 €</td><td class="num">70 €</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:10px">¹ For Part I: Austria, Belgium, Egypt, Finland, Indonesia, Hungary, Malta, Poland, Portugal, Romania, Switzerland, the Netherlands and Turkey; for Part II: Malta (compulsory) and Turkey (official recognition). The reduction is for candidates registered with the national medical register of that country. ² Countries where OLA is compulsory: Moldova, Slovenia, Belgium (French-speaking). ³ Active, Affiliate, Trainee or Allied membership. [[S1]]</p>
</section>

<section class="wrap blk">
  <h2>Recommended timing, exemptions, diploma</h2>
  <div class="cols cols-3" style="margin-top:14px">
    <div class="card"><h3>When to sit?</h3><p>To improve the chance of success, the Examination Committee recommends registering for Part I after the 3rd year of specialty training and for Part II after the 5th year. [[S7 s. 9]]</p></div>
    <div class="card"><h3>Mutual recognition</h3><p>Holders of the FRCA, FCAI/FCARCSI and the Brazilian TSA are exempt from Part I. EDAIC holders can also obtain exemption from the Primary exams of the Royal College of Anaesthetists and the College of Anaesthetists of Ireland, and from the TSA; ask the relevant institution about additional conditions. [[S7 s. 4]] [[S7 s. 9]]</p></div>
    <div class="card"><h3>Diploma</h3><p>The diploma is digital: a blockchain-verified, lifelong shareable link and a PDF with a QR code. Diplomates use the title DESAIC. [[S1]] [[S7 s. 6]]</p></div>
  </div>
</section>`,
};

/* ================= SINAVLAR · PART I ================= */
SAYFALAR['sinav/part1'] = {
  grup: 'sinav', eyebrow: 'Exams · Part I', baslik: 'Part I · written exam',
  lede: 'Two papers, each with 60 questions. Each question consists of a stem followed by five true/false statements. Each correct answer scores one point; a wrong or blank answer does not lose points. [[S6 s. 6]]',
  html: `
<section class="wrap blk">
  <h2>Exam day</h2>
  <p class="intro">In Europe Paper A is held in the morning and Paper B in the afternoon; in other regions the times are adapted. There is a 90-minute break between the two papers. Candidates have 120 minutes per paper for the paper-based exam and 90 minutes per paper for the computer-based exam. [[S6 s. 3]] [[S6 s. 6]]</p>
  <div class="viz"><div data-viz="gun1"></div></div>
</section>

<section class="wrap blk">
  <h2>Scope of the two papers</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card basic"><span class="tag basic">Paper A</span><h3>Basic sciences</h3><p>All basic sciences relevant to anaesthesia and intensive care: anatomy, pharmacology, physiology and biochemistry, physics and principles of measurement, statistics. [[S6 s. 3–4]]</p><p><a href="#/hazirlik/bilgi">Topic details →</a></p></div>
    <div class="card clin"><span class="tag clin">Paper B</span><h3>Clinical anaesthesia and intensive care</h3><p>Internal medicine and emergency medicine, general anaesthesia, regional anaesthesia, special anaesthesia including pain, and intensive care. [[S6 s. 6]] [[S7 s. 4]]</p><p><a href="#/hazirlik/bilgi">Topic details →</a></p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Question format: multiple true/false (MTF)</h2>
  <p class="intro">The stem may be short ("Opioids:") or it may describe a clinical scenario in a few lines. Each of the five statements is true or false on its own; all five may be true, all five false, or any combination in between. Read each statement together with the stem and judge it independently of the other statements. [[S6 s. 6]] [[S9]]</p>
  <div class="viz"><div data-viz="mtf"></div></div>
</section>

<section class="wrap blk">
  <h2>Scoring and pass mark</h2>
  <div class="cols" style="margin-top:14px;align-items:start">
    <div class="blk-body">
      <ul>
        <li>Each paper is 60 questions × 5 statements = <b>300 points</b>. Each correct answer +1; wrong or blank answer 0. [[S4]] [[S7 s. 5]]</li>
        <li>There is no negative marking, so it is to the candidate's advantage to answer all statements. [[S2]]</li>
        <li>The pass mark varies slightly from year to year. The committee looks at two things: the difficulty of the paper because of new and modified questions, and candidates' performance on reference (discriminator) questions. A candidate is not meant to fail because they are compared with others in a strong year. [[S7 s. 5]] [[S8]]</li>
        <li>The pass mark is assessed separately for each paper and <b>both papers</b> must be passed. [[S6 s. 7]]</li>
        <li>Every candidate, pass or fail, receives a candidate report showing performance by paper and subject area; this report guides the candidate who will sit again. [[S6 s. 7]]</li>
        <li>In countries where Part I is compulsory or counted as equivalent to a national exam, candidates who fail can inspect the question booklet and answer sheet under supervision. [[S7 s. 5]]</li>
      </ul>
    </div>
    <div class="viz"><div data-viz="esik"></div></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Exam hall rules (paper-based Part I)</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card"><h3>Entry and time</h3><ul>
      <li>Be ready 30 minutes before each paper with ID or passport and the invitation letter. A latecomer is not admitted to that paper, which means failing Part I. [[S8]]</li>
      <li>Each paper must be finished in 120 minutes. Candidates with dyslexia or post-traumatic stress disorder are given an extra 15 minutes per paper, provided they send a diagnosis letter no later than 1 month after registration closes. [[S8]] [[S2]]</li>
      <li>Leaving the hall before time is up is only possible with the invigilator's approval. [[S8]]</li>
    </ul></div>
    <div class="card"><h3>Materials and conduct</h3><ul>
      <li>Phones, smartwatches, tablets, cameras, USB sticks and any device that can connect to the internet are not allowed in the hall; belongings are left at the back of the hall. [[S8]]</li>
      <li>Only the pencil (HB) supplied by ESAIC is used; mistakes are erased with an eraser, and ballpoint pens are not used. Notes are taken only in the question booklet. [[S8]] [[S9]]</li>
      <li>Only the answer sheet is marked; marks in the booklet are disregarded. [[S9]]</li>
      <li>Communication between candidates is forbidden; ESAIC runs a similarity analysis between candidates' results. Copying the questions in any way results in disqualification and a 2-year exam ban. [[S8]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Languages, centres, registration</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card"><h3>Languages and centres</h3><p>English, German, French, Spanish, Italian, Russian, Polish, Hungarian, Portuguese, Turkish and Romanian. The original English text is also provided alongside the chosen language. [[S2]]</p><p>Some centres, including Ankara, run the exam on computer; the candidate must still go to an accredited centre. Part I cannot be taken from home or elsewhere. [[S2]]</p></div>
    <div class="card"><h3>Registration</h3><ul>
      <li>Registration is made through a myESAIC account. In 2026 the last day was 11 June; the 2027 registration period has not yet been announced. [[S2]]</li>
      <li>A copy of the medical diploma in the original language is uploaded; if the name has changed, so is the official document for it. An application without documents is cancelled automatically. [[S2]]</li>
      <li>Centre capacity is limited; there is no waiting list for a full centre. [[S2]]</li>
      <li>If you intend to sit Part II later, check that your specialist certificate is eligible for Part II before registering for Part I. [[S2]] [[S11]]</li>
    </ul></div>
  </div>
</section>`,
};

/* ================= SINAVLAR · PART II ================= */
SAYFALAR['sinav/part2'] = {
  grup: 'sinav', eyebrow: 'Exams · Part II', baslik: 'Part II · oral exam',
  lede: 'Four structured oral examinations (SOEs) take place in one day. Two cover the basic sciences in the morning and two cover clinical topics in the afternoon. Each SOE lasts 25 minutes and you face two examiners; at the end of the day the marks given by the eight examiners are added up. [[S6 s. 4]] [[S6 s. 7–8]]',
  html: `
<section class="wrap blk">
  <h2>Who can sit it?</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card"><h3>Conditions</h3><p>Candidates must have passed Part I <b>and</b> meet one of the following conditions: [[S7 s. 8]]</p><ul>
      <li>a specialist certificate that gives full and unrestricted authorisation to practise anaesthesiology in the country where it was issued, or</li>
      <li>being in the final year of anaesthesiology training in a member country of the WHO European Region (including Turkey) or in Brazil.</li>
    </ul><p class="small muted">Holders of the FRCA, FCAI/FCARCSI and TSA are exempt from Part I. [[S7 s. 9]]</p></div>
    <div class="card"><h3>Final-year trainees</h3><p>A completed ESAIC Trainee Letter is uploaded at registration. For the 2027 exams, the final year of training must have started on or before 1 January 2027. [[S3]] [[S7 s. 8]]</p><p>The diploma is awarded once a copy of your specialist certificate reaches ESAIC; send the certificate as soon as you receive it. [[S7 s. 8]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>The flow of the day and the four SOEs</h2>
  <p class="intro">Before each SOE there are 10 minutes of preparation: an opening scenario or question is given and the SOE begins with it. Click an SOE to open its details. The times are given in the provisional programme that ESAIC sends about 3 weeks beforehand. [[S6 s. 8]] [[S6 s. 12]]</p>
  <div class="viz"><div data-viz="gun2"></div></div>
</section>

<section class="wrap blk">
  <h2>How does an SOE proceed?</h2>
  <p class="intro">10 minutes in the preparation room; then 25 minutes facing two examiners. While one examiner asks, the other takes notes; at 12.5 minutes a bell rings and the roles change. In each SOE there are five guided questions that the examiners must finish in 25 minutes, and all five carry the same marks. [[S6 s. 8]]</p>
  <div class="viz"><div data-viz="soe"></div></div>
  <div class="cols cols-3" style="margin-top:14px">
    <div class="card"><h3>Examiners</h3><p>Each SOE has a pair of examiners; usually one is from the host country and the other from outside it. As far as possible the candidate is not assigned to an examiner who knows them. [[S7 s. 5–6]]</p></div>
    <div class="card"><h3>Language</h3><p>It is recognised that examiners and candidates sometimes do not use their mother tongue, and an allowance is made for language difficulty. [[S6 s. 8]]</p></div>
    <div class="card"><h3>Images</h3><p>Radiographs, CT, MRI and ultrasound images are used in the clinical orals. [[S7 s. 6]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Scoring</h2>
  <p class="intro">For each of the day's 20 topics (4 SOEs × 5 questions), each examiner gives 0, 1 or 2; the marks of the eight examiners are added. To pass, all three conditions are needed: at least 25/40 in the morning (SOE 1 + 2), at least 25/40 in the afternoon (SOE 3 + 4) and at least 60/80 in total. [[S6 s. 8]] Click the scores to change them or choose one of the preset scenarios.</p>
  <div class="viz"><div data-viz="puan"></div></div>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th>Mark</th><th>What the examiner sees [[S6 s. 8]]</th></tr></thead>
    <tbody>
      <tr><th><span class="tag ok">2 · pass</span></th><td>Fluent; can apply knowledge; confident in basic topics; comprehensive and at appropriate depth; can correct their own mistakes.</td></tr>
      <tr><th><span class="tag warn">1 · borderline</span></th><td>Factual knowledge only (rote learning without explanation); poor or incomplete understanding; superficial, especially in basic topics; disorganised, unstructured; illogical but no dangerous clinical decision.</td></tr>
      <tr><th><span class="tag crit">0 · fail</span></th><td>Does not answer the question asked despite prompting, or is silent; has seriously failed to grasp the topic; offers several answers for the examiner to choose from; dangerous clinical approach.</td></tr>
    </tbody>
  </table></div>
  <div class="note" style="margin-top:14px">Examiners do not know the candidate's marks in the other SOEs until the meeting at the end of the day. For this reason the aim should be a broad and consistent level of knowledge rather than specialising in narrow areas. [[S6 s. 8]] [[S7 s. 6]]</div>
</section>

<section class="wrap blk">
  <h2>In person and online</h2>
  <p class="intro">In 2027 there are 6 online sessions and 12 in-person centres. The Examination Committee aims at a gradual move from the online exam to the supervised in-person exam. In Ankara, Izmir, London and Cairo the candidate is at the centre and the examiners connect via Zoom. For candidates who need a visa, a non-Schengen or online exam is recommended. [[S3]]</p>
  <div class="cols">
    <div class="card"><h3>In both formats</h3><ul>
      <li>The exam is individual: talking is forbidden during preparation and between preparation and the exam. No external resources may be used, including paper or digital notes and artificial intelligence. [[S10 s. 2–3]]</li>
      <li>The exam is anonymous: identify yourself only with your candidate number; do not give your name or hospital. [[S10 s. 2]]</li>
      <li>Your face must be visible at all times from the chin to the hairline. [[S10 s. 2]]</li>
      <li>Candidates with a speech disorder are given an extra 3 minutes per SOE if the diagnosis letter is sent no later than 1 month after registration closes. [[S10 s. 2]]</li>
    </ul></div>
    <div class="card"><h3>Differences</h3><ul>
      <li><b>In person:</b> be in the waiting room at least 15 minutes before each SOE. Do not take any devices, including watches, into either the preparation room or the exam room. The pen is provided by the staff; questions and notes are left on the exam desk. [[S10 s. 2]]</li>
      <li><b>Online:</b> be at the computer at least 30 minutes before each SOE (for security checks). Be alone in the room; notes are torn up and discarded after each session. The hardware list is in the <a href="#/hazirlik/gun">Exam day</a> tab. [[S10 s. 3]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk">
  <h2>2027 calendar and registration</h2>
  <div class="cols" style="margin-top:14px;align-items:start">
    <div>
      <div class="tbl-wrap"><table class="tbl">
        <thead><tr><th>Registration phase (CET)</th><th>For whom</th></tr></thead>
        <tbody>
          <tr><td class="num">17 Nov 2026, 13:30</td><td>All centres for those working in Europe; Cairo for those working in Egypt; Porto and the 20–22 August online session for those working in Brazil</td></tr>
          <tr><td class="num">2 Dec 2026, 13:30</td><td>Remaining places for all candidates</td></tr>
          <tr><td class="num">15 Dec 2026, 13:30</td><td>A limited number of extra places for English, Portuguese and Turkish</td></tr>
          <tr><td class="num">21 Dec 2026, 23:59</td><td><b>Registration closes</b>; no registration is possible afterwards</td></tr>
        </tbody>
      </table></div>
      <p class="small muted" style="margin-top:10px">At registration, upload a copy of the specialist certificate in the original language (the Trainee Letter for final-year trainees) and a clear, unaltered photograph showing head and shoulders, taken within the last 6 months. To benefit from the 2027 member fee, membership must be obtained before registering. [[S3]]</p>
    </div>
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>In-person centre</th><th>Date (2027)</th></tr></thead>
      <tbody>
        <tr><td>Ankara*</td><td class="num">19–21 Mar</td></tr>
        <tr><td>Gottingen</td><td class="num">9–10 Apr</td></tr>
        <tr><td>Porto</td><td class="num">16–17 Apr</td></tr>
        <tr><td>Uppsala</td><td class="num">11–12 May</td></tr>
        <tr><td>Warsaw</td><td class="num">12–13 Jun</td></tr>
        <tr><td>Frankfurt</td><td class="num">19–20 Jun</td></tr>
        <tr><td>Izmir*</td><td class="num">2–4 Jul</td></tr>
        <tr><td>London*</td><td class="num">17–19 Sep</td></tr>
        <tr><td>Erlangen</td><td class="num">1–2 Oct</td></tr>
        <tr><td>Istanbul</td><td class="num">9–10 Oct</td></tr>
        <tr><td>Madrid</td><td class="num">13–14 Nov</td></tr>
        <tr><td>Cairo*</td><td class="num">26–28 Nov</td></tr>
        <tr><td colspan="2" class="small muted">Online: 19–21 Feb (French/English), 5–7 Mar (Romanian/English), 20–22 Aug (Brazil time; Portuguese/English), 4–5 Sep (English), 30–31 Oct (Italian/English), 10–12 Dec (German/English). * Candidate at the centre, examiners via Zoom. [[S3]]</td></tr>
      </tbody>
    </table></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Result and re-sitting</h2>
  <div class="blk-body"><ul>
    <li>The result is given on the same day, after the examiners' call-over. The decision of the examiner panel and every mark are final; examiners cannot discuss the result with the candidate. [[S3]] [[S10 s. 2]]</li>
    <li>The EDAIC is a pass/fail exam; no other grade is awarded. A performance report showing the morning, afternoon and total marks is sent later. [[S6 s. 12]]</li>
    <li>A candidate who fails does not repeat Part I; the Part I pass remains valid. Part II can be sat until passed, with no time limit between attempts. [[S6 s. 13]]</li>
    <li>ESAIC's official Part II sample questions are on the preparation page in English, French, Italian, German and Spanish. [[S13]]</li>
  </ul></div>
</section>`,
};

/* ================= SINAVLAR · OLA/HOLA ================= */
SAYFALAR['sinav/ola'] = {
  grup: 'sinav', eyebrow: 'Exams · mock', baslik: 'Mock exams · OLA and HOLA',
  lede: 'The On-Line Assessment (OLA) is a computer-based assessment held every April, using the same structure and scoring as Part I. The Home On-Line Assessment (HOLA) is the version taken from home. [[S4]]',
  html: `
<section class="wrap blk">
  <div class="cols">
    <div class="card"><h3>What is it for?</h3><ul>
      <li>A mock exam for Part I preparation; because it is held in April, it is an ideal rehearsal before the autumn Part I. [[S4]]</li>
      <li>Assessing trainees' knowledge at department level and guiding training. [[S4]]</li>
      <li>Tracking your own progress from year to year or comparing with peers. [[S4]]</li>
      <li>As the official exam in Moldova, Slovenia and French-speaking Belgium. [[S4]] [[S1]]</li>
    </ul></div>
    <div class="card"><h3>Structure and report</h3><ul>
      <li>Two sets, each with 60 questions and 5 true/false statements per question: the first set is Paper A (basic science), the second is Paper B (clinical). Each set has at most 300 points; correct +1, blank or wrong 0. [[S4]]</li>
      <li>The report gives performance by sections A and B and by subject area, together with national and overall averages of candidates at the same stage of training; previous years' Part I pass marks are also reported for comparison. [[S4]]</li>
      <li>ESAIC does not set a pass mark for OLA/HOLA. [[S4]]</li>
      <li>HOLA has a participant pool of about 2000 people and no capacity limit. [[S4]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk">
  <h2>2027 dates and registration</h2>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <tbody>
      <tr><th>OLA</th><td>Friday 16 April 2027. Only for candidates in Moldova, Slovenia and French-speaking Belgium; candidates from other countries choose HOLA. [[S4]]</td></tr>
      <tr><th>HOLA</th><td>22 April–4 May 2027, from home. [[S4]]</td></tr>
      <tr><th>Group registration</th><td>Training directors can register their trainees as a group. Group registration closes on 5 February 2027, 13:30 CET. Trainees registered as a group should not also register individually. [[S4]]</td></tr>
      <tr><th>Individual registration</th><td>Through myESAIC; opens on 6 January 2027, 13:30 CET, closes on 10 March 2027. [[S4]]</td></tr>
      <tr><th>Languages</th><td>English, French, German, Italian, Polish, Portuguese, Romanian, Russian, Spanish and Turkish. [[S4]]</td></tr>
      <tr><th>Cancellation</th><td>OLA/HOLA registrations are not refunded. The centre or language can be changed only before registration closes; the centre can be changed once. [[S4]]</td></tr>
    </tbody>
  </table></div>
  <div class="note" style="margin-top:14px">Preparation for OLA is the same as for Part I: ESAIC advises candidates to read the "How to prepare for the EDAIC" guide, the sample Part I questions and the recommended reading list. The 2022 guide also describes an In-Training Assessment (ITA) held at Part I centres for a low fee; reaching the pass mark in the ITA does not count as passing Part I. [[S4]] [[S6 s. 4]] <a href="#/hazirlik/part1">Part I strategy →</a></div>
</section>`,
};

/* ================= HAZIRLIK · BEKLENEN BİLGİ ================= */
const HAZIRLIK_LEDE = 'This section is based on ESAIC\'s "How to prepare for the EDAIC" guide (2022, English, 13 pages; linked on the ESAIC preparation page as the "EDAIC Preparation Guide"). The recommendations in the guide are summarised in Turkish and, where necessary, supplemented with current ESAIC documents. [[S6]] <a href="https://esaic.org/wp-content/uploads/2023/11/how-to-prepare-for-the-edaic-2022english.pdf" target="_blank" rel="noopener">The original guide (PDF)</a>';

SAYFALAR['hazirlik/bilgi'] = {
  grup: 'hazirlik', eyebrow: 'Preparation · following the official guide', baslik: 'How to prepare for the exam', lede: HAZIRLIK_LEDE,
  html: `
<section class="wrap blk">
  <h2>Expected knowledge</h2>
  <p class="intro">The guide groups the knowledge the exam tests under six headings: basic sciences, clinical anaesthesiology (including obstetrics), resuscitation and emergency medicine, intensive care, chronic pain and current literature. Click an area to open its details and where it is tested in Part I and Part II. [[S6 s. 4–5]]</p>
  <div class="viz"><div data-viz="alanlar"></div></div>
</section>

<section class="wrap blk">
  <div class="cols">
    <div class="note"><b>This list is not a syllabus.</b> The guide specifically stresses that the list is not the exam syllabus or a complete list of the topics in the exam; it is prepared to guide the candidate. The EDAIC aims to cover the curriculum of the European Board of Anaesthesiology's specialist training programme. [[S6 s. 5]] [[S7 s. 9]]</div>
    <div class="note"><b>Current literature.</b> Candidates are expected to know the important topics in the anaesthesia, pain and intensive care literature. Although national differences are accepted, topics of international importance (for example new agents) must be known even if they are not used in every country. [[S6 s. 5]] [[S7 s. 9]]</div>
  </div>
</section>`,
};

SAYFALAR['hazirlik/part1'] = {
  grup: 'hazirlik', eyebrow: 'Preparation · following the official guide', baslik: 'How to prepare for the exam', lede: HAZIRLIK_LEDE,
  html: `
<section class="wrap blk">
  <h2>Part I strategy</h2>
  <p class="intro">The guide's recommendation: every candidate should decide their own strategy for the Part I questions before the exam. The guide describes two possible strategies; both are illustrated below on a 60-question paper. [[S6 s. 6]]</p>
  <div class="viz"><div data-viz="strateji"></div></div>
</section>

<section class="wrap blk">
  <h2>At each question</h2>
  <div class="cols cols-3" style="margin-top:14px">
    <div class="card"><h3>Read the stem with every statement</h3><p>Read each statement together with the stem. Each statement is answered independently of the other statements under the same stem. [[S6 s. 6]]</p></div>
    <div class="card"><h3>Answer them all</h3><p>A wrong or blank answer does not lose points. It is to the candidate's advantage to answer all statements. [[S2]] [[S6 s. 6]]</p></div>
    <div class="card"><h3>Plan the transfer</h3><p>In the paper-based exam, if answers are first marked in the booklet and then transferred to the machine-readable answer sheet, this takes about 30 minutes. Filling in the form according to the instructions is the candidate's responsibility; only the pencil provided is used. [[S6 s. 6]] [[S9]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Practice and feedback</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card"><h3>Rehearse with HOLA</h3><p>OLA/HOLA uses the same structure and scoring as Part I and is held in April. The subject area report shows which areas you need to study before the autumn exam. The Examination Committee also regards OLA as an ideal preparation tool for Part I. [[S4]] [[S7 s. 9]]</p></div>
    <div class="card"><h3>Candidate report</h3><p>After Part I every candidate receives a candidate report by paper and subject area. For a candidate who has failed, this is the most valuable information before sitting again. [[S6 s. 7]]</p></div>
  </div>
</section>`,
};

SAYFALAR['hazirlik/part2'] = {
  grup: 'hazirlik', eyebrow: 'Preparation · following the official guide', baslik: 'How to prepare for the exam', lede: HAZIRLIK_LEDE,
  html: `
<section class="wrap blk">
  <h2>What do examiners look for?</h2>
  <p class="intro">The expected level is that of a specialist anaesthesiologist who has completed training. Examiners look both at the candidate's approach based on experience and understanding, and at factual knowledge. The basic science SOEs test whether the application of basic science to anaesthesia and intensive care practice is understood. [[S6 s. 8–9]]</p>
  <h3 style="margin:18px 0 10px">Why candidates fail, according to the guide [[S6 s. 9]]</h3>
  <div class="cols cols-3">
    <div class="card"><span class="tag crit">1</span><p>Repeating facts without understanding them in depth.</p></div>
    <div class="card"><span class="tag crit">2</span><p>Being unable to apply knowledge and basic science to the clinical situation.</p></div>
    <div class="card"><span class="tag crit">3</span><p>Being unable to organise and express their thoughts clearly.</p></div>
    <div class="card"><span class="tag crit">4</span><p>Unsound reasoning or indecision in decision-making and problem-solving.</p></div>
    <div class="card"><span class="tag crit">5</span><p>Lack of knowledge or inability to recall knowledge.</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>How to study, area by area</h2>
  <p class="intro">Which book, and how much detail? The guide recommends starting with the standard anaesthesia textbook used in your country. You should also know the current topics covered in national and international journals. ESAIC also provides a recommended reading list. [[S6 s. 9]] Highlights by area:</p>
  <details class="acc"><summary>Physiology</summary><div class="acc-b">Cardiovascular and respiratory physiology are tested in detail. Candidates should also understand how neurophysiology and renal and hepatic physiology apply to anaesthesia and intensive care. Other relevant areas of physiology may be tested as needed. [[S6 s. 9]]</div></details>
  <details class="acc"><summary>Pharmacology</summary><div class="acc-b">The principles of pharmacokinetics and pharmacodynamics are tested in detail. The pharmacology and toxicology of drugs used in anaesthesia and of many drugs commonly used in intensive care should be well known. An anaesthetist who reads journals must also understand research protocols and the meaning of the statistical methods used, in order to judge the value of papers. [[S6 s. 9]]</div></details>
  <details class="acc"><summary>Applied anatomy</summary><div class="acc-b">Basic anatomy of the sites where needles, cannulae, endotracheal and endobronchial tubes are placed; applied anatomy of the heart and lung. [[S6 s. 9]]</div></details>
  <details class="acc"><summary>Physics and clinical measurement</summary><div class="acc-b">The anaesthetist measures many parameters and acts on what they see; so they must know the working principles, limitations, accuracy and sources of error of monitors. The basic physics of gases and vapours and electrical safety; the working principles, safety features and causes of failure of anaesthesia machines and ventilators are basic knowledge. [[S6 s. 9]]</div></details>
  <details class="acc"><summary>Clinical anaesthesia and intensive care</summary><div class="acc-b">The candidate has finished training or is in the final year; they should have experience in every type of anaesthesia and intensive care. Candidates are asked about the principles and practice of paediatric anaesthesia, neuroanaesthesia, cardiac anaesthesia and obstetric anaesthesia, but wide experience in these areas is not expected. [[S6 s. 9]]</div></details>
  <details class="acc"><summary>Emergency medicine</summary><div class="acc-b">All types of cardiopulmonary resuscitation in every age group and the basic/advanced life support algorithms; prehospital care, initial care of medical and surgical emergencies including trauma, intra-hospital and inter-hospital transport. A common reason for failing is approaching the critical situation asked about in a haphazard way and not following ALS protocols: assessment should be based on ABCDE, and after CPR starts on the 4Hs and 4Ts; ERC guidelines should be followed where appropriate. [[S6 s. 10]]</div></details>
  <details class="acc"><summary>Pain</summary><div class="acc-b">Pain physiology, the difference between acute and chronic pain, pharmacological treatment, other treatment methods, psychological management of the patient in pain, multidisciplinary care, and pain and symptom control in the terminal stage. [[S6 s. 10]]</div></details>
</section>

<section class="wrap blk">
  <h2>Exam technique</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card"><h3>What you do not say is considered not done</h3><p>The examiner has not seen how you manage a problem; they base their judgement only on your performance in the oral. They cannot assume that you did a procedure or checked a monitor: you must say so. In every theoretical question show a logical structure. [[S6 s. 10]]</p></div>
    <div class="card"><h3>A dialogue, not an interrogation</h3><p>The examiner's aim is not just to find what you do not know, but to enter into a dialogue with you on the subject. Discuss the topic with knowledge; if a topic is completely outside your experience, do not hesitate to say so. Most questions do not have a single correct answer; a view based on evidence and with its reasoning shown is accepted. [[S6 s. 11]]</p></div>
    <div class="card"><h3>Stick to the path you know</h3><p>Candidates are assumed to be trained in standard, common techniques. Rather than straying into methods you think the examiner wants but do not know, rely on the methods that are usual in your own institution and that you know well. The examiner may question your answer to see whether you are sure. [[S6 s. 11]]</p></div>
    <div class="card"><h3>Spread your time over the five questions</h3><p>The five questions of each SOE are of equal value. If you have convinced the examiner on a topic, there is no benefit in spending too much time on it. The examiner may suddenly cut off a topic and move to another; this does not mean they are unhappy with your answer. [[S6 s. 8]] [[S6 s. 10]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Structuring the clinical scenario</h2>
  <p class="intro">The guide's example is a clinical scenario given 10 minutes beforehand and the structure for handling it. A candidate who gives a logical, well-structured answer that explains its reasoning will see that the examiner speaks little and does not have to keep interrupting. Practising presentation is essential; work with your trainers and friends. If you are not taking the exam in your mother tongue, this is even more important. [[S6 s. 10]]</p>
  <div class="viz"><div data-viz="senaryo"></div></div>
</section>

<section class="wrap blk">
  <h2>Reading images</h2>
  <p class="intro">Candidates are expected to read images with a systematic and logical approach and to be able to explain their system to the examiner; any type of medical image may come up. The guide suggests a six-step system for the chest X-ray. The radiograph below is a schematic drawn for this atlas, not a real radiograph. [[S6 s. 11]]</p>
  <div class="viz"><div data-viz="grafi"></div></div>
</section>

<section class="wrap blk">
  <h2>Drawing diagrams and graphs</h2>
  <p class="intro">Diagrams and graphs may be shown by the examiner, drawn by the candidate or included in the opening scenario. In the in-person exam, paper and pen are always provided. The guide's example: for the basic science SOE question "Discuss the factors affecting oxygen transport in the blood", starting with oxyhaemoglobin dissociation curves with the values marked makes a good impression and helps you settle into a structured answer. In pharmacology too, explaining pharmacodynamic and pharmacokinetic principles with a graph is a clear advantage. [[S6 s. 11]]</p>
  <div class="viz"><div data-viz="ohdc"></div></div>
</section>`,
};

SAYFALAR['hazirlik/gun'] = {
  grup: 'hazirlik', eyebrow: 'Preparation · following the official guide', baslik: 'How to prepare for the exam', lede: HAZIRLIK_LEDE,
  html: `
<section class="wrap blk">
  <h2>Part II exam day</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card"><h3>Before you arrive</h3><ul>
      <li>The provisional programme showing the time of each SOE arrives about 3 weeks before the exam; the current version is posted in the waiting area and may change during the day. [[S6 s. 12]]</li>
      <li>Arrive on time: a candidate who arrives after the exam has started is not guaranteed admission. Allow for disruptions such as traffic and strikes, and for local time. [[S6 s. 11]]</li>
      <li>Bring the invitation letter and valid ID (preferably a passport); a candidate whose identity cannot be verified is not admitted to the exam. [[S6 s. 11]]</li>
    </ul></div>
    <div class="card"><h3>During the day</h3><ul>
      <li>Between SOEs you may leave the waiting area, but you must return at least 15 minutes (30 minutes online) before the next SOE. If you are not there when your group is given the scenario, you may have to start unprepared. [[S6 s. 12]]</li>
      <li>About 15 minutes before each SOE, you are given a sheet with a short clinical situation written in the language you chose. Your candidate number and table letter (e.g. "12 B") are written in the top right corner. You take your notes on this sheet; but only your oral answer is marked. [[S6 s. 12]]</li>
      <li>You enter the preparation room with empty hands and pockets; you cannot use your own pen and paper. No communication device can be present, including a smartwatch, even if switched off. [[S6 s. 12]] [[S10 s. 2]]</li>
      <li>Throughout the day you are referred to by your candidate number. Coffee, tea, soft drinks and a light lunch are free. [[S6 s. 12]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Online Part II: room and equipment</h2>
  <p class="intro">Conditions from the 2027 candidate agreement. Tick the ones you have ready; the ticks are stored only in this browser. For details, also follow the online exam rules sent by the ESAIC Office. [[S10 s. 3–5]] [[S6 s. 12]]</p>
  <div class="viz"><div data-viz="ekipman"></div></div>
</section>

<section class="wrap blk">
  <h2>Part I exam day</h2>
  <div class="blk-body"><ul>
    <li>Be in front of the hall 30 minutes before each paper with ID or passport and the invitation letter; a latecomer is not admitted to that paper and fails Part I. [[S8]]</li>
    <li>Belongings are left at the back of the hall and collected at the end of each paper. Books, paper and electronic devices cannot enter the hall; only the pencil provided by ESAIC is used. [[S8]]</li>
    <li>Your candidate number is pre-printed on the answer sheet; check that it is correct. Do not fold or crumple the form. [[S9]]</li>
  </ul></div>
  <p style="margin-top:14px"><a href="#/sinav/part1">All Part I exam hall rules →</a></p>
</section>`,
};

SAYFALAR['hazirlik/araclar'] = {
  grup: 'hazirlik', eyebrow: 'Preparation · following the official guide', baslik: 'How to prepare for the exam', lede: HAZIRLIK_LEDE,
  html: `
<section class="wrap blk">
  <h2>ESAIC's official preparation tools</h2>
  <p class="intro">The tools listed on ESAIC's preparation page. The guide's recommendation is clear: the best preparation is comprehensive practical anaesthesia experience supported by wide reading; present and discuss cases as much as possible with your trainers, colleagues and mentors. Other MCQ- or SOE-based preparation courses may also be suitable. [[S5]] [[S6 s. 13]]</p>
  <div class="cols cols-3">
    <div class="card"><span class="tag basic">Part I</span><h3>EDAIC Trainer</h3><p>A mobile app that is an initiative of the Trainees Committee. Validated questions in the same format and on the same topics as Part I, with the correct answers and explanations. [[S5]]</p></div>
    <div class="card"><span class="tag basic">Part I</span><h3>OLA / HOLA</h3><p>The April mock exam; it shows which topics you need to study more. <a href="#/sinav/ola">Details →</a> [[S5]] [[S4]]</p></div>
    <div class="card"><span class="tag gold">Part I · II</span><h3>BCSAC</h3><p>Basic and Clinical Sciences Anaesthetic Course: a preparation course to improve understanding and knowledge across different areas of the basic and clinical sciences. [[S5]]</p></div>
    <div class="card"><span class="tag clin">Part II</span><h3>VIVAC</h3><p>Viva Course: introduces the candidate to the Part II exam format and technique; includes explanatory lectures and a Part II mock exam workshop. [[S5]]</p></div>
    <div class="card"><span class="tag gold">Part I · II</span><h3>ESAIC Academy</h3><p>E-learning content related to exam preparation; some modules are open only to ESAIC members. [[S5]]</p></div>
    <div class="card"><span class="tag gold">Part I · II</span><h3>Sample questions</h3><p>Part I samples in English, French, Italian, German, Spanish and <b>Turkish</b>; Part II samples in English, French, Italian, German and Spanish. ESAIC does not answer questions about the scientific content of these questions. <a href="https://esaic.org/professional-growth/edaic/how-to-prepare-for-the-exam/" target="_blank" rel="noopener">Download page →</a> [[S13]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Recommended reading list</h2>
  <p class="intro">ESAIC's list states that the list is only one part of preparation: candidates should also know current guidelines and recommendations; society membership provides access to the relevant journals; experience gained during training is indispensable. The list has books in English, French, German, Portuguese and Spanish; none are in Turkish. Some of the English-language books: [[S12]]</p>
  <div class="cols" style="align-items:start">
    <div class="card"><h3>Physiology and anatomy</h3><ul class="small">
      <li>West's Respiratory Physiology: The Essentials, 11th ed. (West, Luks; 2020)</li>
      <li>Principles of Physiology for the Anaesthetist, 4th ed. (Power, Kam; 2020)</li>
      <li>Ganong's Review of Medical Physiology, 26th ed. (2019)</li>
      <li>Physics, Pharmacology and Physiology for Anaesthetists (Cross, Plunkett; 2014)</li>
      <li>Clinical Anesthesia Fundamentals (Cullen; 2022)</li>
      <li>Anatomy for Anaesthetists, 9th ed. (Ellis, Lawson; 2013)</li>
    </ul></div>
    <div class="card"><h3>Pharmacology, physics and measurement</h3><ul class="small">
      <li>Pharmacology for Anaesthesia and Intensive Care (Peck, Harris; 2021)</li>
      <li>Drugs in Anaesthesia and Intensive Care, 5th ed. (Scarth, Smith; 2016)</li>
      <li>Maths, Physics and Clinical Measurement for Anaesthesia and Intensive Care (Ebrahim; 2019)</li>
      <li>Physics in Anaesthesia, 2nd ed. (Middleton, Phillips, Stacey; 2021)</li>
      <li>The Physics, Clinical Measurement and Equipment of Anaesthetic Practice (Magee, Tooley; 2011)</li>
    </ul></div>
    <div class="card"><h3>Anaesthesia and intensive care</h3><ul class="small">
      <li>Smith and Aitkenhead's Textbook of Anaesthesia, 7th ed. (2019)</li>
      <li>Morgan and Mikhail's Clinical Anesthesiology, 7th ed. (2022)</li>
      <li>Miller's Anesthesia, 9th ed. (2019)</li>
      <li>Oxford Textbook of Anaesthesia (2017)</li>
      <li>Oh's Intensive Care Manual, 8th ed. (2018)</li>
      <li>Textbook of Critical Care, 8th ed. (Vincent, Abraham; 2022)</li>
    </ul></div>
    <div class="card"><h3>Exam-oriented</h3><ul class="small">
      <li>How to pass the EDAIC (Varvinskiy, Zerafa, Hill; Oxford University Press 2023)</li>
      <li>1,000 Practice MTF MCQs for the Primary and Final FRCA (Ebrahim et al.; 2019)</li>
      <li>MCQs in Regional Anaesthesia and Pain Therapy (Sehmbi; 2017)</li>
      <li>Web: frca.co.uk, dr-podcast.co.uk, bjaed.org</li>
    </ul></div>
  </div>
  <p style="margin-top:12px"><a href="https://esaic.org/wp-content/uploads/2025/10/Recommended-Reading-List-for-EDAIC.pdf" target="_blank" rel="noopener">The full list (PDF) →</a></p>
</section>

<section class="wrap blk">
  <div class="note warn"><b>Exam questions are confidential.</b> The questions are the property of ESAIC. In Part I, copying the questions in any way results in disqualification and a 2-year ban. Part II candidates undertake not to disclose the questions and to destroy their preparation notes immediately after the exam. Do not rely on circulating "recalled questions"; this atlas does not publish real exam questions either. [[S8]] [[S10 s. 1]]</div>
</section>`,
};

SAYFALAR['hazirlik/liste'] = {
  grup: 'hazirlik', eyebrow: 'Preparation · following the official guide', baslik: 'How to prepare for the exam', lede: HAZIRLIK_LEDE,
  html: `
<section class="wrap blk">
  <h2>My checklist</h2>
  <p class="intro">Steps drawn from the guide and current ESAIC documents. Tick the ones you have completed; the ticks are stored only in this browser.</p>
  <div class="viz"><div data-viz="liste"></div></div>
</section>`,
};

/* ================= DERSLER ================= */
SAYFALAR['dersler'] = {
  grup: 'dersler', eyebrow: 'Lessons', baslik: 'Lesson chapters',
  lede: 'The exam topics are taught following the chapters of the source textbooks in order, each lesson with its own figures and animations. <span data-sayi="toplam">365</span> lessons in nine modules.',
  html: `
<section class="wrap blk">
  <div class="modul">
    <a class="card" href="#/dersler/fizyoloji"><span class="no">01 · Live · chapter by chapter</span><h3>Physiology</h3><p class="small muted">Respiratory, cardiovascular, renal, hepatic and endocrine physiology, and neurophysiology; pregnancy, childhood, ageing; coagulation, acid–base; physiological measurement.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 1</span></span></a>
    <a class="card" href="#/dersler/farmakoloji"><span class="no">02 · Live · lesson by lesson</span><h3>Pharmacology</h3><p class="small muted">Pharmacokinetics, pharmacodynamics, receptors; anaesthetics, analgesics, muscle relaxants and cardiovascular drugs; fluids, antimicrobials, coagulation, hormones.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 2</span></span></a>
    <a class="card" href="#/dersler/fizik"><span class="no">03 · Live · lesson by lesson</span><h3>Physics and clinical measurement</h3><p class="small muted">Gases, vapours, flow and pressure; monitors, vaporiser and ventilator; optics, ultrasound, electrical safety; basic mathematics and statistics.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 2</span></span></a>
    <a class="card" href="#/dersler/anatomi"><span class="no">04 · Live · lesson by lesson</span><h3>Anatomy</h3><p class="small muted">Airway, thorax and heart; spine and vertebral canal; peripheral, autonomic and cranial nerves; orbit, abdominal wall, pain pathways.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 1</span></span></a>
    <a class="card" href="#/dersler/fizik/29"><span class="no">05 · Live · in the physics module</span><h3>Statistics</h3><p class="small muted">Error and uncertainty, study design, meta-analysis, data types, distributions, central tendency and spread, common statistical tests (Physics · Chapter 29).</p><span class="where"><span class="tag basic">Paper A</span></span></a>
    <a class="card" href="#/dersler/klinik"><span class="no">06 · Live · lesson by lesson</span><h3>Clinical anaesthesiology</h3><p class="small muted">Preoperative assessment, general and regional anaesthesia, obstetrics, subspecialties, complications.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 3</span></span></a>
    <a class="card" href="#/dersler/yogun"><span class="no">07 · Live · lesson by lesson</span><h3>Intensive care</h3><p class="small muted">Circulatory and respiratory failure, sepsis, fluids and electrolytes, renal failure, trauma, ethics.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 4</span></span></a>
    <a class="card" href="#/dersler/resus"><span class="no">08 · Live · lesson by lesson</span><h3>Resuscitation and emergency medicine</h3><p class="small muted">Basic and advanced life support, prehospital care, trauma, transport.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 4</span></span></a>
    <a class="card" href="#/dersler/agri"><span class="no">09 · Live · lesson by lesson</span><h3>Pain</h3><p class="small muted">Pain physiology, acute and chronic pain management, multidisciplinary care, terminal stage.</p><span class="where"><span class="tag clin">Paper B</span></span></a>
    <a class="card" href="#/dersler/literatur"><span class="no">10 · Live · guideline by guideline</span><h3>Current literature</h3><p class="small muted">Open-access European and international guidelines: ERC resuscitation, sepsis, ARDS, preoperative assessment, perioperative bleeding, antithrombotic drugs and regional anaesthesia, delirium, PONV, acute pain.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 3–4</span></span></a>
  </div>
  <p class="small muted" style="margin-top:12px">The tags show where the topic is tested (Preparation › Expected knowledge). [[S6 s. 4–9]]</p>
</section>`,
};

SAYFALAR['dersler/fizyoloji'] = {
  grup: 'dersler', eyebrow: 'Lessons · 01', baslik: 'Physiology',
  lede: 'Paper A in Part I and SOE 1 in Part II both cover physiology. SOE 1 opens with a physiology question given 10 minutes beforehand; according to the guide, cardiovascular and respiratory physiology are tested in detail. [[S6 s. 7]] [[S6 s. 9]] The lessons follow the 89 chapters of Chambers, Huang and Matthews\'s Basic Physiology for Anaesthetists in order [[K1]]; additional lessons based on Power and Kam cover topics outside the book [[K2]].',
  html: `
<section class="wrap blk">
  <h2>Scope (according to the guide)</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card basic"><h3>Expected knowledge</h3><ul>
      <li>Respiratory, cardiovascular and neurophysiology</li>
      <li>Renal and liver physiology, endocrinology</li>
      <li>Physiology of pregnancy, childhood and ageing</li>
      <li>Coagulation and acid–base regulation</li>
      <li>Physiological measurement: blood pressure, cardiac output, lung, kidney and liver function, blood gas analysis, coagulation</li>
    </ul><p class="small muted">Normal and pathological physiology together with biochemistry. [[S6 s. 4]]</p></div>
    <div class="card basic"><h3>How is it tested?</h3><ul>
      <li><b>Paper A:</b> MTF questions in the basic science paper. [[S6 s. 6]]</li>
      <li><b>SOE 1:</b> opens with a physiology question; any topic in physiology and pathophysiology may be asked; at least one anatomy question accompanies it. [[S6 s. 7]]</li>
      <li>The basic science SOEs test the application of knowledge to anaesthesia and intensive care practice: understanding and application, not rote learning. [[S6 s. 9]]</li>
      <li>Drawing a graph is an advantage; e.g. in an oxygen transport question, dissociation curves with the values marked. <a href="#/hazirlik/part2">Example →</a> [[S6 s. 11]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk">
  <h2>How will each chapter be covered?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Animation</b>The chapter's main mechanism step by step, in an animation that can be played and paused.</li>
    <li><b>Key concepts</b>Definitions, equations and values you need to know, with units.</li>
    <li><b>In Part I</b>Points of the topic that could become MTF statements; sample statements written for the atlas.</li>
    <li><b>In Part II</b>An SOE 1-style opening question, a structured answer outline and the graph to draw.</li>
    <li><b>Test yourself</b>End-of-chapter questions and progress tracking.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Chapters</h2>
  <p class="intro">Links are available for published chapters. Completed chapters stay ticked in this browser. The lesson texts and drawings are written for this atlas; they are not copied from the books.</p>
  <div class="viz"><div data-viz="icindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/farmakoloji'] = {
  grup: 'dersler', eyebrow: 'Lessons · 02', baslik: 'Pharmacology',
  lede: 'Paper A in Part I and SOE 2 in Part II both cover pharmacology. SOE 2 opens with a pharmacology question given 10 minutes beforehand; the principles of pharmacokinetics and pharmacodynamics are tested in detail. [[S6 s. 7]] [[S6 s. 9]] The lessons follow the 26 chapters of Peck and Harris\'s Pharmacology for Anaesthesia and Intensive Care in order; long chapters are split into several short lessons according to the book\'s own headings. [[K3]]',
  html: `
<section class="wrap blk">
  <h2>Scope (according to the guide)</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card basic"><h3>Expected knowledge</h3><ul>
      <li>Basic principles of drug action; pharmacokinetics and pharmacodynamics</li>
      <li>Receptor–drug interaction</li>
      <li>Physicochemical properties and formulations of drugs</li>
      <li>Drug effects and toxicity</li>
      <li>Pharmacology of drugs used in anaesthesia and internal medicine</li>
    </ul><p class="small muted">[[S6 s. 4]]</p></div>
    <div class="card basic"><h3>How is it tested?</h3><ul>
      <li><b>Paper A:</b> MTF questions in the basic science paper. [[S6 s. 6]]</li>
      <li><b>SOE 2:</b> opens with a pharmacology question and covers applied pharmacology relevant to the anaesthetist; at least one question is clinical measurement. [[S6 s. 7]]</li>
      <li>The pharmacology and toxicology of anaesthetic drugs and of drugs commonly used in intensive care should be well known. [[S6 s. 9]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk">
  <h2>How is each lesson covered?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Figure and animation</b>Each topic with a figure: mechanism of action, kinetic curve, dose–response or comparison.</li>
    <li><b>Short explanation</b>The full content of the book, without repetition or padding; drug properties in cards and tables.</li>
    <li><b>In Part I</b>Three MTF questions written for the atlas.</li>
    <li><b>In Part II</b>An SOE 2-style opening question, an answer outline and the graph to draw.</li>
    <li><b>Test yourself</b>Summary and progress tracking.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lessons</h2>
  <p class="intro">Links are available for published lessons. Completed lessons stay ticked in this browser. The lesson texts and drawings are written for this atlas; they are not copied from the book. Dose and administration information is for exam preparation; for clinical decisions, consult current product information and guidelines.</p>
  <div class="viz"><div data-viz="farIcindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/klinik'] = {
  grup: 'dersler', eyebrow: 'Lessons · 06', baslik: 'Clinical anaesthesiology',
  lede: 'Paper B in Part I and SOE 3 in Part II both cover clinical anaesthesiology. [[S6 s. 4–8]] The lessons follow the chapters of Morgan and Mikhail\'s Clinical Anesthesiology in order; long chapters are split into several short lessons according to the book\'s own headings. [[K7]]',
  html: `
<section class="wrap blk">
  <h2>How is each lesson covered?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Explained with figures</b>Algorithms, decision trees and curves as interactive diagrams; devices, positions and procedure sites as labelled drawings.</li>
    <li><b>Short explanation</b>The full content of the book, without repetition or padding; doses, thresholds and comparisons in cards and tables.</li>
    <li><b>In Part I</b>Three MTF questions written for the atlas.</li>
    <li><b>In Part II</b>An SOE 3-style clinical scenario and an answer outline.</li>
    <li><b>Test yourself</b>Summary and progress tracking.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lessons</h2>
  <p class="intro">Links are available for published lessons. Completed lessons stay ticked in this browser. The lesson texts and figures are prepared for this atlas; they are not copied from the book. Dose and administration information is for exam preparation; for clinical decisions, consult current product information and guidelines.</p>
  <div class="viz"><div data-viz="klIcindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/yogun'] = {
  grup: 'dersler', eyebrow: 'Lessons · 07', baslik: 'Intensive care',
  lede: 'Paper B in Part I and SOE 4 in Part II both cover intensive care. [[S6 s. 4–9]] The lessons follow the intensive care chapters of Morgan and Mikhail\'s Clinical Anesthesiology (fluids and electrolytes, acid–base balance, nutrition, critical care problems, mechanical ventilation) in order; long chapters are split into several short lessons according to the book\'s own headings. [[K7]]',
  html: `
<section class="wrap blk">
  <h2>How is each lesson covered?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Explained with figures</b>Algorithms, decision trees and curves as interactive diagrams; devices, positions and procedure sites as labelled drawings.</li>
    <li><b>Short explanation</b>The full content of the book, without repetition or padding; doses, thresholds and comparisons in cards and tables.</li>
    <li><b>In Part I</b>Three MTF questions written for the atlas.</li>
    <li><b>In Part II</b>An SOE 4-style intensive care scenario and an answer outline.</li>
    <li><b>Test yourself</b>Summary and progress tracking.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lessons</h2>
  <p class="intro">Links are available for published lessons. Completed lessons stay ticked in this browser. The lesson texts and figures are prepared for this atlas; they are not copied from the book. Dose and administration information is for exam preparation; for clinical decisions, consult current product information and guidelines.</p>
  <div class="viz"><div data-viz="ybIcindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/resus'] = {
  grup: 'dersler', eyebrow: 'Lessons · 08', baslik: 'Resuscitation and emergency medicine',
  lede: 'Paper B in Part I and SOE 4 in Part II both cover resuscitation and emergency medicine. [[S6 s. 4–9]] The lessons follow the trauma–emergency surgery and cardiopulmonary resuscitation chapters of Morgan and Mikhail\'s Clinical Anesthesiology in order; long chapters are split into several short lessons according to the book\'s own headings. [[K7]]',
  html: `
<section class="wrap blk">
  <h2>How is each lesson covered?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Explained with figures</b>Algorithms, decision trees and curves as interactive diagrams; devices, positions and procedure sites as labelled drawings.</li>
    <li><b>Short explanation</b>The full content of the book, without repetition or padding; doses, thresholds and comparisons in cards and tables.</li>
    <li><b>In Part I</b>Three MTF questions written for the atlas.</li>
    <li><b>In Part II</b>An SOE 4-style emergency/resuscitation scenario and an answer outline.</li>
    <li><b>Test yourself</b>Summary and progress tracking.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lessons</h2>
  <p class="intro">Links are available for published lessons. Completed lessons stay ticked in this browser. The lesson texts and figures are prepared for this atlas; they are not copied from the book. Dose and administration information is for exam preparation; for clinical decisions, consult current product information and guidelines.</p>
  <div class="viz"><div data-viz="rsIcindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/agri'] = {
  grup: 'dersler', eyebrow: 'Lessons · 09', baslik: 'Pain',
  lede: 'Paper B in Part I covers pain. [[S6 s. 4–9]] The lessons follow the chronic pain management chapter of Morgan and Mikhail\'s Clinical Anesthesiology in order; the long chapter is split into several short lessons according to the book\'s own headings. [[K7]]',
  html: `
<section class="wrap blk">
  <h2>How is each lesson covered?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Explained with figures</b>Algorithms, decision trees and curves as interactive diagrams; devices, positions and procedure sites as labelled drawings.</li>
    <li><b>Short explanation</b>The full content of the book, without repetition or padding; doses, thresholds and comparisons in cards and tables.</li>
    <li><b>In Part I</b>Three MTF questions written for the atlas.</li>
    <li><b>In Part II</b>An SOE-style pain scenario and an answer outline.</li>
    <li><b>Test yourself</b>Summary and progress tracking.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lessons</h2>
  <p class="intro">Links are available for published lessons. Completed lessons stay ticked in this browser. The lesson texts and figures are prepared for this atlas; they are not copied from the book. Dose and administration information is for exam preparation; for clinical decisions, consult current product information and guidelines.</p>
  <div class="viz"><div data-viz="agIcindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/literatur'] = {
  grup: 'dersler', eyebrow: 'Lessons · 10', baslik: 'Current literature',
  lede: 'The guide counts current literature as one of the six areas of knowledge expected in the exam. [[S6 s. 4–9]] This module covers the open-access European and international guidelines most important for the EDAIC: each lesson presents a guideline\'s recommendations, levels of evidence and what has changed from the previous version; it links to the related topic in the book lessons.',
  html: `
<section class="wrap blk">
  <h2>How is each lesson covered?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Explained with figures</b>Algorithms, decision trees and curves as interactive diagrams; devices, positions and procedure sites as labelled drawings.</li>
    <li><b>Short explanation</b>All the guideline's recommendations and levels of evidence, without repetition or padding; algorithms as figures, thresholds and doses in cards and tables.</li>
    <li><b>In Part I</b>Three MTF questions written for the atlas.</li>
    <li><b>In Part II</b>An SOE-style guideline-based scenario and an answer outline.</li>
    <li><b>Test yourself</b>Summary and progress tracking.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lessons</h2>
  <p class="intro">Links are available for published lessons. Completed lessons stay ticked in this browser. The lesson texts and figures are prepared for this atlas; they are not copied from the book. Dose and administration information is for exam preparation; for clinical decisions, consult current product information and guidelines.</p>
  <div class="viz"><div data-viz="ltIcindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/fizik'] = {
  grup: 'dersler', eyebrow: 'Lessons · 03', baslik: 'Physics and clinical measurement',
  lede: 'Paper A in Part I and SOE 2 in Part II both cover physics and clinical measurement. [[S6 s. 4–7]] The lessons follow the 29 chapters of Middleton, Phillips and Stacey\'s Physics in Anaesthesia in order; long chapters are split into several short lessons according to the book\'s own headings. [[K6]]',
  html: `
<section class="wrap blk">
  <h2>How is each lesson covered?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Explained with figures</b>Each topic with a figure: curves and circuits as interactive diagrams, devices as labelled drawings.</li>
    <li><b>Short explanation</b>The full content of the book, without repetition or padding; equations, units and numbers in cards and tables.</li>
    <li><b>In Part I</b>Three MTF questions written for the atlas.</li>
    <li><b>In Part II</b>An SOE 2-style measurement/equipment question and an answer outline.</li>
    <li><b>Test yourself</b>Summary and progress tracking.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lessons</h2>
  <p class="intro">Links are available for published lessons. Completed lessons stay ticked in this browser. The lesson texts and figures are prepared for this atlas; they are not copied from the book.</p>
  <div class="viz"><div data-viz="fkIcindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/anatomi'] = {
  grup: 'dersler', eyebrow: 'Lessons · 04', baslik: 'Anatomy',
  lede: 'Paper A in Part I and SOE 1 in Part II both cover anatomy. [[S6 s. 4–7]] The lessons follow the 8 chapters of Ellis and Lawson\'s Anatomy for Anaesthetists in order; long chapters are split into several short lessons according to the book\'s own headings. [[K5]]',
  html: `
<section class="wrap blk">
  <h2>How is each lesson covered?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Anatomical drawing</b>Each topic with a drawing; labels and clickable points on the structures.</li>
    <li><b>Short explanation</b>The full content of the book, without repetition or padding; relations and levels in cards and tables.</li>
    <li><b>In Part I</b>Three MTF questions written for the atlas.</li>
    <li><b>In Part II</b>An SOE 1-style applied anatomy question and an answer outline.</li>
    <li><b>Test yourself</b>Summary and progress tracking.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lessons</h2>
  <p class="intro">Links are available for published lessons. Completed lessons stay ticked in this browser. The lesson texts and drawings are prepared for this atlas; they are not copied from the book.</p>
  <div class="viz"><div data-viz="anIcindekiler"></div></div>
</section>`,
};

/* ================= KAYNAKLAR ================= */
SAYFALAR['kaynaklar'] = {
  grup: 'kaynaklar', eyebrow: 'Sources', baslik: 'Sources',
  lede: 'S: the official ESAIC documents behind the exam information. K: the source books of the lesson modules. Clicking the source marks in the text (such as S6 · 7, K1 · 3) shows the relevant document and page.',
  html: `
<section class="wrap blk">
  <div data-viz="kaynaklar"></div>
</section>
<section class="wrap blk">
  <h2>This atlas's method</h2>
  <div class="blk-body"><ul>
    <li>The exam format, conditions, dates and fees are taken only from ESAIC's publicly available documents and summarised in Turkish. Where documents differ, the newer one is used: for example, the 2022 guide gives Part II as February–November, while the current Part II page gives February–December.</li>
    <li>The preparation section is based on the 2022 "How to prepare for the EDAIC" guide, linked on the ESAIC preparation page as the "EDAIC Preparation Guide". Information not in the guide but added for explanation (e.g. chest X-ray quality criteria) is marked as such in the text.</li>
    <li>The sample MTF question, the Part II scoring scenarios, the schematic radiograph and the curves are prepared for this atlas and labelled as such. No real exam questions or "recalled questions" are used.</li>
    <li>Every piece of information containing a date or fee was checked on 21 November 2026.</li>
  </ul></div>
</section>`,
};
