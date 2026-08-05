// digit DP up to 1e15: memoized walk over (pos, prev, prevprev, tight,
// started) returning [how many numbers, waviness sum]; a peak/valley at
// pos-1 is decided when choosing the digit at pos. Answer f(B) - f(A-1)
// O(digits * 10 * 11 * 11 * 2 * 2 * 10)
/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
var totalWaviness = function (num1, num2) {
  function f(N) {
    if (N < 1) return 0;
    const s = String(N);
    const L = s.length;
    const memo = new Map();
    function go(pos, pp, p, tight, started) {
      if (pos === L) return [1, 0];
      const key = ((((pos * 12 + pp) * 12 + p) * 2 + (tight ? 1 : 0)) * 2 + (started ? 1 : 0));
      if (!tight && memo.has(key)) return memo.get(key);
      const hi = tight ? s.charCodeAt(pos) - 48 : 9;
      let cnt = 0, wav = 0;
      for (let d = 0; d <= hi; d++) {
        const nt = tight && d === hi;
        const ns = started || d > 0;
        let npp, np;
        if (!ns) { npp = 10; np = 10; }
        else { npp = started ? p : 10; np = d; }
        const [c, w] = go(pos + 1, npp, np, nt, ns);
        cnt += c;
        wav += w;
        if (started && pp !== 10) {
          if ((p > pp && p > d) || (p < pp && p < d)) wav += c;
        }
      }
      const res = [cnt, wav];
      if (!tight) memo.set(key, res);
      return res;
    }
    return go(0, 10, 10, true, false)[1];
  }
  return f(num2) - f(num1 - 1);
};
