// segments of equal popcount can be freely sorted; sorted array is achievable
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canSortArray = function (nums) {
  const pc = (x) => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; };
  let prevMax = -Infinity, i = 0;
  const n = nums.length;
  while (i < n) {
    const bits = pc(nums[i]);
    let segMin = nums[i], segMax = nums[i], j = i;
    while (j < n && pc(nums[j]) === bits) { segMin = Math.min(segMin, nums[j]); segMax = Math.max(segMax, nums[j]); j++; }
    if (segMin < prevMax) return false;
    prevMax = segMax;
    i = j;
  }
  return true;
};
