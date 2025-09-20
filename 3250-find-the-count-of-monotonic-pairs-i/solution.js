// fix arr1; then arr2[i]=nums[i]-arr1[i]. Constraints:
// 0 <= arr1[i] <= nums[i]
// arr1[i] >= arr1[i-1]                      (arr1 non-decreasing)
// nums[i]-arr1[i] <= nums[i-1]-arr1[i-1]    (arr2 non-increasing)
// => arr1[i-1] <= arr1[i] - (nums[i]-nums[i-1])
// so a valid previous value b satisfies b <= arr1[i] - max(0, nums[i]-nums[i-1])
/**
 * @param {number[]} nums
 * @return {number}
 */
var countOfPairs = function (nums) {
  const MOD = 1000000007n;
  const n = nums.length;
  let dp = new Array(nums[0] + 1).fill(1n); // arr1[0] in [0, nums[0]]
  for (let i = 1; i < n; i++) {
    const prevMax = nums[i - 1];
    // prefix[b] = sum dp[0..b]
    const pref = new Array(prevMax + 2);
    pref[0] = 0n;
    for (let b = 0; b <= prevMax; b++) pref[b + 1] = (pref[b] + dp[b]) % MOD;
    const delta = nums[i] - nums[i - 1];
    const shift = delta > 0 ? delta : 0;
    const cur = new Array(nums[i] + 1).fill(0n);
    for (let a = 0; a <= nums[i]; a++) {
      const hi = a - shift; // b <= hi, and b <= prevMax
      if (hi < 0) continue;
      const b = Math.min(hi, prevMax);
      cur[a] = pref[b + 1]; // sum dp[0..b]
    }
    dp = cur;
  }
  let ans = 0n;
  for (const x of dp) ans = (ans + x) % MOD;
  return Number(ans);
};
