// partition into subarrays; a subarray's cost alternates +,-,+,... from its start
// dp[i][-] = dp[i-1][+] - nums[i] (continue). Answer = max of the two. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumTotalCost = function (nums) {
  let plus = nums[0], minus = -Infinity;
  for (let i = 1; i < nums.length; i++) {
    const np = Math.max(plus, minus) + nums[i];
    const nm = plus - nums[i];
    plus = np; minus = nm;
  }
  return Math.max(plus, minus);
};
