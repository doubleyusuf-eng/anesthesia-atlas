// İnterskalen brakiyal pleksus bloğu (C5–C6 kökleri, krikoid / C6 seviyesi)
import * as THREE from 'three';
import { Arac, fmt, RENK, etiketKurucu, etiketler, kamera } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'interskalen',
  ad: L({ tr: 'İnterskalen blok', en: 'Interscalene block', es: 'Bloqueo interescalénico' }),
  kisa: L({ tr: 'İnterskalen', en: 'Interscalene', es: 'Interescalénico' }),
  grup: L({ tr: 'Üst ekstremite', en: 'Upper limb', es: 'Miembro superior' }),
  bolge: 'boyun',
  yatis: 'sirtustu',
  kur,
};

const KOK = 'Roots_of_brachial_plexusr';
const UST_TRUNKUS = 'Superior_trunk_of_brachial_plexusr';
const ASM = 'Scalenus_anterior_muscler';
const MSM = 'Scalenus_medius_muscler';
const SKM = 'Sternocleidomastoid_muscler';

// Boyun GLB'sinde üst kökler orta skalenin posterolateralinden geçiyor.
// Bu ders için klasik oluk varyantını 3B ağda türet. Tüm ölçüler referans
// probunun u (posterior), b (derin), mz (kraniyal) eksenlerinde mm.
// Kas ve sinirlerin uzak bağlantılarını korumak için değişim kademeli söner.
function olukKur(a, ref) {
  const yumusak = THREE.MathUtils.smoothstep;
  const ayarla = (ad, donustur, alt = -14, tam = -3) => a.kesitUyarla(ref, ad, (x, y, z) => {
    const w = yumusak(z, alt, tam) * (1 - yumusak(z, 15, 29));
    if (!w) return;
    const [dx, dy] = donustur(x, y, z);
    return [w * dx, w * dy];
  });
  // Eksternal juguler ven bu kesitte SKM yüzeyinde seyreder.
  ayarla('External_jugular_veinr', (x, y, z) => [-10, -9 - 2 * yumusak(z, 12, 17)], -33, -10);
  // Üst trunkusla birleşme yerinde her iki köke aynı ötelemeyi uygula.
  ayarla(UST_TRUNKUS, () => [-10, 0]);
  ayarla(KOK, (x, y, z) => {
    const ust = (1 - yumusak(y, 29, 40)) * yumusak(z, -10, -4);
    const ayir = yumusak(z, 0, 5) * (1 - yumusak(z, 10, 19));
    const alt = yumusak(y - 0.50 * (z - 6), 19, 20.7);
    const xc = -0.15 - 0.15 * (z - 6) - 1.4 * alt;
    const yc = 17.5 + 0.26 * (z - 6) + alt * (5.3 + 0.58 * (z - 6));
    return [ust * (-10 + ayir * (-1 - xc + (0.65 + 0.05 * alt) * (x - xc))),
      ust * ayir * (-1.2 + 0.7 * alt + (0.8 + 0.65 * alt) * (y - yc))];
  });
}

