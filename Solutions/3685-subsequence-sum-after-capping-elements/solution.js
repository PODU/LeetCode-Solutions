// for cap x, elements with value < x keep their value ("small" items) while the c = (# values >= x) elements each
// become exactly x. A target sum k is reachable iff some subset of the small items sums to s and s + j*x = k for a
// count j in [0, c]. Sweep x from 1 to n: at x the small items are exactly the values <= x-1, so maintain a 0/1
// subset-sum bitset dp over those and, before advancing, feed in the elements whose value equals x. For each x test
// j = 0,1,... while k - j*x >= 0 and j <= c. dp updates cost O(n*k) total; the per-x checks cost O(sum k/x). O(n*k)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean[]}
 */
var subsequenceSumAfterCapping = function (nums, k) {
  const n = nums.length;
  const cntEq = new Int32Array(n + 2); // cntEq[v] = number of elements equal to v
  for (const v of nums) cntEq[v]++;
  const cntGe = new Int32Array(n + 2);
  for (let x = n; x >= 1; x--) cntGe[x] = cntGe[x + 1] + cntEq[x];

  const dp = new Uint8Array(k + 1); // dp[s] = subset of current small items can sum to s
  dp[0] = 1;
  const ans = new Array(n);
  for (let x = 1; x <= n; x++) {
    const c = cntGe[x];
    let ok = false;
    for (let j = 0; j <= c && j * x <= k; j++) {
      if (dp[k - j * x]) { ok = true; break; }
    }
    ans[x - 1] = ok;
    if (cntEq[x] > 0) {
      for (let rep = 0; rep < cntEq[x]; rep++) {
        for (let s = k; s >= x; s--) if (dp[s - x]) dp[s] = 1;
      }
    }
  }
  return ans;
};
