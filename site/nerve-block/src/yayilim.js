// Lokal anestezik yayılımı: enjeksiyon noktasından başlayan sıvı cephesi (voksel ızgarada jeodezik uzaklık).
// Kurallar: damar, sinir, kemik ve organın (plevra…) içine giremez, çevresinden dolaşır; fasya tabakasını geçemez;
// kasın içine zor girer, kas yüzeyleri (fasyal plan) boyunca kolay ilerler. Sonuç, büyüyen yüzey kareleridir.
import * as THREE from 'three';

const SERT = new Set(['arter', 'ven', 'sinir', 'kemik', 'organ']);

/** Nokta–üçgen en yakın uzaklığın karesi (Ericson, RTCD 5.1.5) */
function ucgenUzaklik(p, a, b, c) {
  const abx = b[0] - a[0], aby = b[1] - a[1], abz = b[2] - a[2];
  const acx = c[0] - a[0], acy = c[1] - a[1], acz = c[2] - a[2];
  const apx = p[0] - a[0], apy = p[1] - a[1], apz = p[2] - a[2];
  const d1 = abx * apx + aby * apy + abz * apz, d2 = acx * apx + acy * apy + acz * apz;
  let v, w;
  if (d1 <= 0 && d2 <= 0) { v = 0; w = 0; } else {
    const bpx = p[0] - b[0], bpy = p[1] - b[1], bpz = p[2] - b[2];
    const d3 = abx * bpx + aby * bpy + abz * bpz, d4 = acx * bpx + acy * bpy + acz * bpz;
    const cpx = p[0] - c[0], cpy = p[1] - c[1], cpz = p[2] - c[2];
    const d5 = abx * cpx + aby * cpy + abz * cpz, d6 = acx * cpx + acy * cpy + acz * cpz;
    const vc = d1 * d4 - d3 * d2, vb = d5 * d2 - d1 * d6, va = d3 * d6 - d5 * d4;
    if (d3 >= 0 && d4 <= d3) { v = 1; w = 0; }
    else if (d6 >= 0 && d5 <= d6) { v = 0; w = 1; }
    else if (vc <= 0 && d1 >= 0 && d3 <= 0) { v = d1 / (d1 - d3); w = 0; }
    else if (vb <= 0 && d2 >= 0 && d6 <= 0) { v = 0; w = d2 / (d2 - d6); }
    else if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { w = (d4 - d3) / ((d4 - d3) + (d5 - d6)); v = 1 - w; }
    else { const t = 1 / (va + vb + vc); v = vb * t; w = vc * t; }
  }
  const x = apx - abx * v - acx * w, y = apy - aby * v - acy * w, z = apz - abz * v - acz * w;
  return x * x + y * y + z * z;
}

/** Yumuşak, yinelenebilir düzensizlik (−1..1): birkaç düşük frekanslı dalga */
function dalga(x, y, z, s) {
  return (Math.sin(x * 3.1 + s) * Math.cos(y * 2.7 - s * 1.3) + Math.sin(z * 3.7 + s * 0.7 + x * 1.9) * 0.8 + Math.cos(y * 4.3 + z * 2.1 + s * 2.1) * 0.6) / 2.4;
}

/**
 * @param anat      { parts, byLayer }
 * @param tohum     enjeksiyon noktaları (Vector3[])
 * @param eksenler  [e1, e2, e3] birim ve dik (genellikle prob u, b, mz)
 * @param boyut     engelsiz dokuda bu eksenlerdeki yarıçaplar (m)
 * @param kas       kas içinde ilerleme direnci (0 = yok); plan bloklarında yüksek
 * @param yoksay    dikkate alınmayacak parça adları; @param engel sert sayılacak ek parçalar (ör. bir kas)
 * @param plan      yapışılacak yüzeyler (parça adları): sıvı bu yüzeylerden ~3 mm'den fazla uzaklaşmaya direnir
 * @returns { merkez, kareler: BufferGeometry[] } — köşeler merkeze göre, bölge koordinatında
 */
