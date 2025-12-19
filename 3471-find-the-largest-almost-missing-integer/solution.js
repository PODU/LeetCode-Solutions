/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var largestInteger = function (nums, k) {
  const n = nums.length;
  const cnt = new Map();
  for (let w = 0; w + k <= n; w++) {
    const seen = new Set();
    for (let t = w; t < w + k; t++) seen.add(nums[t]);
    for (const v of seen) cnt.set(v, (cnt.get(v) || 0) + 1);
  }
  let ans = -1;
  for (const [v, c] of cnt) if (c === 1 && v > ans) ans = v;
  return ans;
};
