/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findLength = function (nums1, nums2) {
  var m = nums1.length;
  var n = nums2.length;
  var dp = new Array(n + 1).fill(0);
  var best = 0;
  for (var i = 1; i <= m; i++) {
    for (var j = n; j >= 1; j--) {
      if (nums1[i - 1] === nums2[j - 1]) {
        dp[j] = dp[j - 1] + 1;
        if (dp[j] > best) best = dp[j];
      } else {
        dp[j] = 0;
      }
    }
  }
  return best;
};
