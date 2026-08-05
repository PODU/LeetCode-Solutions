// P[j] - P[i]; to maximize, for each residue class keep the smallest prefix seen so far and take
// P[j] - minPrefix[j % k]. O(n). Sums fit in a double (n <= 2e5, |nums| <= 1e9 -> <= 2e14)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxSubarraySum = function (nums, k) {
  const n = nums.length;
  const minP = new Array(k).fill(Infinity);
  let P = 0, ans = -Infinity;
  minP[0] = 0; // prefix at index 0 (residue 0)
  for (let j = 1; j <= n; j++) {
    P += nums[j - 1];
    const r = j % k;
    if (minP[r] !== Infinity) { const cand = P - minP[r]; if (cand > ans) ans = cand; }
    if (P < minP[r]) minP[r] = P;
  }
  return ans;
};
