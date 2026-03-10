// we need n/k groups, each with k distinct values. A value appearing f times must go into f different
// groups, so it needs f <= (number of groups) = n/k. Thus the partition is possible iff n is divisible by k
// and no value's frequency exceeds n/k. O(n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var partitionArray = function (nums, k) {
  const n = nums.length;
  if (n % k !== 0) return false;
  const groups = n / k;
  const freq = new Map();
  for (const v of nums) {
    const f = (freq.get(v) || 0) + 1;
    if (f > groups) return false;
    freq.set(v, f);
  }
  return true;
};
