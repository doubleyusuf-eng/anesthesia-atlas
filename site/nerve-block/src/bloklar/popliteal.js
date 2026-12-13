// Popliteal siyatik blok (siyatik sinirin tibial ve ortak peroneal dallara ayrıldığı yer)
import * as THREE from 'three';
import { Arac, fmt, RENK, etiketKurucu, etiketler, kamera, centroid } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'popliteal',
  ad: L({ tr: 'Popliteal siyatik blok', en: 'Popliteal sciatic block', es: 'Bloqueo ciático poplíteo' }),
  kisa: L({ tr: 'Popliteal siyatik', en: 'Popliteal sciatic', es: 'Ciático poplíteo' }),
  grup: L({ tr: 'Alt ekstremite', en: 'Lower limb', es: 'Miembro inferior' }),
  bolge: 'uyluk',
  yatis: 'yuzustu',
  kur,
};

const SIY = 'Sciatic_nerver';
const TIB = 'Tibial_nerver';
const PER = 'Common_fibular_nerver';
const ART = 'Popliteal_arteryr';
const VEN = 'Popliteal_veinr';
const BFL = 'Long_head_of_biceps_femorisr';
const BFS = 'Short_head_of_biceps_femorisr';
const ST = 'Semitendinosus_muscler';
const SM = 'Semimembranosus_muscler';

