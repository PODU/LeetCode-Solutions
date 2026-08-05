// longest valid subsequence (for target r) ending in an element == b (mod k);
// appending x (== b) needs the previous element == (r-b) mod k, so
// dp[r][b] = dp[r][(r-b)%k]+1
// track the best. O(n*k)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumLength = function (nums, k) {
  const dp = Array.from({ length: k }, () => new Array(k).fill(0));
  let ans = 0;
  for (const x of nums) {
    const b = x % k;
    for (let r = 0; r < k; r++) {
      const need = ((r - b) % k + k) % k;
      dp[r][b] = dp[r][need] + 1;
      if (dp[r][b] > ans) ans = dp[r][b];
    }
  }
  return ans;
};
