/**
 * @param {number[]} nums
 * @return {number}
 */
var dominantIndices = function (nums) {
  const n = nums.length;
  let suf = 0, ans = 0;
  for (let i = n - 1; i >= 0; i--) {
    if (i < n - 1 && nums[i] * (n - 1 - i) > suf) ans++;
    suf += nums[i];
  }
  return ans;
};
