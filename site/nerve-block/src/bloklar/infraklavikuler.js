// İnfraklaviküler brakiyal pleksus bloğu (lateral sagital yaklaşım: korakoidin medialinde, kordlar aksiller arterin çevresinde)
import * as THREE from 'three';
import { Arac, V, fmt, RENK, etiketKurucu, etiketler, kamera } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'infraklavikuler',
  ad: L({ tr: 'İnfraklaviküler blok', en: 'Infraclavicular block', es: 'Bloqueo infraclavicular' }),
  kisa: L({ tr: 'İnfraklaviküler', en: 'Infraclavicular', es: 'Infraclavicular' }),
  grup: L({ tr: 'Üst ekstremite', en: 'Upper limb', es: 'Miembro superior' }),
  bolge: 'gogus',
  yatis: 'sirtustu',
  kur,
};

const ART = 'Axillary_arteryr';
const VEN = 'Axillary_veinr';
const PK = 'Posterior_cord_of_brachial_plexusr';
const MED = 'Median_nerver';
const ULN = 'Ulnar_nerver';
const LK = 'Lateral_cord_schematic', MK = 'Medial_cord_schematic';
const KORDLAR = [LK, MK, PK];
const on = ['superior','middle','inferior'].map(t => 'Anterior_division_of_' + t + '_trunk_of_brachial_plexusr');
const arka = on.map(ad => ad.replace('Anterior','Posterior'));
const lateral = L({ tr: 'Lateral kord', en: 'Lateral cord', es: 'Fascículo lateral' });
const medial = L({ tr: 'Medial kord', en: 'Medial cord', es: 'Fascículo medial' });
const PMJ = ['Clavicular_head_of_pectoralis_major_muscler', 'Sternocostal_head_of_pectoralis_major_muscler'];
const PMI = 'Pectoralis_minor_muscler';
const KLAV = 'Clavicler';

// Kaynakta arterin önünü deltoid örtüyor. Bu dersin şematik kesitinde
// pektoral katmanları göğüs duvarına, kordları arter çevresine uyarla.
// Kaynak probunun kraniyal, derin ve medial eksenleri ile çalışılır.
function aksilla(a, ref) {
  const yumusak = THREE.MathUtils.smoothstep;
  const agirlik = z => 1 - yumusak(Math.abs(z), 5, 28);
  const kas = (ad, dx, derinlik) => a.kesitUyarla(ref, ad, (x,y,z) => {
    const w = agirlik(z) * yumusak(x,-52,-15) * (1 - yumusak(x,28,75));
    return [w * dx, w * (derinlik(x+dx,y)-y)];
  }, 0.003);
  kas('Clavicular_part_of_deltoid_muscler', 22, (x,y) => y + 9);
  kas(PMJ[0], 20, (x,y) => 11.5 + 0.45*x + 0.4*(y-10));
  kas(PMI, 15, (x,y) => 18.1 + 0.42*x + 0.5*(y-24));
  // Kordların devamındaki sinirleri birlikte taşı, uçlarda kaymayı söndür.
  const kaydir = (adlar, dx, dy) => a.kesitUyarla(ref, adlar, (x,y,z) => {
    const w = agirlik(z) * (1 - yumusak(Math.hypot(x,y),63,100));
    return [w*dx, w*dy];
  });
  kaydir([PK, 'Radial_nerver', 'Superior_subscapular_nerver', 'Inferior_subscapular_nerver',
    'Thoracodorsal_nerver', ...arka.slice(0,2)], -6.9, -10.7);
  kaydir([on[0], on[1], 'Lateral_pectoral_nerver'], -4.1, -7.1);
  kaydir(on[2], 0.6, 1.5);
  kaydir(arka[2], -9, 4.5);
  kaydir('Cephalic_veinr', -2, 5.4);
  const S = ref.S.clone().addScaledVector(ref.u,0.003);
  const u = ref.u.clone().addScaledVector(ref.b,0.25).normalize();
  const b = ref.b.clone().addScaledVector(ref.u,-0.25).normalize();
  const deri = a.deriVur(S.clone().addScaledVector(b,-0.05),b);
  return { ...ref, S: deri.p, u, b, n: b.clone().negate() };
}

