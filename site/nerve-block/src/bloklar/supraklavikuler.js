// Supraklaviküler brakiyal pleksus bloğu (trunkus/divizyonlar, 1. kaburga üzerinde subklavyen arterin lateralı)
import * as THREE from 'three';
import { Arac, fmt, RENK, etiketKurucu, etiketler, kamera, centroid } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'supraklavikuler',
  ad: L({ tr: 'Supraklaviküler blok', en: 'Supraclavicular block', es: 'Bloqueo supraclavicular' }),
  kisa: L({ tr: 'Supraklaviküler', en: 'Supraclavicular', es: 'Supraclavicular' }),
  grup: L({ tr: 'Üst ekstremite', en: 'Upper limb', es: 'Miembro superior' }),
  bolge: 'boyun',
  yatis: 'sirtustu',
  kur,
};

const PLEKSUS = [
  'Superior_trunk_of_brachial_plexusr', 'Middle_trunk_of_brachial_plexusr', 'Inferior_trunk_of_brachial_plexusr',
  'Anterior_division_of_superior_trunk_of_brachial_plexusr', 'Posterior_division_of_superior_trunk_of_brachial_plexusr',
  'Anterior_division_of_middle_trunk_of_brachial_plexusr', 'Posterior_division_of_middle_trunk_of_brachial_plexusr',
  'Anterior_division_of_inferior_trunk_of_brachial_plexusr', 'Posterior_division_of_inferior_trunk_of_brachial_plexusr',
];
const ART = 'Right_subclavian_artery';
const KAB = 'First_ribr';
const ASM = 'Scalenus_anterior_muscler';
const MSM = 'Scalenus_medius_muscler';

// Kaynakta üst ve orta trunkus görüntünün lateralinde kalıyor, alt trunkus
// trapez ile kesişiyor. Trunkusları ve devam eden divizyonları birlikte taşı.
// Kesit çevresinde üç trunkus kısa eksende, arterin lateralinde görülür.
function trunkuslariAyarla(a, P) {
  const yumusak = THREE.MathUtils.smoothstep;
  const bolge = z => yumusak(z, -34, -8) * (1 - yumusak(z, 4, 21));
  const fark = [[-20.5, -6.1, 0.54], [-13.1, -5.1, 0.1], [-8, 0.3, 0.5]];
  for (const [i, [dx, dy, egim]] of fark.entries()) {
    a.kesitUyarla(P, [PLEKSUS[i], PLEKSUS[3+2*i], PLEKSUS[4+2*i]], (x, y, z) => {
      const w = bolge(z);
      return [w * (dx + egim * THREE.MathUtils.clamp(z, -6, 7)), w * dy];
    });
  }
  // Omohyoid ve trapez demetlerini pleksusun yüzeyelinde tut.
  a.kesitUyarla(P, ['Omohyoid_muscler', 'Ascending_part_of_trapezius_muscler'], (x,y,z) => {
    const w = (1 - yumusak(Math.abs(z),7,22)) * yumusak(x,-6,1) * (1 - yumusak(x,10,29));
    return [0, -10*w];
  });
  // Kraniyale kaydırıldığında üst trunkus trapezin derininde kalır.
  a.kesitUyarla(P, 'Ascending_part_of_trapezius_muscler', (x,y,z) => {
    const w = yumusak(z, 2, 16) * (1-yumusak(z,23,34))
      * yumusak(x,0,9) * (1-yumusak(x,16,29)) * yumusak(y,0,16);
    return [0, -9.6*w];
  }, 0.002);

}

