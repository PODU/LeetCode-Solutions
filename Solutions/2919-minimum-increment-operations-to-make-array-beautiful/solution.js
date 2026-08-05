// every window of 3 needs a raised element (to >= k), so raised positions can be
// at most 2 apart. dp[i] = cost raising i + min(dp[i-1], dp[i-2], dp[i-3])
// answer = min of last three dp values. O(n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minIncrementOperations = function (nums, k) {
  const n = nums.length;
  if (n < 3) return 0;
  let a = Infinity, b = Infinity, c = Infinity; // dp[i-3], dp[i-2], dp[i-1]
  for (let i = 0; i < n; i++) {
    const cost = Math.max(0, k - nums[i]);
    const prev = i < 3 ? 0 : Math.min(a, b, c);
    const cur = cost + prev;
    a = b; b = c; c = cur;
  }
  return Math.min(a, b, c);
};
