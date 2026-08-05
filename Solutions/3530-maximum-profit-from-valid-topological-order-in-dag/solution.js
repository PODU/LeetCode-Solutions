// n <= 22, so a bitmask DP over placed-node sets works. dp[mask] = max profit after placing exactly the
// nodes in mask (their positions were 1..popcount(mask)). A node v can be placed next only if all its
// prerequisites pre[v] (nodes with an edge into v) are already in mask; its position is popcount(mask)+1
// dp[mask | 1<<v] = max(..., dp[mask] + score[v]*(pos)). Answer is dp[full]. O(2^n * n)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function (n, edges, score) {
  const pre = new Int32Array(n);
  for (const [u, v] of edges) pre[v] |= (1 << u);
  const full = (1 << n);
  const dp = new Float64Array(full).fill(-1);
  dp[0] = 0;
  const pc = new Int32Array(full);
  for (let m = 1; m < full; m++) pc[m] = pc[m >> 1] + (m & 1);
  for (let mask = 0; mask < full; mask++) {
    const cur = dp[mask];
    if (cur < 0) continue;
    const pos = pc[mask] + 1;
    for (let v = 0; v < n; v++) {
      if (mask & (1 << v)) continue;
      if ((pre[v] & mask) !== pre[v]) continue;
      const nm = mask | (1 << v);
      const cand = cur + score[v] * pos;
      if (cand > dp[nm]) dp[nm] = cand;
    }
  }
  return dp[full - 1];
};
