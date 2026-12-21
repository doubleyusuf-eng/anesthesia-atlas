VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  const mtf = (no, kok, kaynak, onermeler) => ({
    no, kok, kaynak, kagit: 'Paper A · Physics and clinical measurement',
    onermeler: onermeler.map(([t, d, n]) => ({ t, d, n })),
  });
  VERI.sorular['fk29-1'] = mtf(1, 'Measurement and study design', '[[K6 s. 452–455]]', [
    ['Incorrect calibration is an example of random error.', false, 'Incorrect calibration can shift results in the same direction and cause systematic error. [[K6 s. 453]]'],
    ['A cross-sectional study can measure prevalence.', true, 'At a given moment, people with and without the disease are counted in the same population. [[K6 s. 454]]'],
    ['A case-control study directly gives the overall incidence.', false, 'Because participants are selected according to their outcome, the overall incidence cannot be calculated from these data. [[K6 s. 454]]'],
    ['A cohort study is suitable for investigating the effect of a rare exposure.', true, 'The exposed group can be followed over time. [[K6 s. 454]]'],
    ['The median is the most frequently encountered value.', false, 'The most frequent value is the mode, whereas the median lies in the middle of the ordered data. [[K6 s. 453]]'],
  ]);
  VERI.sorular['fk29-2'] = mtf(2, 'Data type and distribution', '[[K6 s. 457–462]]', [
    ['ABO blood group is a nominal variable.', true, 'Blood groups are mutually exclusive and cannot be put in order of magnitude. [[K6 s. 457]]'],
    ['The normal distribution is unimodal.', true, 'The Gaussian curve forms a symmetrical bell around the mean. [[K6 s. 459–460]]'],
    ['The standard deviation is the square of the variance.', false, 'The standard deviation is the square root of the variance. [[K6 s. 460]]'],
    ['In positive skew, the long tail is on the right.', true, 'A positively skewed distribution extends towards large values. [[K6 s. 459]]'],
    ['The Spearman coefficient measures rank-based correlation.', true, 'K6 gives Spearman rank correlation as the non-parametric counterpart of Pearson correlation. [[K6 s. 462]]'],
  ]);
  VERI.sorular['fk29-3'] = mtf(3, 'Decision errors and clinical prediction', '[[K6 s. 463–465]] [[K6 s. 471–472]]', [
    ['Failing to find a difference in an underpowered study does not prove that no difference exists.', true, 'The study may have missed a clinically important difference. [[K6 s. 465]]'],
    ['Missing a real difference is a type I error.', false, 'Failing to detect an existing difference is a type II error, that is, a false-negative decision. [[K6 s. 463–464]]'],
    ['Power is found by subtracting the probability of a type II error from one.', true, 'If β = 0.2 is chosen, power is 1 − 0.2 = 0.8. [[K6 s. 464]]'],
    ['The denominator of the positive predictive value is the number of all patients who pulled out their tube.', false, 'The positive predictive value is the proportion of patients with a positive test who pulled out their tube. [[K6 s. 471–472]]'],
    ['In the delirium example, five patients are false negatives.', true, 'Five patients in whom no delirium was detected at handover pulled out their tube during the night. [[K6 s. 471]]'],
  ]);

  const nav = [
    ['olcum','Measurement'], ['tasarim','Design'], ['sonuc','Outcome'], ['kanit','Evidence'],
    ['veri','Data'], ['normal','Distribution'], ['karar','Hypothesis'], ['guc','Power'],
    ['inhaler','Inhaler'], ['sprey','Spray'], ['kulak','Correlation'], ['tup','Diagnostic test'],
    ['p1','Part I'], ['p2','Part II'], ['ozet','Summary'],
  ];
  const sekil = (ad, baslik, alt) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk29_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${alt}</p></div>`;
  const kart = (baslik, metin) => `<article class="card fk29-kart"><h3>${baslik}</h3><p>${metin}</p></article>`;
  const not = metin => `<aside class="card fk29-not"><strong>Atlas note</strong><p>${metin}</p></aside>`;
  SAYFALAR['dersler/fizik/29'] = {
    grup: 'dersler', eyebrow: 'Physics · Chapter 29', baslik: 'Statistics',
    lede: 'Statistics summarises raw data while preserving the information it contains. [[K6 s. 452]] How a result should be interpreted depends on how the measurement was made, on the design of the study and on choosing the test that suits the data. [[K6 s. 452–453]] [[K6 s. 457]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad], i) => `<button type="button" data-scroll="fk29-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk29-olcum">
<h2>How reliable is a measurement?</h2>
<p class="intro">Uncertainty describes the range within which the value of the measured quantity may lie. [[K6 s. 452]] Error is the deviation of the result obtained from the true or accepted value. [[K6 s. 452]]</p>
${sekil('hata','Where do repeated measurements cluster relative to the reference?','Schematic measurements are stacked from top to bottom. The ring shows the running mean so far, the dashed line the reference. [[K6 s. 452–453]]')}
<p>Seeing the deviation in a single result is not enough to understand its source. [[K6 s. 452–453]] With repeated measurements, we look both at how much the results differ from one another and at where the group lies relative to the reference. [[K6 s. 453]]</p>
<div class="fk29-izgara">
${kart('Random error','Observations scatter unpredictably on either side of the true value. [[K6 s. 453]] If only random error is present, the distribution of many measurements is centred around the true value. [[K6 s. 453]] Examples are the practitioner carrying out the procedure differently each time, low resolution of the device, and errors in data recording. [[K6 s. 453]]')}
${kart('Systematic error','The measurement deviates from the true value by a certain amount and in the same direction. [[K6 s. 453]] A device with faulty calibration, or signal loss in a cable that is not fully accounted for, can cause this. [[K6 s. 453]] Repeating the measurement does not remove this shared shift. [[K6 s. 453]]')}
</div>
<h3>Choosing the typical value</h3>
<ul class="ozet"><li><b>Arithmetic mean.</b> Add up all the values in the sample and divide by the number of observations: x̄ = Σxᵢ / n. [[K6 s. 453]] Here xᵢ is a single measurement and n is the number of observations; the result has the same unit as the measurement. [[K6 s. 453]]</li>
<li><b>Mode.</b> Compare the frequencies of the values and choose the one that occurs most often. [[K6 s. 453]] If the data are grouped into intervals, the narrow interval observed most often can also indicate the mode. [[K6 s. 453]]</li>
<li><b>Median.</b> Arrange the measurements from smallest to largest and find the central value that splits the series into two halves. [[K6 s. 453]] What decides this choice is the rank order of the observations. [[K6 s. 453]]</li></ul>
<h3>How do you describe the output of a monitor?</h3>
<p>Consider the signal loss along a cable that has not been taken into account. [[K6 s. 453]] When the same input is given again and the results come out close to one another, this alone does not show that the measurements are also close to the accepted value. [[K6 s. 453]] Comparing the centre of the measurements with the reference makes a shared directional deviation visible. [[K6 s. 453]]</p>
<p>Now imagine that the same procedure is carried out slightly differently each time. [[K6 s. 453]] This time, instead of looking at a single reading, assess how the measurements are distributed on either side of the reference. [[K6 s. 453]] While a mean summarises all the measurements in a single value, how far the measurements differ from one another must be stated separately. [[K6 s. 453]] [[K6 s. 460]]</p>
</section>

