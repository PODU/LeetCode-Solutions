// inequality -> divide-and-conquer optimization per layer. O(k n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minPartitionScore = function (nums, k) {
  const n = nums.length;
  const P = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];
  const INF = Infinity;
  let prev = new Float64Array(n + 1).fill(INF);
  prev[0] = 0;
  let cur = new Float64Array(n + 1).fill(INF);
  const w = (i, j) => { const s = P[j] - P[i]; return s * s; };
  function solve(jl, jr, il, ir) {
    if (jl > jr) return;
    const jm = (jl + jr) >> 1;
    let best = INF, opt = il;
    const hi = Math.min(ir, jm - 1);
    for (let i = il; i <= hi; i++) {
      if (prev[i] === INF) continue;
      const v = prev[i] + w(i, jm);
      if (v < best) { best = v; opt = i; }
    }
    cur[jm] = best;
    solve(jl, jm - 1, il, opt);
    solve(jm + 1, jr, opt, ir);
  }
  for (let t = 1; t <= k; t++) {
    cur.fill(INF);
    solve(t, n, t - 1, n - 1);
    const tmp = prev;
    prev = cur;
    cur = tmp;
  }
  return (prev[n] + P[n]) / 2;
};
