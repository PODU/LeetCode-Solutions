// numbers in [1, X], answer = count(r) - count(l-1). State: position, tight, started (past leading
/**
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var beautifulNumbers = function (l, r) {
  const count = (X) => {
    if (X <= 0) return 0;
    const digits = String(X).split('').map(Number);
    const len = digits.length;
    const memo = new Map();
    const dp = (pos, tight, started, sum, prod) => {
      if (pos === len) return (started && sum > 0 && prod % sum === 0) ? 1 : 0;
      let key = -1;
      if (!tight) { key = ((pos * 2 + (started ? 1 : 0)) * 82 + sum) + '_' + prod; if (memo.has(key)) return memo.get(key); }
      const limit = tight ? digits[pos] : 9;
      let tot = 0;
      for (let d = 0; d <= limit; d++) {
        const nt = tight && d === limit;
        if (!started && d === 0) tot += dp(pos + 1, nt, false, 0, 1);
        else {
          const nsum = sum + d;
          const nprod = started ? prod * d : d;
          tot += dp(pos + 1, nt, true, nsum, nprod);
        }
      }
      if (!tight) memo.set(key, tot);
      return tot;
    };
    return dp(0, true, false, 0, 1);
  };
  return count(r) - count(l - 1);
};
