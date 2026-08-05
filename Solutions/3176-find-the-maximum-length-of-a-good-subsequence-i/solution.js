// A good subsequence has at most k adjacent-unequal positions. DP over "changes
// used" j: dp[j] maps value -> longest subsequence ending in that value using j
// changes. Appending x either continues the same value (dp[j][x]+1) or switches
// best and its runner-up (for a different value) to answer the "!= x" query in
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumLength = function (nums, k) {
  const dp = [], best = [], arg = [], sec = [];
  for (let j = 0; j <= k; j++) { dp.push(new Map()); best.push(0); arg.push(null); sec.push(0); }
  for (const x of nums) {
    const newLen = new Array(k + 1);
    for (let j = k; j >= 0; j--) {
      const c1 = (dp[j].get(x) || 0) + 1;
      let c2 = 0;
      if (j > 0) { const m = arg[j - 1] !== x ? best[j - 1] : sec[j - 1]; c2 = m + 1; }
      newLen[j] = Math.max(c1, c2);
    }
    for (let j = 0; j <= k; j++) {
      const cur = dp[j].get(x) || 0;
      if (newLen[j] > cur) {
        dp[j].set(x, newLen[j]);
        if (newLen[j] > best[j]) { if (arg[j] !== x) sec[j] = best[j]; best[j] = newLen[j]; arg[j] = x; }
        else if (arg[j] !== x && newLen[j] > sec[j]) sec[j] = newLen[j];
      }
    }
  }
  return best[k];
};
