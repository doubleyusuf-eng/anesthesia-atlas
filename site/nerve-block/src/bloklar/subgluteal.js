// Subgluteal siyatik blok (büyük trokanter ile iskiyal tüberosite arası; gluteus maksimusun derininde)
import * as THREE from 'three';
import { Arac, V, fmt, RENK, etiketKurucu, etiketler, kamera } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'subgluteal',
  ad: L({ tr: 'Subgluteal siyatik blok', en: 'Subgluteal sciatic block', es: 'Bloqueo ciático subglúteo' }),
  kisa: L({ tr: 'Subgluteal siyatik', en: 'Subgluteal sciatic', es: 'Ciático subglúteo' }),
  grup: L({ tr: 'Alt ekstremite', en: 'Lower limb', es: 'Miembro inferior' }),
  bolge: 'kalca',
  yatis: 'yuzustu',
  kur,
};

const SIY = 'Sciatic_nerver';
const PFK = 'Posterior_femoral_cutaneous_nerver';
const GM = 'Gluteus_maximus_muscler';
const GMED = 'Gluteus_medius_muscler';
const QF = 'Quadratus_femoris_muscler';
const BF = 'Long_head_of_biceps_femorisr';
const ST = 'Semitendinosus_muscler';
const SM = 'Semimembranosus_muscler';
const AM = 'Adductor_magnusr';
const IGA = 'Inferior_gluteal_arteryr';
const IGV = 'Inferior_gluteal_veinsr';