export function laYayilim(anat, { tohum, eksenler, boyut, kas = 4, yoksay = [], engel = [], plan = [], duzensiz = 0.13, kareSayisi = 8, pay = 0.0003 }) {
  const [e1, e2, e3] = eksenler;
  const r = [boyut.x, boyut.y, boyut.z];
  const M = tohum[0].clone();
  const yerel = (p) => { const q = p.clone().sub(M); return [q.dot(e1), q.dot(e2), q.dot(e3)]; };
  const T = tohum.map(yerel);
  // Izgara kutusu (tohumların çevresi)
  const alt = [0, 1, 2].map((k) => Math.min(...T.map((t) => t[k])) - r[k] * 1.12);
  const ust = [0, 1, 2].map((k) => Math.max(...T.map((t) => t[k])) + r[k] * 1.12);
  const hac = (ust[0] - alt[0]) * (ust[1] - alt[1]) * (ust[2] - alt[2]);
  const h = Math.min(0.0009, Math.max(0.00042, Math.cbrt(hac / 130000)));
  const n = [0, 1, 2].map((k) => Math.ceil((ust[k] - alt[k]) / h) + 5);
  const o = alt.map((x) => x - 2 * h);
  const [nx, ny, nz] = n, N = nx * ny * nz;
  const ix = (i, j, k) => i + nx * (j + ny * k);
  const BS = 0.0016, BK = 0.0028, BP = 0.0055; // sert / kas / plan bandı
  const sert = new Float32Array(N).fill(BS); // işaretli uzaklık (içeride negatif)
  const kasDer = new Float32Array(N); // kas içi derinlik (0 = dışarıda)
  const yok = new Set(yoksay), ekSert = new Set(engel);

  const tara = (mesh, bant, levha) => {
    const g = mesh.geometry, P = g.attributes.position, I = g.index;
    g.boundingSphere || g.computeBoundingSphere();
    const c = yerel(g.boundingSphere.center), R = g.boundingSphere.radius + bant;
    for (let k = 0; k < 3; k++) if (c[k] + R < o[k] || c[k] - R > o[k] + n[k] * h) return null;
    const Q = new Float32Array(P.count * 3);
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i) - M.x, y = P.getY(i) - M.y, z = P.getZ(i) - M.z;
      Q[3 * i] = x * e1.x + y * e1.y + z * e1.z; Q[3 * i + 1] = x * e2.x + y * e2.y + z * e2.z; Q[3 * i + 2] = x * e3.x + y * e3.y + z * e3.z;
    }
    const d2 = new Float32Array(N).fill(Infinity);
    const a = [0, 0, 0], b = [0, 0, 0], cc = [0, 0, 0], p = [0, 0, 0], lo = [0, 0, 0], hi = [0, 0, 0];
    const say = I ? I.count : P.count, b2 = bant * bant;
    for (let t = 0; t < say; t += 3) {
      const A = 3 * (I ? I.getX(t) : t), B = 3 * (I ? I.getX(t + 1) : t + 1), C = 3 * (I ? I.getX(t + 2) : t + 2);
      let disi = false;
      for (let k = 0; k < 3; k++) {
        a[k] = Q[A + k]; b[k] = Q[B + k]; cc[k] = Q[C + k];
        lo[k] = Math.max(0, Math.ceil((Math.min(a[k], b[k], cc[k]) - bant - o[k]) / h));
        hi[k] = Math.min(n[k] - 1, Math.floor((Math.max(a[k], b[k], cc[k]) + bant - o[k]) / h));
        if (lo[k] > hi[k]) disi = true;
      }
      if (disi) continue;
      for (let z = lo[2]; z <= hi[2]; z++) for (let y = lo[1]; y <= hi[1]; y++) for (let x = lo[0]; x <= hi[0]; x++) {
        p[0] = o[0] + x * h; p[1] = o[1] + y * h; p[2] = o[2] + z * h;
        const u2 = ucgenUzaklik(p, a, b, cc);
        if (u2 > b2) continue;
        const i = ix(x, y, z);
        if (u2 < d2[i]) d2[i] = u2;
      }
    }
    return { d2, ic: levha ? null : icMi(Q, I, say) };
  };
  // İç/dış: üç eksende ızgara ışınlarıyla kesişim sayımı (tek = içeride), çoğunluk oyu. Kesik uçlu modellerde de sağlam.
  const icMi = (Q, I, say) => {
    const oy = new Uint8Array(N);
    for (let e = 0; e < 3; e++) {
      const p = (e + 1) % 3, q = (e + 2) % 3, sut = new Map();
      for (let t = 0; t < say; t += 3) {
        const A = 3 * (I ? I.getX(t) : t), B = 3 * (I ? I.getX(t + 1) : t + 1), C = 3 * (I ? I.getX(t + 2) : t + 2);
        // küçük kaydırma: ışın köşe ve kenarlara tam denk gelmesin
        const ax = (Q[A + p] - o[p]) / h + 1.7e-4, ay = (Q[A + q] - o[q]) / h + 2.3e-4, bx = (Q[B + p] - o[p]) / h + 1.7e-4, by = (Q[B + q] - o[q]) / h + 2.3e-4;
        const cx = (Q[C + p] - o[p]) / h + 1.7e-4, cy = (Q[C + q] - o[q]) / h + 2.3e-4;
        const x0 = Math.max(0, Math.ceil(Math.min(ax, bx, cx))), x1 = Math.min(n[p] - 1, Math.floor(Math.max(ax, bx, cx)));
        const y0 = Math.max(0, Math.ceil(Math.min(ay, by, cy))), y1 = Math.min(n[q] - 1, Math.floor(Math.max(ay, by, cy)));
        const alan = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay);
        if (x0 > x1 || y0 > y1 || Math.abs(alan) < 1e-12) continue;
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
          const v = ((x - ax) * (cy - ay) - (cx - ax) * (y - ay)) / alan, w = ((bx - ax) * (y - ay) - (x - ax) * (by - ay)) / alan;
          if (v < 0 || w < 0 || v + w > 1) continue;
          const k = x + n[p] * y;
          let L = sut.get(k); if (!L) sut.set(k, (L = []));
          L.push((Q[A + e] + v * (Q[B + e] - Q[A + e]) + w * (Q[C + e] - Q[A + e]) - o[e]) / h);
        }
      }
      for (const [k, L] of sut) {
        L.sort((x, y) => x - y);
        const c = [0, 0, 0]; c[p] = k % n[p]; c[q] = Math.floor(k / n[p]);
        for (let m = 0; m + 1 < L.length; m += 2) {
          for (let g = Math.max(0, Math.ceil(L[m])); g <= Math.min(n[e] - 1, Math.floor(L[m + 1])); g++) { c[e] = g; oy[ix(c[0], c[1], c[2])]++; }
        }
      }
    }
    for (let i = 0; i < N; i++) oy[i] = oy[i] >= 2 ? 1 : 0;
    return oy;
  };
  for (const m of anat.parts.values()) {
    const l = m.userData.layer;
    if (yok.has(m.name) || l === 'deri') continue;
    if (l === 'fasya') {
      const s = tara(m, BS, true);
      if (s) for (let i = 0; i < N; i++) if (s.d2[i] < Infinity) sert[i] = Math.min(sert[i], Math.sqrt(s.d2[i]) - h * 0.55);
    } else if (SERT.has(l) || ekSert.has(m.name)) {
      const s = tara(m, BS, false);
      if (!s) continue;
      const { ic } = s;
      for (let i = 0; i < N; i++) {
        const u = s.d2[i] < Infinity ? Math.sqrt(s.d2[i]) : BS;
        const d = ic[i] ? -u : u;
        if (d < sert[i]) sert[i] = d;
      }
    } else if (l === 'kas' && kas > 0) {
      const s = tara(m, BK, false);
      if (!s) continue;
      const { ic } = s;
      for (let i = 0; i < N; i++) if (ic[i]) kasDer[i] = Math.max(kasDer[i], s.d2[i] < Infinity ? Math.sqrt(s.d2[i]) : BK);
    }
  }
  // Yüzeye yapışan plan (ör. fasya iliaka altı, kaburga–serratus arası)
  const planU = plan.length ? new Float32Array(N).fill(BP) : null;
  for (const ad of plan) {
    const m = anat.parts.get(ad), s = m && tara(m, BP, true);
    if (s) for (let i = 0; i < N; i++) if (s.d2[i] < Infinity) planU[i] = Math.min(planU[i], Math.sqrt(s.d2[i]));
  }

  // Dijkstra: 26 komşu, eksene göre ölçekli adım × doku direnci
  const F = new Float64Array(N).fill(Infinity); // çift duyarlık: yuvarlama aynı vokseli yeniden kuyruğa sokmasın
  const yigin = [], anahtar = [];
  const ekle = (i, f) => {
    let c = yigin.length; yigin.push(i); anahtar.push(f);
    while (c > 0) { const q = (c - 1) >> 1; if (anahtar[q] <= f) break; yigin[c] = yigin[q]; anahtar[c] = anahtar[q]; c = q; }
    yigin[c] = i; anahtar[c] = f;
  };
  const al = () => {
    const i = yigin[0], f = anahtar[0], si = yigin.pop(), sf = anahtar.pop(), L = yigin.length;
    if (L) {
      let c = 0;
      for (;;) { let q = 2 * c + 1; if (q >= L) break; if (q + 1 < L && anahtar[q + 1] < anahtar[q]) q++; if (anahtar[q] >= sf) break; yigin[c] = yigin[q]; anahtar[c] = anahtar[q]; c = q; }
      yigin[c] = si; anahtar[c] = sf;
    }
    return [i, f];
  };
  const acik = (i) => sert[i] > pay;
  for (const t of T) {
    // Tohum engelin içindeyse en yakın açık voksel
    let en = -1, eu = Infinity;
    const s = t.map((x, k) => Math.round((x - o[k]) / h));
    const R = Math.ceil(0.005 / h);
    for (let z = Math.max(0, s[2] - R); z <= Math.min(nz - 1, s[2] + R); z++) for (let y = Math.max(0, s[1] - R); y <= Math.min(ny - 1, s[1] + R); y++) for (let x = Math.max(0, s[0] - R); x <= Math.min(nx - 1, s[0] + R); x++) {
      const u = (x - s[0]) ** 2 + (y - s[1]) ** 2 + (z - s[2]) ** 2 + (kasDer[ix(x, y, z)] > 0.0008 ? (0.002 / h) ** 2 : 0); // kas içi yerine yakındaki plan yeğlenir
      if (u < eu && acik(ix(x, y, z))) { eu = u; en = ix(x, y, z); }
    }
    if (en >= 0) { F[en] = 0; ekle(en, 0); }
  }
  const kom = [];
  for (let z = -1; z <= 1; z++) for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) if (x || y || z) kom.push([x, y, z, Math.hypot(x * h / r[0], y * h / r[1], z * h / r[2])]);
  const ss = (d, a, b) => { const t = Math.min(1, Math.max(0, (d - a) / (b - a))); return t * t * (3 - 2 * t); };
  const direnc = (i) => 1 + kas * ss(kasDer[i], 0.0006, 0.0024) + (planU ? 12 * ss(planU[i], 0.0026, 0.005) : 0);
  while (yigin.length) {
    const [i, f] = al();
    if (f > F[i] || f > 1.25) continue;
    const x = i % nx, y = Math.floor(i / nx) % ny, z = Math.floor(i / (nx * ny));
    if (x < 1 || y < 1 || z < 1 || x > nx - 2 || y > ny - 2 || z > nz - 2) continue;
    for (const [dx, dy, dz, w] of kom) {
      const j = i + dx + nx * (dy + ny * dz);
      if (!acik(j)) continue;
      const g = f + w * direnc(j);
      if (g < F[j]) { F[j] = g; ekle(j, g); }
    }
  }
  // Yüzey alanı G > 0 = sıvı (mm benzeri ölçek): cephe ile engel uzaklığının küçüğü
  const olc = Math.min(...r);
  const G0 = new Float32Array(N);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const q = ix(i, j, k);
    const f = F[q] === Infinity ? 2 : F[q];
    G0[q] = f + duzensiz * dalga((o[0] + i * h) / r[0], (o[1] + j * h) / r[1], (o[2] + k * h) / r[2], r[0] * 1000);
  }
  // Ulaşılmayan (engel) voksellerin değeri komşu sıvıdan gelsin: yüzeyi engel uzaklığı keser, basamak oluşmaz
  for (let tur = 0; tur < 2; tur++) {
    const eski = G0.slice();
    for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
      const q = ix(i, j, k);
      if (F[q] !== Infinity || acik(q) || sert[q] < -2.5 * h) continue; // açık ama ulaşılmamış = fasyanın öbür yüzü: kuru kalır
      let en = eski[q];
      for (const [dx, dy, dz] of kom) en = Math.min(en, eski[q + dx + nx * (dy + ny * dz)]);
      G0[q] = en;
    }
  }
  // iPACK: sıralı tohumlar geri çekilme ekseninde. Son hacmi değiştirmeden
  // erken karelerde cepheyi hareket eden uca göre sınırla.
  const yol = T.length > 1 ? T.at(-1)[0] : 0;
  const kareler = [];
  const G = new Float32Array(N);
  for (let s = 1; s <= kareSayisi; s++) {
    const tau = Math.cbrt(s / kareSayisi); // hacim zamanla doğrusal büyür
    for (let i = 0; i < N; i++) G[i] = Math.min((tau - G0[i]) * olc, sert[i] - pay);
    if (yol > 0 && s < kareSayisi) {
      const sinir = yol * s / kareSayisi + r[0] * tau;
      for (let i = 0; i < N; i++) G[i] = Math.min(G[i], sinir - (o[0] + i % nx * h));
    }
    kareler.push(yuzey(G, n, h, o, eksenler));
  }
  return { merkez: M, kareler };
}

