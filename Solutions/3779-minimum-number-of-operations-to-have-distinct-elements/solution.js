// through it must go, in chunks of 3. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const seen = new Set();
  let cut = -1; // last index that must be removed
  for (let i = nums.length - 1; i >= 0; i--) {
    if (seen.has(nums[i])) { cut = i; break; }
    seen.add(nums[i]);
  }
  return cut === -1 ? 0 : Math.ceil((cut + 1) / 3);
};
