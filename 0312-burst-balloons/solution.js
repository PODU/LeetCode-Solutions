/**
 * @param {number[]} nums
 * @return {number}
 */
var maxCoins = function(nums) {
  const n = nums.length;
  const arr = new Array(n + 2);
  arr[0] = 1;
  arr[n + 1] = 1;
  for (let i = 0; i < n; i++) arr[i + 1] = nums[i];

  const m = n + 2;
  const dp = Array.from({ length: m }, () => new Array(m).fill(0));

  // len is the distance between the exclusive boundaries l and r
  for (let len = 2; len < m; len++) {
    for (let l = 0; l + len < m; l++) {
      const r = l + len;
      let best = 0;
      for (let k = l + 1; k < r; k++) {
        const coins = dp[l][k] + dp[k][r] + arr[l] * arr[k] * arr[r];
        if (coins > best) best = coins;
      }
      dp[l][r] = best;
    }
  }

  return dp[0][m - 1];
};