<section class="wrap blk ders-sec" id="fk29-tasarim">
<h2>Where does a study start?</h2>
<p class="intro">First define the aim of the study and the outcome of interest. [[K6 s. 453]] The same outcome can be studied with different designs, but not every design can answer the same question. [[K6 s. 453–455]]</p>
${sekil('tasarim','Choose the path from the starting point to the outcome','Arrows show the direction of follow-up, diamonds show people in whom disease was detected, and rings show the other participants. [[K6 s. 454–455]]')}
<p>In an observational study, the researcher examines a cross-section, cases and controls, or a cohort. [[K6 s. 453–454]] In an experimental study, the study design determines the intervention. [[K6 s. 455]] As well as the strength of the design, the budget, other resources and the view of the ethics committee affect the method to be used. [[K6 s. 453]] For this reason, the design in practice may fall short of the ideal. [[K6 s. 453]]</p>
<div class="fk29-izgara">
${kart('Cross-sectional • Who has it today?','A descriptive study or prevalence survey gives a snapshot of a defined population at a single point in time. [[K6 s. 454]] The frequency of those with the disease can be compared with characteristics such as age and sex recorded at the same time. [[K6 s. 454]] These associations may generate hypotheses to be tested with another design. [[K6 s. 454]]')}
${kart('Case-control • What happened in the past?','Cases who have had the disease or procedure are compared with controls without this characteristic selected from the same source population. [[K6 s. 454]] The retrospective examination can be carried out with few people and suits rare diseases. [[K6 s. 454]] It is quicker and usually cheaper than a cohort study. [[K6 s. 454]] Selecting suitable cases and controls is difficult, and these selected groups cannot be used to calculate incidence in the general population. [[K6 s. 454]]')}
${kart('Cohort • What developed after the exposure?','It is generally prospective: people exposed to a drug or procedure are followed, and the characteristics of those who fall ill or recover are determined. [[K6 s. 454]] The incidence of new disease can be calculated directly, and the effect of a rare exposure can be investigated. [[K6 s. 454]] Following a large population for a long time is difficult and expensive, and showing a causal relationship may also be hard. [[K6 s. 454]]')}
${kart('Randomised controlled trial • What did the intervention change?','An observational finding may lead to experimental testing of an intervention. [[K6 s. 455]] Participants are most often randomly assigned to intervention and control (placebo) groups. [[K6 s. 455]] Random assignment reduces the probability that confounding variables affect the result. [[K6 s. 455]] A well-designed study provides the strongest evidence for cause and effect. [[K6 s. 454–455]]')}
</div><h3>Is it the disease or the exposure that is rare?</h3>
<p>If the disease is rare, finding the cases directly and selecting controls from the same population reduces the need to follow large numbers of people until disease develops. [[K6 s. 454]] The price of this is that the investigation is limited to two groups selected according to disease status. [[K6 s. 454]] Dividing the number of cases by the total number of people in the study does not give the rate of new disease in the population. [[K6 s. 454]]</p>
<p>If the exposure is rare, the starting point changes: you can find people who have had the exposure and then follow who becomes ill. [[K6 s. 454]] Because new cases arise from within the followed group, incidence can be assessed directly. [[K6 s. 454]] However, the occurrence of disease after an exposure may not by itself be enough to prove that the exposure caused the disease. [[K6 s. 454]]</p>
</section>

