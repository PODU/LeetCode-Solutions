// A subsequence of size 2k splits into a left group (first k picks) and a right group
// (last k picks), and the value is OR(left) XOR OR(right). The left group is k picks from
// some prefix nums[0..i-1] and the right group is k picks from the suffix nums[i..]
// DP over element count. Then answer = max over i of max_{a in prefK[i], b in sufK[i]} a^b
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxValue = function (nums, k) {
  const n = nums.length, M = 128;
  const prefK = new Array(n + 1);
  {
    const dp = Array.from({ length: k + 1 }, () => new Uint8Array(M));
    dp[0][0] = 1;
    prefK[0] = dp[k].slice();
    for (let idx = 0; idx < n; idx++) {
      const x = nums[idx];
      for (let c = Math.min(k, idx + 1); c >= 1; c--) {
        const prev = dp[c - 1], cur = dp[c];
        for (let v = 0; v < M; v++) if (prev[v]) cur[v | x] = 1;
      }
      prefK[idx + 1] = dp[k].slice();
    }
  }
  const sufK = new Array(n + 1);
  {
    const dp = Array.from({ length: k + 1 }, () => new Uint8Array(M));
    dp[0][0] = 1;
    sufK[n] = dp[k].slice();
    for (let idx = n - 1; idx >= 0; idx--) {
      const x = nums[idx];
      for (let c = Math.min(k, n - idx); c >= 1; c--) {
        const prev = dp[c - 1], cur = dp[c];
        for (let v = 0; v < M; v++) if (prev[v]) cur[v | x] = 1;
      }
      sufK[idx] = dp[k].slice();
    }
  }
  let ans = 0;
  for (let i = k; i <= n - k; i++) {
    const A = prefK[i], B = sufK[i];
    // collect achievable values
    const as = [], bs = [];
    for (let v = 0; v < M; v++) { if (A[v]) as.push(v); if (B[v]) bs.push(v); }
    for (const a of as) for (const b of bs) { const x = a ^ b; if (x > ans) ans = x; }
  }
  return ans;
};
