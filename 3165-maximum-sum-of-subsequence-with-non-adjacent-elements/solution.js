// four states (>= 0 for the empty subsequence). Sum answers mod 1e9+7
// O((n + q) log n)
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
var maximumSumSubsequence = function (nums, queries) {
  const MOD = 1000000007n, n = nums.length, NEG = -Infinity;
  const t = new Array(4 * n);
  const merge = (L, R) => {
    const r = [NEG, NEG, NEG, NEG];
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      let best = NEG;
      for (let p = 0; p < 2; p++) for (let q = 0; q < 2; q++) {
        if (p && q) continue;
        const v = L[i * 2 + p] + R[q * 2 + j];
        if (v > best) best = v;
      }
      r[i * 2 + j] = best;
    }
    return r;
  };
  const leaf = (v) => [0, NEG, NEG, v];
  const build = (node, l, r) => {
    if (l === r) { t[node] = leaf(nums[l]); return; }
    const m = (l + r) >> 1;
    build(2 * node, l, m); build(2 * node + 1, m + 1, r);
    t[node] = merge(t[2 * node], t[2 * node + 1]);
  };
  const update = (node, l, r, pos, val) => {
    if (l === r) { t[node] = leaf(val); return; }
    const m = (l + r) >> 1;
    if (pos <= m) update(2 * node, l, m, pos, val); else update(2 * node + 1, m + 1, r, pos, val);
    t[node] = merge(t[2 * node], t[2 * node + 1]);
  };
  build(1, 0, n - 1);
  let total = 0n;
  for (const [pos, x] of queries) {
    update(1, 0, n - 1, pos, x);
    const root = t[1];
    const best = Math.max(root[0], root[1], root[2], root[3], 0);
    total = (total + BigInt(best)) % MOD;
  }
  return Number(total);
};
