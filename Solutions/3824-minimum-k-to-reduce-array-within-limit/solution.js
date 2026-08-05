// ops(k) = sum ceil(a/k) is non-increasing while k^2 grows, so the predicate
// is monotone; binary search k. O(n log maxA)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumK = function (nums) {
  const ok = k => {
    let ops = 0;
    const lim = k * k;
    for (const v of nums) {
      ops += Math.ceil(v / k);
      if (ops > lim) return false;
    }
    return true;
  };
  let lo = 1, hi = 100000;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (ok(mid)) hi = mid; else lo = mid + 1;
  }
  return lo;
};
