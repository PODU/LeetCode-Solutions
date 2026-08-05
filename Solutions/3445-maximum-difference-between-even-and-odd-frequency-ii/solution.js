// alphabet is '0'..'4'. Fix an ordered pair (a,b), a!=b. Using prefix counts P, a substring (l,r]
// are flushed into the best[][] buckets once Pb[l] < Pb[r] (guarantees a positive, hence even>=2,
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxDifference = function (s, k) {
  const n = s.length;
  const P = [];
  for (let d = 0; d < 5; d++) P.push(new Int32Array(n + 1));
  for (let i = 0; i < n; i++) {
    const d = s.charCodeAt(i) - 48;
    for (let c = 0; c < 5; c++) P[c][i + 1] = P[c][i] + (c === d ? 1 : 0);
  }
  let ans = -Infinity;
  const INF = Infinity;
  const qL = new Int32Array(n + 2); // pending queue of l values
  for (let a = 0; a < 5; a++) {
    const Pa = P[a];
    for (let b = 0; b < 5; b++) {
      if (a === b) continue;
      const Pb = P[b];
      const best = [[INF, INF], [INF, INF]];
      let head = 0, tail = 0;
      for (let r = k; r <= n; r++) {
        const l = r - k; // newest length-eligible prefix index
        qL[tail++] = l;
        const pbr = Pb[r];
        while (head < tail && Pb[qL[head]] < pbr) {
          const ll = qL[head++];
          const pa = Pa[ll] & 1, pb = Pb[ll] & 1;
          const key = Pa[ll] - Pb[ll];
          if (key < best[pa][pb]) best[pa][pb] = key;
        }
        const needPa = (Pa[r] & 1) ^ 1, needPb = pbr & 1;
        const bv = best[needPa][needPb];
        if (bv < INF) {
          const cand = (Pa[r] - pbr) - bv;
          if (cand > ans) ans = cand;
        }
      }
    }
  }
  return ans === -Infinity ? -1 : ans;
};
