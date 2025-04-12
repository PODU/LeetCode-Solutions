// digit DP counting x in [1,N] with equal even/odd digit counts (balance 0) and
// divisible by k. Answer = f(high) - f(low-1). Tracks balance, remainder, started
/**
 * @param {number} low
 * @param {number} high
 * @param {number} k
 * @return {number}
 */
var numberOfBeautifulIntegers = function (low, high, k) {
  const count = (N) => {
    if (N < 0) return 0;
    const s = String(N).split('').map(Number);
    const L = s.length;
    const memo = new Map();
    const dfs = (pos, bal, rem, tight, started) => {
      if (pos === L) return started && bal === 0 && rem === 0 ? 1 : 0;
      const key = tight ? -1 : `${pos},${bal},${rem},${started ? 1 : 0}`;
      if (!tight && memo.has(key)) return memo.get(key);
      const lim = tight ? s[pos] : 9;
      let res = 0;
      for (let d = 0; d <= lim; d++) {
        const nt = tight && d === lim;
        if (!started && d === 0) {
          res += dfs(pos + 1, bal, 0, nt, false);
        } else {
          res += dfs(pos + 1, bal + (d % 2 === 0 ? 1 : -1), (rem * 10 + d) % k, nt, true);
        }
      }
      if (!tight) memo.set(key, res);
      return res;
    };
    return dfs(0, 0, 0, true, false);
  };
  return count(high) - count(low - 1);
};
