// for each value, the nearest same-value index (on the circle) is a cyclically-adjacent occurrence in
// its sorted position list. Precompute each index's answer, then map the queries. Circular distance
// between positions a,b = min(|a-b|, n-|a-b|). O(n + q)
/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
var solveQueries = function (nums, queries) {
  const n = nums.length;
  const pos = new Map();
  for (let i = 0; i < n; i++) {
    if (!pos.has(nums[i])) pos.set(nums[i], []);
    pos.get(nums[i]).push(i);
  }
  const ans = new Int32Array(n).fill(-1);
  const cd = (a, b) => { const d = Math.abs(a - b); return Math.min(d, n - d); };
  for (const P of pos.values()) {
    const m = P.length;
    if (m < 2) continue;
    for (let t = 0; t < m; t++) {
      const left = P[(t - 1 + m) % m], right = P[(t + 1) % m];
      ans[P[t]] = Math.min(cd(P[t], left), cd(P[t], right));
    }
  }
  return queries.map(q => ans[q]);
};
