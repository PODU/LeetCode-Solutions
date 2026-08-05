/**
 * @param {string} low
 * @param {string} high
 * @return {number}
 */
var countSteppingNumbers = function (low, high) {
  const MOD = 1000000007n;
  const f = (s) => {
    const d = s.split('').map(Number);
    const L = d.length;
    const memo = {};
    const dfs = (pos, prev, tight, started) => {
      if (pos === L) return started ? 1n : 0n;
      const key = pos * 200 + prev * 2 + (started ? 1 : 0);
      if (!tight && memo[key] !== undefined) return memo[key];
      const lim = tight ? d[pos] : 9;
      let res = 0n;
      for (let dig = 0; dig <= lim; dig++) {
        const nt = tight && dig === lim;
        if (!started) {
          if (dig === 0) res += dfs(pos + 1, 0, nt, false);
          else res += dfs(pos + 1, dig, nt, true);
        } else if (Math.abs(dig - prev) === 1) {
          res += dfs(pos + 1, dig, nt, true);
        }
        res %= MOD;
      }
      if (!tight) memo[key] = res;
      return res;
    };
    return dfs(0, 0, true, false);
  };
  const isStepping = (s) => {
    for (let i = 1; i < s.length; i++)
      if (Math.abs((s.charCodeAt(i) - 48) - (s.charCodeAt(i - 1) - 48)) !== 1) return false;
    return true;
  };
  let ans = (f(high) - f(low) + (isStepping(low) ? 1n : 0n)) % MOD;
  ans = ((ans % MOD) + MOD) % MOD;
  return Number(ans);
};