// Kaynakta ayrı lateral ve medial kordlar yok. Kordları kısa, kapalı
// hacimler olarak kur. Bu uyarlama yalnız infraklaviküler derse aittir.
function kordlariKur(a, P) {
  const anat = a.anat;
  const nokta = ([x,y,z]) => P.S.clone().addScaledVector(P.u,x/1000)
    .addScaledVector(P.b,y/1000).addScaledVector(P.mz,z/1000);
  function kord(ad, isim, yol) {
    const merkez = new THREE.CatmullRomCurve3(yol.map(nokta));
    const g = new THREE.CylinderGeometry(0.00145,0.00145,0.002,20,40);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const p = merkez.getPoint(THREE.MathUtils.clamp((pos.getY(i)*1000+1)/2,0,1));
      p.addScaledVector(P.u,pos.getX(i)).addScaledVector(P.b,pos.getZ(i));
      pos.setXYZ(i,p.x,p.y,p.z);
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g,anat.parts.get(PK).material.clone());
    m.name = ad;
    m.userData = { layer: 'sinir', ad: isim, aciklama: '', baseColor: anat.parts.get(PK).userData.baseColor,
      baseOpacity: 1, source: 'türetilmiş' };
    anat.parts.set(ad,m);
    anat.byLayer.sinir.push(m);
    anat.root.add(m);
  }
  // Distal dalların kaynakta kord olarak kullanılan proksimal bölümlerini
  // geriye al. Uzak seyri koruyup kesitte çift sinir görüntüsünü önle.
  function dal(ad, son) {
    const uc = a.uc(ad, P.mz, () => true, 0.018);
    const v = nokta(son).sub(uc).multiplyScalar(1000);
    const duzey = uc.clone().sub(P.S).dot(P.mz)*1000;
    a.kesitUyarla(P, ad, (x,y,z) => {
      const w = THREE.MathUtils.clamp((z+37)/(duzey+37),0,1);
      return [w*v.dot(P.u), w*v.dot(P.b), w*v.dot(P.mz)];
    });
  }
  const latSon = [4.8,27.1,-8], medSon = [-5,36.5,-8];
  dal(MED, latSon);
  dal(ULN, medSon);
  dal('Axillary_nerver', [1.5,39,-7]);
  kord(LK, lateral, [latSon, [8,25,-4], [10.5,24,0], [14.4,23.25,4], [17.5,22.8,7]]);
  kord(MK, medial, [medSon, [-1,35,-4], [2.5,32.8,0], [7,31,5], [13,30,10], [20,27,16]]);
}

