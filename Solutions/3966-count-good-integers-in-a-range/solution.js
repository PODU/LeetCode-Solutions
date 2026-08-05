// digit DP: count(x) = good numbers <= x (adjacent digit diff <= k), states
// pos x lastDigit x started, tight handled on the fly. Answer
// count(r) - count(l-1). O(digits * 10 * 10)
/**
 * @param {number} l
 * @param {number} r
 * @param {number} k
 * @return {number}
 */
var goodIntegers = function (l, r, k) {
  const count = (x) => {
    if (x <= 0) return 0;
    const ds = String(x).split('').map(Number);
    const L = ds.length;
    const memo = Array.from({ length: L + 1 }, () => new Float64Array(11).fill(-1));
    const rec = (pos, last, tight, started) => {
      if (pos === L) return started ? 1 : 0;
      if (!tight && memo[pos][last + 1] >= 0 && started) return memo[pos][last + 1];
      const hi = tight ? ds[pos] : 9;
      let tot = 0;
      for (let d = 0; d <= hi; d++) {
        const nt = tight && d === hi;
        if (!started) {
          if (d === 0) tot += rec(pos + 1, -1, nt, false);
          else tot += rec(pos + 1, d, nt, true);
        } else {
          if (Math.abs(d - last) > k) continue;
          tot += rec(pos + 1, d, nt, true);
        }
      }
      if (!tight && started) memo[pos][last + 1] = tot;
      return tot;
    };
    // handle not-started non-tight memo separately: cheap enough without
    return rec(0, -1, true, false);
  };
  return count(r) - count(l - 1);
};
