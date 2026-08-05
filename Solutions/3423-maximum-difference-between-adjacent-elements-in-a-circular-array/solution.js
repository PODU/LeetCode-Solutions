// adjacent pairs are (i, i+1) plus the wraparound (n-1, 0); take the max absolute difference. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxAdjacentDistance = function (nums) {
  const n = nums.length;
  let mx = 0;
  for (let i = 0; i < n; i++) {
    const d = Math.abs(nums[i] - nums[(i + 1) % n]);
    if (d > mx) mx = d;
  }
  return mx;
};
