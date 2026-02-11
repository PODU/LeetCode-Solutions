// state = (mask of people already at the destination, boat side, current stage). n <= 12, k <= 5,
// m <= 5, so the state space is 2^n * 2 * m -- run Dijkstra over continuous total time
// - Boat at base: pick any non-empty group (subset of base people, size <= k) to cross. Crossing time
// d = max(time in group) * mul[stage]; stage advances by floor(d) % m; boat moves to destination
// stage advances by floor(rt) % m; boat moves to base
// goal: everyone at destination with the boat there. Return -1 if unreachable. A small epsilon guards the
/**
 * @param {number} n
 * @param {number} k
 * @param {number} m
 * @param {number[]} time
 * @param {number[]} mul
 * @return {number}
 */
var minTime = function (n, k, m, time, mul) {
  const full = (1 << n) - 1;
  const S = (1 << n) * 2 * m;
  const id = (mask, boat, stage) => (mask * 2 + boat) * m + stage;
  const dist = new Float64Array(S).fill(Infinity);
  const EPS = 1e-9;
  // simple binary heap of [time, state]
  const heapT = [], heapS = [];
  const push = (t, s) => {
    heapT.push(t); heapS.push(s);
    let i = heapT.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heapT[p] <= heapT[i]) break;
      [heapT[p], heapT[i]] = [heapT[i], heapT[p]];
      [heapS[p], heapS[i]] = [heapS[i], heapS[p]];
      i = p;
    }
  };
  const pop = () => {
    const t = heapT[0], s = heapS[0];
    const last = heapT.length - 1;
    heapT[0] = heapT[last]; heapS[0] = heapS[last];
    heapT.pop(); heapS.pop();
    let i = 0; const L = heapT.length;
    while (true) {
      let sm = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < L && heapT[l] < heapT[sm]) sm = l;
      if (r < L && heapT[r] < heapT[sm]) sm = r;
      if (sm === i) break;
      [heapT[sm], heapT[i]] = [heapT[i], heapT[sm]];
      [heapS[sm], heapS[i]] = [heapS[i], heapS[sm]];
      i = sm;
    }
    return [t, s];
  };

  const start = id(0, 0, 0);
  dist[start] = 0; push(0, start);
  while (heapT.length) {
    const [t, s] = pop();
    if (t > dist[s] + EPS) continue;
    const stage = s % m;
    const boat = ((s / m) | 0) % 2;
    const mask = (s / (2 * m)) | 0;
    if (mask === full && boat === 1) return +t.toFixed(5);
    if (boat === 0) {
      // send a group from base to destination
      const base = full & ~mask;
      // enumerate non-empty submasks of base with popcount <= k
      for (let g = base; g > 0; g = (g - 1) & base) {
        // popcount
        let pc = 0, gg = g, mxt = 0;
        while (gg) { const b = gg & -gg; const i = 31 - Math.clz32(b); if (time[i] > mxt) mxt = time[i]; gg ^= b; pc++; }
        if (pc > k) continue;
        const d = mxt * mul[stage];
        const nstage = (stage + (Math.floor(d + EPS) % m)) % m;
        const nmask = mask | g;
        const ns = id(nmask, 1, nstage);
        const nt = t + d;
        if (nt < dist[ns] - EPS) { dist[ns] = nt; push(nt, ns); }
      }
    } else {
      // boat at destination, people remain at base -> someone returns
      let dp = mask;
      while (dp) {
        const b = dp & -dp; const r = 31 - Math.clz32(b); dp ^= b;
        const rt = time[r] * mul[stage];
        const nstage = (stage + (Math.floor(rt + EPS) % m)) % m;
        const nmask = mask & ~(1 << r);
        const ns = id(nmask, 0, nstage);
        const nt = t + rt;
        if (nt < dist[ns] - EPS) { dist[ns] = nt; push(nt, ns); }
      }
    }
  }
  return -1;
};