function kur(anat) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, MAVI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, PROB, KESIT } = RENK;

  // C6 seviyesi: krikoid kıkırdak
  const krikoid = a.merkez('Cricoid_cartilage');
  const yC6 = krikoid.y;
  const seviye = (d) => (v) => Math.abs(v.y - yC6) < d;
  // Bu seviyede ön ve orta skalen arasındaki kökler
  const asm0 = a.merkez(ASM, seviye(0.006));
  const kok0 = a.merkez([KOK, UST_TRUNKUS], (v) => Math.abs(v.y - yC6) < 0.008 && v.x < asm0.x + 0.004) || a.merkez(KOK);

  // Prob: lateral boyunda, transvers (aksiyel); işaret/iğne ucu posteriorda
  const ref = a.probYerlestir(kok0, new THREE.Vector3(-1, 0, 0.3), new THREE.Vector3(0, 0, -1), { bas: 0.07, enCokDer: 25 });
  olukKur(a, ref);
  const merkez = ref.S.clone().addScaledVector(ref.mz, 0.006).addScaledVector(ref.u, -0.011);
  const S = a.deriVur(merkez.clone().addScaledVector(ref.n, 0.05), ref.b)?.p || merkez;
  const P = { ...ref, S };
  // Alt kökleri olukta tut. Kök ve trunkus uçları aynı yerel dönüşümü
  // paylaşır. Kesitten uzaklaştıkça kaynak seyre kademeli olarak dön.
  const yumusak = THREE.MathUtils.smoothstep;
  a.kesitUyarla(P, [KOK, 'Middle_trunk_of_brachial_plexusr', 'Inferior_trunk_of_brachial_plexusr'], (x,y,z) => {
    const alt = yumusak(-z, 10, 18.5) * (1 - yumusak(-z, 24, 39));
    const derin = yumusak(y, 29, 38);
    const ust = yumusak(z, 13, 18) * (1 - yumusak(z, 24, 30));
    return [-alt * (10 + 0.52*x - 4.5*derin + 10*yumusak(y,42,49)) - 3.2*ust, 0];
  },0.002);

  // Üç kasın her birini kaynak ağdan tek seferde dönüştür. Ölçüler P
  // eksenlerinde mm. Uzun geçişler, eskiden üst üste uygulanan kısa
  // ötelemelerin yol açtığı köşeleri önler. z boyunca sıra değişmez.
  const zarf = (z, alt, ust) => 1 - yumusak(Math.abs(z), 0, z < 0 ? alt : ust);
  a.kesitUyarla(P, ASM, (x,y,z) => {
    const w = zarf(z, 41, 40);
    // Ön skalenin derin ve yüzeyel lifleri aynı seviyede bükülmesin.
    const ust = yumusak(z - 0.72*(y-24), 1, 17) * (1-yumusak(z, 19, 39));
    const dx = w*(-2.4 - 0.3*(x+7)) + 3.85*ust;
    const dy = -4.5*zarf(z+6,33,29) + 4*zarf(z-22,18,18) - w*0.18*(y-26);
    return [dx,dy];
  }, 0.0025);
  a.kesitUyarla(P, MSM, (x,y,z) => {
    const w = zarf(z + 16, 31, 48);
    const dx = 4*zarf(z-26,34,27) + w*(7.6 - 0.15*z - 0.19*x);
    const dy = -7.2*zarf(z+1,31,36) - (3 + 0.16*(y-28))*zarf(z+22,12,13);
    return [dx,dy];
  }, 0.0025);
  a.kesitUyarla(P, 'Scalenus_posterior_muscler', (x,y,z) => {
    const w = zarf(z-3,34,38);
    return [11.8*w,-w];
  }, 0.0025);

  const { n, b, u } = P;
  const kesit = a.kesitci(P, { derinlik: 0.04 });
  const nokta = (x, d) => S.clone().addScaledVector(u, x).addScaledVector(b, d);
  const kokler = a.isinDerinlik(P, KOK);
  if (kokler.length < 4) throw new Error('C5/C6 kesiti bulunamadı');
  const C5 = nokta(0, (kokler[0] + kokler[1]) / 2);
  const C6Kok = nokta(0, (kokler[2] + kokler[3]) / 2);
  // Tek C6 kökü içindeki iki fasikül grubunun bağ dokusu sınırı.
  // Yerel 3B düzlem yalnız kök hacminde yankı verir, probla birlikte hareket etmez.
  anat.parts.get(KOK).userData.septum = {
    merkez: C6Kok.clone().multiplyScalar(1000),
    normal: b.clone().addScaledVector(P.mz, -0.79).normalize(),
    en: u.clone(),
  };
  // Yalnız referans USG düzleminde üç ayrı odağı adlandır.
  // 3B etiketler tek C6 kökünü göstermeye devam eder.
  const trafik = [
    {p:nokta(0,(kokler[2]*3+kokler[3])/4), metin:L({tr:'C6 · üst fasikül grubu',en:'C6 · upper fascicles',es:'C6 · fascículos superiores'})},
    {p:nokta(0,(kokler[2]+kokler[3]*3)/4), metin:L({tr:'C6 · alt fasikül grubu',en:'C6 · lower fascicles',es:'C6 · fascículos inferiores'})},
  ];
  const K = C5.clone().lerp(C6Kok, 0.45);
  const kasIci = (ad, x) => {
    const [ust, alt] = a.isinDerinlik(P, ad, x);
    return alt > ust ? nokta(x, (ust + alt) / 2) : kesit(ad);
  };
  const As = kasIci(ASM, -0.009);
  const Ms = kasIci(MSM, 0.009);
  const Kar = kesit('Right_common_carotid_artery');
  const Ij = kesit('Internal_jugular_veinr');
  const Va = kesit('Vertebral_arteryr', 0.004);
  const C6 = kesit('Vertebra_C6', 0.004);

  // Hedef: köklerin posterolateral kenarı, interskalen olukta
  const T = K.clone().addScaledVector(u, 0.0037);
  const ig = a.igneYolu(P, T, { enCok: 0.02 });
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;
  const kokDerinlikCm = C5.clone().sub(S).dot(b) * 100;

  // Yüzey işaretleri
  const krikoidDeri = a.deriVur(krikoid.clone().add(new THREE.Vector3(0, 0, 0.1)), new THREE.Vector3(0, 0, -1))?.p;
  const skmArka = a.uc(SKM, new THREE.Vector3(-0.6, 0, -0.8), seviye(0.005), 0.12);
  const skmKenarDeri = skmArka && a.deriVur(skmArka.clone().addScaledVector(n, 0.06), b)?.p;
  const klav = a.merkez('Clavicler');
  const klavDeri = klav && a.deriVur(klav.clone().add(new THREE.Vector3(0, 0.03, 0.08)), new THREE.Vector3(0, -0.35, -1).normalize())?.p;

  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.035,
    // Köklerin lateralinden derine uzanan cep, orta skalenin ön yüzüne yaslanır.
    la: {
      tohum: [T], boyut: new THREE.Vector3(0.0036, 0.009, 0.014), kas: 10,
      plan: [KOK, UST_TRUNKUS], engel: [ASM, MSM], pay: 0.0004,
    },
    isaretler: [[krikoidDeri, 0xffe14d], [skmKenarDeri, 0xffe14d]],
  });

  // ---- Kameralar ----
  // Kesit düzlemi aksiyel: iğne yolu en iyi kraniyal-lateralden (baş tarafından) görülür
  const genel = kamera(S.clone().add(new THREE.Vector3(0.02, 0.0, 0.0)), new THREE.Vector3(-0.45, 0.2, 1), 0.55);
  const orta = kamera(K.clone(), n.clone().addScaledVector(u, -0.56).addScaledVector(P.mz, 0.28), 0.17);
  // Lateral-ön-üstten bakış; prob bu adımlarda yarı saydam gösterilir (sapı görüşü kapatmasın)
  const yakin = kamera(K.clone().lerp(S, 0.18), n.clone().addScaledVector(P.mz, 0.85), 0.18);

  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.031).addScaledVector(u, -0.019);
  const odak = [KOK, UST_TRUNKUS, ASM, MSM, 'Right_common_carotid_artery', 'Internal_jugular_veinr', 'Vertebral_arteryr',
    'Middle_trunk_of_brachial_plexusr', 'Inferior_trunk_of_brachial_plexusr'];

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: 'Hasta sırtüstü ya da yarı oturur, baş karşı tarafa hafifçe döndürülmüş. Krikoid kıkırdak C6 seviyesini gösterir. Bu seviyede sternokleidomastoidin lateral (arka) kenarının hemen arkasında, ön ve orta skalen kaslar arasındaki interskalen oluk palpe edilir.',
        en: 'Patient supine or semi-sitting, head turned slightly to the opposite side. The cricoid cartilage marks the C6 level. At this level, just behind the lateral (posterior) border of the sternocleidomastoid, the interscalene groove between the anterior and middle scalene muscles is palpated.',
        es: 'Paciente en decúbito supino o semisentado, con la cabeza ligeramente girada hacia el lado contrario. El cartílago cricoides marca el nivel C6. A este nivel, justo por detrás del borde lateral (posterior) del esternocleidomastoideo, se palpa el surco interescalénico entre los músculos escalenos anterior y medio.',
      }),
      katman: { deri: 1, kemik: 0.7 },
      vurgu: ['Cricoid_cartilage', 'Vertebra_C6'],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'Krikoid kıkırdak (C6)', en: 'Cricoid cartilage (C6)', es: 'Cartílago cricoides (C6)' }), krikoidDeri, SARI, 0.07, 0.04],
        [L({ tr: 'SKM lateral kenarı', en: 'Lateral border of SCM', es: 'Borde lateral del ECM' }), skmKenarDeri, SARI, -0.08, 0.03],
        [L({ tr: 'Klavikula', en: 'Clavicle', es: 'Clavícula' }), klavDeri, KEMIK, -0.05, -0.06],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Skalen kaslar ve kökler', en: 'Scalene muscles and roots', es: 'Músculos escalenos y raíces' }),
      metin: L({
        tr: 'Modelde kökler, eksternal juguler ven ve skalen kaslar tipik oluk anatomisini göstermek için şematik olarak uyarlanmıştır. Brakiyal pleksusun C5–C7 kökleri, ön skalen ile orta skalen arasındaki oluktan çıkar. Ön skalen kasın ön yüzünde frenik sinir iner (bu modelde frenik sinir yok). Dorsal skapular sinir ve uzun torasik sinirin üst kökleri (C5–C6) çoğunlukla orta skalen kasın içinden geçer.',
        en: 'The roots, external jugular vein and scalene muscles have been adapted to illustrate typical groove anatomy. The C5–C7 roots of the brachial plexus emerge through the groove between the anterior and middle scalene. The phrenic nerve descends on the anterior surface of the anterior scalene (the phrenic nerve is not included in this model). The dorsal scapular nerve and the upper roots (C5–C6) of the long thoracic nerve usually pass through the middle scalene muscle.',
        es: 'Las raíces, la vena yugular externa y los escalenos se han adaptado para ilustrar la anatomía típica del surco. Las raíces C5–C7 del plexo braquial emergen por el surco entre el escaleno anterior y el escaleno medio. El nervio frénico desciende por la cara anterior del escaleno anterior (este modelo no incluye el nervio frénico). El nervio dorsal de la escápula y las raíces superiores (C5–C6) del nervio torácico largo suelen atravesar el músculo escaleno medio.',
      }),
      katman: { deri: 0.06, kas: 0.78, sinir: 1, kemik: 0.25, arter: 0.26, ven: 0.21 },
      vurgu: [KOK, UST_TRUNKUS],
      odak,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'Ön skalen', en: 'Anterior scalene', es: 'Escaleno anterior' }), As || a.merkez(ASM, seviye(0.01)), KAS, 0.032, -0.012],
        [L({ tr: 'Orta skalen', en: 'Middle scalene', es: 'Escaleno medio' }), Ms || a.merkez(MSM, seviye(0.01)), KAS, -0.032, -0.009],
        [L({ tr: 'C5', en: 'C5', es: 'C5' }), C5, '#f6b11a', -0.031, 0.034],
        [L({ tr: 'C6', en: 'C6', es: 'C6' }), C6Kok, '#ffa019', 0.031, 0.032],
      ], { olcek: 0.52, uzaklik: 0.034 }),
      etiketOlcek: 0.52,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sonoanatomi · Trafik lambası', en: 'Sonoanatomy · Traffic light sign', es: 'Sonoanatomía · Signo del semáforo' }),
      metin: L({
        tr: 'Soldaki orta skalen ile sağdaki ön skalen arasında alt alta dizilen üç koyu (hipoekoik) odak trafik lambasına benzer. Bu kesitte en yüzeyel odak C5 köküdür. Alttaki iki odak, aynı C6 kökünde ince, parlak bir çizgiyle ayrılan iki fasikül grubudur. Bu görünüm kişiden kişiye değişir. Üçüncü odak tek başına C7’yi göstermez. Renkli Doppler damarları ayırt etmeye yardımcı olur.',
        en: 'Three dark (hypoechoic) profiles line up like a traffic light between the middle scalene on the left and the anterior scalene on the right. Here the most superficial profile is C5. The two deeper profiles are fascicular groups within C6, separated by a thin bright line. This pattern varies. The third profile alone does not identify C7. Color Doppler helps distinguish vessels.',
        es: 'Entre el escaleno medio a la izquierda y el anterior a la derecha, tres imágenes oscuras (hipoecoicas) se alinean como las luces de un semáforo. Aquí la más superficial corresponde a C5. Las dos profundas son grupos fasciculares de la misma raíz C6, separados por una fina línea brillante. El patrón varía. La tercera imagen por sí sola no identifica C7. El Doppler color ayuda a distinguir los vasos.',
      }),
      katman: { deri: 0.25, kas: 0.35, sinir: 1, arter: 1, ven: 1, kemik: 0.6 },
      vurgu: [KOK, UST_TRUNKUS],
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'C5', en: 'C5', es: 'C5' }), C5, SARI, -0.018, -0.029],
        [L({ tr: 'C6', en: 'C6', es: 'C6' }), C6Kok, SARI, -0.039, -0.01],
        [L({ tr: 'Ön skalen', en: 'Anterior scalene', es: 'Escaleno anterior' }), As, KAS, 0.016, -0.033],
        [L({ tr: 'Orta skalen', en: 'Middle scalene', es: 'Escaleno medio' }), Ms, KAS, -0.038, 0.014],
        [L({ tr: 'Karotis arter', en: 'Carotid artery', es: 'Arteria carótida' }), Kar, KIRMIZI, 0.029, 0.012],
        [L({ tr: 'İnternal juguler ven', en: 'Internal jugular vein', es: 'Vena yugular interna' }), Ij, MAVI, 0.018, -0.014],
        [L({ tr: 'Vertebral arter', en: 'Vertebral artery', es: 'Arteria vertebral' }), Va, KIRMIZI, 0.025, 0.018],
        [L({ tr: 'C6 transvers çıkıntı', en: 'C6 transverse process', es: 'Apófisis transversa de C6' }), C6, KEMIK, -0.023, 0.033],
      ], { olcek: 0.5, uzaklik: 0.032 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Lineer prob krikoid seviyesinde, lateral boyunda transvers (aksiyel) konur; prob işareti posteriora bakar. Önce karotis ve juguler ven bulunur, prob laterale kaydırılarak skalen kaslar ve aralarındaki kökler görüntülenir. Alternatif: pleksusu supraklaviküler fossada bulup yukarı doğru takip etmek.',
        en: 'Place the linear probe transversely (axial) on the lateral neck at the cricoid level, probe marker facing posterior. First locate the carotid and jugular vein, then slide the probe laterally to image the scalene muscles and the roots between them. Alternative: find the plexus in the supraclavicular fossa and trace it upward.',
        es: 'La sonda lineal se coloca en transversal (axial) en la cara lateral del cuello a nivel del cricoides, con la marca de la sonda hacia posterior. Primero se identifican la carótida y la vena yugular; deslizando la sonda hacia lateral se visualizan los músculos escalenos y las raíces entre ellos. Alternativa: localizar el plexo en la fosa supraclavicular y seguirlo hacia arriba.',
      }),
      katman: { deri: 0.3, kas: 0.35, sinir: 1, arter: 1, ven: 1, kemik: 0.6 },
      vurgu: [],
      odak,
      goster: ['prob', 'kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → posterior', en: 'Probe marker → posterior', es: 'Marca de la sonda → posterior' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'C5', en: 'C5', es: 'C5' }), C5, SARI],
        [L({ tr: 'C6', en: 'C6', es: 'C6' }), C6Kok, SARI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, posteriordan: iğne probun posterior ucundan girer, orta skalen kası geçerek interskalen oluğa ilerler; uç C5–C6 köklerinin hemen lateraline yerleştirilir. Köke değme ya da yüksek enjeksiyon basıncında dur. Bu modelde giriş–hedef ≈ ${fmt(derinlikCm)} cm, deriyle açı ≈ ${Math.round(aciDer)}°, C5 derinliği ≈ ${fmt(kokDerinlikCm)} cm.`,
        en: `In-plane, from posterior: the needle enters at the posterior end of the probe, passes through the middle scalene and advances into the interscalene groove; the tip is placed just lateral to the C5–C6 roots. Stop on root contact or high injection pressure. In this model, entry-to-target ≈ ${fmt(derinlikCm)} cm, angle to skin ≈ ${Math.round(aciDer)}°, C5 depth ≈ ${fmt(kokDerinlikCm)} cm.`,
        es: `En plano, desde posterior: la aguja entra por el extremo posterior de la sonda, atraviesa el escaleno medio y avanza hasta el surco interescalénico; la punta se sitúa justo lateral a las raíces C5–C6. Deténgase ante contacto con la raíz o presión de inyección elevada. En este modelo, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo con la piel ≈ ${Math.round(aciDer)}°, profundidad de C5 ≈ ${fmt(kokDerinlikCm)} cm.`,
      }),
      katman: { deri: 0.3, kas: 0.35, sinir: 1, arter: 1, ven: 1, kemik: 0.6 },
      vurgu: [],
      odak,
      goster: ['prob', 'kesit', 'igne', 'giris', 'hedef'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({
          tr: `İğne giriş noktası\nprob kenarının ~${fmt(girisProbKenariCm)} cm posterioru`,
          en: `Needle entry point\n~${fmt(girisProbKenariCm)} cm posterior to probe edge`,
          es: `Punto de entrada de la aguja\n~${fmt(girisProbKenariCm)} cm posterior al borde de la sonda`,
        }), E, PEMBE],
        [L({ tr: `≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, en: `≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, es: `≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°` }), E.clone().lerp(T, 0.5), BEYAZ],
        [L({ tr: 'Hedef: köklerin lateralı,\ninterskalen oluk', en: 'Target: lateral to the roots,\ninterscalene groove', es: 'Objetivo: lateral a las raíces,\nsurco interescalénico' }), T, CAMGOBEGI],
        [L({ tr: 'Karotis arter', en: 'Carotid artery', es: 'Arteria carótida' }), Kar, KIRMIZI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Negatif aspirasyondan sonra küçük fraksiyonlarla enjekte et. Modelde ilaç C5–C6 köklerinin lateral kenarı boyunca yayılır. Frenik sinir tutulumuna bağlı ipsilateral hemidiyafram parezisi çok sıktır; solunum rezervi kısıtlı hastada dikkat. Horner sendromu ve ses kısıklığı görülebilir. İlaç ve hacim kurum protokolüne göre belirlenir.',
        en: 'After negative aspiration, inject in small increments. The model shows LA spreading along the lateral border of the C5–C6 roots. Ipsilateral hemidiaphragmatic paresis due to phrenic nerve involvement is very common; use caution in patients with limited respiratory reserve. Horner syndrome and hoarseness may occur. Drug and volume follow institutional protocol.',
        es: 'Tras aspiración negativa, inyecte en pequeñas fracciones. El modelo muestra cómo el AL se extiende por el borde lateral de las raíces C5–C6. La paresia hemidiafragmática ipsilateral por afectación del nervio frénico es muy frecuente; precaución en pacientes con reserva respiratoria limitada. Pueden aparecer síndrome de Horner y disfonía. El fármaco y el volumen se ajustan al protocolo del centro.',
      }),
      katman: { deri: 0.25, kas: 0.35, sinir: 1, arter: 1, ven: 1, kemik: 0.6 },
      vurgu: [KOK, UST_TRUNKUS],
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik\ninterskalen olukta', en: 'Local anesthetic\nin the interscalene groove', es: 'Anestésico local\nen el surco interescalénico' }), T, CAMGOBEGI],
        [L({ tr: 'Ön skalen', en: 'Anterior scalene', es: 'Escaleno anterior' }), As, KAS],
        [L({ tr: 'Orta skalen', en: 'Middle scalene', es: 'Escaleno medio' }), Ms, KAS],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, kokDerinlikCm, girisProbKenariCm,
    metin: L({
      tr: `C5 derinliği ≈ ${fmt(kokDerinlikCm)} cm, giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°`,
      en: `C5 depth ≈ ${fmt(kokDerinlikCm)} cm, entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°`,
      es: `profundidad de C5 ≈ ${fmt(kokDerinlikCm)} cm, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°`,
    }),
    kesitBulundu: { kok: !!kesit([KOK, UST_TRUNKUS]), asm: !!As, msm: !!Ms, karotis: !!Kar, ijv: !!Ij, vertebral: !!Va },
  };
  const usgYapilar = new Map([[C5, KOK], [C6Kok, KOK], [Ms, MSM], [As, ASM], [Kar, 'Right_common_carotid_artery'], [Ij, 'Internal_jugular_veinr'], [Va, 'Vertebral_arteryr'], [C6, 'Vertebra_C6']]);
  const usgSol = new Map([[C5,true], [C6Kok,true], [Ms,true], [As,false]]);
  return { grup, objects, steps, usgYapilar, usgSol, trafik, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, K, C5, C6Kok, As, Ms, Kar, Ij, krikoid } };
}
