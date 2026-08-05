/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, k) {
  const need = new Set();
  for (let i = 1; i <= k; i++) need.add(i);
  let ops = 0;
  for (let i = nums.length - 1; i >= 0; i--) {
    ops++;
    if (need.has(nums[i])) { need.delete(nums[i]); if (need.size === 0) break; }
  }
  return ops;
};
