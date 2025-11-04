/**
 * @param {number[]} nums
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var minimumSumSubarray = function (nums, l, r) {
  const n = nums.length;
  const pre = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
  let ans = Infinity;
  for (let i = 0; i < n; i++) {
    for (let len = l; len <= r; len++) {
      const j = i + len;
      if (j > n) break;
      const s = pre[j] - pre[i];
      if (s > 0 && s < ans) ans = s;
    }
  }
  return ans === Infinity ? -1 : ans;
};
