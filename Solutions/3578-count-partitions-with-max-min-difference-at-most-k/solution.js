// non-decreasing, tracked with monotonic deques for the window max and min. Then dp[r] = sum_{j=lo}^{r-1}
// dp[j], maintained with a prefix-sum array. O(n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countPartitions = function (nums, k) {
  const MOD = 1000000007;
  const n = nums.length;
  const dp = new Array(n + 1).fill(0);
  const pref = new Array(n + 2).fill(0);
  dp[0] = 1; pref[1] = 1; // pref[t] = sum dp[0..t-1] mod
  const maxDq = new Int32Array(n), minDq = new Int32Array(n);
  let mh = 0, mt = 0, nh = 0, nt = 0; // heads/tails for max and min deques (store indices)
  let lo = 0;
  for (let r = 0; r < n; r++) {
    while (mt > mh && nums[maxDq[mt - 1]] <= nums[r]) mt--;
    maxDq[mt++] = r;
    while (nt > nh && nums[minDq[nt - 1]] >= nums[r]) nt--;
    minDq[nt++] = r;
    while (nums[maxDq[mh]] - nums[minDq[nh]] > k) {
      if (maxDq[mh] === lo) mh++;
      if (minDq[nh] === lo) nh++;
      lo++;
    }
    dp[r + 1] = ((pref[r + 1] - pref[lo]) % MOD + MOD) % MOD;
    pref[r + 2] = (pref[r + 1] + dp[r + 1]) % MOD;
  }
  return dp[n];
};