<section class="wrap blk ders-sec" id="fk29-sonuc">
<h2>Defining the outcome and reading the mortality ratio</h2>
<p class="intro">The quality and effectiveness of a health service can be assessed by how far a previously defined outcome is achieved. [[K6 s. 455]] The same intervention may need different measures for the patient, the hospital and cost. [[K6 s. 455]]</p>
${sekil('olum','Read the same death counts on two scales','Each segment represents the same schematic quantity. The dashed line shows the expected number of deaths. [[K6 s. 455]]')}
<ul class="ozet"><li><b>Biomedical measures.</b> Body weight or head circumference can be measured directly. [[K6 s. 455]]</li>
<li><b>Patient experience.</b> Perceived improvement in health, satisfaction, or a pain or discomfort score can be measured. [[K6 s. 455]]</li>
<li><b>Clinical and economic outcomes.</b> Side effects of treatment, reduction in morbidity or mortality, cost of treatment and length of stay can be monitored. [[K6 s. 455]]</li></ul>
<p>Outcome data allow researchers to evaluate care and practitioners to receive feedback. [[K6 s. 455]] In continuous quality improvement, they help evidence-based guidelines develop over time by showing which practices work. [[K6 s. 455]]</p>
<div class="fk29-izgara">
${kart('Risk and number needed to treat (NNT)','Risk is the probability that an event will occur. [[K6 s. 455]] A risk factor is associated with an increase in the probability of developing a particular disease. [[K6 s. 455]] NNT is the number of patients who must receive an intervention to prevent one adverse outcome, and it expresses the effectiveness of the intervention as a number of patients. [[K6 s. 455]]')}
${kart('Standardised mortality ratio (SMR)','SMR = observed number of deaths / expected number of deaths. [[K6 s. 455]] To find the expected deaths, the age- and sex-specific death rates in a large reference population are applied to the age and sex distribution of the group studied. [[K6 s. 455]]')}
${kart('Hospital standardised mortality ratio (HSMR)','HSMR = 100 × observed deaths in hospital / expected deaths. [[K6 s. 455–456]] In many countries it is used to screen hospital care. [[K6 s. 456]] The case mix of a hospital that admits only elective patients, compared with one that follows trauma patients going through several episodes of care, can make interpretation difficult. [[K6 s. 456]]')}
</div><p>When describing an outcome, state what was measured in the patient; when explaining a comparison of results, state which data were used together. [[K6 s. 455]] If you are interested in the NNT, the question is how many patients need to receive the intervention to prevent one adverse outcome. [[K6 s. 455]] If you are interested in the standardised mortality ratio, the observed deaths in the same population are set against the deaths expected for that age and sex distribution. [[K6 s. 455]]</p>
<h3>How is a hospital's death count compared?</h3>
<ol class="ozet"><li>First define which group of patients the observed count belongs to. [[K6 s. 455–456]] In the hospital indicator, the event counted is death occurring within the hospital. [[K6 s. 455]]</li>
<li>Using the age- and sex-specific death rates of the reference population, find the expected number corresponding to the distribution of the patients studied. [[K6 s. 455]] The denominator is not the number of all deaths occurring in the general population. [[K6 s. 455]]</li>
<li>If the observed and expected numbers are equal, the quotient is 1, and its equivalent on the hospital scale is 100. [[K6 s. 455]] If the observed number is higher than expected, the ratio rises, but if hospitals admit different types of patient, interpreting this in terms of quality of care becomes harder. [[K6 s. 455–456]]</li></ol>
</section>

<section class="wrap blk ders-sec" id="fk29-kanit">
<h2>From separate studies to a combined effect estimate</h2>
<p class="intro">A systematic review finds studies examining the same health problem through a comprehensive search and brings the information together using a defined method. [[K6 s. 456]] Meta-analysis is one of the tools that can be used to combine the findings of this review numerically. [[K6 s. 456]]</p>
${sekil('kanit','From the research question to the effect estimate','The study estimates are schematic. The pooled results come from independent studies. [[K6 s. 456]]')}
<p>Meta-analysis produces a single overall effect estimate from the results of several studies. [[K6 s. 456]] It summarises a large amount of data, can reduce the weight of an error in a single study, and can increase the power to detect the effect of interest. [[K6 s. 456]] If a new study is not needed, time and cost may fall. [[K6 s. 456]] The combined result may nevertheless contain bias. [[K6 s. 456]]</p>
<p>Evidence-based medicine, which developed in the 1990s, brought forward the systematic appraisal of research findings against decisions based on personal opinion and individual experience. [[K6 s. 456]] The Cochrane Collaboration draws on systematic reviews in its databases and ranks clinical evidence by how well it is protected from bias. [[K6 s. 456]]</p>
<h3>Read the NHS and Oxford levels of evidence in the book together</h3>
<p>The UK NHS classification reported in the book uses the letters A–D, whereas the Oxford Centre for Evidence-Based Medicine uses levels 1–5 from strongest to weakest. [[K6 s. 456–457]]</p>
<div class="fk29-izgara">
${kart('A • Consistent level 1','Consistent randomised controlled clinical trials, cohort studies and clinical decision rules validated in different populations are given under this heading. [[K6 s. 456–457]] The book also uses the word "none" in row A. [[K6 s. 456]]')}
${kart('B • Consistent level 2 or 3','Consistent retrospective cohorts, exploratory cohorts, ecological studies, outcomes research and case-control studies are examples. [[K6 s. 456]] Extrapolations made from level A, which corresponds to Oxford level 1, also fall within B. [[K6 s. 456–457]]')}
${kart('C • Level 4','These are case series or extrapolations from studies at level B. [[K6 s. 456]] The Oxford equivalent is level 4 studies or extrapolations from level 2–3 findings. [[K6 s. 457]]')}
${kart('D • Level 5','Expert opinion without explicit critical appraisal, and reasoning from physiology, laboratory research or first principles, fall into this group. [[K6 s. 456]] Studies at any level that are seriously inconsistent or inconclusive can also be classed as D. [[K6 s. 457]]')}
</div><h3>When reading the result of a review</h3>
<p>First assess which health question was investigated and how comprehensively the studies relevant to this question were searched for. [[K6 s. 456]] Then distinguish whether the result you are reading is the estimate of a single clinical study or the combined estimate of independent studies. [[K6 s. 456]] Pooling can gather more information into one result, but it does not automatically remove the bias of the original studies. [[K6 s. 456]]</p>
<p>When interpreting the level of evidence, looking only at the name of the study type may not be enough: in the book's classification, the consistency of the results and whether the finding was obtained directly or by extrapolation from other studies also matter. [[K6 s. 456–457]] For example, consistent level 1 findings are A, whereas an extrapolation from the same level is placed in B. [[K6 s. 457]]</p>
</section>

