// nums[i]*nums[j]. Sweep the last index j from m-1 to n-1; the newly allowed first index is j-m+1, so keep
/**
 * @param {number[]} nums
 * @param {number} m
 * @return {number}
 */
var maximumProduct = function (nums, m) {
  const n = nums.length;
  let ans = -Infinity;
  let maxV = -Infinity, minV = Infinity;
  for (let j = m - 1; j < n; j++) {
    const p = j - m + 1;
    if (nums[p] > maxV) maxV = nums[p];
    if (nums[p] < minV) minV = nums[p];
    const c1 = nums[j] * maxV, c2 = nums[j] * minV;
    if (c1 > ans) ans = c1;
    if (c2 > ans) ans = c2;
  }
  return ans;
};
