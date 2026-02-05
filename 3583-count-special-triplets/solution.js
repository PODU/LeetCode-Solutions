// for each middle index j, a valid triplet needs an i < j with nums[i] == 2*nums[j] and a k > j with
// nums[k] == 2*nums[j], so it contributes (left count of 2*nums[j]) * (right count of 2*nums[j]). Sweep j
// O(n), modulo 1e9+7
/**
 * @param {number[]} nums
 * @return {number}
 */
var specialTriplets = function (nums) {
  const MOD = 1000000007;
  const MAX = 100001;
  const left = new Int32Array(MAX), right = new Int32Array(MAX);
  for (const v of nums) right[v]++;
  let ans = 0;
  for (let j = 0; j < nums.length; j++) {
    const v = nums[j];
    right[v]--; // now right = counts strictly after j
    const t = 2 * v;
    if (t < MAX) ans = (ans + left[t] * right[t]) % MOD;
    left[v]++;
  }
  return ans;
};