<section class="wrap blk ders-sec" id="fk29-veri">
<h2>What question can be asked of the data?</h2>
<p class="intro">In choosing a statistical test, first establish what the record represents. [[K6 s. 457]] Whether a number represents a weight, a ranking or only a category changes the conclusion that can be drawn from it. [[K6 s. 457–458]]</p>
<table class="tbl"><caption>Data type and example [[K6 s. 457–458]]</caption><thead><tr><th>Data type</th><th>Example</th></tr></thead><tbody><tr><td>Continuous</td><td>Length (in metres)</td></tr><tr><td>Discrete</td><td>Days of annual leave</td></tr><tr><td>Nominal</td><td>ABO blood group</td></tr><tr><td>Ordinal</td><td>Order of pain faces</td></tr><tr><td>Binary</td><td>Alive / dead</td></tr></tbody></table>
${sekil('veri','One scale shows a ratio, the other a rank','In the pain faces example, the numbers denote the ordered categories chosen by the child. [[K6 s. 457–458]]')}
<div class="fk29-izgara">
${kart('Quantitative • Continuous or discrete','Length in metres is a continuous quantity, and the values it can take are not limited to whole numbers. [[K6 s. 457]] Counts such as days of annual leave, however, are discrete and take only whole-number values. [[K6 s. 457]] In quantitative data arithmetic ratios are meaningful: 120 kg is three times 40 kg. [[K6 s. 457]]')}
${kart('Qualitative • Nominal or binary','In a nominal variable the categories are mutually exclusive and have no order of magnitude between them. [[K6 s. 457]] ABO blood group and the female/male classification given in the book are examples. [[K6 s. 457]] A dichotomous variable takes only two options: yes/no or alive/dead. [[K6 s. 458]]')}
${kart('Qualitative • Ordinal','Mutually exclusive categories are ordered, but the distance between category numbers is not a measured quantity. [[K6 s. 457–458]] On the Wong–Baker faces, the child chooses the face that best fits their pain, its description and the corresponding 0–5 score. [[K6 s. 457]] With a new local anaesthetic, a fall in the mean score from 4 to 2 is a reduction of two points; it does not mean a 50% reduction in pain. [[K6 s. 457–458]]')}
</div>
<h3>From raw data to graph</h3>
<p>A table, spreadsheet or database makes it easier to store, retrieve and analyse measurements. [[K6 s. 458]] The graph that makes a large number of observations readable is easier to choose once the distribution has been recognised. [[K6 s. 458–459]]</p>
<ul class="ozet"><li>A histogram shows the distribution of frequencies, and a scatter plot shows the relationship between two variables. [[K6 s. 458–459]]</li>
<li>A pie chart visualises the relative share of parts within a whole, and a bar chart visualises the magnitudes belonging to categories. [[K6 s. 458]]</li>
<li>In a box-and-whisker plot, the range and the median are read together. [[K6 s. 458–459]] Below the lower quartile lie 25% of the observations, and above the upper quartile lie another 25%. [[K6 s. 458]]</li>
<li>A distribution can have one, two or many peaks. [[K6 s. 459]] While the two sides of a symmetrical distribution balance each other, in positive skew the long tail extends to the right and in negative skew to the left. [[K6 s. 459]]</li></ul>
<h3>Where should you start when reading a graph?</h3>
${sekil('dagilim','Examine the number of peaks and the direction of the tail separately','The columns show schematic frequency in consecutive value ranges, and the curve shows the shape of the distribution. [[K6 s. 458–459]]')}
<p>First look at whether the most frequent values are gathered in one region or in separate regions. [[K6 s. 453]] [[K6 s. 459]] In a unimodal example one dominant region is seen, whereas in a bimodal example two separate regions stand out. [[K6 s. 459]] Then move from the peak towards the ends and determine in which direction the sparser observations extend. [[K6 s. 459]] What gives skew its name is the direction of the tail, not the side where the tall columns gather. [[K6 s. 459]]</p>
<p>When you move on to the scatter plot, a different question is now asked: how do the values of two characteristics measured in one person change together? [[K6 s. 458]] [[K6 s. 469–470]] In the ear length study, each person's age and their adjusted ear measurement are the two components of the same observation. [[K6 s. 469–470]] A box-and-whisker plot, on the other hand, summarises the range of one variable and its particular positions in the ordering. [[K6 s. 458–459]]</p>
${sekil('kutu','What does each part of the box-and-whisker plot show?','The four equal shares at the top spread over different widths below. The measurements are schematic. [[K6 s. 458–459]]')}
<p>Starting from the ends of the plot, read the smallest and largest measurements, then the lower and upper quartiles from the two edges of the box. [[K6 s. 458–459]] The line inside the box gives the median; do not take this line and the geometric centre of the box to be the same. [[K6 s. 453]] [[K6 s. 458–459]] Quartiles primarily describe where a value lies in the ordered data, irrespective of its absolute magnitude. [[K6 s. 458]]</p>
</section>

