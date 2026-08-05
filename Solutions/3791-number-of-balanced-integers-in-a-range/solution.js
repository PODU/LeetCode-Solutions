// (pos, diff, tight) with parity fixed by index. f(high) - f(low-1). O(16^2*145*10)
/**
 * @param {number} low
 * @param {number} high
 * @return {number}
 */
var countBalanced = function (low, high) {
  const OFF = 80;
  function count(N) {
    if (N < 10) return 0; // need at least two digits
    const s = String(N);
    const len = s.length;
    let total = 0;
    for (let L = 2; L <= len; L++) {
      const tightAllowed = L === len;
      // memo per (pos, diff) for non-tight states
      const memo = new Map();
      function go(pos, diff, tight) {
        if (pos === L) return diff === 0 ? 1 : 0;
        const key = pos * 200 + (diff + OFF);
        if (!tight && memo.has(key)) return memo.get(key);
        const loD = pos === 0 ? 1 : 0;
        const hiD = tight ? s.charCodeAt(pos) - 48 : 9;
        let res = 0;
        const sign = (pos % 2 === 0) ? 1 : -1; // leftmost = position 1 (odd)
        for (let d = loD; d <= hiD; d++) {
          res += go(pos + 1, diff + sign * d, tight && d === hiD);
        }
        if (!tight) memo.set(key, res);
        return res;
      }
      total += go(0, 0, tightAllowed);
    }
    return total;
  }
  return count(high) - count(low - 1);
};
