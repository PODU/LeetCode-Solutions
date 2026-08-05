// padding both members of a pair to a common length >= max(len) only adds matching
// max(len). Two numbers can be made equal with <= 2 swaps iff their 7-digit strings
// m == 2            -> a transposition, 1 swap (guaranteed for equal multisets)
// m == 3            -> a 3-cycle, exactly 2 swaps
// m > 4             -> impossible (each swap fixes at most 2 mismatches)
// O(sum over groups of g^2 * 7)
/**
 * @param {number[]} nums
 * @return {number}
 */
var countPairs = function (nums) {
  const n = nums.length;
  const W = 7;
  const digs = new Array(n); // int8Array(7) per number
  const groups = new Map(); // multiset key -> list of indices
  for (let i = 0; i < n; i++) {
    const s = String(nums[i]).padStart(W, '0');
    const d = new Int8Array(W);
    const cnt = new Int8Array(10);
    for (let p = 0; p < W; p++) { const v = s.charCodeAt(p) - 48; d[p] = v; cnt[v]++; }
    digs[i] = d;
    const key = cnt.join(',');
    let g = groups.get(key);
    if (!g) { g = []; groups.set(key, g); }
    g.push(i);
  }
  let ans = 0;
  for (const g of groups.values()) {
    const m = g.length;
    for (let a = 0; a < m; a++) {
      const A = digs[g[a]];
      for (let b = a + 1; b < m; b++) {
        const B = digs[g[b]];
        let cnt = 0;
        const pos = [];
        for (let p = 0; p < W; p++) if (A[p] !== B[p]) { if (++cnt > 4) break; pos.push(p); }
        if (cnt > 4) continue;
        if (cnt === 0 || cnt === 2 || cnt === 3) { ans++; continue; }
        // cnt === 4: try the three ways to split into two good pairs
        const good = (i, j) => A[i] === B[j] && A[j] === B[i];
        const [p0, p1, p2, p3] = pos;
        if ((good(p0, p1) && good(p2, p3)) ||
            (good(p0, p2) && good(p1, p3)) ||
            (good(p0, p3) && good(p1, p2))) ans++;
      }
    }
  }
  return ans;
};
