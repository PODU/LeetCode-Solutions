// countX(N) = count of x in [0..N] ending with suffix s, all digits <= limit
// x = pre * 10^L + sval, pre >= 0 with every digit <= limit and value <=
// answer = countX(finish) - countX(start-1). O(digits)
/**
 * @param {number} start
 * @param {number} finish
 * @param {number} limit
 * @param {string} s
 * @return {number}
 */
var numberOfPowerfulInt = function (start, finish, limit, s) {
  const L = s.length;
  for (const ch of s) if ((ch.charCodeAt(0) - 48) > limit) return 0;
  const sval = BigInt(s);
  const tenL = 10n ** BigInt(L);
  const lim = BigInt(limit);
  const base = BigInt(limit + 1);
  // count integers in [0, M] with every digit <= limit (M as BigInt >= 0)
  const g = (M) => {
    if (M < 0n) return 0n;
    const ds = M.toString();
    let res = 0n, tight = true;
    for (let i = 0; i < ds.length; i++) {
      const c = BigInt(ds.charCodeAt(i) - 48);
      const rem = ds.length - 1 - i;
      const pw = base ** BigInt(rem);
      const hi = c - 1n < lim ? c - 1n : lim;
      if (hi >= 0n) res += (hi + 1n) * pw;
      if (c > lim) { tight = false; break; }
    }
    if (tight) res += 1n;
    return res;
  };
  const countX = (N) => {
    const Nb = BigInt(N);
    if (Nb < sval) return 0n;
    const preMax = (Nb - sval) / tenL;
    return g(preMax);
  };
  const ans = countX(finish) - countX(start - 1);
  return Number(ans);
};
