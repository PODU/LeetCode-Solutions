// with global budgets op1/op2. DP over elements tracking (op1 used, op2 used); for each element pick
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} op1
 * @param {number} op2
 * @return {number}
 */
var minArraySum = function (nums, k, op1, op2) {
  const INF = Infinity;
  let dp = Array.from({ length: op1 + 1 }, () => new Array(op2 + 1).fill(INF));
  dp[0][0] = 0;
  for (const v of nums) {
    const none = v;
    const o1 = Math.ceil(v / 2);
    const o2 = v >= k ? v - k : INF;
    let both = INF;
    { const a = Math.ceil(v / 2); if (a >= k) both = Math.min(both, a - k); }          // op1 then op2
    { if (v >= k) both = Math.min(both, Math.ceil((v - k) / 2)); }                       // op2 then op1
    const nd = Array.from({ length: op1 + 1 }, () => new Array(op2 + 1).fill(INF));
    for (let a = 0; a <= op1; a++) {
      for (let b = 0; b <= op2; b++) {
        const cur = dp[a][b];
        if (cur === INF) continue;
        if (cur + none < nd[a][b]) nd[a][b] = cur + none;
        if (a + 1 <= op1 && cur + o1 < nd[a + 1][b]) nd[a + 1][b] = cur + o1;
        if (o2 < INF && b + 1 <= op2 && cur + o2 < nd[a][b + 1]) nd[a][b + 1] = cur + o2;
        if (both < INF && a + 1 <= op1 && b + 1 <= op2 && cur + both < nd[a + 1][b + 1]) nd[a + 1][b + 1] = cur + both;
      }
    }
    dp = nd;
  }
  let ans = INF;
  for (let a = 0; a <= op1; a++) for (let b = 0; b <= op2; b++) if (dp[a][b] < ans) ans = dp[a][b];
  return ans;
};
