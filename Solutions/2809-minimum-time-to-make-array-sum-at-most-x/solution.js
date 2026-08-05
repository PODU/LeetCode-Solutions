// zeroing at most t items: sort by nums2 asc; dp[j] = max reduction from zeroing j
// answer = smallest t where sum1 + sum2*t - dp[t] <= x. O(n^2)
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} x
 * @return {number}
 */
var minimumTime = function (nums1, nums2, x) {
  const n = nums1.length;
  const idx = [...Array(n).keys()].sort((a, b) => nums2[a] - nums2[b]);
  const dp = new Array(n + 1).fill(0);
  for (const i of idx) {
    for (let j = n; j >= 1; j--) {
      const cand = dp[j - 1] + nums1[i] + nums2[i] * j;
      if (cand > dp[j]) dp[j] = cand;
    }
  }
  const sum1 = nums1.reduce((a, b) => a + b, 0);
  const sum2 = nums2.reduce((a, b) => a + b, 0);
  for (let t = 0; t <= n; t++) if (sum1 + sum2 * t - dp[t] <= x) return t;
  return -1;
};
