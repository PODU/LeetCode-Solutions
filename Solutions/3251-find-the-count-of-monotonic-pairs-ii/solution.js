// same DP as the easy version, but nums[i] up to 1000, n up to 2000, so use plain
// number arithmetic with manual mod (BigInt would be needlessly slow at ~2e6 ops)
// arr2[i]=nums[i]-arr1[i]; arr1 non-decreasing and arr2 non-increasing force
// arr1[i-1] <= arr1[i] - max(0, nums[i]-nums[i-1])
// dp[a] = ways with arr1[i]=a; transition uses a prefix sum of the previous row
/**
 * @param {number[]} nums
 * @return {number}
 */
var countOfPairs = function (nums) {
  const MOD = 1000000007;
  const n = nums.length;
  let dp = new Array(nums[0] + 1).fill(1); // arr1[0] in [0, nums[0]]
  for (let i = 1; i < n; i++) {
    const prevMax = nums[i - 1];
    const pref = new Array(prevMax + 2);
    pref[0] = 0;
    for (let b = 0; b <= prevMax; b++) pref[b + 1] = (pref[b] + dp[b]) % MOD;
    const delta = nums[i] - nums[i - 1];
    const shift = delta > 0 ? delta : 0;
    const cur = new Array(nums[i] + 1).fill(0);
    for (let a = 0; a <= nums[i]; a++) {
      const hi = a - shift;
      if (hi < 0) continue;
      const b = Math.min(hi, prevMax);
      cur[a] = pref[b + 1];
    }
    dp = cur;
  }
  let ans = 0;
  for (const x of dp) ans = (ans + x) % MOD;
  return ans;
};
