/*
 * Satranç arama motoru (aiWorker içine gömülür, bağımlılığı yoktur).
 * 0x88 tahta, negamax + alfa-beta (PVS), iteratif derinleştirme, transpozisyon tablosu,
 * killer/history sıralaması, şah uzatması, null-move, geç hamle azaltması, sessizlik araması.
 * Puanlar sırası gelen taraf açısındandır; mat = MATE - (kökten uzaklık).
 */
var SatEngine = (() => {
  const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6;           // siyah = taş | 8
  const MATE = 30000, MATE_BOUND = 29000, INF = 32000, MAX_PLY = 64;
  const VAL = [0, 100, 320, 330, 500, 900, 0];
  const EP = 1, CASTLE = 2, DOUBLE = 3;
  const DIR = { 2: [-33, -31, -18, -14, 14, 18, 31, 33], 3: [-17, -15, 15, 17], 4: [-16, -1, 1, 16], 5: [-17, -16, -15, -1, 1, 15, 16, 17] };
  DIR[6] = DIR[5];
  const CH = '.pnbrqk';

  // ---- Konum tabloları (beyaz açısından, a8 = 0)
  const PST = {
    [P]: [0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
    [N]: [-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
    [B]: [-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
    [R]: [0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
    [Q]: [-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
    [K]: [-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20],
  };
  const KING_EG = [-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50];
  const PASSED_MG = [0, 60, 40, 24, 12, 6, 4, 0], PASSED_EG = [0, 140, 90, 55, 30, 16, 10, 0]; // satır (0 = 8. yatay)
  const MG = [], EG = [];
  for (let p = 0; p < 16; p++) {
    MG[p] = new Int16Array(128); EG[p] = new Int16Array(128);
    const t = p & 7; if (t < 1 || t > 6) continue;
    for (let s = 0; s < 128; s++) {
      if (s & 0x88) continue;
      const i = (p & 8 ? 7 - (s >> 4) : s >> 4) * 8 + (s & 7);
      MG[p][s] = VAL[t] + PST[t][i];
      EG[p][s] = VAL[t] + (t === K ? KING_EG[i] : t === P ? (PST[P][i] >> 1) + 10 : PST[t][i]);
    }
  }

  // ---- Zobrist (sabit tohum: her çalışmada aynı)
  let seed = 0x2F6E2B1;
  // Üreteç doğrusal OLMAMALI (xorshift gibi): yoksa h1 ve h2 bağımlı olur, farklı konumlar TT'de karışır.
  const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return (t ^ t >>> 14) | 0; };
  const table = n => Int32Array.from({ length: n }, rnd);
  const Z1 = table(16 * 128), Z2 = table(16 * 128), ZC1 = table(16), ZC2 = table(16), ZE1 = table(8), ZE2 = table(8), ZT1 = rnd(), ZT2 = rnd();

  // ---- Tahta durumu
  const bd = new Uint8Array(128), king = [0, 0];
  let side = 0, castle = 0, ep = -1, half = 0, h1 = 0, h2 = 0, sp = 0;
  const uCap = new Uint8Array(1024), uCastle = new Uint8Array(1024), uEp = new Int16Array(1024), uHalf = new Int16Array(1024), uH1 = new Int32Array(1024), uH2 = new Int32Array(1024);
  let gh1 = [], gh2 = [];                                    // oyunda daha önce görülen konumlar
  const CMASK = new Uint8Array(128).fill(15);
  CMASK[116] = 15 ^ 3; CMASK[119] = 15 ^ 1; CMASK[112] = 15 ^ 2; CMASK[4] = 15 ^ 12; CMASK[7] = 15 ^ 4; CMASK[0] = 15 ^ 8;

  const put = (p, s) => { bd[s] = p; h1 ^= Z1[p << 7 | s]; h2 ^= Z2[p << 7 | s]; };
  const del = s => { const p = bd[s]; bd[s] = 0; h1 ^= Z1[p << 7 | s]; h2 ^= Z2[p << 7 | s]; };
  const sq = a => (56 - a.charCodeAt(1)) * 16 + a.charCodeAt(0) - 97;
  const alg = s => String.fromCharCode(97 + (s & 7), 56 - (s >> 4));
  // Geçerken alma karesi yalnızca gerçekten alabilecek piyon varsa konumun parçasıdır.
  const epUsable = s => {
    if (s < 0) return false;
    const pw = side << 3 | P, back = side ? -16 : 16;
    return (!(s + back + 1 & 0x88) && bd[s + back + 1] === pw) || (!(s + back - 1 & 0x88) && bd[s + back - 1] === pw);
  };
  const setEp = s => { if (ep >= 0) { h1 ^= ZE1[ep & 7]; h2 ^= ZE2[ep & 7]; } ep = s; if (ep >= 0) { h1 ^= ZE1[ep & 7]; h2 ^= ZE2[ep & 7]; } };

  function load(fen) {
    const f = fen.split(' '); bd.fill(0); h1 = h2 = 0; sp = 0; ep = -1;
    let s = 0;
    for (const c of f[0]) {
      if (c === '/') s = (s & 0x70) + 16;
      else if (c >= '1' && c <= '8') s += +c;
      else { const t = CH.indexOf(c.toLowerCase()), p = c === c.toLowerCase() ? t | 8 : t; put(p, s); if (t === K) king[p >> 3] = s; s++; }
    }
    side = f[1] === 'b' ? 1 : 0; if (side) { h1 ^= ZT1; h2 ^= ZT2; }
    castle = 0; for (const c of f[2] || '-') castle |= { K: 1, Q: 2, k: 4, q: 8 }[c] || 0;
    h1 ^= ZC1[castle]; h2 ^= ZC2[castle];
    if (f[3] && f[3] !== '-' && epUsable(sq(f[3]))) setEp(sq(f[3]));
    half = +f[4] || 0;
  }
  /** s karesi "by" renginin tehdidi altında mı? */
  function attacked(s, by) {
    const c = by << 3, pd = by ? -16 : 16; let t;
    if (!((t = s + pd - 1) & 0x88) && bd[t] === (c | P)) return true;
    if (!((t = s + pd + 1) & 0x88) && bd[t] === (c | P)) return true;
    for (let i = 0; i < 8; i++) { t = s + DIR[2][i]; if (!(t & 0x88) && bd[t] === (c | N)) return true; }
    for (let i = 0; i < 8; i++) {
      const d = DIR[5][i], diag = d & 1 && (d > 1 || d < -1); t = s + d;
      if (!(t & 0x88) && bd[t] === (c | K)) return true;
      while (!(t & 0x88)) { const p = bd[t]; if (p) { if (p === (c | Q) || p === (c | (diag ? B : R))) return true; break; } t += d; }
    }
    return false;
  }
  const inCheck = () => attacked(king[side], side ^ 1);

  /** Sözde yasal hamleler; capsOnly: yalnızca alma ve vezire terfi. */
  function gen(out, capsOnly) {
    let n = 0; const us = side << 3, up = side ? 16 : -16, startRow = side ? 1 : 6, lastRow = side ? 7 : 0;
    for (let s = 0; s < 120; s++) {
      if (s & 0x88) { s += 7; continue; }
      const p = bd[s]; if (!p || (p & 8) !== us) continue;
      const t = p & 7;
      if (t === P) {
        let to = s + up;
        if (!(to & 0x88) && !bd[to]) {
          if (to >> 4 === lastRow) { out[n++] = s | to << 7 | Q << 14; if (!capsOnly) { out[n++] = s | to << 7 | N << 14; out[n++] = s | to << 7 | R << 14; out[n++] = s | to << 7 | B << 14; } }
          else if (!capsOnly) { out[n++] = s | to << 7; if (s >> 4 === startRow && !bd[to + up]) out[n++] = s | to + up << 7 | DOUBLE << 17; }
        }
        for (let k = -1; k < 2; k += 2) {
          to = s + up + k; if (to & 0x88) continue; const x = bd[to];
          if (x && (x & 8) !== us) {
            if (to >> 4 === lastRow) { out[n++] = s | to << 7 | Q << 14; if (!capsOnly) { out[n++] = s | to << 7 | N << 14; out[n++] = s | to << 7 | R << 14; out[n++] = s | to << 7 | B << 14; } }
            else out[n++] = s | to << 7;
          } else if (to === ep) out[n++] = s | to << 7 | EP << 17;
        }
        continue;
      }
      const ds = DIR[t], slide = t >= B && t <= Q;
      for (let i = 0; i < ds.length; i++) {
        let to = s + ds[i];
        while (!(to & 0x88)) {
          const x = bd[to];
          if (x) { if ((x & 8) !== us) out[n++] = s | to << 7; break; }
          if (!capsOnly) out[n++] = s | to << 7;
          if (!slide) break; to += ds[i];
        }
      }
      if (t === K && !capsOnly) {
        const kr = side ? 4 : 1, home = side ? 4 : 116, op = side ^ 1;
        if (s === home && castle & (kr | kr << 1) && !attacked(s, op)) {
          if (castle & kr && !bd[s + 1] && !bd[s + 2] && !attacked(s + 1, op)) out[n++] = s | s + 2 << 7 | CASTLE << 17;
          if (castle & kr << 1 && !bd[s - 1] && !bd[s - 2] && !bd[s - 3] && !attacked(s - 1, op)) out[n++] = s | s - 2 << 7 | CASTLE << 17;
        }
      }
    }
    return n;
  }
  /** Hamleyi oynar; kendi şahını tehdit altında bırakıyorsa geri alıp false döner. */
  function make(m) {
    const from = m & 127, to = m >> 7 & 127, pr = m >> 14 & 7, fl = m >> 17, p = bd[from];
    const cs = fl === EP ? to + (side ? -16 : 16) : to, cap = bd[cs];
    uCap[sp] = cap; uCastle[sp] = castle; uEp[sp] = ep; uHalf[sp] = half; uH1[sp] = h1; uH2[sp] = h2; sp++;
    if (cap) del(cs);
    del(from); put(pr ? side << 3 | pr : p, to);
    if ((p & 7) === K) {
      king[side] = to;
      if (fl === CASTLE) { const rf = to > from ? from + 3 : from - 4, rt = (from + to) >> 1, r = bd[rf]; del(rf); put(r, rt); }
    }
    half = cap || (p & 7) === P ? 0 : half + 1;
    const nc = castle & CMASK[from] & CMASK[to];
    if (nc !== castle) { h1 ^= ZC1[castle] ^ ZC1[nc]; h2 ^= ZC2[castle] ^ ZC2[nc]; castle = nc; }
    setEp(-1);
    side ^= 1; h1 ^= ZT1; h2 ^= ZT2;
    if (fl === DOUBLE && epUsable((from + to) >> 1)) setEp((from + to) >> 1);
    if (attacked(king[side ^ 1], side)) { unmake(m); return false; }
    return true;
  }
  function unmake(m) {
    const from = m & 127, to = m >> 7 & 127, pr = m >> 14 & 7, fl = m >> 17;
    side ^= 1; sp--;
    const p = pr ? side << 3 | P : bd[to]; bd[to] = 0; bd[from] = p;
    if (uCap[sp]) bd[fl === EP ? to + (side ? -16 : 16) : to] = uCap[sp];
    if ((p & 7) === K) { king[side] = from; if (fl === CASTLE) { const rf = to > from ? from + 3 : from - 4, rt = (from + to) >> 1; bd[rf] = bd[rt]; bd[rt] = 0; } }
    castle = uCastle[sp]; ep = uEp[sp]; half = uHalf[sp]; h1 = uH1[sp]; h2 = uH2[sp];
  }

  // ---- Değerlendirme
  const pawnFile = [new Uint8Array(10), new Uint8Array(10)], front = [new Uint8Array(10), new Uint8Array(10)];
  const PHASE = [0, 0, 1, 1, 2, 4, 0], MOB = [0, 0, 4, 4, 2, 1, 0];
  const pl = new Uint8Array(64);
  /** Statik puan (sırası gelen taraf açısından). */
  function evaluate() {
    let mg = 0, eg = 0, ph = 0, n = 0, minors = 0, heavy = 0; const bishops = [0, 0];
    pawnFile[0].fill(0); pawnFile[1].fill(0); front[0].fill(7); front[1].fill(0); // front: en gerideki piyon satırı
    for (let s = 0; s < 120; s++) {
      if (s & 0x88) { s += 7; continue; }
      const p = bd[s]; if (!p) continue;
      const c = p >> 3, t = p & 7, sg = c ? -1 : 1;
      mg += sg * MG[p][s]; eg += sg * EG[p][s]; ph += PHASE[t]; pl[n++] = s;
      if (t === P) {
        const f = (s & 7) + 1, r = s >> 4; pawnFile[c][f]++; heavy++;
        if (c) { if (pawnFile[1][f] === 1 || r < front[1][f]) front[1][f] = r; } else if (pawnFile[0][f] === 1 || r > front[0][f]) front[0][f] = r;
      } else if (t === N || t === B) { minors++; if (t === B) bishops[c]++; } else if (t !== K) heavy++;
    }
    if (!heavy && minors < 2) return 0;                      // yetersiz materyal
    if (bishops[0] > 1) { mg += 25; eg += 45; } if (bishops[1] > 1) { mg -= 25; eg -= 45; }
    for (let i = 0; i < n; i++) {
      const s = pl[i], p = bd[s], c = p >> 3, t = p & 7, sg = c ? -1 : 1, f = (s & 7) + 1, r = s >> 4, o = c ^ 1;
      if (t === P) {
        if (pawnFile[c][f] > 1) { mg -= sg * 8; eg -= sg * 14; }
        if (!pawnFile[c][f - 1] && !pawnFile[c][f + 1]) { mg -= sg * 12; eg -= sg * 12; }
        let passed = true;
        for (let g = f - 1; g <= f + 1 && passed; g++) if (g > 0 && g < 9 && pawnFile[o][g] && (c ? front[0][g] > r : front[1][g] < r)) passed = false;
        if (passed) { const k = c ? 7 - r : r; mg += sg * PASSED_MG[k]; eg += sg * PASSED_EG[k]; }
      } else if (t !== K) {
        let m = 0; const ds = DIR[t];
        for (let d = 0; d < ds.length; d++) { let to = s + ds[d]; while (!(to & 0x88)) { const x = bd[to]; if (!x || x >> 3 !== c) m++; if (x || t === N) break; to += ds[d]; } }
        mg += sg * MOB[t] * (m - 4); eg += sg * MOB[t] * (m - 4);
        if (t === R && !pawnFile[c][f]) { const v = pawnFile[o][f] ? 10 : 22; mg += sg * v; eg += sg * (v >> 1); }
      } else {                                               // şahın önündeki piyon kalkanı
        const up = c ? 16 : -16; let sh = 0;
        if (c ? r < 2 : r > 5) for (let k = -1; k < 2; k++) { const a = s + up + k; if (!(a & 0x88) && bd[a] === (c << 3 | P)) sh += 10; else if (!(a + up & 0x88) && bd[a + up] === (c << 3 | P)) sh += 5; }
        for (let g = f - 1; g <= f + 1; g++) if (g > 0 && g < 9 && !pawnFile[c][g]) sh -= 12;
        mg += sg * sh;
      }
    }
    if (ph > 24) ph = 24;
    let v = (mg * ph + eg * (24 - ph)) / 24;
    // Matı bitirmeye yardım: önde olan taraf rakip şahı kenara sürer, kendi şahını yaklaştırır.
    if (ph <= 8 && Math.abs(v) > 350) {
      const wk = king[v > 0 ? 0 : 1], lk = king[v > 0 ? 1 : 0], cx = Math.abs((lk & 7) * 2 - 7), cy = Math.abs((lk >> 4) * 2 - 7);
      const d = Math.max(Math.abs((wk & 7) - (lk & 7)), Math.abs((wk >> 4) - (lk >> 4)));
      v += (v > 0 ? 1 : -1) * ((cx + cy) * 5 + (7 - d) * 8);
    }
    v = Math.trunc(v * (100 - Math.min(half, 100) * .5) / 100); // 50 hamle kuralı yaklaşırken ilerleme iste
    return (side ? -v : v) + 8;
  }

  // ---- Arama
  const TT = 1 << 18, tK1 = new Int32Array(TT), tK2 = new Int32Array(TT), tM = new Int32Array(TT), tS = new Int16Array(TT), tD = new Int8Array(TT), tF = new Uint8Array(TT); // F: 1 tam, 2 alt sınır, 3 üst sınır
  const buf = Array.from({ length: MAX_PLY + 34 }, () => new Int32Array(256)), scr = Array.from({ length: MAX_PLY + 34 }, () => new Int32Array(256));
  const killer = new Int32Array(2 * (MAX_PLY + 34)), hist = new Int32Array(16 * 128);
  let nodes = 0, deadline = 0, aborted = false;
  const tick = () => { if ((++nodes & 1023) === 0 && Date.now() > deadline) aborted = true; return aborted; };

  /** Konum bu dalda ya da oyunda daha önce görüldü mü? (tekrar -> beraberlik) */
  function repeated() {
    for (let i = sp - 2, k = 2; i >= 0 && k <= half; i -= 2, k += 2) if (uH1[i] === h1 && uH2[i] === h2) return true;
    for (let i = gh1.length - 1; i >= 0; i--) if (gh1[i] === h1 && gh2[i] === h2) return true;
    return false;
  }
  function score(list, n, ply, ttm, sc) {
    for (let i = 0; i < n; i++) {
      const m = list[i], v = bd[m >> 7 & 127], a = bd[m & 127] & 7, pr = m >> 14 & 7;
      sc[i] = m === ttm ? 1e9 : v || pr || m >> 17 === EP ? 1e8 + (v ? VAL[v & 7] : m >> 17 === EP ? 100 : 0) * 16 + (pr ? VAL[pr] * 8 : 0) - (a === K ? 1000 : VAL[a])
        : m === killer[ply * 2] ? 9e7 : m === killer[ply * 2 + 1] ? 8e7 : hist[bd[m & 127] << 7 | m >> 7 & 127];
    }
  }
  function next(list, sc, i, n) {
    let b = i; for (let j = i + 1; j < n; j++) if (sc[j] > sc[b]) b = j;
    if (b !== i) { const m = list[i], s = sc[i]; list[i] = list[b]; sc[i] = sc[b]; list[b] = m; sc[b] = s; }
    return list[i];
  }
  function quiesce(alpha, beta, ply, qd) {
    if (tick()) return 0;
    const chk = qd > -6 && inCheck();
    let best = -INF;
    if (!chk) { best = evaluate(); if (best >= beta || ply >= MAX_PLY + 30) return best; if (best > alpha) alpha = best; }
    else if (ply >= MAX_PLY + 30) return evaluate();
    const list = buf[ply], sc = scr[ply], n = gen(list, !chk), stand = best; let legal = 0;
    score(list, n, ply, 0, sc);
    for (let i = 0; i < n; i++) {
      const m = next(list, sc, i, n), to = m >> 7 & 127;
      if (!chk) {
        const v = VAL[bd[to] & 7] || 100, a = VAL[bd[m & 127] & 7];
        if (!(m >> 14 & 7) && stand + v + 200 < alpha) continue;             // kazandırsa bile yetmez
        if (v + 50 < a && attacked(to, side ^ 1)) continue;                  // korunan ucuz taşa pahalı taş
      }
      if (!make(m)) continue; legal++;
      const s = -quiesce(-beta, -alpha, ply + 1, qd - 1); unmake(m);
      if (aborted) return 0;
      if (s > best) { best = s; if (s > alpha) { alpha = s; if (s >= beta) break; } }
    }
    return chk && !legal ? -MATE + ply : best;
  }
  function search(depth, alpha, beta, ply, nullOk) {
    if (repeated() || (half >= 100 && !inCheck())) return 0;
    if (alpha < -MATE + ply) alpha = -MATE + ply;                            // mat uzaklığı budaması
    if (beta > MATE - ply - 1) beta = MATE - ply - 1;
    if (alpha >= beta) return alpha;
    const chk = inCheck(); if (chk) depth++;                                 // şah uzatması
    if (depth <= 0 || ply >= MAX_PLY) return quiesce(alpha, beta, ply, 0);
    if (tick()) return 0;
    const ti = (h1 ^ h1 >>> 14) & TT - 1, pv = beta - alpha > 1; let ttm = 0;
    if (tK1[ti] === h1 && tK2[ti] === h2) {
      ttm = tM[ti];
      if (tD[ti] >= depth && !pv && half < 80) { let s = tS[ti]; if (s > MATE_BOUND) s -= ply; else if (s < -MATE_BOUND) s += ply; if (tF[ti] === 1 || (tF[ti] === 2 && s >= beta) || (tF[ti] === 3 && s <= alpha)) return s; }
    }
    if (!pv && !chk && nullOk && depth >= 3 && beta < MATE_BOUND && beta > -MATE_BOUND && hasPiece() && evaluate() >= beta) {
      uCap[sp] = 0; uCastle[sp] = castle; uEp[sp] = ep; uHalf[sp] = half; uH1[sp] = h1; uH2[sp] = h2; sp++;
      setEp(-1); side ^= 1; h1 ^= ZT1; h2 ^= ZT2; const oh = half; half = 0;
      const s = -search(depth - 3 - (depth > 6 ? 1 : 0), -beta, -beta + 1, ply + 1, false);
      sp--; side ^= 1; half = oh; ep = uEp[sp]; h1 = uH1[sp]; h2 = uH2[sp];
      if (aborted) return 0; if (s >= beta) return s > MATE_BOUND ? beta : s;
    }
    const list = buf[ply], sc = scr[ply], n = gen(list, false), a0 = alpha; let best = -INF, bm = 0, legal = 0;
    score(list, n, ply, ttm, sc);
    for (let i = 0; i < n; i++) {
      const m = next(list, sc, i, n), to = m >> 7 & 127, quiet = !bd[to] && !(m >> 14 & 7) && m >> 17 !== EP, pc = bd[m & 127];
      if (!make(m)) continue; legal++;
      let s;
      if (legal === 1) s = -search(depth - 1, -beta, -alpha, ply + 1, true);
      else {
        let red = quiet && depth >= 3 && legal > 3 && !chk && !inCheck() ? 1 + (legal > 10 ? 1 : 0) + (depth > 6 ? 1 : 0) : 0;
        s = -search(depth - 1 - red, -alpha - 1, -alpha, ply + 1, true);
        if (s > alpha && red && !aborted) s = -search(depth - 1, -alpha - 1, -alpha, ply + 1, true);
        if (s > alpha && s < beta && !aborted) s = -search(depth - 1, -beta, -alpha, ply + 1, true);
      }
      unmake(m); if (aborted) return 0;
      if (s > best) {
        best = s; bm = m;
        if (s > alpha) {
          alpha = s;
          if (s >= beta) {
            if (quiet) { if (killer[ply * 2] !== m) { killer[ply * 2 + 1] = killer[ply * 2]; killer[ply * 2] = m; } const k = pc << 7 | to; hist[k] += depth * depth; if (hist[k] > 5e7) for (let j = 0; j < hist.length; j++) hist[j] >>= 1; }
            break;
          }
        }
      }
    }
    if (!legal) return chk ? -MATE + ply : 0;
    tK1[ti] = h1; tK2[ti] = h2; tM[ti] = bm; tD[ti] = Math.min(depth, 100); tF[ti] = best >= beta ? 2 : best > a0 ? 1 : 3;
    tS[ti] = best > MATE_BOUND ? best + ply : best < -MATE_BOUND ? best - ply : best;
    return best;
  }
  const hasPiece = () => { const c = side << 3; for (let s = 0; s < 120; s++) { if (s & 0x88) { s += 7; continue; } const p = bd[s]; if (p && (p & 8) === c && (p & 7) > P && (p & 7) < K) return true; } return false; };

  /**
   * Kökten arama. margin > 0 ise en iyiye "margin" kadar yakın hamlelerin GERÇEK puanı da hesaplanır.
   * Yarıda kalan derinliğin sonuçları kullanılmaz. Dönüş: puana göre sıralı [{from,to,promotion,score}].
   */
  function analyse(fen, { depth = 6, ms = 500, margin = 0, history = [] } = {}) {
    gh1 = []; gh2 = [];
    for (const f of history) { load(f); gh1.push(h1); gh2.push(h2); }
    load(fen); hist.fill(0); killer.fill(0); tK1.fill(0); tK2.fill(0); tF.fill(0);
    nodes = 0; aborted = false; deadline = Date.now() + ms;
    const raw = new Int32Array(256), n = gen(raw, false); let moves = [];
    for (let i = 0; i < n; i++) if (make(raw[i])) { unmake(raw[i]); moves.push(raw[i]); }
    if (!moves.length) return { lines: [], depth: 0, nodes: 0 };
    const sc = new Int32Array(256), tmp = Int32Array.from(moves); score(tmp, moves.length, 0, 0, sc);
    moves = moves.map((m, i) => [m, sc[i]]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
    let done = moves.map(m => ({ m, s: 0 })), reached = 0;
    for (let d = 1; d <= depth && d < MAX_PLY; d++) {
      // 1. derinlik bütçeden bağımsız tamamlanır; böylece her zaman hesaplanmış bir hamle vardır.
      const limit = deadline; if (d === 1) deadline = Infinity;
      const res = []; let best = -INF;
      for (const m of moves) {
        make(m);
        const a = best === -INF ? -INF : best - margin - 1; let s;
        if (margin || best === -INF) s = -search(d - 1, -INF, -a, 1, true);
        else { s = -search(d - 1, -best - 1, -best, 1, true); if (s > best && !aborted) s = -search(d - 1, -INF, -best, 1, true); }
        unmake(m); if (aborted) break;
        res.push({ m, s }); if (s > best) best = s;
      }
      deadline = limit;
      if (aborted) break;
      res.sort((x, y) => y.s - x.s); done = res; moves = res.map(x => x.m); reached = d;
      if (Math.abs(res[0].s) > MATE_BOUND && MATE - Math.abs(res[0].s) <= d) break; // en kısa mat bulundu
      if (moves.length === 1 && d >= 4) break;
    }
    return { depth: reached, nodes, lines: done.map(({ m, s }) => ({ from: alg(m & 127), to: alg(m >> 7 & 127), promotion: m >> 14 & 7 ? CH[m >> 14 & 7] : undefined, score: s })) };
  }

  /*
   * Seviyeler 1-20: derinlik, süre ve hata payı birlikte artar.
   * pay (santipiyon): en iyi hamleye bu kadar yakın hamleler de oynanabilir; insan gibi küçük hatalar üretir.
   */
  const DEPTH = [1, 1, 2, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 8, 9, 10, 12, 14, 30];
  const LEVELS = DEPTH.map((depth, i) => ({ depth, ms: Math.round(150 + 2350 * (i / 19) ** 1.6), margin: i >= 14 ? 0 : Math.round(140 * ((14 - i) / 14) ** 1.3) }));

  function chooseMove(fen, level, history = [], rand = Math.random) {
    const L = LEVELS[Math.max(1, Math.min(20, Math.round(level) || 1)) - 1];
    const opening = +(fen.split(' ')[5] || 9) <= 4;          // açılışta hep aynı oyun oynanmasın
    const margin = Math.max(L.margin, opening ? 12 : 0);
    const { lines } = analyse(fen, { depth: L.depth, ms: L.ms, margin, history });
    if (!lines.length) return null;
    const top = lines[0].score;
    if (Math.abs(top) > MATE_BOUND) return lines[0];         // mat varsa ya da kaçınılmazsa en iyisi
    if (!margin) return lines[0];                            // pay yokken diğer puanlar kesin değil, yalnızca üst sınırdır
    const pool = lines.filter(l => top - l.score <= margin);
    const w = pool.map(l => Math.exp(-2 * (top - l.score) / (margin || 1)));
    let r = rand() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < pool.length; i++) if ((r -= w[i]) <= 0) return pool[i];
    return pool[0];
  }
  const mateIn = s => Math.abs(s) > MATE_BOUND ? Math.sign(s) * Math.ceil((MATE - Math.abs(s)) / 2) : null;

  // Test yardımcıları
  function perft(d) { if (!d) return 1; const l = new Int32Array(256), n = gen(l, false); let c = 0; for (let i = 0; i < n; i++) if (make(l[i])) { c += perft(d - 1); unmake(l[i]); } return c; }
  const hashOf = fen => { load(fen); return h1 + ':' + h2; };
  const staticEval = fen => { load(fen); return evaluate(); };
  return { analyse, chooseMove, mateIn, LEVELS, perft: (fen, d) => { load(fen); return perft(d); }, hashOf, staticEval };
})();
