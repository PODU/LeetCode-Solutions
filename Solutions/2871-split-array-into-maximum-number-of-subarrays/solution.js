// subarray works; if zero, greedily cut whenever the running AND reaches 0. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubarrays = function (nums) {
  let total = nums[0];
  for (const x of nums) total &= x;
  if (total !== 0) return 1;
  let count = 0, cur = -1; // -1 = all bits set (AND identity)
  for (const x of nums) {
    cur &= x;
    if (cur === 0) { count++; cur = -1; }
  }
  return count;
};
