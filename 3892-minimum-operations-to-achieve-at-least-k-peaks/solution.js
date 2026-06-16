// only chosen (non-adjacent, circular) peaks get raised; peak cost is
// cycle: two path DPs (index 0 excluded / index 0 forced). O(n * k)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, k) {
  const n = nums.length;
  if (k === 0) return 0;
  if (k > Math.floor(n / 2)) return -1;
  const c = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const prev = nums[(i - 1 + n) % n], next = nums[(i + 1) % n];
    const need = Math.max(prev, next) + 1 - nums[i];
    c[i] = need > 0 ? need : 0;
  }
  const INF = Infinity;
  const pathDP = (lo, hi, kk) => {
    if (kk === 0) return 0;
    const len = hi - lo + 1;
    if (len <= 0) return INF;
    // dp arrays over count
    let prev2 = new Float64Array(kk + 1).fill(INF); // f[i-2]
    prev2[0] = 0;
    let prev1 = new Float64Array(kk + 1).fill(INF); // f[i-1]
    prev1[0] = 0;
    if (kk >= 1) prev1[1] = c[lo];
    for (let i = 1; i < len; i++) {
      const cur = new Float64Array(kk + 1).fill(INF);
      const ci = c[lo + i];
      cur[0] = 0;
      for (let j = 1; j <= kk; j++) {
        let best = prev1[j];
        const take = prev2[j - 1];
        if (take < INF && take + ci < best) best = take + ci;
        cur[j] = best;
      }
      prev2 = prev1;
      prev1 = cur;
    }
    return prev1[kk];
  };
  // case A: index 0 not chosen -> path 1..n-1, k peaks
  let ans = pathDP(1, n - 1, k);
  // case B: index 0 chosen -> cost c[0], indices 1 and n-1 excluded
  const b = pathDP(2, n - 2, k - 1);
  if (b < INF) ans = Math.min(ans, c[0] + b);
  return ans === INF ? -1 : ans;
};