function kur(anat, isaretler) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, PROB, KESIT } = RENK;

  // Kemik işaretleri (Z-Anatomy işaret çizgilerinin kemik ucu)
  const GT = isaretler.trokanterMajor ? V(isaretler.trokanterMajor) : a.uc('Femurr', new THREE.Vector3(-1, 0.3, 0), () => true, 0.02);
  const IT = isaretler.iskiyalTuber ? V(isaretler.iskiyalTuber) : a.uc('Hip_boner', new THREE.Vector3(0, -1, -0.3), () => true, 0.02);

  // Seviye: iskiyal tüberositenin hemen altı (trokanter–tüberosite hattı, gluteus maksimusun alt yarısı)
  const yL = IT.y - 0.005;
  const sinir0 = a.merkez(SIY, (v) => Math.abs(v.y - yL) < 0.004);

  // Prob: arka yüzde transvers; iğne lateral uçtan (trokanter tarafı)
  const P = a.probYerlestir(sinir0, new THREE.Vector3(0, 0, -1), new THREE.Vector3(-1, 0, 0), { bas: 0.2, enCokDer: 15, alan: 0.02 });
  const { S, n, b, u } = P;
  const kesit = a.kesitci(P, { yariGenislik: 0.035, derinlik: 0.115 });
  const Sy = kesit(SIY, 0.004) || sinir0;
  const Gm = kesit(GM, 0.004, (v) => Math.abs(v.clone().sub(Sy).dot(u)) < 0.02 && v.clone().sub(Sy).dot(b) < 0);
  const Qf = kesit(QF, 0.004);
  const Hm = kesit([BF, ST, SM], 0.004);
  const Pf = kesit(PFK, 0.004);
  const Fm = kesit('Femurr', 0.004);
  const It = kesit('Hip_boner', 0.004);

  // Hedef: sinirin lateral kenarı, gluteus maksimusun derin fasyasının altı
  const T = Sy.clone().addScaledVector(u, 0.006).addScaledVector(b, -0.002);
  const ig = a.igneYolu(P, T, { enCok: 0.035, aci: 45 });
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;
  const sinirDerinlikCm = Sy.clone().sub(S).dot(b) * 100;
  const dGM = a.derinlikler(P, GM, { genislik: 0.008 });
  const gmAltCm = dGM ? dGM.alt * 100 : null;

  // Yüzey işaretleri: büyük trokanter (lateral), iskiyal tüberosite (medial), gluteal kıvrım
  const gtDeri = a.deriVur(GT.clone().add(new THREE.Vector3(-0.15, 0, -0.08)), new THREE.Vector3(0.88, 0, 0.47).normalize())?.p;
  const itDeri = a.deriVur(IT.clone().add(new THREE.Vector3(0, -0.02, -0.2)), new THREE.Vector3(0, 0.1, 1).normalize())?.p;
  // Gluteal kıvrım: gluteus maksimusun alt kenarının hizasında, prob ekseninde arka deri
  const gmAlt = Math.min(...a.verts(GM).filter((v) => Math.abs(v.x - S.x) < 0.02).map((v) => v.y));
  const kivrim = a.deriVur(new THREE.Vector3(S.x, gmAlt + 0.01, S.z - 0.15), new THREE.Vector3(0, 0, 1))?.p;

  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.115,
    kesitGenislik: 0.07,
    // Tek cephe lateralden sinirin çevresine ve gluteus maksimusun alt yüzü boyunca ilerler.
    // Derin uzantının ince alt gluteal damarları kesmemesi için yüzey payını artır.
    la: { tohum: [T], boyut: new THREE.Vector3(0.023, 0.011, 0.03), kas: 6, pay: 0.00045, plan: [GM, SIY] },
    isaretler: [[gtDeri, 0xffe14d], [itDeri, 0xffe14d], [kivrim, 0xffe14d], [S, 0x35e07a]],
  });

  // ---- Kameralar: arkadan (hasta yüzüstü) ----
  const genel = kamera(S.clone().add(new THREE.Vector3(0.0, 0.02, 0)), new THREE.Vector3(-0.35, 0.3, -1), 0.62);
  const orta = kamera(Sy.clone().add(new THREE.Vector3(0, 0.01, 0)), new THREE.Vector3(-0.45, 0.35, -0.85), 0.4);
  const yakin = kamera(S.clone().addScaledVector(b, 0.05), new THREE.Vector3(-0.3, 0.6, -0.75), 0.36);

  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.085).addScaledVector(u, -0.032);
  const odak = [SIY, PFK, GM, QF, BF, ST, SM, AM, IGA, IGV];
  const katmanYakin = { deri: 0.25, kas: 0.45, sinir: 1, arter: 1, ven: 1, kemik: 0.8, bag: 0.8 };

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: 'Hasta yüzüstü ya da blok tarafı yukarıda yan yatış (kalça ve diz hafif bükülü). Lateralde büyük trokanter, medialde iskiyal tüberosite elle bulunur. Prob bu iki kemik çıkıntıyı birleştiren hatta, transvers konacak; gluteal kıvrım bu hattın birkaç santimetre altındadır.',
        en: 'Patient prone, or lateral decubitus with the block side up (hip and knee slightly flexed). Palpate the greater trochanter laterally and the ischial tuberosity medially. The probe will be placed transversely on the line joining these two bony prominences; the gluteal crease is a few centimetres below this line.',
        es: 'Paciente en decúbito prono, o en decúbito lateral con el lado a bloquear hacia arriba (cadera y rodilla ligeramente flexionadas). Palpe el trocánter mayor lateralmente y la tuberosidad isquiática medialmente. La sonda se colocará en transversal sobre la línea que une estas dos prominencias óseas; el pliegue glúteo está unos centímetros por debajo de esta línea.',
      }),
      katman: { deri: 1, kemik: 0.8 },
      vurgu: ['Femurr', 'Hip_boner'],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'Büyük trokanter', en: 'Greater trochanter', es: 'Trocánter mayor' }), gtDeri, SARI, 0.07, 0.06],
        [L({ tr: 'İskiyal tüberosite', en: 'Ischial tuberosity', es: 'Tuberosidad isquiática' }), itDeri, SARI, -0.11, 0.04],
        [L({ tr: 'Gluteal kıvrım', en: 'Gluteal crease', es: 'Pliegue glúteo' }), kivrim, SARI, -0.09, -0.06],
        [L({ tr: 'Prob seviyesi', en: 'Probe level', es: 'Nivel de la sonda' }), S, PROB, 0.1, -0.06],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Subgluteal boşluk', en: 'Subgluteal space', es: 'Espacio subglúteo' }),
      metin: L({
        tr: 'Siyatik sinir pelvisten piriformisin altından çıkar ve gluteus maksimusun derininde, gemelli–obturator internus ve kuadratus femorisin üzerinden aşağı iner. Büyük trokanter ile iskiyal tüberosite arasındaki bu yağlı fasyal aralık (subgluteal boşluk) blok bölgesidir. Arka femoral kutanöz sinir ve inferior gluteal damarlar sinirin yakınındadır; distalde sinir biseps femoris uzun başının altından geçer.',
        en: 'The sciatic nerve leaves the pelvis below the piriformis and descends deep to the gluteus maximus, over the gemelli–obturator internus and the quadratus femoris. This fatty fascial interval between the greater trochanter and the ischial tuberosity (the subgluteal space) is the block site. The posterior femoral cutaneous nerve and the inferior gluteal vessels lie close to the nerve; distally the nerve passes beneath the long head of biceps femoris.',
        es: 'El nervio ciático sale de la pelvis por debajo del piriforme y desciende profundo al glúteo mayor, sobre los gemelos–obturador interno y el cuadrado femoral. Este intervalo fascial graso entre el trocánter mayor y la tuberosidad isquiática (el espacio subglúteo) es el lugar del bloqueo. El nervio cutáneo femoral posterior y los vasos glúteos inferiores están próximos al nervio; distalmente, el nervio pasa por debajo de la cabeza larga del bíceps femoral.',
      }),
      katman: { deri: 0.3, kas: 0.75, sinir: 1, arter: 1, ven: 1, kemik: 0.8, bag: 0.8 },
      vurgu: [SIY],
      odak,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'Siyatik sinir', en: 'Sciatic nerve', es: 'Nervio ciático' }), a.merkez(SIY, (v) => Math.abs(v.y - yL - 0.04) < 0.006), SARI],
        [L({ tr: 'Gluteus maksimus', en: 'Gluteus maximus', es: 'Glúteo mayor' }), a.merkez(GM, (v) => Math.abs(v.y - yL - 0.05) < 0.01 && v.x > S.x - 0.03 && v.x < S.x + 0.03), KAS],
        [L({ tr: 'Kuadratus femoris', en: 'Quadratus femoris', es: 'Cuadrado femoral' }), a.merkez(QF), KAS],
        [L({ tr: 'Biseps femoris (uzun baş)', en: 'Biceps femoris (long head)', es: 'Bíceps femoral (cabeza larga)' }), a.merkez(BF, (v) => Math.abs(v.y - yL + 0.06) < 0.01), KAS],
        [L({ tr: 'Arka femoral kutanöz sinir', en: 'Posterior femoral cutaneous nerve', es: 'Nervio cutáneo femoral posterior' }), a.merkez(PFK, (v) => Math.abs(v.y - yL + 0.04) < 0.008), SARI],
        [L({ tr: 'İnferior gluteal arter', en: 'Inferior gluteal artery', es: 'Arteria glútea inferior' }), a.merkez(IGA, (v) => v.y > yL + 0.03), KIRMIZI],
        [L({ tr: 'Büyük trokanter', en: 'Greater trochanter', es: 'Trocánter mayor' }), GT, KEMIK],
        [L({ tr: 'İskiyal tüberosite', en: 'Ischial tuberosity', es: 'Tuberosidad isquiática' }), IT, KEMIK],
      ], { olcek: 0.75, uzaklik: 0.06 }),
      etiketOlcek: 0.75,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: `Prob hattın iki ucuna kaydırıldığında lateralde büyük trokanter, medialde iskiyal tüberosite hiperekoik kemik çizgisi ve akustik gölgesi olarak görülür (bu modelde sinir tüberositeye daha yakın; trokanter görüntü alanının lateralinde kalıyor). Aralarında, gluteus maksimusun parlak derin fasyasının hemen altında siyatik sinir yassı, oval ya da üçgen hiperekoik bir yapıdır; derininde kuadratus femoris (daha aşağıda adduktor magnus) bulunur. Bölge derin olduğundan genellikle konveks prob kullanılır. Bu modelde sinir ≈ ${fmt(sinirDerinlikCm)} cm derinde${gmAltCm ? `; gluteus maksimusun derin yüzü ≈ ${fmt(gmAltCm)} cm` : ''}.`,
        en: `When the probe is slid to either end of the line, the greater trochanter (laterally) and the ischial tuberosity (medially) appear as hyperechoic bony lines with acoustic shadowing (in this model the nerve is closer to the tuberosity; the trochanter lies lateral to the field of view). Between them, just beneath the bright deep fascia of the gluteus maximus, the sciatic nerve is a flattened, oval or triangular hyperechoic structure; deep to it lies the quadratus femoris (further distally, the adductor magnus). Because the region is deep, a curvilinear probe is usually used. In this model the nerve is ≈ ${fmt(sinirDerinlikCm)} cm deep${gmAltCm ? `; deep surface of gluteus maximus ≈ ${fmt(gmAltCm)} cm` : ''}.`,
        es: `Al deslizar la sonda hacia cada extremo de la línea, el trocánter mayor (lateral) y la tuberosidad isquiática (medial) aparecen como líneas óseas hiperecoicas con sombra acústica (en este modelo el nervio está más cerca de la tuberosidad; el trocánter queda lateral al campo de visión). Entre ambos, justo por debajo de la brillante fascia profunda del glúteo mayor, el nervio ciático es una estructura hiperecoica aplanada, oval o triangular; en profundidad está el cuadrado femoral (más distalmente, el aductor mayor). Como la región es profunda, suele usarse una sonda convexa. En este modelo el nervio está a ≈ ${fmt(sinirDerinlikCm)} cm de profundidad${gmAltCm ? `; cara profunda del glúteo mayor ≈ ${fmt(gmAltCm)} cm` : ''}.`,
      }),
      katman: katmanYakin,
      vurgu: [SIY],
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Siyatik sinir', en: 'Sciatic nerve', es: 'Nervio ciático' }), Sy, SARI],
        [L({ tr: 'Gluteus maksimus', en: 'Gluteus maximus', es: 'Glúteo mayor' }), Gm, KAS],
        [L({ tr: 'Kuadratus femoris', en: 'Quadratus femoris', es: 'Cuadrado femoral' }), Qf, KAS],
        [L({ tr: 'Hamstring başlangıcı', en: 'Hamstring origin', es: 'Origen de los isquiotibiales' }), Hm, KAS],
        [L({ tr: 'Büyük trokanter / femur', en: 'Greater trochanter / femur', es: 'Trocánter mayor / fémur' }), Fm, KEMIK],
        [L({ tr: 'İskiyal tüberosite', en: 'Ischial tuberosity', es: 'Tuberosidad isquiática' }), It, KEMIK],
        [L({ tr: 'Arka femoral kutanöz sinir', en: 'Posterior femoral cutaneous nerve', es: 'Nervio cutáneo femoral posterior' }), Pf, SARI],
      ], { olcek: 0.55, uzaklik: 0.045 }),
      etiketOlcek: 0.55,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Prob büyük trokanter ile iskiyal tüberositeyi birleştiren hatta transvers konur; prob işareti laterale (trokantere) bakar. İki kemik gölgesi ekranın iki yanında görülene kadar prob kaydırılır, sinir ortalanır. Sinir proksimale (piriformis altına) ve distale (gluteal kıvrımın altına) izlenerek doğrulanabilir.',
        en: 'The probe is placed transversely on the line joining the greater trochanter and the ischial tuberosity; the probe marker faces lateral (towards the trochanter). Slide the probe until the two bony shadows are seen on either side of the screen, and centre the nerve. The nerve can be confirmed by tracing it proximally (below the piriformis) and distally (below the gluteal crease).',
        es: 'La sonda se coloca en transversal sobre la línea que une el trocánter mayor y la tuberosidad isquiática; la marca de la sonda mira hacia lateral (hacia el trocánter). Deslice la sonda hasta ver una sombra ósea a cada lado de la pantalla y centre el nervio. El nervio puede confirmarse siguiéndolo en sentido proximal (bajo el piriforme) y distal (bajo el pliegue glúteo).',
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Prob (bu derinlikte\ngenellikle konveks)', en: 'Probe (usually curvilinear\nat this depth)', es: 'Sonda (a esta profundidad\nsuele ser convexa)' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → lateral', en: 'Probe marker → lateral', es: 'Marca de la sonda → lateral' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Siyatik sinir', en: 'Sciatic nerve', es: 'Nervio ciático' }), Sy, SARI],
      ], { olcek: 0.55, uzaklik: 0.045 }),
      etiketOlcek: 0.55,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, lateralden mediale: iğne probun lateral ucundan girer, gluteus maksimus geçilir ve uç, kasın derin fasyasının altında sinirin lateral kenarına yerleştirilir; sinire değmeden ve yüksek enjeksiyon basıncı olmadan. Alternatif olarak out-of-plane yaklaşım da kullanılır. Bu modelde giriş–hedef ≈ ${fmt(derinlikCm)} cm, deriyle açı ≈ ${Math.round(aciDer)}°.`,
        en: `In-plane, lateral to medial: the needle enters at the lateral end of the probe, passes through the gluteus maximus, and the tip is placed at the lateral edge of the nerve beneath the muscle's deep fascia, without touching the nerve and without high injection pressure. An out-of-plane approach may be used as an alternative. In this model entry-to-target ≈ ${fmt(derinlikCm)} cm, angle to skin ≈ ${Math.round(aciDer)}°.`,
        es: `En plano, de lateral a medial: la aguja entra por el extremo lateral de la sonda, atraviesa el glúteo mayor y la punta se coloca en el borde lateral del nervio, bajo la fascia profunda del músculo, sin contactar el nervio y sin presión de inyección elevada. Como alternativa puede usarse un abordaje fuera de plano. En este modelo entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo con la piel ≈ ${Math.round(aciDer)}°.`,
      }),
      katman: katmanYakin,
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
        [`≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, E.clone().lerp(T, 0.5), BEYAZ],
        [L({ tr: 'Hedef: sinirin lateral kenarı,\ngluteus maksimus fasyası altı', en: 'Target: lateral edge of nerve,\nbeneath gluteus maximus fascia', es: 'Objetivo: borde lateral del nervio,\nbajo la fascia del glúteo mayor' }), T, CAMGOBEGI],
      ], { olcek: 0.55, uzaklik: 0.045 }),
      etiketOlcek: 0.55,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'İlaç gluteus maksimusun derin fasyası altında sinirin çevresine yayılır; sinir hipoekoik sıvı içinde "yüzer" gibi görünür. İlaç subgluteal boşlukta proksimale ve distale ilerler. Blok diz altında bacak ve ayağın büyük kısmını (safen bölgesi hariç) ve hamstringleri kapsar; arka femoral kutanöz sinir bu seviyede her zaman bloke olmayabilir. İlaç ve hacim kurum protokolüne göre belirlenir.',
        en: 'The LA spreads around the nerve beneath the deep fascia of the gluteus maximus; the nerve appears to "float" within hypoechoic fluid. The LA travels proximally and distally within the subgluteal space. The block covers most of the leg below the knee and the foot (except the saphenous territory) and the hamstrings; the posterior femoral cutaneous nerve may not always be blocked at this level. Drug and volume follow institutional protocol.',
        es: 'El AL se distribuye alrededor del nervio bajo la fascia profunda del glúteo mayor; el nervio parece "flotar" en líquido hipoecoico. El AL avanza en sentido proximal y distal dentro del espacio subglúteo. El bloqueo abarca la mayor parte de la pierna por debajo de la rodilla y del pie (excepto el territorio safeno) y los isquiotibiales; el nervio cutáneo femoral posterior no siempre se bloquea a este nivel. El fármaco y el volumen se ajustan al protocolo institucional.',
      }),
      katman: katmanYakin,
      vurgu: [SIY],
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik\nsinirin çevresinde', en: 'Local anesthetic\naround the nerve', es: 'Anestésico local\nalrededor del nervio' }), Sy, CAMGOBEGI],
        [L({ tr: 'Gluteus maksimus', en: 'Gluteus maximus', es: 'Glúteo mayor' }), Gm, KAS],
      ], { olcek: 0.55, uzaklik: 0.045 }),
      etiketOlcek: 0.55,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, sinirDerinlikCm, girisProbKenariCm, gmAltCm,
    metin: L({
      tr: `sinir derinliği ≈ ${fmt(sinirDerinlikCm)} cm, giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°`,
      en: `nerve depth ≈ ${fmt(sinirDerinlikCm)} cm, entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°`,
      es: `profundidad del nervio ≈ ${fmt(sinirDerinlikCm)} cm, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°`,
    }),
    kesitBulundu: { sinir: !!kesit(SIY, 0.004), gluteus: !!Gm, kuadratus: !!Qf, tuberosite: !!It },
  };
  const usgYapilar = new Map([[Sy, SIY], [Gm, GM], [Qf, QF], [Hm, [BF, ST, SM]], [It, 'Hip_boner'], [Pf, PFK], [Fm, 'Femurr']]);
  return { grup, objects, usgYapilar, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, Sy, GT, IT } };
}
