/**
 * @param {number[]} nums
 * @return {number[]}
 */
var distinctDifferenceArray = function (nums) {
  const n = nums.length;
  const suf = new Array(n + 1).fill(0);
  const seen = new Set();
  for (let i = n - 1; i >= 0; i--) {
    seen.add(nums[i]);
    suf[i] = seen.size;
  }
  const pre = new Set();
  const res = [];
  for (let i = 0; i < n; i++) {
    pre.add(nums[i]);
    res.push(pre.size - suf[i + 1]);
  }
  return res;
};
