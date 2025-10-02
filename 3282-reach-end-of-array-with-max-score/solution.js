// total is the sum, over each unit step t in [0, n-1), of nums[landing index covering t]
// landings form a subsequence from 0, so step t can always be covered by the best index
/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaximumScore = function (nums) {
  const n = nums.length;
  let ans = 0, mx = 0;
  for (let t = 0; t < n - 1; t++) {
    if (nums[t] > mx) mx = nums[t];
    ans += mx;
  }
  return ans;
};
