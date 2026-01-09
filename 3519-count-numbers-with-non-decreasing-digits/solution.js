// answer = f(r) - f(l-1), where f(N) counts integers in [0, N] whose base-b digits are non-decreasing
// l and r are up to 100 decimal digits, so we convert them to base b via big-decimal division and run
// a digit DP over the base-b representation. State: position, last digit placed, whether we are still
// tight to N's prefix, and whether the number has started (to skip leading zeros). Once started, each
// digit must be >= the previous one. Memoize the non-tight states. Modulo 1e9+7
/**
 * @param {string} l
 * @param {string} r
 * @param {number} b
 * @return {number}
 */
var countNumbers = function (l, r, b) {
  const MOD = 1000000007n;
  const decMinusOne = (s) => {
    const a = s.split('');
    let i = a.length - 1;
    while (i >= 0) {
      if (a[i] === '0') { a[i] = '9'; i--; }
      else { a[i] = String(+a[i] - 1); break; }
    }
    let str = a.join('').replace(/^0+/, '');
    return str === '' ? '0' : str;
  };
  // convert decimal string to array of base-b digits, most significant first
  const toBase = (s) => {
    if (s === '0') return [0];
    let digits = s.split('').map(Number);
    const out = [];
    while (digits.length) {
      let rem = 0;
      const q = [];
      for (const d of digits) {
        const cur = rem * 10 + d;
        const qd = Math.floor(cur / b);
        rem = cur % b;
        if (q.length || qd) q.push(qd);
      }
      out.push(rem);
      digits = q;
    }
    out.reverse();
    return out;
  };

  const f = (decStr) => {
    if (decStr === '0') return 1n; // only the number 0, which is non-decreasing
    const D = toBase(decStr);
    const m = D.length;
    // memo[pos][last][started] for non-tight states
    const memo = new Array(m);
    for (let i = 0; i < m; i++) {
      memo[i] = new Array(b + 1);
      for (let j = 0; j <= b; j++) memo[i][j] = new Array(2).fill(null);
    }
    const dp = (pos, last, tight, started) => {
      if (pos === m) return 1n;
      if (!tight && memo[pos][last][started ? 1 : 0] !== null) return memo[pos][last][started ? 1 : 0];
      const hi = tight ? D[pos] : b - 1;
      let res = 0n;
      for (let d = 0; d <= hi; d++) {
        if (!started) {
          if (d === 0) res += dp(pos + 1, 0, tight && d === hi, false);
          else res += dp(pos + 1, d, tight && d === hi, true);
        } else {
          if (d >= last) res += dp(pos + 1, d, tight && d === hi, true);
        }
      }
      res %= MOD;
      if (!tight) memo[pos][last][started ? 1 : 0] = res;
      return res;
    };
    return dp(0, 0, true, false);
  };

  const ans = (f(r) - f(decMinusOne(l)) + MOD) % MOD;
  return Number(ans);
};
