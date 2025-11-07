// n - 2 special numbers, one element equals their sum, one is the outlier. If value s is the sum
// element, the specials also total s, so total = s + s + outlier -> outlier = total - 2s. Try each
// element as the sum element and check that its implied outlier value actually occurs at a distinct
// index (needs two copies when outlier == s). Return the largest valid outlier. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var getLargestOutlier = function (nums) {
  let total = 0;
  const freq = new Map();
  for (const v of nums) { total += v; freq.set(v, (freq.get(v) || 0) + 1); }
  let ans = -Infinity;
  for (const s of nums) {
    const outlier = total - 2 * s;
    const need = outlier === s ? 2 : 1;
    if ((freq.get(outlier) || 0) >= need && outlier > ans) ans = outlier;
  }
  return ans;
};
