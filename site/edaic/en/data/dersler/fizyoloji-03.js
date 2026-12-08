/* Fizyoloji Bölüm 3 · Genetik (K1 s. 9–12). Ders metni, sorular ve bileşenler bu atlas için yazılmıştır;
   kitaptan metin ya da şekil kopyalanmaz. Her bilgi [[K1 s. n]] ile İngilizce özgün sayfaya bağlanır;
   kitapta olmayan kısa açıklamalar "Atlas notu" olarak işaretlidir. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz03-1'] = {
  no: 1, kok: 'Chromosomes, DNA and RNA:', kagit: 'Paper A · physiology, Chapter 3', kaynak: '[[K1 s. 9–11]]',
  onermeler: [
    { t: 'Adenine and guanine are purine bases; thymine and cytosine are pyrimidine bases.', d: true, n: 'True. Nucleobases are divided into two groups by chemical structure: A and G are purines, T and C are pyrimidines. [[K1 s. 9]]' },
    { t: 'The two DNA strands forming the double helix run in the same direction (parallel).', d: false, n: 'False. The two strands are antiparallel, i.e. they run in opposite directions: the 5′ end of one lies opposite the 3′ end of the other. [[K1 s. 9–10]]' },
    { t: 'A somatic cell contains 22 pairs of autosomes and one pair of sex chromosomes (allosomes).', d: true, n: 'True. There are 46 chromosomes in total (23 pairs): 22 pairs of autosomes and one pair of allosomes (XX or XY). [[K1 s. 9]]' },
    { t: 'RNA contains uracil instead of thymine.', d: true, n: 'True. This is one of the three differences the book lists between RNA and DNA; the other two are the extra hydroxyl group on the sugar and the fact that RNA is usually single-stranded. [[K1 s. 10]]' },
    { t: 'Gametes (sperm and eggs) contain 46 chromosomes.', d: false, n: 'False. Gametes are haploid: they carry 23 single chromosomes. When two gametes fuse, a diploid cell with 23 pairs of chromosomes results. [[K1 s. 9]] [[K1 s. 11]]' },
  ],
};
VERI.sorular['fiz03-2'] = {
  no: 2, kok: 'Protein synthesis and gene mutations:', kagit: 'Paper A · physiology, Chapter 3', kaynak: '[[K1 s. 10–11]]',
  onermeler: [
    { t: 'The codon GCA codes for glutamine.', d: false, n: 'False. In the book\'s example GCA codes for alanine. CAG codes for glutamine; it is the codon repeated in Huntington\'s disease. [[K1 s. 10–11]]' },
    { t: 'Transcription takes place in the nucleus; the mRNA formed goes to the ribosomes in the cytoplasm for protein synthesis.', d: true, n: 'True. mRNA is made in the nucleus as a copy of a particular section of DNA, then leaves the nucleus and goes to the ribosomes in the cytoplasm. The book describes this via the ribosomes of the rough ER; for free ribosomes see the Atlas note in the RNA section. [[K1 s. 10]]' },
    { t: 'Insertion or deletion of a single nucleotide in the coding sequence shifts the reading frame from that point onwards.', d: true, n: 'True. Because nucleotides are read in triplets, insertion or deletion of one nucleotide shifts all the following triplets; this is why these mutations can be much more severe than point mutations. [[K1 s. 11]]' },
    { t: 'ΔF508, the most common mutation in cystic fibrosis, is a point mutation in which a single nucleotide is copied incorrectly.', d: false, n: 'False. ΔF508 is a deletion: three nucleotides are deleted and the phenylalanine (F) at position 508 of the protein is lost. [[K1 s. 11]]' },
    { t: 'In sickle cell disease, the codon for the sixth amino acid in the haemoglobin β-chain gene reads GTG instead of GAG; valine replaces glutamic acid.', d: true, n: 'True. It is a point mutation in the haemoglobin β-chain gene on chromosome 11 (GUG instead of GAG in the mRNA); non-polar valine replaces polar glutamic acid, and at low O₂ tension, Hb aggregates. [[K1 s. 11]]' },
  ],
};
VERI.sorular['fiz03-3'] = {
  no: 3, kok: 'Mendelian inheritance and penetrance:', kagit: 'Paper A · physiology, Chapter 3', kaynak: '[[K1 s. 11–12]]',
  onermeler: [
    { t: 'Cystic fibrosis and Wilson\'s disease are inherited as autosomal dominant conditions.', d: false, n: 'False. The book lists both conditions and sickle cell disease as examples of autosomal recessive inheritance. Autosomal dominant examples are hypertrophic cardiomyopathy, polycystic kidney disease and myotonic dystrophy. [[K1 s. 11–12]]' },
    { t: 'For each child of two heterozygous (Aa) parents, the probability of developing an autosomal recessive disease is 25%.', d: true, n: 'True. In an Aa × Aa cross the probabilities are 25% AA (unaffected), 50% Aa (carrier) and 25% aa (affected, homozygous). [[K1 s. 12]]' },
    { t: 'In an X-linked recessive disease, all sons of a carrier mother and a healthy father are affected.', d: false, n: 'False. Half of the sons are affected and half are healthy; half of the daughters are carriers and half are healthy. Among all children, each group makes up 25%. [[K1 s. 12]]' },
    { t: 'Hypertrophic cardiomyopathy shows autosomal dominant inheritance and has a penetrance of about 70%.', d: true, n: 'True. About 70 in every 100 people who inherit the mutation develop the disease. This is incomplete penetrance. Neurofibromatosis, by contrast, is an example of complete penetrance. [[K1 s. 11–12]] Atlas note: 70% is the approximate value given by the book; in hypertrophic cardiomyopathy penetrance increases with age and varies with the gene.' },
    { t: 'In Huntington\'s disease, an increase in the number of CAG repeats from generation to generation can cause the disease to appear at a younger age or in a more severe form in later generations.', d: true, n: 'True. The repeat region is unstable and tends to lengthen with each generation; this is called anticipation. [[K1 s. 11]]' },
  ],
};

const D03_NAV = [['d03-kromozom', 'Chromosome'], ['d03-dna', 'DNA and RNA'], ['d03-sentez', 'From gene to protein'], ['d03-mutasyon', 'Gene mutations'], ['d03-mayoz', 'Diploid, haploid, meiosis'], ['d03-kalitim', 'Mendelian inheritance'], ['d03-penetrans', 'Penetrance'], ['d03-p1', 'Part I'], ['d03-p2', 'Part II'], ['d03-ozet', 'Summary']];

SAYFALAR['dersler/fizyoloji/03'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 1 · Basics · Chapter 3', baslik: 'Genetics',
  lede: 'Where and how is the genetic code stored in the cell? How is it read and translated into protein? Which diseases do copying errors cause, and how are traits passed from generation to generation? [[K1 s. 9–12]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D03_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d03-kromozom">
  <h2>Chromosome: packaged DNA</h2>
  <p class="intro">The genetic code is stored as DNA packaged in the nucleus of every cell; when the cell prepares to divide, this package is organised into chromosomes. [[K1 s. 9]]</p>
  <div class="viz">
    <div class="viz-head"><h3>From nucleus to chromosome</h3></div>
    <div data-viz="f03_kromozom"></div>
    <p class="viz-cap" aria-live="polite">Before division, the dense chromatin in the nucleus is organised into thread-like chromosomes; each chromosome is a single coiled DNA molecule. A cell has 46 chromosomes (23 pairs): 22 pairs of autosomes and 1 pair of allosomes (XX or XY); a gamete has 23. [[K1 s. 9]]</p>
    <p class="viz-foot">Schematic drawing; chromosome lengths are approximately to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Both types of chromosome carry DNA; only the allosomes (sex chromosomes) determine the sex of the individual. [[K1 s. 9]]</p>
    <p>In 2003 the Human Genome Project determined the sequence of all human genes and began the "genomic era". Genetics transformed medicine, but the importance of most genes for the phenotype is still poorly understood; this is one of the major future topics of physiological research. [[K1 s. 9]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d03-dna">
  <h2>DNA and RNA: chains with a four-letter alphabet</h2>
  <p class="intro">DNA is a polymer made up of a sequence of four types of nucleotide; most of the time it binds to a complementary second strand and coils into a double helix. [[K1 s. 9]]</p>
  <div class="viz"><div data-viz="f03_dna"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Each strand has two parts. The <b>sugar–phosphate backbone</b> is an alternating chain of deoxyribose and phosphate; the sugars are five-carbon pentoses produced in the pentose phosphate pathway (Chapter 77). The four <b>nucleobases</b> whose order forms the genetic code are guanine (G), adenine (A), thymine (T) and cytosine (C); A and G are <b>purines</b>, T and C are <b>pyrimidines</b>. [[K1 s. 9]]</p>
    <p>The strands are <b>antiparallel</b>: they run in opposite directions [[K1 s. 9–10]]. They fit together like a jigsaw: C forms a <b>complementary pair</b> only with G, and A only with T; an A cannot sit opposite another A, so the two strands must be complementary along their entire length. The paired bases are held together by <b>hydrogen bonds</b>. [[K1 s. 9]]</p>
    <p>RNA also consists of bases arranged on a sugar–phosphate backbone, but it has three differences: its sugar has a hydroxyl group that the DNA sugar lacks (hence the name "deoxy"), it carries uracil (U) instead of thymine, and it is usually single-stranded, with no antiparallel partner to form a double helix. The "If it were RNA" button in the figure shows these differences. [[K1 s. 10]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book calls the hydrogen bond "a particularly strong type of van der Waals interaction"; in biochemistry the hydrogen bond is a non-covalent interaction that is distinct from van der Waals forces and stronger. What the book calls a "nucleoside" in its description of codons and mutations is, as a chain unit, a nucleotide (base + sugar + phosphate; a nucleoside has no phosphate).</div>
</section>

<section class="wrap blk ders-sec" id="d03-sentez">
  <h2>From gene to protein: types of RNA and the codon</h2>
  <p class="intro">The code is fixed in the nucleus, whereas the machinery that makes the protein (endoplasmic reticulum and Golgi apparatus, Chapter 2) is in the cytoplasm; RNA solves this problem by being made in the nucleus as a copy of the code and carried to the cytoplasm. [[K1 s. 9–10]]</p>
  <div class="viz"><div data-viz="f03_sentez"></div></div>
  <div class="tbl-wrap" style="margin-top:16px">
    <table class="tbl">
      <thead><tr><th>RNA type</th><th>Where does it act and what does it do?</th></tr></thead>
      <tbody>
        <tr><th>mRNA · messenger</th><td>Made in the nucleus as a copy of a particular section of DNA (<b>transcription</b>); it leaves the nucleus and goes to the ribosomes of the rough ER, the cell's protein factory. [[K1 s. 10]]</td></tr>
        <tr><th>tRNA · transfer</th><td>Collects the 20 amino acids in the cytoplasm and brings them to the ribosome; according to the book there are 20 types of tRNA. [[K1 s. 10]]</td></tr>
        <tr><th>rRNA · ribosomal</th><td>In the ribosome it lines up the amino acid-loaded tRNAs at the correct places along the mRNA sequence; the amino acids are joined and the completed protein is released. [[K1 s. 10]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>A <b>codon</b> is a sequence of three nucleotides in mRNA that codes for a single amino acid: GCA codes for alanine. The triplet of the tRNA that binds to the mRNA is the jigsaw partner of the codon (the <b>anticodon</b>): the partner of GCA is CGU, so a tRNA with the anticodon CGU carries alanine. [[K1 s. 10]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Because the genetic code is degenerate (61 sense codons, 20 amino acids), many amino acids are carried by more than one type of tRNA; there are more than 20 types of tRNA. Not all proteins are made on the rough ER: proteins that will stay in the cytosol are synthesised on free ribosomes.</div>
</section>

<section class="wrap blk ders-sec" id="d03-mutasyon">
  <h2>Clinical importance: gene mutations</h2>
  <p class="intro">An error that arises while DNA is being copied (replication) or repaired is carried by mRNA to the ribosome and translated into an abnormal protein with clinical consequences. [[K1 s. 11]]</p>
  <div class="viz"><div data-viz="f03_mutasyon"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>There are three common types of error: <b>point mutation</b> (a single nucleotide is copied incorrectly), <b>deletion</b> (one or more nucleotides are deleted) and <b>insertion</b> (a short DNA sequence is inserted). Deletions and insertions can be much more severe than a point mutation: if the reading frame shifts, the DNA codes for a markedly altered protein. [[K1 s. 11]]</p>
  </div>
  <div class="cols cols-3" style="margin-top:16px">
    <div class="card clin"><span class="tag clin">Point mutation</span><h3>Sickle cell disease</h3><p>In the haemoglobin β-chain gene on chromosome 11, the codon for the sixth amino acid reads GTG (valine) instead of GAG (glutamic acid). Non-polar valine replaces polar glutamic acid; at low O₂ tension, Hb aggregates and the shape of the erythrocyte changes. [[K1 s. 11]]</p></div>
    <div class="card clin"><span class="tag clin">Deletion</span><h3>Cystic fibrosis</h3><p>A mutation in the CFTR gene, which codes for the transmembrane Cl⁻ channel: the Cl⁻ permeability of the membrane, and with it the movement of water out of the cell, is reduced. The ciliated epithelium cannot clear the thickened secretions; the small airways (pneumonia), the pancreatic ducts (the flow of digestive enzymes is obstructed) and the vas deferens (underdevelopment in men, infertility) become blocked. More than 1000 mutations have been described; in the most common, ΔF508, three nucleotides are deleted and the phenylalanine (F) at position 508 is lost from the protein. [[K1 s. 11]]</p></div>
    <div class="card clin"><span class="tag clin">Trinucleotide repeat</span><h3>Huntington's disease</h3><p>A neurodegenerative disease; its cause is the insertion of repeating pieces of DNA: in the Huntington gene on chromosome 4, the glutamine codon CAG is repeated many times in a row (a trinucleotide repeat disorder). The region becomes unstable and the number of repeats tends to increase with each generation; the disease may appear at a younger age or in a more severe form in later generations: <b>anticipation</b>. [[K1 s. 11]]</p></div>
  </div>
  <div class="viz" style="margin-top:16px"><div data-viz="f03_tekrar"></div></div>
</section>

<section class="wrap blk ders-sec" id="d03-mayoz">
  <h2>Diploid and haploid cells: meiosis</h2>
  <p class="intro">Almost all human cells are <b>diploid</b>, with 46 chromosomes (23 pairs); gametes (sperm, egg) are <b>haploid</b>, with 23 single chromosomes. [[K1 s. 11]]</p>
  <div class="viz"><div data-viz="f03_gamet"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>When gametes fuse, their chromosomes pair up and a new cell with 23 pairs is formed. In <b>meiosis</b>, where gametes are formed, which member of each pair goes to the gamete is determined by chance; therefore one person can theoretically produce 2²³ (≈ 8.4 million) different gametes, and one couple 2⁴⁶ different children. [[K1 s. 11]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d03-kalitim">
  <h2>Mendelian inheritance</h2>
  <p class="intro">For each trait there are at least two alleles, one from the mother and one from the father; the interaction of these alleles determines whether the person shows that trait. [[K1 s. 11]]</p>
  <div class="viz"><div data-viz="f03_kalitim"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>A <b>trait</b> is a characteristic coded for by a gene (the phenotype): it may be visible, like eye colour, or invisible, like a plasma protein. Each different form of a gene is an <b>allele</b> (e.g. the alleles for blue eyes and brown eyes). <b>Dominant</b> alleles (capital letter) mask the effect of <b>recessive</b> alleles (lower-case letter). [[K1 s. 11]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px">
    <table class="tbl">
      <thead><tr><th>Mode of inheritance</th><th>When is the phenotype seen?</th><th>Cross in the book</th><th>Examples</th></tr></thead>
      <tbody>
        <tr><th>Autosomal dominant</th><td>A single disease allele is enough (<b>A</b>a; bold A is the disease allele); according to the book one of the parents is also affected. [[K1 s. 11]]</td><td>Affected (<b>A</b>a) × healthy (aa): 50% affected, 50% healthy [[K1 s. 11–12]]</td><td>Hypertrophic cardiomyopathy, polycystic kidney disease, myotonic dystrophy [[K1 s. 11]]</td></tr>
        <tr><th>Autosomal recessive</th><td>Only if both alleles are recessive (aa, homozygous); the parents are often not affected but are carriers (heterozygous, Aa). [[K1 s. 11–12]]</td><td>Aa × Aa: 25% AA (unaffected), 50% Aa (carrier), 25% aa (affected) [[K1 s. 12]]</td><td>Sickle cell disease, Wilson's disease, cystic fibrosis [[K1 s. 12]]</td></tr>
        <tr><th>X-linked recessive</th><td>The gene lies on the X chromosome; usually only males (XY) are affected, while in females (XX) the normal allele on the other X protects. [[K1 s. 12]]</td><td>Carrier mother × healthy father: 25% carrier daughters, 25% healthy daughters, 25% healthy sons, 25% affected sons [[K1 s. 12]]</td><td>Haemophilia A, Duchenne muscular dystrophy, red–green colour blindness [[K1 s. 12]]</td></tr>
      </tbody>
    </table>
  </div>
  <p class="small muted" style="margin:12px 0 0;max-width:80ch">Recessive diseases typically cause symptoms at an earlier age, often from birth; dominant diseases frequently appear in young adulthood. [[K1 s. 12]]</p>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Autosomal dominant disease can also occur without an affected parent: through a new (de novo) mutation (e.g. most cases of achondroplasia) or from a parent who does not show the disease because of incomplete penetrance. Males have only one copy of genes on the X (hemizygous); the "at least two alleles" rule does not apply to these genes, and this is why X-linked recessive disease is seen in males.</div>
</section>

<section class="wrap blk ders-sec" id="d03-penetrans">
  <h2>Penetrance and complex inheritance</h2>
  <p class="intro">Mendelian inheritance describes the transmission of the genotype, but people who inherit a genotype do not always show the corresponding phenotype. The proportion of people with that genotype who show the phenotype is called <b>penetrance</b>. [[K1 s. 12]]</p>
  <div class="viz"><div data-viz="f03_penetrans"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>The penetrance of hypertrophic cardiomyopathy is about 70%: about 70 in every 100 people who inherit the mutation develop the disease (<b>incomplete penetrance</b>). In neurofibromatosis penetrance is 100% (<b>complete penetrance</b>). Incomplete penetrance mostly concerns autosomal dominant and sometimes autosomal recessive diseases. [[K1 s. 12]]</p>
    <p>Most inherited traits do not follow single-gene Mendelian rules: diabetes and ischaemic heart disease can run in families, but their inheritance is much more complex; it is often multigenic (polygenic), related to age, and includes environmental as well as genetic factors. [[K1 s. 12]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d03-p1">
  <h2>In Part I</h2>
  <p class="intro">This chapter is mostly examined in MTF questions through definitions, numbers and matching: which base is a purine and which a pyrimidine; how DNA and RNA are distinguished; which type of RNA does what; which codon codes for which amino acid; which mutation causes which disease; modes of inheritance, their probabilities and penetrance. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz03-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz03-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz03-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d03-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the structure of DNA. How is the information in a gene converted into protein, and how can a single base change cause disease?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Where is it stored?</b> In the nucleus as chromatin; it is organised into chromosomes when the cell prepares to divide. 46 chromosomes (23 pairs): 22 pairs of autosomes and one pair of allosomes; 23 in gametes. [[K1 s. 9]]</li>
    <li><b>The structure of DNA, with a drawing.</b> Deoxyribose–phosphate backbone and four bases (A and G purines, T and C pyrimidines). Two antiparallel strands, complementary pairs A–T and C–G, hydrogen bonds between the paired bases. [[K1 s. 9–10]]</li>
    <li><b>How RNA differs.</b> Extra hydroxyl group on the sugar, U instead of T, usually single-stranded. Three types: mRNA, tRNA, rRNA. [[K1 s. 10]]</li>
    <li><b>From gene to protein.</b> mRNA is made in the nucleus by transcription and goes to the ribosome. Each codon codes for one amino acid (except stop codons); the anticodon of the tRNA pairs with the codon (GCA–CGU, alanine); rRNA lines up the tRNAs and the amino acids are joined together. [[K1 s. 10]]</li>
    <li><b>Types of mutation.</b> Point mutation, deletion, insertion. Why is a reading-frame shift more severe? All the following codons change. [[K1 s. 11]]</li>
    <li><b>Finish with a clinical example.</b> Sickle cell disease: chromosome 11, β-chain, codon for the sixth amino acid GAG → GTG (Glu → Val); at low O₂ tension, Hb aggregates and the shape of the erythrocyte changes. Autosomal recessive: for each child of two carrier parents, 25% affected, 50% carriers. [[K1 s. 11–12]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most productive drawing is the DNA "ladder": two backbones, the 5′ and 3′ ends, A–T and C–G rungs. As a second drawing, the 2 × 2 square of an autosomal recessive cross.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Which mutation is associated with cystic fibrosis? Which organs are affected, and what are the findings in each? What is anticipation in Huntington's disease? What are the probabilities for X-linked recessive disease in the children of a carrier mother? What is penetrance? Give an example. All the answers are above. [[K1 s. 11–12]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d03-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>46 chromosomes (23 pairs): 22 pairs of autosomes and one pair of allosomes (XX or XY); the allosomes determine sex. Gametes carry 23 chromosomes. [[K1 s. 9]]</li>
    <li>DNA: deoxyribose–phosphate backbone and four bases; A and G are purines, T and C are pyrimidines. Antiparallel double helix, A–T and C–G pairs, hydrogen bonds. [[K1 s. 9]]</li>
    <li>RNA: extra hydroxyl on the sugar, U instead of T, usually single-stranded. mRNA carries the code (transcription), tRNA brings the amino acid, rRNA lines them up and joins them. [[K1 s. 10]]</li>
    <li>A codon is three bases in mRNA that code for one amino acid (GCA = alanine); the anticodon is its partner on the tRNA (CGU). [[K1 s. 10]]</li>
    <li>Mutations: point, deletion, insertion; if the reading frame shifts, the result can be much more severe than a point mutation. Sickle cell GAG → GTG (Glu → Val); cystic fibrosis ΔF508 in CFTR; Huntington's CAG repeat and anticipation. [[K1 s. 11]]</li>
    <li>In meiosis the pairs separate randomly: theoretically 2²³ different gametes, and 2⁴⁶ different children for one couple. [[K1 s. 11]]</li>
    <li>Autosomal dominant Aa × aa: 50% affected. Autosomal recessive Aa × Aa: 25% affected, 50% carriers. X-linked recessive, carrier mother: half of the sons affected, half of the daughters carriers. [[K1 s. 11–12]]</li>
    <li>Penetrance: about 70% in hypertrophic cardiomyopathy, 100% in neurofibromatosis. Most inherited traits are polygenic and interact with the environment. [[K1 s. 12]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="3"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/02">← Chapter 2 · Components and function of the cell</a>
    <a href="#/dersler/fizyoloji/04">Next: Chapter 4 · The cell membrane →</a>
  </nav>
</section>`,
};
