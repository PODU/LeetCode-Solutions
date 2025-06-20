// DP over positions: f(i, mask, canChange) = max partitions for s[i:] given the
// current open partition already holds letters in `mask`, canChange=1 if the one
// allowed edit is still unused. Greedy partitioning: adding a char either stays
// the change branches over the other 25 letters. Memoized on (i,mask,canChange)
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxPartitionsAfterOperations = function (s, k) {
  const n = s.length;
  const pc = (m) => { let c = 0; while (m) { c += m & 1; m >>>= 1; } return c; };
  const memo = new Map();
  const f = (i, mask, canChange) => {
    if (i === n) return 1;
    const key = i + ',' + mask + ',' + canChange;
    const cached = memo.get(key);
    if (cached !== undefined) return cached;
    const step = (bit) => {
      const nm = mask | bit;
      if (pc(nm) <= k) return f(i + 1, nm, canChange);
      return 1 + f(i + 1, bit, canChange);
    };
    // use actual char, no change
    let best = step(1 << (s.charCodeAt(i) - 97));
    // spend change on some other letter
    if (canChange) {
      for (let c = 0; c < 26; c++) {
        const nm = mask | (1 << c);
        let val;
        if (pc(nm) <= k) val = f(i + 1, nm, 0);
        else val = 1 + f(i + 1, 1 << c, 0);
        if (val > best) best = val;
      }
    }
    memo.set(key, best);
    return best;
  };
  return f(0, 0, 1);
};
