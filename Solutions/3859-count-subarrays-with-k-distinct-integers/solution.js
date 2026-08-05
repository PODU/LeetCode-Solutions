// classic pointers) and l <= p_w for every window value w, where p_w is the
// value set with a lazy min-heap keyed by per-value versions. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} m
 * @return {number}
 */
var countSubarrays = function (nums, k, m) {
  const n = nums.length;
  const MAX = 100001;
  const cntA = new Int32Array(MAX), cntB = new Int32Array(MAX);
  let distA = 0, distB = 0;
  const occ = new Map(); // value -> positions array
  const ver = new Int32Array(MAX);
  const pOf = new Float64Array(MAX).fill(-1e9);
  // min-heap of [p, w, ver]
  const hp = [];
  const push = e => {
    hp.push(e);
    let i = hp.length - 1;
    while (i > 0) {
      const par = (i - 1) >> 1;
      if (hp[par][0] <= hp[i][0]) break;
      const t = hp[par]; hp[par] = hp[i]; hp[i] = t; i = par;
    }
  };
  const pop = () => {
    const top = hp[0], last = hp.pop();
    if (hp.length) {
      hp[0] = last;
      let i = 0;
      for (;;) {
        let s = i;
        const l = 2 * i + 1, r = l + 1;
        if (l < hp.length && hp[l][0] < hp[s][0]) s = l;
        if (r < hp.length && hp[r][0] < hp[s][0]) s = r;
        if (s === i) break;
        const t = hp[s]; hp[s] = hp[i]; hp[i] = t; i = s;
      }
    }
    return top;
  };
  let A = 0, B = 0, ans = 0;
  for (let r = 0; r < n; r++) {
    const v = nums[r];
    if (!occ.has(v)) occ.set(v, []);
    const list = occ.get(v);
    list.push(r);
    pOf[v] = list.length >= m ? list[list.length - m] : -1e9;
    ver[v]++;
    push([pOf[v], v, ver[v]]);
    if (cntA[v] === 0) distA++;
    cntA[v]++;
    if (cntB[v] === 0) distB++;
    cntB[v]++;
    while (distA > k) {
      const w = nums[A];
      cntA[w]--;
      if (cntA[w] === 0) distA--;
      A++;
    }
    while (distB > k - 1) {
      const w = nums[B];
      cntB[w]--;
      if (cntB[w] === 0) distB--;
      B++;
    }
    if (distA === k) {
      // min p over live window values
      let minp = -1e9;
      while (hp.length) {
        const [p, w, vv] = hp[0];
        if (ver[w] !== vv || cntA[w] === 0) { pop(); continue; }
        minp = p;
        break;
      }
      const hi = Math.min(B, minp + 1);
      if (hi > A) ans += hi - A;
    }
  }
  return ans;
};
