// A zigzag array must strictly alternate up/down steps (no two equal adjacent, no three monotonic). Let values be
// reflection v <-> m+1-v (which swaps up/down), the "down"-ending counts mirror the up ones, giving the recurrence
// a_i[v] = sum_{w >= m+2-v} a_{i-1}[w] and base a_2[v] = v-1 (number of smaller values below). The answer is
// 2 * sum_v a_n[v]. Each step is a suffix sum, so O(n*m)
/**
 * @param {number} n
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var zigZagArrays = function (n, l, r) {
  const MOD = 1000000007;
  const m = r - l + 1;
  let a = new Float64Array(m + 2);
  for (let v = 1; v <= m; v++) a[v] = v - 1;
  for (let step = 0; step < n - 2; step++) {
    const suf = new Float64Array(m + 2);
    for (let w = m; w >= 1; w--) suf[w] = (suf[w + 1] + a[w]) % MOD;
    const na = new Float64Array(m + 2);
    for (let v = 1; v <= m; v++) na[v] = suf[m + 2 - v]; // sum over w >= m+2-v
    a = na;
  }
  let ans = 0;
  for (let v = 1; v <= m; v++) ans = (ans + a[v]) % MOD;
  return (2 * ans) % MOD;
};
