// Femoral sinir bloğu: prob/iğne geometrisi modelin kendisinden hesaplanır.
import * as THREE from 'three';
import { Arac, V, centroid, fmt, RENK, etiketKurucu } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'femoral',
  ad: L({ tr: 'Femoral sinir bloğu', en: 'Femoral nerve block', es: 'Bloqueo del nervio femoral' }),
  kisa: 'Femoral',
  grup: L({ tr: 'Alt ekstremite', en: 'Lower limb', es: 'Miembro inferior' }),
  bolge: 'femoral',
  yatis: 'sirtustu',
  katmanAdlari: { fasya: L({ tr: 'Fasya iliaka', en: 'Fascia iliaca', es: 'Fascia ilíaca' }) },
  kur,
};

function kur(anat, isaretler) {
  const a = new Arac(anat);
  const verts = (name) => a.verts(name);
  const sias = V(isaretler.sias);
  const pt = V(isaretler.tuberkulumPubikum);
  const ligDir = sias.clone().sub(pt).normalize(); // mediale-aşağıdan laterale-yukarı
  const yLig = (x) => pt.y + ((x - pt.x) / (sias.x - pt.x)) * (sias.y - pt.y);

  // Femoral arterin ligamentin d metre altındaki merkezi
  const art = verts('Femoral_arteryr');
  const arterAltinda = (d1, d2) => centroid(art.filter((v) => {
    const dy = yLig(v.x) - v.y;
    return dy > d1 && dy < d2;
  }));
  const A2 = arterAltinda(0.005, 0.015);
  const A1 = arterAltinda(0.004, 0.012) || A2;

  // Kaynak modelde ligament oblik. Kısa eksen için probu transvers
  // doğrultuya döndür ve damarlarla sinirin orta noktasına kaydır.
  const on = new THREE.Vector3(0, 0, 1);
  const eksen = ligDir.clone().applyAxisAngle(on, THREE.MathUtils.degToRad(40));
  const P = a.probYerlestir(A2, on, eksen, { enCokDer: 20 });
  const bul = a.kesitci(P, { yariGenislik: 0.05 });
  const N0 = bul('Femoral_nerver', 0.002), V0 = bul('Femoral_veinr', 0.002);
  if (N0 && V0) {
    const dx = N0.clone().lerp(V0, 0.5).sub(P.S).dot(P.u);
    const bas = P.S.clone().addScaledVector(P.u, dx).addScaledVector(P.n, 0.025);
    P.S = a.deriVur(bas, P.b)?.p || P.S;
  }
  const { S, n, b, u } = P;
  // Türetilmiş fasya 5 mm örnekleme aralığı yüzünden siniri yer yer
  // kesiyor. Sinirin seyri boyunca yüzeyel sınırı yumuşat (prob eksenleri, mm).
  const yumusak = THREE.MathUtils.smoothstep;
  a.kesitUyarla(P, 'Fascia_iliaca_turetilmis', (x,y,z) => {
    const uzak = Math.abs(x - (11.9 + 0.43*z));
    const w = (1-yumusak(uzak, 2, 8)) * (1-yumusak(Math.abs(z), 13, 25));
    const sinir = 37.3 + 0.66*z;
    return [0, -w*Math.max(0, y-sinir)];
  }, 0.0015);

  // Komşu damarların kaynak yüzeyleri birbirine giriyor. Kısa eksendeki
  // konturu düzenle, merkezden uzakta kaynak çapına geri dön.
  const agirlik = z => 1-yumusak(Math.abs(z), 7, 18);
  a.kesitUyarla(P, 'Femoral_arteryr', (x,y,z) => {
    const w = agirlik(z);
    return [w*(-0.15*(x+2-0.43*z)), w*(-0.26*(y-38-1.05*z)-4.2*yumusak(z,0,9))];
  }, 0.002);
  a.kesitUyarla(P, 'Femoral_veinr', (x,y,z) => [-0.7*agirlik(z),0]);
  // Yüzeyel duyu dallarının damar lümenlerinden geçmesini önle.
  const dal = (ad, dx, dy, yuzey = 0) => a.kesitUyarla(P, ad, (x,y,z) => [
    dx * yumusak(z,-16,-9) * (1-yumusak(z,-8,0)), -(dy+yuzey*(1-yumusak(z,-16,-10))) * yumusak(z,-31,-18) * (1-yumusak(z,3,12))
  ],0.002);
  dal('Femoral_branch_of_genitofemoral_nerver', 3, 8.5);
  dal('Ilio-inguinal_nerver', -3, 5.5, 6);
  const kesit = a.kesitci(P);
  const N = kesit('Femoral_nerver');
  const Ak = kesit('Femoral_arteryr') || A2;
  const Vk = kesit('Femoral_veinr');
  const fasyaMesh = anat.parts.get('Fascia_iliaca_turetilmis');
  let F = null, fasYon = u;
  if (fasyaMesh && N) {
    a.ray.set(N.clone().add(n.clone().multiplyScalar(0.06)), b);
    const h = a.ray.intersectObject(fasyaMesh, false)[0];
    if (h) {
      F = h.point.clone();
      // Sinirin üzerindeki dar aralıkta yayılım ekseni fasyanın kesitteki teğeti
      fasYon = h.face.normal.clone().cross(P.mz).normalize();
      if (fasYon.dot(u) < 0) fasYon.negate();
    }
  }

  // Hedef: sinirin 5 mm lateralı, fasya iliakanın hemen derini (iliopsoas ile arası)
  const uT = N.clone().sub(S).dot(u) + 0.005;
  const fasD = a.isinDerinlik(P, 'Fascia_iliaca_turetilmis', uT)[0];
  const T = S.clone().addScaledVector(u, uT).addScaledVector(b, fasD !== undefined ? fasD + 0.0017 : N.clone().sub(S).dot(b));
  const ig = a.igneYolu(P, T);
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;
  const sinirDerinlikCm = N.clone().sub(S).dot(b) * 100;
  const arterDerinlikCm = Ak.clone().sub(S).dot(b) * 100;

  const nabizSk = a.deriVur(A1.clone().add(new THREE.Vector3(0, 0, 0.2)), new THREE.Vector3(0, 0, -1));
  const nabiz = nabizSk ? nabizSk.p : A1;
  const { grup, objects } = a.nesneler(P, {
    E, T,
    la: {
      tohum: [T], eksenler: [fasYon, fasYon.clone().cross(P.mz), P.mz],
      boyut: new THREE.Vector3(0.016, 0.005, 0.024), kas: 3, pay: 0.0002,
      plan: ['Fascia_iliaca_turetilmis', 'Femoral_nerver'],
    },
    isaretler: [[sias, 0xffe14d], [pt, 0xffe14d], [nabiz, 0xff5a4d]],
  });

  // ---- Etiket bağlantı noktaları ----
  const merkezAralik = (name, y1, y2) => centroid(verts(name).filter((v) => v.y > y1 && v.y < y2));
  const ligOrta = sias.clone().add(pt).multiplyScalar(0.5).add(new THREE.Vector3(0, -0.008, 0.003));
  const sart = merkezAralik('Sartorius_muscler', -0.09, -0.05);
  const add = merkezAralik('Adductor_longusr', -0.09, -0.05);
  const pek = merkezAralik('Pectineus_muscler', -0.05, -0.02);
  const onYuz = (pts, y1, y2) => {
    const sel = pts.filter((v) => v.y > y1 && v.y < y2).sort((p1, p2) => p2.z - p1.z);
    return centroid(sel.slice(0, Math.max(1, Math.ceil(sel.length / 4))));
  };
  const ilio = onYuz([...verts('Iliacus_muscler'), ...verts('Psoas_majorr')], -0.04, -0.005);
  const probUst = S.clone().add(n.clone().multiplyScalar(0.1));
  const isaretNokta = S.clone().add(u.clone().multiplyScalar(0.0215)).add(n.clone().multiplyScalar(0.011));
  const kesitNokta = S.clone().add(b.clone().multiplyScalar(0.045)).add(u.clone().multiplyScalar(-0.019));

  const off = (p, x, y, z) => (p ? p.clone().add(new THREE.Vector3(x, y, z)) : null);
  const { SARI, KIRMIZI, MAVI, YESIL, BEYAZ, PEMBE, CAMGOBEGI } = RENK;

  const genel = { hedef: [-0.045, -0.04, 0.02], konum: [-0.03, -0.01, 0.72] };
  // Uygulayıcının bakışı: sağ blokta hekim hastanın sağında, kasığa önden-yandan bakar (+z ön, -x sağ/lateral)
  const h3 = S.clone().addScaledVector(b, 0.03);
  const nav = { hedef: h3.toArray(), konum: h3.clone().add(new THREE.Vector3(-0.02, -0.03, 0.30)).toArray() };
  const h4 = S.clone().addScaledVector(b, 0.02).addScaledVector(u, 0.012);
  const yakin = { hedef: h4.toArray(), konum: h4.clone().add(new THREE.Vector3(-0.13, -0.03, 0.40)).toArray() };
  // Ekran düzleminde ofset (önden bakışta x: sağ-sol, y: yukarı-aşağı) + kameraya doğru biraz
  const ek = (p, dx, dy) => (p ? p.clone().add(new THREE.Vector3(dx, dy, 0.03)) : null);
  // Bloğun asıl yapıları; diğer damar/sinir/kaslar bu adımlarda soluklaşır
  const odak = ['Femoral_nerver', 'Femoral_arteryr', 'Femoral_veinr', 'External_iliac_arteryr', 'External_iliac_veinr',
    'Fascia_iliaca_turetilmis', 'Iliacus_muscler', 'Psoas_majorr', 'Inguinal_ligament_turetilmis'];

  const steps = [
    {
      baslik: L({ tr: 'Yüzey işaretleri', en: 'Surface landmarks', es: 'Referencias de superficie' }),
      metin: L({
        tr: 'Hasta sırtüstü, bacak düz ve hafif dış rotasyonda. SİAS ile tüberkülum pubikumu palpe et; aralarındaki çizgi inguinal ligamenttir. Femoral nabız ligamentin hemen altında, orta noktasının biraz medialinde alınır. Prob bu nabzın hemen distaline, inguinal kıvrıma konacak.',
        en: 'Patient supine, leg straight and slightly externally rotated. Palpate the ASIS and the pubic tubercle; the line between them is the inguinal ligament. The femoral pulse is felt just below the ligament, slightly medial to its midpoint. The probe will be placed just distal to this pulse, at the inguinal crease.',
        es: 'Paciente en decúbito supino, pierna extendida y en ligera rotación externa. Palpe la EIAS y el tubérculo púbico; la línea entre ambos es el ligamento inguinal. El pulso femoral se palpa justo por debajo del ligamento, ligeramente medial a su punto medio. La sonda se colocará justo distal a este pulso, en el pliegue inguinal.',
      }),
      katman: { deri: 1, kemik: 1, bag: 1 },
      vurgu: ['Inguinal_ligament_turetilmis'],
      goster: ['isaretler'],
      etiket: [
        [L({ tr: 'SİAS', en: 'ASIS', es: 'EIAS' }), sias, off(sias, -0.05, 0.03, 0.05), SARI],
        [L({ tr: 'Tüberkülum pubikum', en: 'Pubic tubercle', es: 'Tubérculo púbico' }), pt, off(pt, 0.05, -0.02, 0.06), SARI],
        [L({ tr: 'İnguinal ligament', en: 'Inguinal ligament', es: 'Ligamento inguinal' }), ligOrta, off(ligOrta, 0.0, 0.05, 0.07), BEYAZ],
        [L({ tr: 'Femoral nabız', en: 'Femoral pulse', es: 'Pulso femoral' }), nabiz, off(nabiz, 0.045, -0.05, 0.05), KIRMIZI],
      ],
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Femoral üçgen', en: 'Femoral triangle', es: 'Triángulo femoral' }),
      metin: L({
        tr: 'Femoral üçgeni yukarıda inguinal ligament, lateralde sartorius ve medialde adduktor longus sınırlar. Tabanı lateralde iliopsoas, medialde pektineus. Femoral sinir, arter ve ven bu üçgenin içinden uyluğa iner. Bu kesitte fasya, damar konturları ve iki yüzeyel duyu dalının seyri şematik olarak uyarlanmıştır.',
        en: 'The inguinal ligament bounds the femoral triangle superiorly, sartorius laterally and adductor longus medially. Its floor is the iliopsoas laterally and the pectineus medially. The femoral nerve, artery and vein descend through this triangle into the thigh. The fascia, vessel contours and course of two superficial sensory branches are schematic in this view.',
        es: 'El ligamento inguinal limita el triángulo femoral por arriba, el sartorio lateralmente y el aductor largo medialmente. Su suelo lo forman el iliopsoas lateralmente y el pectíneo medialmente. El nervio, la arteria y la vena femorales descienden por este triángulo hacia el muslo. La fascia, los contornos vasculares y el trayecto de dos ramas sensitivas superficiales son esquemáticos en este corte.',
      }),
      katman: { deri: 0.4, kas: 1, kemik: 1, bag: 1 },
      vurgu: ['Sartorius_muscler', 'Adductor_longusr'],
      goster: [],
      etiket: [
        [L({ tr: 'Sartorius\nlateral sınır', en: 'Sartorius\nlateral border', es: 'Sartorio\nlímite lateral' }), sart, off(sart, -0.07, -0.02, 0.07), '#e07a5f'],
        [L({ tr: 'Adduktor longus\nmedial sınır', en: 'Adductor longus\nmedial border', es: 'Aductor largo\nlímite medial' }), add, off(add, 0.07, -0.03, 0.07), '#e07a5f'],
        [L({ tr: 'İnguinal ligament\nüst sınır', en: 'Inguinal ligament\nsuperior border', es: 'Ligamento inguinal\nlímite superior' }), ligOrta, off(ligOrta, 0.0, 0.06, 0.07), BEYAZ],
        [L({ tr: 'İliopsoas (taban)', en: 'Iliopsoas (floor)', es: 'Iliopsoas (suelo)' }), ilio, off(ilio, -0.07, 0.04, 0.07), '#e07a5f'],
        [L({ tr: 'Pektineus (taban)', en: 'Pectineus (floor)', es: 'Pectíneo (suelo)' }), pek, off(pek, 0.07, 0.02, 0.07), '#e07a5f'],
      ],
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Sinir – Arter – Ven', en: 'Nerve – Artery – Vein', es: 'Nervio – Arteria – Vena' }),
      metin: L({
        tr: 'Lateralden mediale: Sinir – Arter – Ven. Arter ve ven femoral kılıfın içindedir; sinir kılıfın dışında, fasya iliakanın derininde ve iliopsoasın üzerindedir. Bu yüzden iğne ucunun fasya iliakanın altına geçmesi bloğun anahtarıdır.',
        en: 'From lateral to medial: Nerve – Artery – Vein. The artery and vein lie within the femoral sheath; the nerve lies outside the sheath, deep to the fascia iliaca and on the iliopsoas. Getting the needle tip beneath the fascia iliaca is therefore the key to the block.',
        es: 'De lateral a medial: Nervio – Arteria – Vena. La arteria y la vena están dentro de la vaina femoral; el nervio está fuera de la vaina, profundo a la fascia ilíaca y sobre el iliopsoas. Por ello, que la punta de la aguja pase por debajo de la fascia ilíaca es la clave del bloqueo.',
      }),
      katman: { deri: 0.2, kas: 0.3, fasya: 1, arter: 1, ven: 1, sinir: 1, kemik: 0.6, bag: 1 },
      vurgu: ['Femoral_nerver'],
      odak,
      goster: ['kesit'],
      etiket: [
        [L({ tr: 'Femoral sinir', en: 'Femoral nerve', es: 'Nervio femoral' }), N, ek(N, -0.055, 0.035), SARI],
        [L({ tr: 'Femoral arter', en: 'Femoral artery', es: 'Arteria femoral' }), Ak, ek(Ak, 0.01, 0.06), KIRMIZI],
        ...(Vk ? [[L({ tr: 'Femoral ven', en: 'Femoral vein', es: 'Vena femoral' }), Vk, ek(Vk, 0.055, 0.0), MAVI]] : []),
        ...(F ? [[L({ tr: 'Fasya iliaka (türetilmiş)', en: 'Fascia iliaca (derived)', es: 'Fascia ilíaca (derivada)' }), F, ek(F, -0.06, -0.035), YESIL]] : []),
      ],
      etiketOlcek: 0.6,
      kamera: nav,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Yüksek frekanslı lineer prob inguinal kıvrımda, arteri kısa eksende gösterecek şekilde yerleştirilir. Prob işareti hastanın lateraline bakar. Önce femoral arteri ekranın ortasına al. Sinir arterin lateralinde, iliopsoasın üzerinde ve fasya iliakanın altında hiperekoik oval/üçgen bir yapıdır. Derin femoral arter ayrılıyorsa probu biraz kraniyale kaydır.',
        en: 'A high-frequency linear probe is placed transversely at the inguinal crease, to show the artery in short axis. The probe marker faces the patient\'s lateral side. First centre the femoral artery on the screen. The nerve is a hyperechoic oval/triangular structure lateral to the artery, on the iliopsoas and beneath the fascia iliaca. If the deep femoral artery is branching off, slide the probe slightly cranially.',
        es: 'Se coloca una sonda lineal de alta frecuencia en transversal en el pliegue inguinal, para ver la arteria en eje corto. La marca de la sonda mira hacia el lado lateral del paciente. Primero centre la arteria femoral en la pantalla. El nervio es una estructura hiperecoica oval/triangular lateral a la arteria, sobre el iliopsoas y bajo la fascia ilíaca. Si se ve la salida de la arteria femoral profunda, deslice la sonda ligeramente en sentido craneal.',
      }),
      katman: { deri: 0.35, kas: 0.3, fasya: 0.8, arter: 1, ven: 1, sinir: 1, kemik: 0.5, bag: 1 },
      vurgu: [],
      odak,
      goster: ['prob', 'kesit'],
      etiket: [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, ek(probUst, 0.03, 0.07), BEYAZ],
        [L({ tr: 'Prob işareti → lateral', en: 'Probe marker → lateral', es: 'Marca de la sonda → lateral' }), isaretNokta, ek(isaretNokta, -0.06, 0.035), '#35e07a'],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, ek(kesitNokta, 0.075, -0.06), '#9fd8ff'],
        [L({ tr: 'Femoral sinir', en: 'Femoral nerve', es: 'Nervio femoral' }), N, ek(N, -0.06, -0.035), SARI],
      ],
      etiketOlcek: 0.6,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane yaklaşım: iğne probun lateral ucundan, kesit düzlemi içinde lateralden mediale ilerletilir; tüm şaft ekranda izlenir. Fasya iliaka geçilirken "pop" hissedilir. Uç, sinirin lateraline ve fasya iliakanın altına yerleştirilir; arter medialde kalır. Bu modelde giriş noktasından hedefe uzaklık ≈ ${fmt(derinlikCm)} cm, deriyle açı ≈ ${Math.round(aciDer)}°, sinir derinliği ≈ ${fmt(sinirDerinlikCm)} cm.`,
        en: `In-plane approach: the needle is advanced from the lateral end of the probe, lateral to medial within the scan plane; the whole shaft is followed on screen. A "pop" is felt as the fascia iliaca is crossed. The tip is placed lateral to the nerve and beneath the fascia iliaca; the artery stays medial. In this model the distance from entry point to target ≈ ${fmt(derinlikCm)} cm, angle to skin ≈ ${Math.round(aciDer)}°, nerve depth ≈ ${fmt(sinirDerinlikCm)} cm.`,
        es: `Abordaje en plano: la aguja avanza desde el extremo lateral de la sonda, de lateral a medial dentro del plano de corte; se sigue todo el cuerpo de la aguja en pantalla. Al atravesar la fascia ilíaca se percibe un "pop". La punta se coloca lateral al nervio y bajo la fascia ilíaca; la arteria queda medial. En este modelo la distancia del punto de entrada al objetivo ≈ ${fmt(derinlikCm)} cm, ángulo con la piel ≈ ${Math.round(aciDer)}°, profundidad del nervio ≈ ${fmt(sinirDerinlikCm)} cm.`,
      }),
      katman: { deri: 0.35, kas: 0.3, fasya: 0.8, arter: 1, ven: 1, sinir: 1, kemik: 0.5, bag: 1 },
      vurgu: [],
      odak,
      goster: ['prob', 'kesit', 'igne', 'giris', 'hedef'],
      etiket: [
        [L({
          tr: `İğne giriş noktası\nprob kenarının ~${fmt(girisProbKenariCm)} cm lateralı`,
          en: `Needle entry point\n~${fmt(girisProbKenariCm)} cm lateral to probe edge`,
          es: `Punto de entrada de la aguja\n~${fmt(girisProbKenariCm)} cm lateral al borde de la sonda`,
        }), E, ek(E, -0.05, 0.05), PEMBE],
        [`≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, E.clone().lerp(T, 0.5), ek(E.clone().lerp(T, 0.5), -0.085, 0.0), BEYAZ],
        [L({ tr: 'Hedef: fasya iliaka altı,\nsinirin lateralı', en: 'Target: beneath fascia iliaca,\nlateral to nerve', es: 'Objetivo: bajo la fascia ilíaca,\nlateral al nervio' }), T, ek(T, -0.06, -0.05), CAMGOBEGI],
        [L({ tr: 'Femoral arter', en: 'Femoral artery', es: 'Arteria femoral' }), Ak, ek(Ak, 0.055, -0.035), KIRMIZI],
      ],
      etiketOlcek: 0.6,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Negatif aspirasyondan sonra küçük fraksiyonlarla enjekte et. İyi bir yayılımda lokal anestezik fasya iliakanın altında sinirin çevresini sarar ve siniri iliopsoastan ayırır. İlaç ve hacim kurum protokolüne göre belirlenir.',
        en: 'After negative aspiration, inject in small increments. With good spread, the local anesthetic surrounds the nerve beneath the fascia iliaca and separates it from the iliopsoas. Drug and volume follow institutional protocol.',
        es: 'Tras aspiración negativa, inyecte en pequeñas fracciones. Con una buena distribución, el anestésico local rodea el nervio bajo la fascia ilíaca y lo separa del iliopsoas. El fármaco y el volumen se ajustan al protocolo institucional.',
      }),
      katman: { deri: 0.3, kas: 0.3, fasya: 0.7, arter: 1, ven: 1, sinir: 1, kemik: 0.5, bag: 1 },
      vurgu: ['Femoral_nerver'],
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      etiket: [
        [L({ tr: 'Lokal anestezik\nfasya iliaka altında', en: 'Local anesthetic\nbeneath fascia iliaca', es: 'Anestésico local\nbajo la fascia ilíaca' }), N, ek(N, -0.065, -0.035), CAMGOBEGI],
        [L({ tr: 'Femoral sinir', en: 'Femoral nerve', es: 'Nervio femoral' }), N, ek(N, -0.045, 0.05), SARI],
      ],
      etiketOlcek: 0.6,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, sinirDerinlikCm, arterDerinlikCm, girisProbKenariCm,
    metin: L({
      tr: `sinir derinliği ≈ ${fmt(sinirDerinlikCm)} cm, giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°`,
      en: `nerve depth ≈ ${fmt(sinirDerinlikCm)} cm, entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°`,
      es: `profundidad del nervio ≈ ${fmt(sinirDerinlikCm)} cm, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°`,
    }),
    kesitBulundu: { sinir: !!N, arter: !!Ak, ven: !!Vk, fasya: !!F },
  };
  const usgYapilar = new Map([[N, 'Femoral_nerver'], [Ak, 'Femoral_arteryr'], [Vk, 'Femoral_veinr'], [F, 'Fascia_iliaca_turetilmis']]);
  return { grup, objects, usgYapilar, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, N, Ak, Vk, F, sias, pt, nabiz } };
}
