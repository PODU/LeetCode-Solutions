// binary search the answer g (the minimum pairwise gap). Sort the interval starts; a gap
// without exceeding start[i] + d. Largest feasible g is the answer
/**
 * @param {number[]} start
 * @param {number} d
 * @return {number}
 */
var maxPossibleScore = function (start, d) {
  start.sort((a, b) => a - b);
  const n = start.length;
  const feasible = (g) => {
    let prev = start[0]; // place first at its start
    for (let i = 1; i < n; i++) {
      const want = prev + g;
      const place = want > start[i] ? want : start[i];
      if (place > start[i] + d) return false;
      prev = place;
    }
    return true;
  };
  let lo = 0, hi = (start[n - 1] - start[0]) + d; // max possible gap
  while (lo < hi) {
    const mid = lo + Math.ceil((hi - lo) / 2);
    if (feasible(mid)) lo = mid; else hi = mid - 1;
  }
  return lo;
};