function kur(anat, isaretler) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, MAVI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, PROB, KESIT, ORGAN } = RENK;

  // Korakoid çıkıntı (kemik işareti) ve parasagital kesit seviyesi: korakoidin ~2 cm medialı
  const kor = isaretler?.korakoid ? V(isaretler.korakoid) : a.uc('Scapular', new THREE.Vector3(0, 0, 1), () => true, 0.01);
  const xP = kor.x + 0.02;
  const A0 = a.merkez(ART, (v) => Math.abs(v.x - xP) < 0.004);

  // Prob: klavikulanın altında parasagital; uzun eksen kraniyal-kaudal, iğne kraniyal uçtan.
  // Önce deri normali bulunur, sonra prob arterin tam üstüne (normal doğrultusunda) ortalanır.
  const yukari = new THREE.Vector3(0, 1, 0);
  const P1 = a.probYerlestir(A0, new THREE.Vector3(0, 0.1, 1), yukari, { bas: 0.12, enCokDer: 15 });
  let P = a.probYerlestir(A0, P1.n, yukari, { bas: 0.12, enCokDer: 3 });
  // Probun kraniyal ucu klavikulanın kaudal kenarının altında kalmalı: gerekirse prob kaudale kaydırılır
  const klavKenar = (Q) => {
    const us = a.verts(KLAV).map((v) => v.clone().sub(Q.S)).filter((d) => Math.abs(d.dot(Q.mz)) < 0.01).map((d) => d.dot(Q.u));
    return us.length ? Math.min(...us) : Infinity;
  };
  const kayma = 0.021 - (klavKenar(P) - 0.004);
  if (kayma > 0) P = a.probYerlestir(A0.clone().addScaledVector(P.u, -kayma), P.n, yukari, { bas: 0.12, enCokDer: 3 });
  P = aksilla(a,P);
  kordlariKur(a,P);
  // Serratus anteriorun yüzeyel kenarını kordlardan ayır. İkinci
  // kaburgaya tutunan uçları ve kasın derin yüzünü yerinde bırak.
  const yumusak = THREE.MathUtils.smoothstep;
  a.kesitUyarla(P, 'Serratus_anterior_muscler', (x,y,z) => {
    const w = yumusak(z, 1, 9) * (1-yumusak(z,14,18.5))
      * yumusak(x,2,10) * (1-yumusak(x,23,34)) * (1-yumusak(y,33,44));
    return [0, 5.6*w];
  }, 0.002);

  const { S, n, b, u } = P;
  const kesit = a.kesitci(P, { derinlik: 0.07, yariGenislik: 0.03 });
  const yakinA = (r) => (v) => v.distanceTo(A0) < r;
  const Ak = a.kesitIci(P, ART, kesit(ART, 0.004) || A0);
  const Vk = a.kesitIci(P, VEN, kesit(VEN, 0.004, yakinA(0.03)));
  const Pmj = a.kesitIci(P, PMJ, kesit(PMJ, 0.004));
  const Pmi = a.kesitIci(P, PMI, kesit(PMI, 0.004));
  const Pkk = a.kesitIci(P, PK, kesit(PK, 0.005, yakinA(0.03)));
  const Lk = a.kesitIci(P, LK, Ak.clone().addScaledVector(u,0.005));
  const MedK = a.kesitIci(P, MK, Ak.clone().addScaledVector(u,-0.005));
  const Pl = a.kesitIci(P, 'Pleura', kesit('Pleura', 0.004), {levha:true, derinlik:0.055});
  const Kb = kesit(['Second_ribr', 'Third_ribr'], 0.004);

  // Arterin arka duvarının kraniyal tarafı.
  // Arka duvarı doğrudan kesit ışınında bul; komşu kesitlerin en derin noktasını alma.
  const yan = Ak.clone().sub(S).dot(u);
  const artDerin = a.isinDerinlik(P, ART, yan)[1] ?? Ak.clone().sub(S).dot(b) + 0.004;
  const T = S.clone().addScaledVector(u, yan + 0.0025).addScaledVector(b, artDerin + 0.002);

  const ig = a.igneYolu(P, T, { aci: 60, enAz: 0.002, enCok: 0.005 });
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;
  const arterDerinlikCm = Ak.clone().sub(S).dot(b) * 100;
  const hedefDerinlikCm = T.clone().sub(S).dot(b) * 100;
  const plevraDerinlikCm = Pl ? Pl.clone().sub(S).dot(b) * 100 : null;

  // Yüzey işaretleri: korakoid ve klavikula üzerindeki deri
  const ileri = new THREE.Vector3(0, 0.2, 1).normalize();
  const korDeri = a.deriVur(kor.clone().addScaledVector(ileri, 0.12), ileri.clone().negate())?.p;
  const klavLat = a.merkez(KLAV, (v) => Math.abs(v.x - xP) < 0.006);
  const klavDeri = klavLat && a.deriVur(klavLat.clone().add(new THREE.Vector3(0, 0.04, 0.12)), new THREE.Vector3(0, -0.3, -1).normalize())?.p;

  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.05,
    // Yayılımda üç kord ve arter aynı düzlemde sınır oluşturur.
    la: { tohum: [T], boyut: new THREE.Vector3(0.014, 0.0105, 0.014), kas: 5, pay: 0.00048, plan: [ART, ...KORDLAR], engel: [PMI] },
    isaretler: [[korDeri, 0xffe14d], [klavDeri, 0xffe14d], [S, 0x35e07a]],
  });

  // ---- Kameralar: hastanın sağ önünden; yakın görünüm parasagital kesiti yandan (lateralden) görür ----
  const genel = kamera(S.clone().add(new THREE.Vector3(0.03, -0.02, 0)), new THREE.Vector3(-0.35, 0.3, 1), 0.5);
  const orta = kamera(Ak.clone().lerp(S, 0.3), new THREE.Vector3(-0.3, 0.25, 1), 0.3);
  const yakin = kamera(Ak.clone().lerp(S, 0.4), new THREE.Vector3(-0.75, 0.2, 0.62), 0.27);

  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.055).addScaledVector(u, -0.019);
  const odak = [ART, VEN, ...KORDLAR, ...on, ...arka, ...PMJ, PMI, 'Cephalic_veinr', 'Thoraco-acromial_arteryr',
    'Lateral_pectoral_nerver', 'Medial_pectoral_nerver'];
  const katmanYakin = { deri: 0.25, kas: 0.35, sinir: 1, arter: 1, ven: 0.8, kemik: 0.3, organ: 0.15 };

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: 'Hasta sırtüstü, baş karşı tarafa hafif dönük. Kol yanda kalabilir; 90° abdüksiyon pleksusu yüzeyelleştirir ve klavikuladan uzaklaştırır. Korakoid çıkıntı palpe edilir. Prob korakoidin hemen medialinde, klavikulanın altında parasagital (gövdenin uzun eksenine paralel) konacak.',
        en: 'Patient supine, head turned slightly to the opposite side. The arm may stay at the side; 90° abduction makes the plexus more superficial and moves it away from the clavicle. Palpate the coracoid process. The probe will be placed just medial to the coracoid, below the clavicle, in a parasagittal plane (parallel to the long axis of the body).',
        es: 'Paciente en decúbito supino, con la cabeza ligeramente girada hacia el lado contrario. El brazo puede quedar junto al cuerpo; la abducción a 90° hace el plexo más superficial y lo aleja de la clavícula. Se palpa la apófisis coracoides. La sonda se colocará justo medial a la coracoides, por debajo de la clavícula, en un plano parasagital (paralelo al eje longitudinal del cuerpo).',
      }),
      katman: { deri: 1, kemik: 0.8 },
      vurgu: [KLAV, 'Scapular'],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'Korakoid çıkıntı', en: 'Coracoid process', es: 'Apófisis coracoides' }), korDeri, SARI, -0.08, 0.03],
        [L({ tr: 'Klavikula', en: 'Clavicle', es: 'Clavícula' }), klavDeri, SARI, -0.02, 0.07],
        [L({ tr: 'Prob yeri: korakoidin\nmedialı, klavikulanın altı', en: 'Probe site: medial to\ncoracoid, below clavicle', es: 'Lugar de la sonda: medial a\nla coracoides, bajo la clavícula' }), S, PROB, 0.08, -0.03],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Kordlar ve aksiller arter', en: 'Cords and axillary artery', es: 'Fascículos y arteria axilar' }),
      metin: L({
        tr: `Pektoralis minörün derininde lateral, medial ve posterior kordlar aksiller arterin ikinci kısmı çevresinde yer alır. Aksiller ven arterin kaudal ve medialindedir. Bu derste lateral ve medial kordlar şematik olarak eklenmiş, posterior kord ve çevre dokuların konumu uyarlanmıştır. Distal dallanmanın tamamı gösterilmez.`,
        en: `The lateral, medial and posterior cords surround the second part of the axillary artery deep to pectoralis minor. The axillary vein lies caudal and medial to the artery. The lateral and medial cords are schematic additions. The posterior cord and surrounding tissues have been repositioned. Distal branching is incomplete.`,
        es: `Los fascículos lateral, medial y posterior rodean la segunda porción de la arteria axilar, en profundidad al pectoral menor. La vena axilar es caudal y medial a la arteria. Se añadieron los fascículos lateral y medial de forma esquemática y se adaptó la posición del posterior y los tejidos vecinos. La ramificación distal es incompleta.`,
      }),
      katman: { deri: 0.3, kas: 0.5, sinir: 1, arter: 1, ven: 0.8, kemik: 0.9, organ: 0.2 },
      vurgu: KORDLAR,
      odak,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
        [L({ tr: 'Aksiller ven', en: 'Axillary vein', es: 'Vena axilar' }), Vk || a.merkez(VEN), MAVI],
        [L({ tr: 'Posterior kord', en: 'Posterior cord', es: 'Fascículo posterior' }), Pkk, SARI],
        [lateral, Lk, SARI], [medial, MedK, SARI],
        [L({ tr: 'Pektoralis minör', en: 'Pectoralis minor', es: 'Pectoral menor' }), a.merkez(PMI, (v) => Math.abs(v.x - xP) < 0.012), KAS],
        [L({ tr: 'Korakoid', en: 'Coracoid', es: 'Coracoides' }), kor, KEMIK],
      ], { olcek: 0.6, uzaklik: 0.05 }),
      etiketOlcek: 0.6,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: `Solda kraniyal, sağda kaudal taraf yer alır. Pektoralis majör ve minörün derininde aksiller arter ve ven seçilir. Bu örnekte lateral kord arterin kraniyalinde, posterior kord arkasında, medial kord ise kaudal ve derinindedir. Kordların konumu kişiden kişiye değişir. Venin basıyla kapanması simüle edilmez.`,
        en: `Cranial is on the left and caudal on the right. The axillary vessels lie deep to pectoralis major and minor. In this example the lateral cord is cranial to the artery, the posterior cord behind it and the medial cord caudal and deep to it. Positions vary. Venous compression is not simulated.`,
        es: `La izquierda es craneal y la derecha caudal. Los vasos axilares están profundos a los pectorales mayor y menor. En este ejemplo el fascículo lateral está craneal a la arteria, el posterior detrás y el medial caudal y profundo a ella. Las posiciones varían. No se simula la compresión venosa.`,
      }),
      katman: katmanYakin,
      vurgu: KORDLAR,
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Pektoralis majör', en: 'Pectoralis major', es: 'Pectoral mayor' }), Pmj, KAS],
        [L({ tr: 'Pektoralis minör', en: 'Pectoralis minor', es: 'Pectoral menor' }), Pmi, KAS],
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
        [L({ tr: 'Aksiller ven', en: 'Axillary vein', es: 'Vena axilar' }), Vk, MAVI],
        [L({ tr: 'Posterior kord', en: 'Posterior cord', es: 'Fascículo posterior' }), Pkk, SARI],
        [lateral, Lk, SARI], [medial, MedK, SARI],
        [L({ tr: 'Plevra', en: 'Pleura', es: 'Pleura' }), Pl, ORGAN],
      ], { olcek: 0.45, uzaklik: 0.04 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Lineer prob (iri hastada konveks gerekebilir) korakoidin hemen medialinde, klavikulanın altında parasagital konur; prob işareti kraniyale bakar. Arter kısa eksende yuvarlak görülene ve çevresindeki kordlar seçilene kadar prob hafifçe kaydırılır ve eğilir. Kordlar bu blokta derindedir; derinlik ayarı buna göre yapılır.',
        en: 'Place the linear probe (a curvilinear probe may be needed in larger patients) just medial to the coracoid, below the clavicle, in a parasagittal plane; probe marker facing cranial. Slide and tilt the probe slightly until the artery appears round in short axis and the surrounding cords can be identified. The cords are deep in this block; adjust the depth accordingly.',
        es: 'La sonda lineal (en pacientes corpulentos puede necesitarse una convexa) se coloca justo medial a la coracoides, por debajo de la clavícula, en plano parasagital; la marca de la sonda mira hacia craneal. Se desliza e inclina ligeramente la sonda hasta ver la arteria redonda en eje corto y distinguir los fascículos que la rodean. En este bloqueo los fascículos son profundos; ajuste la profundidad en consecuencia.',
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → kraniyal', en: 'Probe marker → cranial', es: 'Marca de la sonda → craneal' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
      ], { olcek: 0.45, uzaklik: 0.04 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Arterin arkasındaki hedef', en: 'Target behind the artery', es: 'Objetivo detrás de la arteria' }),
      metin: L({
        tr: `Şematik iğne çizgisi kraniyalden kaudale, pektoralis majör ve minör içinden geçerek aksiller arterin arka duvarı ile posterior kord arasındaki hedefe uzanır. Giriş yeri ve açı yalnızca bu modele aittir.`,
        en: `The schematic needle runs from cranial to caudal through pectoralis major and minor towards the space between the posterior arterial wall and the posterior cord. The entry point and angle are specific to this model.`,
        es: `La aguja esquemática pasa de craneal a caudal a través de los pectorales mayor y menor hacia el espacio entre la pared posterior de la arteria y el fascículo posterior. La entrada y el ángulo son específicos de este modelo.`,
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit', 'igne', 'giris', 'hedef'],
      usgYalniz: true,
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Pektoralis majör', en: 'Pectoralis major', es: 'Pectoral mayor' }), Pmj, KAS],
        [L({ tr: 'Pektoralis minör', en: 'Pectoralis minor', es: 'Pectoral menor' }), Pmi, KAS],
        [L({ tr: 'Posterior kord', en: 'Posterior cord', es: 'Fascículo posterior' }), Pkk, SARI],
        [L({ tr: 'Hedef\narterin arkasında', en: 'Target\nbehind artery', es: 'Objetivo\ndetrás de la arteria' }), T, CAMGOBEGI],
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
        [L({ tr: 'Plevra', en: 'Pleura', es: 'Pleura' }), Pl, ORGAN],
      ], { olcek: 0.45, uzaklik: 0.04 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: `Lokal anestezik, aksiller arterin arkasından başlayarak iki yanına doğru yayılır. Renkli kesitte mavi alanı üç kordun konumuyla karşılaştırın. Yayılım şematiktir. Tek enjeksiyonla tüm kordların çevrelenmesi garanti edilemez. Damar içi enjeksiyon ve pnömotoraks riski vardır.`,
        en: `The simulated injectate spreads from behind the axillary artery towards both sides. Compare the blue area with the three cords. A single injection does not guarantee coverage of all cords. Risks include intravascular injection and pneumothorax.`,
        es: `El líquido simulado se distribuye desde detrás de la arteria axilar hacia ambos lados. Compare la zona azul con los tres fascículos. Una inyección única no garantiza cubrir los tres. Existen riesgos de inyección intravascular y de neumotórax.`,
      }),
      katman: katmanYakin,
      vurgu: KORDLAR,
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      usgYalniz: true,
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik\narterin arkasında "U" biçiminde', en: 'Local anesthetic\nbehind the artery, "U" shape', es: 'Anestésico local\ndetrás de la arteria, en "U"' }), T, CAMGOBEGI],
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
        [lateral, Lk, SARI], [medial, MedK, SARI],
        [L({ tr: 'Posterior kord', en: 'Posterior cord', es: 'Fascículo posterior' }), Pkk, SARI],
      ], { olcek: 0.45, uzaklik: 0.04 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
  ];

  const olcum = {
    kaymaCm: Math.max(0, kayma) * 100,
    derinlikCm, aciDer, arterDerinlikCm, hedefDerinlikCm, plevraDerinlikCm, girisProbKenariCm,
    metin: L({
      tr: `aksiller arter derinliği ≈ ${fmt(arterDerinlikCm)} cm, hedef (arterin arkası) ≈ ${fmt(hedefDerinlikCm)} cm`,
      en: `axillary artery depth ≈ ${fmt(arterDerinlikCm)} cm, target (behind the artery) ≈ ${fmt(hedefDerinlikCm)} cm`,
      es: `profundidad de la arteria axilar ≈ ${fmt(arterDerinlikCm)} cm, objetivo (detrás de la arteria) ≈ ${fmt(hedefDerinlikCm)} cm`,
    }),
    kesitBulundu: { arter: !!kesit(ART, 0.004), ven: !!Vk, posteriorKord: !!Pkk, lateralKord: !!Lk, medialKord: !!MedK, pektoralisMajor: !!Pmj, pektoralisMinor: !!Pmi, plevra: !!Pl },
  };
  const usgYapilar = new Map([[Ak, ART], [Vk, VEN], [Lk, LK], [MedK, MK], [Pkk, PK], [Pmj, PMJ], [Pmi, PMI]]);
  const usgSol = new Map([[Pmj,false], [Pmi,false], [Ak,false], [Lk,true], [Pkk,true], [MedK,false], [T,false], [Vk,false]]);
  return { grup, objects, steps, usgYapilar, usgSol, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, A0, Ak, Vk, Pkk, Lk, MedK, Pmj, Pmi, Pl, Kb, kor } };
}
