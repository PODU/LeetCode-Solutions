/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var wiggleSort = function(nums) {
  const n = nums.length;
  const sorted = nums.slice().sort((a, b) => a - b);
  let idx = n - 1;
  for (let i = 1; i < n; i += 2) nums[i] = sorted[idx--];
  for (let i = 0; i < n; i += 2) nums[i] = sorted[idx--];
};
