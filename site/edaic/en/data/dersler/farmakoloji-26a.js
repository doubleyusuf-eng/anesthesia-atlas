/* Farmakoloji · Bölüm 26 · Ders 26a: Kortikosteroidler (K3 s. 401–405, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far26a-1'] = {
  no: 1, kok: 'Origin of corticosteroids and their metabolic and anti-inflammatory effects', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 401–402]]',
  onermeler: [
    { t: 'In the adrenal cortex, glucocorticoids are secreted by the zona fasciculata and zona reticularis, whereas mineralocorticoids are secreted by the zona glomerulosa.', d: true, n: 'True. The main endogenous glucocorticoid in humans is hydrocortisone; prednisolone, methylprednisolone, betamethasone, dexamethasone and triamcinolone are synthetic. [[K3 s. 401]]' },
    { t: 'The protein catabolism and muscle wasting caused by high-dose or long-term glucocorticoid use are easily reversed by increasing dietary protein.', d: false, n: 'False. Protein catabolism is increased and synthesis is inhibited; increasing dietary protein does not reverse muscle weakness, thin skin/striae or the predisposition to gastric ulceration. [[K3 s. 401]]' },
    { t: 'Glucocorticoids induce lipocortin, which inhibits phospholipase A₂, thereby suppressing the production of arachidonic acid-derived mediators (prostaglandins, leukotrienes and PAF).', d: true, n: 'True. They also reduce transudate formation in acute inflammation, cellular oedema and the migration of polymorphonuclear cells and macrophages, and may lower resistance to infection (latent tuberculosis may be reactivated). [[K3 s. 401]]' },
    { t: 'Immunosuppressive effects include suppression of macrophages and reduced circulating T-lymphocyte numbers, antibody production and IL-1 / IL-2 production.', d: true, n: 'True. Inhibition of interleukins 1 and 2 reduces lymphocyte proliferation. [[K3 s. 402]]' },
    { t: 'According to Table 26.1, the relative anti-inflammatory potency of dexamethasone is 4, and 25 mg of dexamethasone is equivalent to 100 mg of hydrocortisone.', d: false, n: 'False. It is prednisolone that has a relative potency of 4 and an equivalent dose of 25 mg; dexamethasone has a relative potency of 25 and an equivalent dose of 4 mg (methylprednisolone and triamcinolone 5 / 20 mg). [[K3 s. 402]]' },
  ],
};
VERI.sorular['far26a-2'] = {
  no: 2, kok: 'Adrenal suppression, fluid retention and permissive effects', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 402–403]]',
  onermeler: [
    { t: 'When long-term glucocorticoid therapy is stopped, adrenal atrophy due to suppression of CRH and ACTH resolves completely within a few days.', d: false, n: 'False. The adrenal gland becomes atrophic and may remain so for months after treatment is stopped; without additional hydrocortisone, abrupt withdrawal or the stress of surgery or infection may lead to hypotension and possibly cardiovascular collapse. [[K3 s. 402]]' },
    { t: 'Mineralocorticoid (sodium-retaining) activity is highest with hydrocortisone and cortisone, lower with prednisolone, and lowest with methylprednisolone and dexamethasone.', d: true, n: 'True. They cause Na⁺ retention and K⁺ excretion in the distal renal tubule; at very high doses they can lead to oedema, hypertension and heart failure. [[K3 s. 403]]' },
    { t: 'The permissive effect of glucocorticoids on vascular smooth muscle prevents vasoconstriction in all circumstances, independently of catecholamines.', d: false, n: 'False. On the contrary, glucocorticoids are necessary for vascular smooth muscle to respond effectively to circulating catecholamines; in sepsis, inadequate cortisol levels may increase the need for inotropic support, which IV hydrocortisone may reduce. [[K3 s. 403]]' },
    { t: 'Other permissive effects of glucocorticoids include the calorigenic effects of glucagon/catecholamines and the lipolytic and bronchodilator effects of catecholamines.', d: true, n: 'True. They also have a permissive effect on vascular smooth muscle; this is how it responds effectively to circulating catecholamines. [[K3 s. 403]]' },
    { t: 'Prednisolone doses as low as 5 mg taken for more than 1 month, and even standard-dose inhaled glucocorticoids, can impair the response to the short Synacthen test.', d: true, n: 'True. Guidelines emphasise the possibility of adrenal suppression even at these low doses. [[K3 s. 403]]' },
  ],
};
VERI.sorular['far26a-3'] = {
  no: 3, kok: 'Perioperative steroid cover and types of AI', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 403–405]]',
  onermeler: [
    { t: 'Perioperative steroid cover is given in addition to the patient’s usual steroid dose and does not replace it.', d: true, n: 'True. The side effects of additional cover are minimal compared with the consequences of an inadequate stress response. [[K3 s. 403]]' },
    { t: 'In primary adrenal insufficiency, 100 mg IV hydrocortisone is given at induction for surgery, followed immediately by an IV infusion of 200 mg over 24 hours.', d: true, n: 'True. Postoperatively, if the patient has PONV or is nil by mouth, 200 mg IV over 24 hours (or 50 mg IM qds) is continued; once oral intake resumes, the dose is doubled for 24–48 hours (up to 1 week after major surgery). [[K3 s. 404]]' },
    { t: 'Because of its high mineralocorticoid potency, dexamethasone is the preferred first choice over hydrocortisone in primary adrenal insufficiency.', d: false, n: 'False. Because it has no mineralocorticoid effect, dexamethasone is not recommended in primary adrenal insufficiency (it may be an alternative in tertiary AI). [[K3 s. 404–405]]' },
    { t: 'Among the types of adrenal insufficiency, the most common is primary adrenal gland failure, whereas the type secondary to steroid therapy is rather rare.', d: false, n: 'False. The most common form is tertiary adrenal insufficiency due to glucocorticoid therapy (sometimes classified under secondary). [[K3 s. 403]]' },
    { t: 'For vaginal delivery, the options in both primary/secondary AI and tertiary AI are hydrocortisone 100 mg IV initially followed by 200 mg IV over 24 hours, or hydrocortisone 100 mg IM initially followed by 50 mg IM four times daily.', d: true, n: 'True. In primary/secondary AI, the oral dose is also increased to 2× the usual dose for 48 hours after delivery. [[K3 s. 404]]' },
  ],
};

const A26A_NAV = [
  ['metab', 'Metabolic Effects'], ['anti', 'Anti-inflammatory Effects & Potency'], ['diger', 'HPA Suppression, Fluid Retention & Permissive Effects'],
  ['periop', 'Perioperative Cover'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/26a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 26 · Lesson 26a', baslik: 'Corticosteroids',
  lede: 'The first lesson of Chapter 26 covers the metabolic, anti-inflammatory and immunosuppressive effects of adrenal cortical steroids, HPA suppression, and perioperative steroid cover in primary, secondary and tertiary adrenal insufficiency. [[K3 s. 401–405]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A26A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a26a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a26a-metab">
  <h2>Adrenal cortex and metabolic effects</h2>
  <p class="intro">The adrenal cortex secretes glucocorticoids from the <b>zona fasciculata/reticularis</b> and mineralocorticoids from the <b>zona glomerulosa</b>. The main endogenous glucocorticoid is <b>hydrocortisone</b>; synthetic glucocorticoids include prednisolone, methylprednisolone, betamethasone, dexamethasone and triamcinolone. [[K3 s. 401]]</p>
  <div class="viz"><div class="viz-head"><h3>Glucose movement from liver to blood and from blood to muscle</h3></div><div data-viz="a26a_metab"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The dots show the movement of glucose. Flows are compared qualitatively. [[K3 s. 401]]</p></div>
  <ul class="ozet">
    <li><b>Carbohydrate, protein, fat and bone.</b> Glucocorticoids stimulate gluconeogenesis (synthesis of glucose from non-carbohydrate sources such as protein), glycogen storage and hepatic glucose release; by inhibiting peripheral glucose uptake they cause hyperglycaemia and glycosuria and can precipitate diabetes. They increase protein catabolism and inhibit its synthesis (<b>increasing dietary protein does not reverse this</b>): high doses or prolonged use can cause muscle weakness and wasting, skin thinning and striae, and increased susceptibility to gastric mucosal ulceration. Fat is redistributed from the limbs to the trunk, neck and face; bone catabolism leads to <b>osteoporosis</b>. [[K3 s. 401]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a26a-anti">
  <h2>Anti-inflammatory and immunosuppressive effects and relative potency</h2>
  <p class="intro">In acute inflammation, glucocorticoids reduce tissue transudate and cellular oedema and prevent PMN and macrophage migration. [[K3 s. 401]]</p>
  <div class="viz"><div class="viz-head"><h3>From membrane phospholipid to arachidonic acid</h3></div><div data-viz="a26a_anti"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic view. The wavy chain shows arachidonic acid being cleaved from the phospholipid. [[K3 s. 401]]</p></div>
  <ul class="ozet">
    <li><b>Anti-inflammatory mechanism.</b> They induce <b>lipocortin</b>, which inhibits phospholipase A₂ (the enzyme that releases arachidonic acid from membrane phospholipids), and so suppress production of prostaglandins, leukotrienes and PAF. Resistance to infection may fall (<b>latent tuberculosis may be reactivated</b>) and clinical signs may be masked until the disease has progressed. [[K3 s. 401]]</li>
    <li><b>Immunosuppressive effects.</b> They suppress macrophage function and reduce circulating T-lymphocyte numbers, lymphocyte trafficking and antibody production; through inhibition of <b>interleukins 1 and 2</b> they reduce lymphocyte proliferation. [[K3 s. 402]]</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl">
    <caption>Table 26.1 Anti-inflammatory potency of various steroids [[K3 s. 402]]</caption>
    <thead><tr><th>Drug</th><th>Relative anti-inflammatory potency</th><th>Equivalent anti-inflammatory dose (mg)</th></tr></thead>
    <tbody>
      <tr><td><b>Hydrocortisone</b></td><td>1</td><td>100</td></tr>
      <tr><td><b>Prednisolone</b></td><td>4</td><td>25</td></tr>
      <tr><td><b>Methylprednisolone</b></td><td>5</td><td>20</td></tr>
      <tr><td><b>Triamcinolone</b></td><td>5</td><td>20</td></tr>
      <tr><td><b>Dexamethasone</b></td><td>25</td><td>4</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="a26a-diger">
  <h2>Adrenal suppression, fluid retention and permissive effects</h2>
  <p class="intro">Through negative feedback on CRH and ACTH, prolonged exogenous steroid use causes adrenal atrophy that can persist for months (Figure 26.1). [[K3 s. 402]]</p>
  <div class="viz"><div class="viz-head"><h3>Negative feedback by cortisol</h3></div><div data-viz="a26a_diger"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Qualitative depiction of Figure 26.1. The blunt ends show the two suppressed centres. [[K3 s. 402]]</p></div>
  <ul class="ozet">
    <li><b>Adrenal suppression and fluid retention.</b> Without additional hydrocortisone, abrupt withdrawal or the stress of infection or surgery carries a risk of hypotension and possible cardiovascular collapse. Weak mineralocorticoid activity promotes Na⁺ retention and K⁺ excretion in the distal tubule (high doses may cause oedema, hypertension and heart failure); the sodium-retaining effect is <b>highest with hydrocortisone and cortisone, lower with prednisolone, and lowest with methylprednisolone and dexamethasone</b>. [[K3 s. 402–403]]</li>
    <li><b>Permissive effects.</b> They enable vascular smooth muscle to respond effectively to circulating catecholamines; in sepsis, because cortisol may be inappropriately low, inotrope requirements may be high and <b>IV hydrocortisone</b> may improve the response. Glucocorticoids also have a permissive role in the calorigenic effects of glucagon and catecholamines and the lipolytic and bronchodilator effects of catecholamines. [[K3 s. 403]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a26a-periop">
  <h2>Perioperative steroid cover</h2>
  <p class="intro">Adrenal insufficiency (AI) may be primary (adrenal), secondary (ACTH/CRH) or, most commonly, <b>tertiary</b> (steroid therapy; sometimes grouped under secondary), and cover is given <b>in addition to</b> usual therapy. Because even <b>5 mg prednisolone</b> for &gt;1 month and standard-dose <b>inhaled steroids</b> can impair the response to the short Synacthen test, perioperative cover is recommended and has few side effects. [[K3 s. 403]]</p>
  <div class="viz"><div class="viz-head"><h3>Hydrocortisone after surgery in primary and secondary adrenal insufficiency</h3></div><div data-viz="a26a_periop"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The surgery row of Table 26.2. Cover is added to the usual steroid therapy. [[K3 s. 403–404]]</p></div>
  <div class="tbl-wrap"><table class="tbl">
    <caption>Table 26.2 Steroid cover in primary and secondary adrenal insufficiency [[K3 s. 404]]</caption>
    <thead><tr><th>Situation</th><th>Intraoperative</th><th>Postoperative</th></tr></thead>
    <tbody>
      <tr><td><b>Surgery (regional or general anaesthesia)</b></td><td>Hydrocortisone: 100 mg IV at induction; immediately followed by an infusion of 200 mg over 24 hours</td><td>PONV/NBM: 200 mg IV hydrocortisone over 24 hours (alt. 50 mg IM 4× daily [qds]). Orally, 2× dose for 24–48 h (up to 1 week after major surgery)</td></tr>
      <tr><td><b>Bowel procedure with laxatives / enema</b></td><td>Preparation under supervision. If dependent on fludrocortisone/vasopressin, consider IV fluids + IV/IM steroid. Initially 100 mg IV/IM hydrocortisone</td><td>Double the hydrocortisone dose for 24 hours after the procedure</td></tr>
      <tr><td><b>Labour and vaginal delivery</b></td><td>Initially 100 mg IV + 200 mg IV hydrocortisone over 24 hours (alt. 100 mg IM + 50 mg IM qds)</td><td>After delivery, give 2× the usual oral hydrocortisone dose for 48 hours</td></tr>
    </tbody>
  </table></div>
  <div class="tbl-wrap"><table class="tbl">
    <caption>Table 26.3 Cover in tertiary AI (≥5 mg prednisolone or equivalent) [[K3 s. 404]]</caption>
    <thead><tr><th>Situation</th><th>Intraoperative</th><th>Postoperative</th></tr></thead>
    <tbody>
      <tr><td><b>Major surgery (including caesarean section)</b></td><td>100 mg IV at induction + 200 mg IV hydrocortisone over 24 hours (alt. 6–8 mg IV dexamethasone is sufficient for 24 h)</td><td>PONV/NBM: 100 mg IV over 24 hours (alt. 50 mg IM qds). Orally, the normal preoperative dose (2× for ≤1 week if recovery is complicated)</td></tr>
      <tr><td><b>Body surface and intermediate surgery</b></td><td>100 mg IV + 200 mg IV hydrocortisone over 24 hours (alt. 6–8 mg IV dexamethasone is sufficient for 24 h)</td><td>When oral intake resumes, give 2× the usual preoperative dose for 48 h, then resume the usual dose if recovery is uncomplicated</td></tr>
      <tr><td><b>Bowel procedure with laxatives / enema</b></td><td>Continue the normal glucocorticoid dose (IV if necessary); if clinically indicated, manage as for primary AI</td><td>—</td></tr>
      <tr><td><b>Labour and vaginal delivery</b></td><td>Initially 100 mg IV + 200 mg IV hydrocortisone over 24 hours (alt. 100 mg IM + 50 mg IM qds)</td><td>—</td></tr>
    </tbody>
  </table></div>
  <ul class="ozet">
    <li><b>Important warning.</b> <b>Because it has no mineralocorticoid effect, dexamethasone is not recommended in primary adrenal insufficiency.</b> [[K3 s. 405]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> Table 26.3 in the book states "100 mg IV over 24 hours (alternative 50 mg IM qds)" for PONV/NBM after major surgery; however, 50 mg IM qds amounts to 200 mg over 24 hours, so the two options are not equivalent. The correct regimen is 200 mg IV hydrocortisone over 24 hours, as for the intraoperative infusion and in Table 26.2. [[K3 s. 404]]</div>
</section>

<section class="wrap blk ders-sec" id="a26a-p1">
  <h2>Part I · Multiple true–false</h2><p>Judge each statement independently, then compare with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far26a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far26a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far26a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a26a-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>A patient who has taken prednisolone 10 mg daily for six months is scheduled for major abdominal surgery; in addition, dexamethasone is being considered as steroid cover for a second patient with primary adrenal insufficiency. Explain HPA suppression, the anti-inflammatory mechanism of steroids, and the perioperative steroid strategy for these two patients.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Exogenous steroid exerts negative feedback on CRH and ACTH and causes adrenal atrophy (tertiary AI) that can last for months; even 5 mg prednisolone for &gt;1 month and standard doses of inhaled steroids can impair the response to the Synacthen test. [[K3 s. 402–403]]</li>
    <li>Glucocorticoids inhibit phospholipase A₂ by inducing lipocortin and reduce prostaglandin/leukotriene/PAF production, and reduce circulating T-lymphocyte numbers, suppress macrophage function and reduce the production of antibodies and IL-1/IL-2 (latent TB may be reactivated); they are also permissive for the catecholamine response. [[K3 s. 401–403]]</li>
    <li>In the tertiary AI patient taking prednisolone, in addition to the usual steroid dose, 100 mg IV hydrocortisone is given at induction followed immediately by a 200 mg IV infusion over 24 hours (6–8 mg IV dexamethasone is an alternative in tertiary AI); for postoperative NBM/PONV follow Table 26.3 and the Atlas note. [[K3 s. 403–404]]</li>
    <li>In the primary AI patient, dexamethasone is not recommended because it has no mineralocorticoid (Na⁺-retaining) effect (order: hydrocortisone/cortisone &gt; prednisolone &gt; methylprednisolone/dexamethasone). [[K3 s. 403, 405]]</li>
    <li>For surgery in the primary AI patient, 100 mg IV + 200 mg/24 hours IV hydrocortisone is given (if PONV/NBM persists, 200 mg/24 h IV or 50 mg IM qds; orally, 2× dose for up to 1 week after major surgery). [[K3 s. 404]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> On the hypothalamus (CRH) → anterior pituitary (ACTH) → adrenal cortex (fasciculata/reticularis vs glomerulosa) feedback loop, show the suppression by exogenous glucocorticoid and the phospholipase A₂ blockade step. [[K3 s. 401–402]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> How can IV hydrocortisone reduce catecholamine requirement in sepsis? At equivalent doses, how many mg of prednisolone and dexamethasone correspond to 100 mg hydrocortisone? [[K3 s. 402–403]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a26a-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Glucocorticoids are secreted from the zona fasciculata/reticularis; they stimulate gluconeogenesis, protein catabolism (not reversed by diet), central fat redistribution and osteoporosis. [[K3 s. 401]]</li>
    <li>Lipocortin → phospholipase A₂ inhibition and suppression of IL-1/IL-2 produce the anti-inflammatory/immunosuppressive effect; relative potency: hydrocortisone 1 (100 mg), prednisolone 4 (25 mg), methylprednisolone/triamcinolone 5 (20 mg), dexamethasone 25 (4 mg). [[K3 s. 401–402]]</li>
    <li>Adrenal atrophy may last for months; mineralocorticoid activity is highest with hydrocortisone/cortisone; glucocorticoids have a permissive effect on the catecholamine response in sepsis. [[K3 s. 402–403]]</li>
    <li>5 mg prednisolone for &gt;1 month and inhaled steroids can impair the response to the Synacthen test; perioperative cover is given in addition to the usual dose and dexamethasone is not recommended in primary AI. [[K3 s. 403–405]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="26a"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/25b">← 25b · Oral antidiabetic drugs and perioperative care of the diabetic patient</a><a href="#/dersler/farmakoloji/26b">Next: 26b · Thyroid drugs and other hormone preparations →</a></nav>
</section>`,
};