/** Naive surface nets: G = 0 yüzeyi (G > 0 içeride); kapalı, dışa bakan üçgenler */
function yuzey(G, [nx, ny, nz], h, o, [e1, e2, e3]) {
  const V = [], I = [], no = new Int32Array(nx * ny * nz).fill(-1);
  const ix = (i, j, k) => i + nx * (j + ny * k);
  const ken = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const g = [0, 1, 2, 3, 4, 5, 6, 7].map((c) => G[ix(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))]);
    let m = 0;
    for (let c = 0; c < 8; c++) if (g[c] > 0) m |= 1 << c;
    if (m === 0 || m === 255) continue;
    let x = 0, y = 0, z = 0, s = 0;
    for (const [a, b] of ken) {
      if ((g[a] > 0) === (g[b] > 0)) continue;
      const t = g[a] / (g[a] - g[b]);
      x += (a & 1) + t * ((b & 1) - (a & 1)); y += ((a >> 1) & 1) + t * (((b >> 1) & 1) - ((a >> 1) & 1)); z += (a >> 2) + t * ((b >> 2) - (a >> 2)); s++;
    }
    const p = [o[0] + (i + x / s) * h, o[1] + (j + y / s) * h, o[2] + (k + z / s) * h];
    no[ix(i, j, k)] = V.length / 3;
    V.push(p[0] * e1.x + p[1] * e2.x + p[2] * e3.x, p[0] * e1.y + p[1] * e2.y + p[2] * e3.y, p[0] * e1.z + p[1] * e2.z + p[2] * e3.z);
  }
  const ters = e1.clone().cross(e2).dot(e3) < 0; // sol elli eksen takımında sarım çevrilir
  const dort = (a, b, c, d, cev) => { if (cev !== ters) I.push(a, c, b, a, d, c); else I.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const q = ix(i, j, k), g = G[q] > 0;
    if (g !== G[q + 1] > 0) dort(no[ix(i, j - 1, k - 1)], no[ix(i, j, k - 1)], no[q], no[ix(i, j - 1, k)], !g);
    if (g !== G[q + nx] > 0) dort(no[ix(i - 1, j, k - 1)], no[ix(i - 1, j, k)], no[q], no[ix(i, j, k - 1)], !g);
    if (g !== G[q + nx * ny] > 0) dort(no[ix(i - 1, j - 1, k)], no[ix(i, j - 1, k)], no[q], no[ix(i - 1, j, k)], !g);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3));
  g.setIndex(I);
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}
