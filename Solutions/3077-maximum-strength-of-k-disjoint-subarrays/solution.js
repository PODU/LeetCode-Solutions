// when the j-th subarray ends exactly at i (extend it or start it at i after
// j-1 done before i); dp[j][i] = max(dp[j][i-1], g[j][i]). Rolling over j
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumStrength = function (nums, k) {
  const n = nums.length, NEG = -Infinity;
  let prevDp = new Float64Array(n + 1); // dp[0][*] = 0
  let curDp = new Float64Array(n + 1);
  for (let j = 1; j <= k; j++) {
    const coef = (j % 2 === 1 ? 1 : -1) * (k - j + 1);
    let g = NEG;
    curDp[0] = NEG;
    for (let i = 1; i <= n; i++) {
      const base = Math.max(g, prevDp[i - 1]);
      const gi = base === NEG ? NEG : coef * nums[i - 1] + base;
      curDp[i] = Math.max(curDp[i - 1], gi);
      g = gi;
    }
    [prevDp, curDp] = [curDp, prevDp];
  }
  return prevDp[n];
};