function kur(anat) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, MAVI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, PROB, KESIT, ORGAN } = RENK;

  // Subklavyen arterin 1. kaburgayı çaprazladığı yer (ön skalenin lateralı)
  const asm = a.merkez(ASM);
  const kab = a.verts(KAB);
  let A0 = null, enAz = Infinity;
  for (const v of a.verts(ART)) {
    if (v.x > asm.x) continue;
    for (let i = 0; i < kab.length; i += 4) {
      const d = v.distanceToSquared(kab[i]);
      if (d < enAz) { enAz = d; A0 = v; }
    }
  }
  const A = a.merkez(ART, (v) => v.distanceTo(A0) < 0.01);
  // Bu bölgedeki pleksus kümesi
  const plek = a.merkez(PLEKSUS, (v) => v.distanceTo(A) < 0.03 && v.x < A.x + 0.005);

  // Klavikula ekseni: medial uç → lateral uç
  const klav = a.verts('Clavicler');
  const medUc = centroid([...klav].sort((p, q) => q.x - p.x).slice(0, 30));
  const latUc = centroid([...klav].sort((p, q) => p.x - q.x).slice(0, 30));
  const klavYon = latUc.clone().sub(medUc).normalize();
  const klavOrta = a.merkez('Clavicler', (v) => Math.abs(v.x - (medUc.x + latUc.x) / 2) < 0.01);

  // Prob: supraklaviküler fossada, klavikulaya paralel; ışın kaudale; iğne lateralden
  // Prob ekseni klavikulaya yaklaşık paralel; arteri kısa eksende (yuvarlak) görecek şekilde hafifçe döndürülür
  let P = a.probYerlestir(A.clone().lerp(plek, 0.4), new THREE.Vector3(-0.15, 0.8, 0.55), klavYon, { bas: 0.08, enCokDer: 30 });
  const artYon = a.dogrultu([ART, 'Axillary_arteryr'], A, 0.02);
  if (artYon) {
    let uk = artYon.clone().cross(P.n).normalize();
    if (uk.dot(klavYon) < 0) uk.negate();
    // en çok 25° döndür: ders kitabındaki "klavikulaya paralel" duruştan uzaklaşmasın
    const u0 = P.u.clone();
    const aci = u0.angleTo(uk);
    const enCok = THREE.MathUtils.degToRad(25);
    if (aci > enCok) uk = u0.clone().applyAxisAngle(u0.clone().cross(uk).normalize(), enCok);
    P = a.eksenAyarla(P, uk);
  }
  // Arterle birinci kaburgayı aynı düzleme al.
  const merkez = P.S.clone().addScaledVector(P.mz, -0.005);
  P.S = a.deriVur(merkez.clone().addScaledVector(P.n, 0.06), P.b)?.p || merkez;
  const probKlavAci = Math.round(THREE.MathUtils.radToDeg(P.u.angleTo(klavYon.clone().sub(P.n.clone().multiplyScalar(klavYon.dot(P.n))).normalize())));
  const { S, n, b, u } = P;
  trunkuslariAyarla(a, P);
  const kesit = a.kesitci(P, { derinlik: 0.05, yariGenislik: 0.03 });
  const yakinA = (r) => (v) => v.distanceTo(A) < r;
  const Ak = kesit(ART, 0.004, yakinA(0.012)) || A;
  const Pk = a.kesitIci(P, 'Inferior_trunk_of_brachial_plexusr', Ak.clone().addScaledVector(u, 0.010), { derinlik: 0.05 });
  const ust = a.kesitIci(P, PLEKSUS[0], Pk);
  const ortaTr = a.kesitIci(P, PLEKSUS[1], Pk);
  const Kb = kesit(KAB, 0.004);
  // Kaburganın arkasındaki akustik gölgeye etiket koyma.
  let Pl = null;
  for (let x = 0.006; x <= 0.018; x += 0.001) {
    const [d] = a.isinDerinlik(P, 'Pleura', x);
    if (!d || a.isinDerinlik(P, KAB, x).some(k => k < d)) continue;
    Pl = S.clone().addScaledVector(u, x).addScaledVector(b, d);
    break;
  }
  const Ms = a.kesitIci(P, MSM, kesit(MSM, 0.004), { derinlik: 0.05 });
  const As = kesit(ASM, 0.004);

  // Hedef: "köşe cebi" — arterin lateralı ile 1. kaburganın birleştiği köşe
  const yan = Ak.clone().sub(S).dot(u) + 0.0045;
  const [kabUst] = a.isinDerinlik(P, KAB, yan);
  const derinlik = kabUst != null ? kabUst - 0.0012 : Ak.clone().sub(S).dot(b);
  const T = S.clone().addScaledVector(u, yan).addScaledVector(b, derinlik);
  const ig = a.igneYolu(P, T, { aci: 54, enAz: 0.002, enCok: 0.025 });
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;
  const pleksusDerinlikCm = Pk.clone().sub(S).dot(b) * 100;
  const arterDerinlikCm = Ak.clone().sub(S).dot(b) * 100;

  const klavDeri = klavOrta && a.deriVur(klavOrta.clone().add(new THREE.Vector3(0, 0.03, 0.08)), new THREE.Vector3(0, -0.35, -1).normalize())?.p;
  const skmKlav = a.uc('Sternocleidomastoid_muscler', new THREE.Vector3(-1, -0.6, 0).normalize(), () => true, 0.06);
  const skmDeri = skmKlav && a.deriVur(skmKlav.clone().add(new THREE.Vector3(0, 0.06, 0.06)), new THREE.Vector3(0, -0.7, -0.7).normalize())?.p;

  const { grup, objects } = a.nesneler(P, {
    E, T,
    la: {
      // Yayılımı köşeden prob ekseni boyunca alt trunkusun derin yüzüne yönlendir.
      tohum: [T], boyut: new THREE.Vector3(0.016, 0.009, 0.008),
      kas: 4, pay: 0.0005, plan: [KAB, ...PLEKSUS],
    },
    isaretler: [[klavDeri, 0xffe14d], [skmDeri, 0xffe14d]],
  });

  // ---- Kameralar: baş tarafından, ön-üstten supraklaviküler fossaya ----
  const genel = kamera(S.clone().add(new THREE.Vector3(0.03, -0.01, 0)), new THREE.Vector3(-0.35, 0.35, 1), 0.5);
  const orta = kamera(Ak.clone().lerp(Pk, 0.5), new THREE.Vector3(-0.3, 0.55, 0.75), 0.28);
  const yakin = kamera(Ak.clone().lerp(S, 0.35), new THREE.Vector3(-0.25, 0.5, 0.82), 0.25);

  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.04).addScaledVector(u, -0.019);
  const odak = [...PLEKSUS, ART, 'Axillary_arteryr', 'Right_subclavian_vein', ASM, MSM, 'Roots_of_brachial_plexusr',
    'Transverse_cervical_arteryr', 'Suprascapular_arteryr'];

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: 'Hasta sırtüstü ya da yarı oturur, baş karşı tarafa döndürülmüş, omuz aşağı çekilmiş. Klavikulanın orta noktası ve sternokleidomastoidin klavikular başının lateral kenarı bulunur. Prob, klavikulanın hemen üstünde, supraklaviküler fossada klavikulaya paralel konacak.',
        en: 'Patient supine or semi-sitting, head turned to the opposite side, shoulder pulled down. Identify the midpoint of the clavicle and the lateral border of the clavicular head of the sternocleidomastoid. The probe will be placed just above the clavicle, in the supraclavicular fossa, parallel to the clavicle.',
        es: 'Paciente en decúbito supino o semisentado, con la cabeza girada hacia el lado contrario y el hombro descendido. Se identifican el punto medio de la clavícula y el borde lateral de la cabeza clavicular del esternocleidomastoideo. La sonda se colocará justo por encima de la clavícula, en la fosa supraclavicular, paralela a la clavícula.',
      }),
      katman: { deri: 1, kemik: 0.7 },
      vurgu: ['Clavicler', KAB],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'Klavikula orta noktası', en: 'Midpoint of clavicle', es: 'Punto medio de la clavícula' }), klavDeri, SARI, -0.07, -0.04],
        [L({ tr: 'SKM klavikular başı', en: 'Clavicular head of SCM', es: 'Cabeza clavicular del ECM' }), skmDeri, SARI, 0.07, 0.04],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Subklavyen arter ve pleksus', en: 'Subclavian artery and plexus', es: 'Arteria subclavia y plexo' }),
      metin: L({
        tr: 'Subklavyen arter, ön ve orta skalen kaslar arasından çıkıp 1. kaburganın üzerinden geçer. Pleksusun trunkus ve divizyonları arterin lateral ve üst tarafında bir küme oluşturur. 1. kaburganın hemen medialinde ve derininde plevra kubbesi (akciğer apeksi) bulunur.',
        en: 'The subclavian artery emerges between the anterior and middle scalene muscles and crosses over the 1st rib. The trunks and divisions of the plexus form a cluster lateral and superior to the artery. Just medial and deep to the 1st rib lies the pleural dome (lung apex).',
        es: 'La arteria subclavia emerge entre los músculos escalenos anterior y medio y pasa por encima de la 1.ª costilla. Los troncos y divisiones del plexo forman un racimo lateral y superior a la arteria. Justo medial y profunda a la 1.ª costilla se encuentra la cúpula pleural (vértice pulmonar).',
      }),
      katman: { deri: 0.3, kas: 0.6, sinir: 1, arter: 1, ven: 0.6, kemik: 1, organ: 0.5 },
      vurgu: PLEKSUS,
      odak,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'Subklavyen arter', en: 'Subclavian artery', es: 'Arteria subclavia' }), Ak, KIRMIZI],
        [L({ tr: 'Pleksus (trunkus/divizyonlar)', en: 'Plexus (trunks/divisions)', es: 'Plexo (troncos/divisiones)' }), Pk, SARI],
        [L({ tr: '1. kaburga', en: '1st rib', es: '1.ª costilla' }), Kb || a.merkez(KAB), KEMIK],
        [L({ tr: 'Plevra kubbesi', en: 'Pleural dome', es: 'Cúpula pleural' }), a.uc('Pleura', new THREE.Vector3(0, 1, 0), (v) => v.x < 0, 0.03), ORGAN],
        [L({ tr: 'Ön skalen', en: 'Anterior scalene', es: 'Escaleno anterior' }), a.merkez(ASM, (v) => v.y < Ak.y + 0.02), KAS],
      ], { olcek: 0.65, uzaklik: 0.045 }),
      etiketOlcek: 0.65,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: `Bu kesitte subklavyen arterin lateralindeki üç koyu odak üst, orta ve alt trunkusları gösterir. Üzüm salkımı görünümünü öğretmek için trunkuslar ve komşu kaslar şematik olarak konumlandırılmıştır. Birinci kaburga parlak bir hat ve arkasında akustik gölge oluşturur. Komşu plevra çizgisi sabittir. Solunum hareketleri simüle edilmez.`,
        en: `The three dark structures lateral to the subclavian artery represent the upper, middle and lower trunks. The trunks and adjacent muscles are positioned schematically to illustrate the cluster. The bright first rib casts an acoustic shadow. The adjacent pleural line is static. Respiratory motion is not simulated.`,
        es: `Las tres estructuras oscuras laterales a la arteria subclavia representan los troncos superior, medio e inferior. Los troncos y los músculos adyacentes se han adaptado de forma esquemática para ilustrar el racimo. La primera costilla brillante produce una sombra acústica. La pleura vecina permanece fija. No se simula la respiración.`,
      }),
      katman: { deri: 0.25, kas: 0.35, sinir: 1, arter: 1, ven: 0.7, kemik: 0.55, organ: 0.6 },
      vurgu: PLEKSUS,
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Üst trunkus', en: 'Superior trunk', es: 'Tronco superior' }), ust, SARI],
        [L({ tr: 'Orta trunkus', en: 'Middle trunk', es: 'Tronco medio' }), ortaTr, SARI],
        [L({ tr: 'Alt trunkus', en: 'Inferior trunk', es: 'Tronco inferior' }), Pk, SARI],
        [L({ tr: 'Subklavyen arter', en: 'Subclavian artery', es: 'Arteria subclavia' }), Ak, KIRMIZI],
        [L({ tr: '1. kaburga', en: '1st rib', es: '1.ª costilla' }), Kb, KEMIK],
        [L({ tr: 'Plevra', en: 'Pleura', es: 'Pleura' }), Pl, ORGAN],
        [L({ tr: 'Orta skalen', en: 'Middle scalene', es: 'Escaleno medio' }), Ms, KAS],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: `Lineer prob klavikulanın hemen üstünde, ona yaklaşık paralel (koronal oblik) konur; prob işareti laterale bakar. Işın kaudale, göğüs boşluğuna doğru eğilir. Arteri yuvarlak (kısa eksende) görmek için prob hafifçe döndürülebilir (bu modelde ≈ ${probKlavAci}°). Arter, altındaki 1. kaburga ve lateralindeki pleksus kümesi aynı görüntüde olmalıdır.`,
        en: `Place the linear probe just above the clavicle, roughly parallel to it (coronal oblique), probe marker facing lateral. Tilt the beam caudally, toward the thorax. The probe may be rotated slightly to see the artery as round (short axis) (in this model ≈ ${probKlavAci}°). The artery, the 1st rib beneath it and the plexus cluster lateral to it should be in the same image.`,
        es: `La sonda lineal se coloca justo por encima de la clavícula, aproximadamente paralela a ella (coronal oblicua), con la marca de la sonda hacia lateral. El haz se inclina hacia caudal, hacia el tórax. Para ver la arteria redonda (eje corto) se puede rotar ligeramente la sonda (en este modelo ≈ ${probKlavAci}°). La arteria, la 1.ª costilla por debajo y el racimo del plexo lateral a ella deben verse en la misma imagen.`,
      }),
      katman: { deri: 0.3, kas: 0.35, sinir: 1, arter: 1, ven: 0.7, kemik: 0.55, organ: 0.6 },
      vurgu: [],
      odak,
      goster: ['prob', 'kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → lateral', en: 'Probe marker → lateral', es: 'Marca de la sonda → lateral' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Alt trunkus', en: 'Inferior trunk', es: 'Tronco inferior' }), Pk, SARI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, lateralden mediale: iğne probun lateral ucundan girer ve ilk olarak arter ile 1. kaburganın oluşturduğu "köşe cebi"ne yönlendirilir. İğne ucu her an görülmeli; kaburga gölgesinin ötesine, plevraya doğru ilerletilmez. Bu modelde giriş–hedef ≈ ${fmt(derinlikCm)} cm, deriyle açı ≈ ${Math.round(aciDer)}°, pleksus derinliği ≈ ${fmt(pleksusDerinlikCm)} cm.`,
        en: `In-plane, lateral to medial: the needle enters at the lateral end of the probe and is first directed to the "corner pocket" formed by the artery and the 1st rib. The needle tip must be visible at all times; do not advance beyond the rib shadow toward the pleura. In this model, entry-to-target ≈ ${fmt(derinlikCm)} cm, angle to skin ≈ ${Math.round(aciDer)}°, plexus depth ≈ ${fmt(pleksusDerinlikCm)} cm.`,
        es: `En plano, de lateral a medial: la aguja entra por el extremo lateral de la sonda y se dirige primero al "corner pocket" (bolsillo de la esquina) formado por la arteria y la 1.ª costilla. La punta de la aguja debe verse en todo momento; no se avanza más allá de la sombra costal hacia la pleura. En este modelo, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo con la piel ≈ ${Math.round(aciDer)}°, profundidad del plexo ≈ ${fmt(pleksusDerinlikCm)} cm.`,
      }),
      katman: { deri: 0.3, kas: 0.35, sinir: 1, arter: 1, ven: 0.7, kemik: 0.55, organ: 0.6 },
      vurgu: [],
      odak,
      goster: ['prob', 'kesit', 'igne', 'giris', 'hedef'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({
          tr: `İğne giriş noktası\nprob kenarının ~${fmt(girisProbKenariCm)} cm lateralı`,
          en: `Needle entry point\n~${fmt(girisProbKenariCm)} cm lateral to probe edge`,
          es: `Punto de entrada de la aguja\n~${fmt(girisProbKenariCm)} cm lateral al borde de la sonda`,
        }), E, PEMBE],
        [L({ tr: `≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, en: `≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, es: `≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°` }), E.clone().lerp(T, 0.5), BEYAZ],
        [L({ tr: 'Hedef: köşe cebi\n(arter–1. kaburga)', en: 'Target: corner pocket\n(artery–1st rib)', es: 'Objetivo: corner pocket\n(arteria–1.ª costilla)' }), T, CAMGOBEGI],
        [L({ tr: 'Subklavyen arter', en: 'Subclavian artery', es: 'Arteria subclavia' }), Ak, KIRMIZI],
        [L({ tr: 'Plevra', en: 'Pleura', es: 'Pleura' }), Pl, ORGAN],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Köşe cebindeki enjeksiyon ilacı kümenin alt kısmına yayar; gerekirse iğne kümenin üst-yüzeyel kısmına yeniden yönlendirilir. Amaç kümenin tamamının ilaçla çevrilmesidir. Pnömotoraks ve damar içi enjeksiyon riski unutulmamalı; frenik sinir tutulumu interskalene göre daha az olsa da görülebilir. İlaç ve hacim kurum protokolüne göre belirlenir.',
        en: 'Injection in the corner pocket spreads LA to the inferior part of the cluster; if needed, the needle is redirected to the superior and superficial part of the cluster. The aim is to surround the whole cluster with LA. Keep in mind the risk of pneumothorax and intravascular injection; phrenic nerve involvement is less frequent than with interscalene but can occur. Drug and volume follow institutional protocol.',
        es: 'La inyección en el corner pocket distribuye el AL por la parte inferior del racimo; si es necesario, la aguja se redirige hacia la parte superior y superficial del racimo. El objetivo es rodear todo el racimo con AL. No olvide el riesgo de neumotórax y de inyección intravascular; la afectación del nervio frénico es menor que en el interescalénico, pero puede ocurrir. El fármaco y el volumen se ajustan al protocolo del centro.',
      }),
      katman: { deri: 0.25, kas: 0.35, sinir: 1, arter: 1, ven: 0.7, kemik: 0.55, organ: 0.6 },
      vurgu: PLEKSUS,
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik\nköşe cebinden alt trunkusa', en: 'Local anesthetic\nfrom the corner pocket toward the inferior trunk', es: 'Anestésico local\ndesde el receso hacia el tronco inferior' }), T, CAMGOBEGI],
        [L({ tr: 'Subklavyen arter', en: 'Subclavian artery', es: 'Arteria subclavia' }), Ak, KIRMIZI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, pleksusDerinlikCm, arterDerinlikCm, girisProbKenariCm,
    metin: L({
      tr: `pleksus derinliği ≈ ${fmt(pleksusDerinlikCm)} cm, arter derinliği ≈ ${fmt(arterDerinlikCm)} cm, giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°`,
      en: `plexus depth ≈ ${fmt(pleksusDerinlikCm)} cm, artery depth ≈ ${fmt(arterDerinlikCm)} cm, entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°`,
      es: `profundidad del plexo ≈ ${fmt(pleksusDerinlikCm)} cm, profundidad de la arteria ≈ ${fmt(arterDerinlikCm)} cm, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°`,
    }),
    probKlavAci,
    kesitBulundu: { pleksus: !!kesit(PLEKSUS, 0.004, yakinA(0.03)), arter: !!kesit(ART, 0.004, yakinA(0.012)), kaburga: !!Kb, plevra: !!Pl },
  };
  const usgYapilar = new Map([[Ak, ART], [Pl, "Pleura"], [Kb, KAB], [ust, PLEKSUS[0]], [ortaTr, PLEKSUS[1]], [Pk, PLEKSUS[2]]]);
  const usgSol = new Map([[ust,true], [ortaTr,true], [Pk,true], [Ak,false], [Kb,false]]);
  return { grup, objects, steps, usgYapilar, usgSol, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, A, Ak, Pk, ust, ortaTr, Kb, Pl } };
}
