// consecutive-ascending iff every adjacent pair steps up by exactly 1; track the
// ascending-run length ending at each index and a window is valid iff that run >= k,
// with power = the window's last (largest) element. O(n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var resultsArray = function (nums, k) {
  const n = nums.length;
  const res = new Array(n - k + 1);
  let streak = 1;
  for (let j = 0; j < n; j++) {
    if (j > 0) streak = (nums[j] === nums[j - 1] + 1) ? streak + 1 : 1;
    const i = j - k + 1;
    if (i >= 0) res[i] = streak >= k ? nums[j] : -1;
  }
  return res;
};
