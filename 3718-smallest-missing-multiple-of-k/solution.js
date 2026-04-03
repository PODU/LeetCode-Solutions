/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var missingMultiple = function (nums, k) {
  const set = new Set(nums);
  let m = k;
  while (set.has(m)) m += k;
  return m;
};