<section class="wrap blk ders-sec" id="fk29-normal">
<h2>The normal distribution and choosing a test</h2>
<p class="intro">The normal or Gaussian distribution is a symmetrical, unimodal parametric distribution commonly used for continuous data. [[K6 s. 459–460]] Its centre is determined by the mean (μ) and its spread by the variance (σ²). [[K6 s. 460]]</p>
${sekil('normal','How much area lies between the limits on either side of the mean?','The bell shape is schematic; the marked limits and coverage percentages belong to the normal distribution in K6. [[K6 s. 460–461]]')}
<p>Variance shows how widely observations are scattered; it is used in tests that assess the probability that groups come from different populations, and it also indicates how far the results can be trusted. [[K6 s. 460]] The standard deviation (SD) is the square root of the variance: σ = √σ². [[K6 s. 460]] Because it is expressed in the same unit as the measurement, it makes the spread easier to interpret. [[K6 s. 460]] As the SD grows, the observations spread over a wider range. [[K6 s. 460]]</p>
<p>The book's example is Wechsler intelligence scores in a large population. [[K6 s. 460–461]] In a normal distribution, about 68% of observations lie within μ ± 1 SD, about 95% within μ ± 2 SD, and 99.7% within μ ± 3 SD. [[K6 s. 460]] The more precise equivalents are ±1.96 SD for the central 95% and about 95.4% for ±2 SD. [[K6 s. 460–461]] In such a distribution, the probability that an observation falls outside the central 95% limits is about 5%; the book regards the probability that a data point outside this range comes from the population studied as less than 5% (p &lt; 0.05). [[K6 s. 460]]</p>
<div class="fk29-izgara">
${kart('Read the figure • Observation or mean?','The horizontal axis of the bell contains the scores that could be measured for one person. [[K6 s. 460–461]] When the shaded area is widened, the mean stays in place and the proportion of observations covered rises. [[K6 s. 460]] For example, if the central 95% is chosen, about 5% of observations are distributed between the two tails. [[K6 s. 460]]')}
${kart('Choose the test • Where is the pairing?','The t test given for two independent samples and the paired t test are on separate rows of the table. [[K6 s. 461–462]] In the inhaler study, the same patient\'s before and after measurements define the improvement, whereas the comparison between the drug and placebo arms uses the improvements of separate groups of patients. [[K6 s. 466–467]]')}
</div>
<h3>If no bell shape is seen</h3>
<p>A distribution that follows the standard rules of probability is called parametric, and one that does not is called non-parametric. [[K6 s. 459–460]] Parametric methods require more assumptions about the distribution than non-parametric methods. [[K6 s. 459–460]] When the assumptions are met they can give a more accurate and precise result, but when they are not met they can seriously mislead. [[K6 s. 460]] In medical research, data that do not follow a normal distribution are often encountered. [[K6 s. 460–461]]</p>
<ol class="ozet"><li>Look at the shape of the distribution and ask whether values two SD below and above the mean are possible for the quantity measured. [[K6 s. 461]] The Kolmogorov–Smirnov goodness-of-fit test is a formal option for assessment. [[K6 s. 461]]</li>
<li>A square root, reciprocal or logarithmic transformation can be applied. [[K6 s. 461]] If the transformed data meet the assumptions, a parametric test can be used. [[K6 s. 461]]</li>
<li>If suitability cannot be achieved, a non-parametric method can be chosen. [[K6 s. 461]] These tests are valid, but the book notes that their power is generally considered lower than that of their parametric counterparts. [[K6 s. 461]]</li></ol>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Question</th><th>Parametric test</th><th>Rank-based counterpart</th></tr></thead><tbody>
<tr><td>Two independent samples</td><td>Two-sample t test</td><td>Mann–Whitney U [[K6 s. 461–462]]</td></tr>
<tr><td>Paired measurements</td><td>Paired t test</td><td>Wilcoxon (see the correction below) [[K6 s. 462]]</td></tr>
<tr><td>Multiple groups</td><td>Analysis of variance (ANOVA)</td><td>Kruskal–Wallis [[K6 s. 462]]</td></tr>
<tr><td>Association between variables</td><td>Pearson correlation</td><td>Spearman rank correlation [[K6 s. 462]]</td></tr></tbody></table></div>
${not('The book lists the Wilcoxon rank-sum test alongside the paired t-test. [[K6 s. 462]] For paired measurements the correct counterpart is the Wilcoxon signed-rank test. [[K6 s. 462]]')}
<h3>Relating the central area to a patient's measurement</h3>
<p>When interpreting a single score in the Wechsler example, first consider the mean of the population, then how many standard deviations the score lies from the mean. [[K6 s. 460–461]] The same distance, compared with a numerically larger SD, represents a smaller deviation relative to the centre of the distribution. [[K6 s. 460]]</p>
<p>When you move the slider from one to two, you select a wider region of the same distribution. [[K6 s. 460–461]] At three SD, the total share remaining in the two tails is about 0.3%. [[K6 s. 460]] The percentage here describes where individual observations lie; in calculating the confidence interval of a sample mean, sample size is also used. [[K6 s. 460]] [[K6 s. 464]]</p>
</section>

<section class="wrap blk ders-sec" id="fk29-karar">
<h2>From sample to decision: hypothesis, error and confidence interval</h2>
<p class="intro">In a study we want to reach a conclusion about the source population starting from a sample. [[K6 s. 462]] Before deciding that an observed difference is real, random variability due to sampling, bias and confounders are assessed. [[K6 s. 462]]</p>
${sekil('karar','Compare the true state with the study\'s decision','The curves and the one-sided threshold are schematic. The coloured areas show the two error probabilities. [[K6 s. 463–465]]')}
<p>The null hypothesis (H₀) proposes that there is no difference between the two groups, in other words that the intervention has no effect. [[K6 s. 462]] An alternative hypothesis is set against it, and then the sample data are assessed with a significance test. [[K6 s. 462]] In the courtroom analogy, if the evidence is sufficient the initial assumption is rejected; if it is insufficient, a verdict of guilt is not given. [[K6 s. 462–463]]</p>
<div class="fk29-izgara">
${kart('Type I error • False positive','H₀ is rejected when it is actually true: a difference is declared for an ineffective intervention. [[K6 s. 463–464]] The outcome in the analogy is the conviction of an innocent person. [[K6 s. 463]] The probability of this error is denoted α and is often chosen as 0.05 in scientific studies. [[K6 s. 463–464]]')}
${kart('Type II error • False negative','H₀ is not rejected when it is actually false: an existing difference is missed. [[K6 s. 463–464]] In the courtroom, this corresponds to no conviction being given for a person who committed the crime. [[K6 s. 463]] The probability of a type II error is denoted β. [[K6 s. 464]]')}
</div>
<p>If the significance threshold is chosen as 0.05, a result of p &lt; 0.05 is interpreted as grounds for rejecting H₀. [[K6 s. 463–464]] With sample size fixed, choosing a stricter decision threshold to avoid a type I error may increase the probability of missing a real difference. [[K6 s. 463–464]]</p>
<h3>The spread of observations and the uncertainty of the mean</h3>
<p>Because it is often impossible to examine the whole population of interest, the study is carried out with a sample of manageable size. [[K6 s. 463–464]] The confidence interval is used to show how well the mean obtained in the sample estimates the true mean of the population. [[K6 s. 464]] Both the standard deviation of the measurements and the sample size play a part in the calculation. [[K6 s. 464]]</p>
${not('The book explains a 95% confidence interval as a 95% probability that the true value lies within the calculated limits and a 5% probability that it lies outside. [[K6 s. 464]] In the frequentist interpretation, 95% is the long-run proportion of intervals constructed in repeated sampling by the same method that cover the true value. [[K6 s. 464]]')}
<p>Reading the decision table in two directions shows why α and β are not complements of each other. [[K6 s. 463–464]] When H₀ is true, the two possible decisions are correctly not rejecting and wrongly rejecting. [[K6 s. 463]] When H₀ is false, the two possible decisions are detecting the real difference and missing it. [[K6 s. 463–464]] In this second case, the probability of the correct decision and β add up to one. [[K6 s. 464]]</p>
<h3>Read the result with two separate questions</h3>
<p>The first question is: "If there were really no difference, could we still see a difference between the samples?" [[K6 s. 462–463]] Because the numbers observed in the two groups can vary through sampling, the means turning out different is not by itself taken as evidence of an intervention effect. [[K6 s. 462]] The test decision is made taking this variability into account. [[K6 s. 462–463]]</p>
<p>The second question is whether a study that did not detect a difference had sufficient statistical power to detect it. [[K6 s. 464–465]] In the courtroom example, avoiding convicting an innocent person and avoiding acquitting a guilty person are separate aims. [[K6 s. 463]] Likewise, in a study a choice that makes false-positive decisions rarer does not by itself guarantee against a false-negative decision. [[K6 s. 463–464]]</p>
</section>

