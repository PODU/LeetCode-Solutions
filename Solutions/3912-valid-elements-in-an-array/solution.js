// prefix/suffix maxima; keep ends and strict record-breakers. O(n)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findValidElements = function (nums) {
  const n = nums.length;
  const smax = new Float64Array(n + 1).fill(-Infinity);
  for (let i = n - 1; i >= 0; i--) smax[i] = Math.max(nums[i], smax[i + 1]);
  const out = [];
  let pmax = -Infinity;
  for (let i = 0; i < n; i++) {
    if (i === 0 || i === n - 1 || nums[i] > pmax || nums[i] > smax[i + 1]) out.push(nums[i]);
    pmax = Math.max(pmax, nums[i]);
  }
  return out;
};