function kur(anat) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, MAVI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, PROB, KESIT } = RENK;

  // Ayrılma noktası: siyatik sinirin distal ucu
  const siy = a.verts(SIY);
  const yMin = Math.min(...siy.map((v) => v.y));
  const ayrilma = centroid(siy.filter((v) => v.y < yMin + 0.008));
  // Bu modelde 2 cm'de dalların orta noktası tibial sinirin içinde; aralığın açıldığı kesiti al.
  const yL = ayrilma.y - 0.028;
  // Eklem çizgisi ≈ femur kondillerinin alt ucu
  const eklemY = Math.min(...a.verts('Femurr').map((v) => v.y));

  const sinirMerkez = a.merkez([TIB, PER], (v) => Math.abs(v.y - yL) < 0.006);
  // Prob: uyluğun arka yüzünde transvers; iğne lateralden
  const P = a.probYerlestir(sinirMerkez, new THREE.Vector3(0, 0, -1), new THREE.Vector3(-1, 0, 0), { bas: 0.12, enCokDer: 10 });
  const { S, n, b, u } = P;
  const kesit = a.kesitci(P, { derinlik: 0.07 });
  const Tb = kesit(TIB, 0.004);
  const Pr = kesit(PER, 0.004);
  const Sy = kesit(SIY, 0.004);
  const Ar = kesit(ART, 0.004);
  const Vn = kesit(VEN, 0.004);
  const Bf = kesit([BFL, BFS]);
  const Sm = kesit([ST, SM]);
  const Fm = kesit('Femurr', 0.004);
  const N = Tb && Pr ? Tb.clone().lerp(Pr, 0.5) : (Sy || sinirMerkez);

  // Hedef: iki dalın arası, ortak paranöral kılıfın içi
  const T = N.clone();
  T.addScaledVector(P.mz, -T.clone().sub(S).dot(P.mz));
  const ig = a.igneYolu(P, T, { enCok: 0.035, aci: 40 });
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;
  const sinirDerinlikCm = N.clone().sub(S).dot(b) * 100;
  const ayrilmaEklemCm = (ayrilma.y - eklemY) * 100;

  // Yüzey işaretleri: popliteal kıvrım (≈ eklem çizgisi) ve hamstring tendonları
  const kivrim = a.deriVur(new THREE.Vector3(S.x, eklemY + 0.01, S.z - 0.15), new THREE.Vector3(0, 0, 1))?.p;
  // Tendonlar, fossanın yan sınırlarında eklem çizgisinin 2–5 cm üstünde ele gelir
  const tendonBandi = (v) => v.y > eklemY + 0.02 && v.y < eklemY + 0.05;
  const bfTendon = a.uc([BFL, BFS], new THREE.Vector3(-0.7, 0, -0.7).normalize(), tendonBandi, 0.08);
  const bfDeri = bfTendon && a.deriVur(bfTendon.clone().add(new THREE.Vector3(-0.05, 0, -0.1)), new THREE.Vector3(0.45, 0, 0.9).normalize())?.p;
  const stTendon = a.uc([ST, SM], new THREE.Vector3(0.7, 0, -0.7).normalize(), tendonBandi, 0.08);
  const stDeri = stTendon && a.deriVur(stTendon.clone().add(new THREE.Vector3(0.05, 0, -0.1)), new THREE.Vector3(-0.45, 0, 0.9).normalize())?.p;

  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.06,
    la: { tohum: [T], boyut: new THREE.Vector3(0.0095, 0.0085, 0.028), kas: 5, plan: [TIB, PER] },
    isaretler: [[kivrim, 0xffe14d], [bfDeri, 0xffe14d], [stDeri, 0xffe14d]],
  });

  // ---- Kameralar: arkadan (hasta yüzüstü) ----
  const genel = kamera(S.clone().add(new THREE.Vector3(0.0, -0.03, 0)), new THREE.Vector3(-0.3, 0.3, -1), 0.6);
  const orta = kamera(N.clone().add(new THREE.Vector3(0, 0.01, 0)), new THREE.Vector3(-0.35, 0.3, -0.9), 0.34);
  const yakin = kamera(N.clone().lerp(S, 0.35), new THREE.Vector3(-0.3, 0.45, -0.85), 0.28);

  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.05).addScaledVector(u, -0.019);
  const odak = [SIY, TIB, PER, ART, VEN, BFL, BFS, ST, SM];

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: 'Hasta yüzüstü (alternatif: yan yatış ya da sırtüstü bacak yükseltilmiş). Popliteal kıvrım, lateralde biseps femoris tendonu, medialde semitendinozus ve semimembranozus tendonları bulunur. Prob kıvrımın birkaç santimetre proksimalinde, transvers konacak.',
        en: 'Patient prone (alternatives: lateral decubitus, or supine with the leg elevated). Identify the popliteal crease, the biceps femoris tendon laterally, and the semitendinosus and semimembranosus tendons medially. The probe will be placed transversely a few centimetres proximal to the crease.',
        es: 'Paciente en decúbito prono (alternativas: decúbito lateral, o supino con la pierna elevada). Identifique el pliegue poplíteo, el tendón del bíceps femoral lateralmente y los tendones del semitendinoso y semimembranoso medialmente. La sonda se colocará en transversal unos centímetros proximal al pliegue.',
      }),
      katman: { deri: 1, kemik: 0.8 },
      vurgu: [],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'Popliteal kıvrım', en: 'Popliteal crease', es: 'Pliegue poplíteo' }), kivrim, SARI, 0.08, -0.03],
        [L({ tr: 'Biseps femoris tendonu\n(lateral)', en: 'Biceps femoris tendon\n(lateral)', es: 'Tendón del bíceps femoral\n(lateral)' }), bfDeri, SARI, 0.09, 0.02],
        [L({ tr: 'Semitendinozus tendonu\n(medial)', en: 'Semitendinosus tendon\n(medial)', es: 'Tendón del semitendinoso\n(medial)' }), stDeri, SARI, -0.09, 0.03],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Siyatik sinirin ayrılması', en: 'Sciatic nerve bifurcation', es: 'Bifurcación del nervio ciático' }),
      metin: L({
        tr: `Siyatik sinir popliteal fossanın üst köşesinde tibial (medial) ve ortak peroneal (lateral) sinirlere ayrılır; ayrılma seviyesi kişiden kişiye değişir. Bu modelde ayrılma, diz eklem çizgisinin ≈ ${fmt(ayrilmaEklemCm)} cm proksimalindedir. Popliteal arter ve ven sinirin derininde ve medialindedir.`,
        en: `At the superior apex of the popliteal fossa the sciatic nerve divides into the tibial (medial) and common peroneal (lateral) nerves; the level of division varies between individuals. In this model the bifurcation is ≈ ${fmt(ayrilmaEklemCm)} cm proximal to the knee joint line. The popliteal artery and vein lie deep and medial to the nerve.`,
        es: `En el vértice superior de la fosa poplítea, el nervio ciático se divide en los nervios tibial (medial) y peroneo común (lateral); el nivel de división varía entre individuos. En este modelo la bifurcación está ≈ ${fmt(ayrilmaEklemCm)} cm proximal a la línea articular de la rodilla. La arteria y la vena poplíteas están profundas y mediales al nervio.`,
      }),
      katman: { deri: 0.35, kas: 0.8, sinir: 1, arter: 1, ven: 1, kemik: 0.8 },
      vurgu: [SIY, TIB, PER],
      odak,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'Siyatik sinir', en: 'Sciatic nerve', es: 'Nervio ciático' }), a.merkez(SIY, (v) => v.y > ayrilma.y + 0.03 && v.y < ayrilma.y + 0.05), SARI],
        [L({ tr: 'Tibial sinir', en: 'Tibial nerve', es: 'Nervio tibial' }), a.merkez(TIB, (v) => v.y < ayrilma.y - 0.03 && v.y > ayrilma.y - 0.05), SARI],
        [L({ tr: 'Ortak peroneal sinir', en: 'Common peroneal nerve', es: 'Nervio peroneo común' }), a.merkez(PER, (v) => v.y < ayrilma.y - 0.02 && v.y > ayrilma.y - 0.04), SARI],
        [L({ tr: 'Popliteal arter', en: 'Popliteal artery', es: 'Arteria poplítea' }), a.merkez(ART, (v) => Math.abs(v.y - ayrilma.y + 0.04) < 0.005), KIRMIZI],
        [L({ tr: 'Biseps femoris', en: 'Biceps femoris', es: 'Bíceps femoral' }), a.merkez([BFL, BFS], (v) => Math.abs(v.y - ayrilma.y - 0.04) < 0.01), KAS],
        [L({ tr: 'Semimembranozus', en: 'Semimembranosus', es: 'Semimembranoso' }), a.merkez(SM, (v) => Math.abs(v.y - ayrilma.y - 0.04) < 0.01), KAS],
      ], { olcek: 0.7, uzaklik: 0.045 }),
      etiketOlcek: 0.7,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: 'Kıvrımın hemen üstünde popliteal arter (pulsatil) ve ven (basıyla kollabe) derindedir; tibial sinir onların yüzeyelinde, yuvarlak hiperekoik bir yapıdır. Prob proksimale kaydırılınca lateralden gelen ortak peroneal sinir tibial sinire yaklaşır ve birleşir. Probu hafif eğmek (tilt) sinirin parlaklığını artırır.',
        en: 'Just above the crease the popliteal artery (pulsatile) and vein (collapses with pressure) lie deep; the tibial nerve is a round hyperechoic structure superficial to them. As the probe is slid proximally, the common peroneal nerve approaches from lateral and joins the tibial nerve. Slightly tilting the probe increases the brightness of the nerve.',
        es: 'Justo por encima del pliegue, la arteria poplítea (pulsátil) y la vena (se colapsa con la presión) están en profundidad; el nervio tibial es una estructura hiperecoica redonda superficial a ellas. Al deslizar la sonda en sentido proximal, el nervio peroneo común se acerca desde lateral y se une al nervio tibial. Inclinar ligeramente la sonda (tilt) aumenta la brillantez del nervio.',
      }),
      katman: { deri: 0.25, kas: 0.4, sinir: 1, arter: 1, ven: 1, kemik: 0.7 },
      vurgu: [TIB, PER],
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Tibial sinir (medial)', en: 'Tibial nerve (medial)', es: 'Nervio tibial (medial)' }), Tb, SARI, -0.045, -0.03],
        [L({ tr: 'Ortak peroneal sinir (lateral)', en: 'Common peroneal nerve (lateral)', es: 'Nervio peroneo común (lateral)' }), Pr, SARI, 0.05, -0.02],
        [L({ tr: 'Popliteal arter', en: 'Popliteal artery', es: 'Arteria poplítea' }), Ar, KIRMIZI],
        [L({ tr: 'Popliteal ven', en: 'Popliteal vein', es: 'Vena poplítea' }), Vn, MAVI],
        [L({ tr: 'Biseps femoris', en: 'Biceps femoris', es: 'Bíceps femoral' }), Bf, KAS],
        [L({ tr: 'Semitendinozus /\nsemimembranozus', en: 'Semitendinosus /\nsemimembranosus', es: 'Semitendinoso /\nsemimembranoso' }), Sm, KAS],
        [L({ tr: 'Femur', en: 'Femur', es: 'Fémur' }), Fm, KEMIK],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Lineer prob popliteal kıvrımın üstünde transvers konur; prob işareti laterale bakar. Önce popliteal arter, sonra yüzeyelindeki tibial sinir bulunur; prob proksimale kaydırılarak iki dalın birleştiği seviye (ayrılma noktası) görüntülenir.',
        en: 'A linear probe is placed transversely above the popliteal crease; the probe marker faces lateral. First find the popliteal artery, then the tibial nerve superficial to it; the probe is slid proximally to image the level where the two branches join (the bifurcation).',
        es: 'Se coloca una sonda lineal en transversal por encima del pliegue poplíteo; la marca de la sonda mira hacia lateral. Primero se localiza la arteria poplítea y luego el nervio tibial superficial a ella; se desliza la sonda en sentido proximal para visualizar el nivel donde se unen las dos ramas (la bifurcación).',
      }),
      katman: { deri: 0.3, kas: 0.4, sinir: 1, arter: 1, ven: 1, kemik: 0.7 },
      vurgu: [],
      odak,
      goster: ['prob', 'kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → lateral', en: 'Probe marker → lateral', es: 'Marca de la sonda → lateral' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Tibial + peroneal sinir', en: 'Tibial + common peroneal nerves', es: 'Nervios tibial + peroneo común' }), N, SARI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, lateralden: iğne probun lateral ucundan, biseps femoris ile vastus lateralis arasındaki oluktan girer. Uç, ayrılma noktasında ya da hemen distalinde tibial ve ortak peroneal sinirlerin arasına, ortak paranöral kılıfın içine yerleştirilir; sinire değmeden ve yüksek enjeksiyon basıncı olmadan. Bu modelde giriş–hedef ≈ ${fmt(derinlikCm)} cm, deriyle açı ≈ ${Math.round(aciDer)}°, sinir derinliği ≈ ${fmt(sinirDerinlikCm)} cm.`,
        en: `In-plane, from lateral: the needle enters at the lateral end of the probe, through the groove between the biceps femoris and the vastus lateralis. At or just distal to the bifurcation, the tip is placed between the tibial and common peroneal nerves, inside the common paraneural sheath, without touching the nerve and without high injection pressure. In this model entry-to-target ≈ ${fmt(derinlikCm)} cm, angle to skin ≈ ${Math.round(aciDer)}°, nerve depth ≈ ${fmt(sinirDerinlikCm)} cm.`,
        es: `En plano, desde lateral: la aguja entra por el extremo lateral de la sonda, a través del surco entre el bíceps femoral y el vasto lateral. En la bifurcación o justo distal a ella, la punta se coloca entre los nervios tibial y peroneo común, dentro de la vaina paraneural común, sin contactar el nervio y sin presión de inyección elevada. En este modelo entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo con la piel ≈ ${Math.round(aciDer)}°, profundidad del nervio ≈ ${fmt(sinirDerinlikCm)} cm.`,
      }),
      katman: { deri: 0.3, kas: 0.4, sinir: 1, arter: 1, ven: 1, kemik: 0.7 },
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
        [L({ tr: 'Hedef: iki dalın arası,\nparanöral kılıf içi', en: 'Target: between the branches,\ninside paraneural sheath', es: 'Objetivo: entre ambas ramas,\ndentro de la vaina paraneural' }), T, CAMGOBEGI],
        [L({ tr: 'Popliteal arter', en: 'Popliteal artery', es: 'Arteria poplítea' }), Ar, KIRMIZI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Paranöral kılıf içindeki enjeksiyon her iki dalı birlikte saran halka ("çörek") görünümü verir ve kılıf boyunca proksimale-distale yayılır. Blok bacak ve ayağın büyük kısmını kapsar; safen sinir bölgesi (bacağın medial yüzü) için ayrıca adduktor kanal bloğu gerekebilir. İlaç ve hacim kurum protokolüne göre belirlenir.',
        en: 'Injection inside the paraneural sheath produces a ring ("doughnut") appearance surrounding both branches together and spreads proximally and distally along the sheath. The block covers most of the leg and foot; the saphenous territory (medial aspect of the leg) may additionally require an adductor canal block. Drug and volume follow institutional protocol.',
        es: 'La inyección dentro de la vaina paraneural produce una imagen en anillo ("donut") que rodea ambas ramas a la vez y se extiende en sentido proximal y distal a lo largo de la vaina. El bloqueo abarca la mayor parte de la pierna y el pie; el territorio safeno (cara medial de la pierna) puede requerir además un bloqueo del canal aductor. El fármaco y el volumen se ajustan al protocolo institucional.',
      }),
      katman: { deri: 0.25, kas: 0.4, sinir: 1, arter: 1, ven: 1, kemik: 0.7 },
      vurgu: [TIB, PER, SIY],
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik\nparanöral kılıf içinde', en: 'Local anesthetic\ninside paraneural sheath', es: 'Anestésico local\ndentro de la vaina paraneural' }), N, CAMGOBEGI],
        [L({ tr: 'Popliteal arter', en: 'Popliteal artery', es: 'Arteria poplítea' }), Ar, KIRMIZI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, sinirDerinlikCm, girisProbKenariCm, ayrilmaEklemCm,
    metin: L({
      tr: `sinir derinliği ≈ ${fmt(sinirDerinlikCm)} cm, giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°; ayrılma eklem çizgisinin ≈ ${fmt(ayrilmaEklemCm)} cm üstünde`,
      en: `nerve depth ≈ ${fmt(sinirDerinlikCm)} cm, entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°; bifurcation ≈ ${fmt(ayrilmaEklemCm)} cm above the joint line`,
      es: `profundidad del nervio ≈ ${fmt(sinirDerinlikCm)} cm, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°; bifurcación ≈ ${fmt(ayrilmaEklemCm)} cm por encima de la línea articular`,
    }),
    kesitBulundu: { tibial: !!Tb, peroneal: !!Pr, arter: !!Ar, ven: !!Vn, biseps: !!Bf },
  };
  const usgYapilar = new Map([[Tb, TIB], [Pr, PER], [Ar, ART], [Vn, VEN], [Bf, [BFL, BFS]], [Sm, [ST, SM]], [Fm, 'Femurr']]);
  return { grup, objects, usgYapilar, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, N, Tb, Pr, Ar, Vn, ayrilma } };
}