<section class="wrap blk ders-sec" id="fk29-guc">
<h2>Power calculation: what difference can be detected with how many people?</h2>
<p class="intro">Power is the probability of correctly rejecting the null hypothesis when a real difference exists: power = 1 − β. [[K6 s. 464–465]] When designing a study, the aim is to find the sample size that will detect the smallest difference regarded as clinically important. [[K6 s. 465]]</p>
${sekil('guc','Change the target difference in the Size Zero study','Each small line is one participant. Use the slider to choose the target duration. [[K6 s. 470–471]]')}
<p>β is often chosen as 0.2, in which case power is 0.8. [[K6 s. 464]] Considered together with α = 0.05, the accepted probability of a type II error is four times the probability of a type I error. [[K6 s. 464]] With a fixed sample, reducing one error probability may increase the other; to reduce both together, the sample must be enlarged. [[K6 s. 464]] In practice this may not always be possible. [[K6 s. 464]]</p>
<h3>What must be decided before the calculation</h3>
<ul class="ozet"><li>Define the smallest difference that is meaningful for the patient or for clinical practice. [[K6 s. 465]] A difference that can be detected statistically may be clinically unimportant. [[K6 s. 465]]</li>
<li>Choose α and β probabilities appropriate to the type and aim of the study. [[K6 s. 465]]</li>
<li>Estimate the standard deviation of the samples from previous publications, pilot studies and a reasonable assessment. [[K6 s. 465]] Because this input is initially an estimate, an exact power calculation can only be made retrospectively. [[K6 s. 465]]</li></ul>
<p>In experiments involving humans or animals, it is ethically important that the study is designed to answer a useful question and to be able to detect a real difference. [[K6 s. 465]] If H₀ has not been rejected in an underpowered study, it cannot be confidently concluded that there is no difference. [[K6 s. 465]]</p>
${kart('Worked example • How much should weight loss be accelerated?','In the current programme, a five-point reduction in body mass index (BMI) takes on average 100 days. [[K6 s. 470]] For a drug called Size Zero to be regarded as beneficial, it is required to reduce this time to 90 days or less. [[K6 s. 470–471]] The inputs of the calculation are: placebo mean 100 days, SD of 20 days in both groups (from previous data), α = 0.05, β = 0.2. [[K6 s. 471]] The target difference is 100 − 90 = 10 days, and the required total is at least 98 people, that is, 49 per arm. [[K6 s. 470–471]] If the target time is chosen as 98 days, the difference is only 2 days and the required total sample size rises to 2474 people. [[K6 s. 471]] Small effects or rare outcomes may therefore require very large samples. [[K6 s. 471]]')}
<p>In the Size Zero calculation, the outcome is the same in both scenarios: the time taken for BMI to fall by five points is measured. [[K6 s. 470–471]] What changes is the time gain that would be regarded as beneficial. [[K6 s. 470–471]] When the target mean is moved from 90 days to 98 days, the benefit expected from the drug becomes smaller, but a larger sample is needed to demonstrate it. [[K6 s. 471]]</p>
</section>

<section class="wrap blk ders-sec" id="fk29-inhaler">
<h2>The inhaler trial: how far apart are the means?</h2>
<p class="intro">The trial examines whether a new inhaler increases peak expiratory flow rate (PEFR) in 200 patients with asthma receiving standard treatment. [[K6 s. 466]] Participants are matched as far as possible and then randomly assigned to drug or placebo, with 100 in each arm. [[K6 s. 466]]</p>
${sekil('inhaler','Compare the means and spread in the two scenarios','The horizontal lines at the top extend one SD either side of the mean. The solid curve shows the drug, the dashed curve the placebo. The normal densities are calculated from the reported means and standard deviations. [[K6 s. 466–467]]')}
<p>PEFR is measured both at baseline and at the end of two weeks of treatment. [[K6 s. 466]] The primary outcome is the improvement in PEFR after two weeks. [[K6 s. 466]] Once the change has been obtained for each patient, the values compared are the mean improvements of the drug and placebo arms. [[K6 s. 466–467]] Because the data are normally distributed, the book uses the two-tailed Student’s t-test for these two groups. [[K6 s. 467]]</p>
<div class="fk29-izgara">
${kart('Calculation • Clear separation','In the drug group the mean improvement is 100, in the placebo group 2, and the SD is 20 in both groups. [[K6 s. 466]] The difference between the means is 98 points. [[K6 s. 466]] Even if the distinction is obvious to the eye, a test is still applied: p &lt; 0.0001 is found and H₀, which says that treatment makes no difference, is rejected. [[K6 s. 467]]')}
${kart('Calculation • Overlapping groups','In the drug group the mean improvement is 10 points (SD 20), and in the placebo group 5 points (SD 30). [[K6 s. 467]] The difference falls to 5 points while the spread of the placebo group widens. [[K6 s. 467]] The book reports p = 0.16; this value is close to one in five, and the result is not significant at the chosen 5% threshold. [[K6 s. 467–468]]')}
</div>
<p>In the second scenario, if the difference is kept at the same 5 points and the total number of participants is increased tenfold to 2000, it becomes easier to detect a small difference. [[K6 s. 468]] The book describes this result as highly significant; the "p &gt; 0.001" written in the text contradicts this description, and what is meant is p &lt; 0.001. [[K6 s. 468]] Whether a small change in a patient's PEFR justifies the investment needed to bring the drug to market is a separate clinical decision. [[K6 s. 468]]</p>
<h3>When presenting a result, separate three quantities</h3>
<ol class="ozet"><li><b>Size of the effect.</b> In the second scenario, although the mean improvement with the drug is 10 points, the placebo group's mean is 5 points. [[K6 s. 467]] The value that describes the difference between interventions is not the whole 10 points but the 5 points gained relative to placebo. [[K6 s. 467–468]]</li>
<li><b>Spread of the measurements.</b> The 30 in the placebo group is not the mean improvement but the standard deviation of the change in that group. [[K6 s. 467]] This is why the placebo curve in the figure looks wider than the drug group's curve. [[K6 s. 467]]</li>
<li><b>Number of participants.</b> In the enlarged version of the second scenario, the difference between the group means has not been increased. [[K6 s. 468]] Studying more patients has made it easier to pick out a small difference statistically. [[K6 s. 468]]</li></ol>
</section>

