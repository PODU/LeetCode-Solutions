// suffix products capped above the max possible left sum (1e14); compare with
// running prefix sums. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var smallestBalancedIndex = function (nums) {
  const n = nums.length;
  const CAP = 2e14;
  const suf = new Float64Array(n + 1);
  suf[n] = 1;
  for (let i = n - 1; i >= 0; i--) {
    suf[i] = Math.min(CAP, suf[i + 1] * nums[i]);
  }
  let left = 0;
  for (let i = 0; i < n; i++) {
    if (suf[i + 1] < CAP && left === suf[i + 1]) return i;
    left += nums[i];
  }
  return -1;
};