<section class="wrap blk ders-sec" id="fk29-sprey">
<h2>A categorical outcome: the shark-repellent spray</h2>
<p class="intro">Because shark attack occurs in humans about once in 1.3 billion, the book uses the seals on Seal Island as a model to test a hypothetical spray. [[K6 s. 468]] Here the measurement is not a mean: by the end of the observation period each seal has either been attacked or not. [[K6 s. 468]]</p>
${sekil('sprey','Re-read the event rates when the sample changes','The coloured arc of the ring shows the proportion of seals in the group that were attacked. [[K6 s. 468–469]]')}
<p>The 20 000 seals on the island are randomly divided into spray and placebo groups. [[K6 s. 468]] Difficulties such as marking and identifying individuals are assumed to have been taken into account. [[K6 s. 468]] At the end of follow-up, the numbers for the two possible outcomes in each group are entered in a contingency table, and the relationship between categorical variables is examined with the chi-squared (χ²) test. [[K6 s. 468–469]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Sample and group</th><th>Attacked</th><th>Not attacked</th></tr></thead><tbody>
<tr><td>20 000 • Placebo</td><td>680</td><td>9320 [[K6 s. 468]]</td></tr><tr><td>20 000 • Spray</td><td>600</td><td>9400 [[K6 s. 468]]</td></tr>
<tr><td>100 • Placebo</td><td>4</td><td>46 [[K6 s. 469]]</td></tr><tr><td>100 • Spray</td><td>2</td><td>48 [[K6 s. 469]]</td></tr>
</tbody></table></div>
${kart('Calculation • Large and small samples','K6 reports p = 0.02 for the large sample; to identify a small difference in an infrequent event, a large number of observations may be needed. [[K6 s. 468–469]] In the small sample there are 50 seals per group: attacks occur in 4/50 = 8% with placebo and 2/50 = 4% with spray. [[K6 s. 469]] Although the percentage-point difference is larger, p = 0.4 is found and the difference is not significant. [[K6 s. 469]]')}
${not('For the large sample the book gives the attack percentages as 7.3% and 6.4%. [[K6 s. 469]] Using the group totals in the table, the correct risks are 680/10 000 = 6.8% with placebo and 600/10 000 = 6.0% with spray. [[K6 s. 468–469]]')}
<p>In this example, when calculating the proportion, a single treatment arm is chosen first. [[K6 s. 468–469]] Those who were not attacked also took part in the observation, so they are in the denominator of that group. [[K6 s. 468–469]] In the large study the absolute difference between groups is 0.8 percentage points, whereas in the small study it is 4 percentage points. [[K6 s. 468–469]] Ranking these two differences alone does not show which study provides stronger statistical evidence for the effect of the intervention. [[K6 s. 469]]</p>
</section>

<section class="wrap blk ders-sec" id="fk29-kulak">
<h2>Correlation: do age and ear length change together?</h2>
<p class="intro">In a Japanese study published in the BMJ in 1996, the ear length, height and age of 400 patients were recorded. [[K6 s. 469–470]] The first analysis showed that taller people tend to have longer ears. [[K6 s. 469]]</p>
${sekil('kulak','What relationship does the graph show after adjustment for height?','The age distribution of 400 representative points is shown at the top, and the distribution of corrected ear length on the right. Because the source does not give individual measurements, the axes show relative position. [[K6 s. 469–470]]')}
${kart('Worked example • Pearson r','The researchers first adjusted ear length for height, then plotted the adjusted values against each patient\'s age on a scatter plot. [[K6 s. 469–470]] The line of best fit sloped upwards, and the unitless Pearson correlation coefficient was found to be r = 0.6 (95% confidence interval 0.53–0.66). [[K6 s. 470]] Accordingly, adjusted ear length tends to increase as age advances. [[K6 s. 470]] The coefficient gives information about the direction and strength of the relationship; it does not explain the cause of this association. [[K6 s. 470]]')}
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Pearson r</th><th>Conventional interpretation</th></tr></thead><tbody>
<tr><td>0–0.2</td><td>Very low, probably meaningless [[K6 s. 470]]</td></tr><tr><td>0.2–0.4</td><td>Low; may need further investigation [[K6 s. 470]]</td></tr>
<tr><td>0.4–0.6</td><td>Moderate [[K6 s. 470]]</td></tr><tr><td>0.6–0.8</td><td>High [[K6 s. 470]]</td></tr><tr><td>0.8–1.0</td><td>Very high [[K6 s. 470]]</td></tr></tbody></table></div>
<p>When describing the graph, first say which two variables are on the axes: height-adjusted ear length is plotted against age. [[K6 s. 469–470]] Height was included in the adjustment because it was found to be related to ear length in the first analysis. [[K6 s. 469]] A positive coefficient is consistent with the line of best fit rising as age increases. [[K6 s. 470]] From this result, the mechanism by which the change in the ear develops cannot be inferred. [[K6 s. 470]]</p>
</section>

<section class="wrap blk ders-sec" id="fk29-tup">
<h2>Diagnosis and prediction: who enters the denominator?</h2>
<p class="intro">We examine how well delirium detected at night handover in intensive care predicts the patient pulling out their nasogastric tube during the night. [[K6 s. 471–472]] The test result is the assessment at handover, and the event that occurs is the pulling out of the tube. [[K6 s. 471]]</p>
<table class="tbl"><caption>Delirium at night handover and subsequent tube removal [[K6 s. 471]]</caption><thead><tr><th>Delirium</th><th>Pulled out the tube</th><th>Did not</th></tr></thead><tbody><tr><th>Present</th><td>30</td><td>20</td></tr><tr><th>Absent</th><td>5</td><td>45</td></tr></tbody></table>
${sekil('tup','Choose a measure to see which patients are included in the denominator','Each patient stays in the same position. Rows show delirium and columns show tube removal. Faint rings fall outside the denominator. [[K6 s. 471–472]]')}
<p>In an ideal test, both sensitivity and specificity are 100%. [[K6 s. 464]] In practice, increasing sensitivity often requires sacrificing specificity. [[K6 s. 464]] In the book's thromboembolism example, D-dimer is highly sensitive and a negative result largely excludes the event. [[K6 s. 464]] Because positivity can occur in a wide variety of physiological conditions, it cannot be attributed to thromboembolism on its own. [[K6 s. 464]]</p>
<h3>Worked example • 100 patients monitored overnight</h3>
<p>Of those with delirium at handover, 30 pull out their tube (true positive) and 20 do not (false positive). [[K6 s. 471]] Of those without delirium, 5 pull out their tube (false negative) and 45 do not (true negative). [[K6 s. 471]]</p>
<div class="fk29-izgara">
${kart('Sensitivity • Start from those who had the event','Of the patients who pulled out their tube, how many tested positive for delirium at handover? Sensitivity = true positive / (true positive + false negative) = 30/(30 + 5) ≈ 85.7% (0.86 in the book). [[K6 s. 471]]')}
${kart('Specificity • Start from those who did not have the event','Of the patients who did not pull out their tube, how many tested negative for delirium at handover? Specificity = true negative / (true negative + false positive) = 45/(45 + 20) ≈ 69.2% (0.69 in the book). [[K6 s. 471]]')}
${kart('Positive predictive value (PPV) • Start from the test positives','How many of those with delirium at handover went on to pull out their tube? PPV = true positive / (true positive + false positive) = 30/(30 + 20) = 60%. [[K6 s. 471–472]]')}
${kart('Negative predictive value (NPV) • Start from the test negatives','How many of those without delirium at handover left their tube in place? NPV = true negative / (true negative + false negative) = 45/(45 + 5) = 90%. [[K6 s. 471–472]]')}
</div>
<p>These four ratios have no unit, and each compares, within itself, a different group of patients. [[K6 s. 471–472]] For example, the denominator of specificity also includes patients who did not pull out their tube but did have delirium. [[K6 s. 471]] The denominator of the negative predictive value includes patients who did not have delirium but pulled out their tube. [[K6 s. 471–472]] That the numerator is 45 in both does not give these two measures the same meaning. [[K6 s. 471–472]]</p>
<p>In this example, the assessment is quite sensitive but only moderately specific. [[K6 s. 471–472]] In an orientated patient it is rarely necessary to re-insert the tube at night, whereas a patient with delirium may also sleep through the night. [[K6 s. 471–472]] Detecting delirium at handover supports making a care plan that will reduce the risk of tube removal. [[K6 s. 472]]</p>
<h3>Which ratio is useful at night handover?</h3>
<p>At handover it is not yet known whether the tube will be pulled out during the night; the information known is the delirium assessment. [[K6 s. 471–472]] For a patient with delirium, therefore, frame the question as "How many of those with delirium went on to pull out their tube?" [[K6 s. 471–472]] You need to consider the thirty true positives together with the 20 false positives in the same row. [[K6 s. 471–472]]</p>
<p>When auditing the assessment the next day, the question may change: "How many of the patients who pulled out their tube overnight did we detect at handover?" [[K6 s. 471–472]] The numerator is again 30, but this time what is added to the calculation is the five patients who did not have delirium but pulled out their tube. [[K6 s. 471]] The reason two different percentages come from the same numerator is the group of patients chosen at the start of the question. [[K6 s. 471–472]]</p>
</section>

<section class="wrap blk ders-sec" id="fk29-p1"><h2>Part I · True / False</h2>
<div class="viz"><div data-viz="mtf" data-q="fk29-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk29-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk29-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk29-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>At night handover in intensive care, a patient has delirium. How would you examine the value of this finding in predicting nasogastric tube removal? [[K6 s. 471–472]]</p></div>
<h3>Answer outline</h3><ol class="ozet"><li>Define the predictor as the presence of delirium at handover and the outcome as removal of the tube during the night. [[K6 s. 471]]</li><li>Put delirium in the rows and the event that occurs in the columns, and enter 30, 20, 5 and 45 patients respectively. [[K6 s. 471]]</li><li>Of the 35 patients who experience the event, 30 are test positive, and of the 65 patients who do not experience the event, 45 are test negative. [[K6 s. 471]] These are the numerators and denominators of sensitivity and specificity respectively. [[K6 s. 471]]</li><li>For a patient whose result is known at handover, return to the appropriate row: the positive predictive value is 60% and the negative predictive value is 90%. [[K6 s. 471–472]]</li></ol>
<p><b>Draw.</b> Draw the two-by-two table and circle one column for sensitivity and one row for the positive predictive value. [[K6 s. 471–472]]</p>
<h3>Follow-up questions</h3><ul class="ozet"><li>In the D-dimer example, why is the interpretation of positive and negative results different? [[K6 s. 464]]</li><li>Which test would you use to compare the mean change in PEFR with the new inhaler? [[K6 s. 466–467]]</li><li>What can you say about the benefit to the patient of a five-point change found to be statistically significant? [[K6 s. 468]]</li></ul></section>
<section class="wrap blk ders-sec" id="fk29-ozet"><h2>Summary</h2><ul class="ozet">
<li>Measurements can scatter around the reference or shift together in the same direction. [[K6 s. 452–453]]</li>
<li>The research question guides the choice of test through design, data type and distribution. [[K6 s. 453–455]] [[K6 s. 457–462]]</li>
<li>A type I error is reporting a difference that does not exist; a type II error is missing a difference that does. [[K6 s. 463–464]]</li>
<li>When the sample grows, even a difference of small clinical value can become statistically significant. [[K6 s. 468]]</li>
<li>Sensitivity and specificity are calculated according to the event that occurred, whereas predictive values are calculated according to the test result. [[K6 s. 471–472]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="29"></div>
<div class="btn-row fk29-gecis"><a href="#/dersler/fizik/28">← Physical quantities and SI units</a><a href="#/dersler/fizik">Contents →</a></div></section>`,
  };
})();
