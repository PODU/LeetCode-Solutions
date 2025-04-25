// purchase cost (metal needed beyond stock, times unit cost) stays within budget
// O(k * n * log(maxCount))
/**
 * @param {number} n
 * @param {number} k
 * @param {number} budget
 * @param {number[][]} composition
 * @param {number[]} stock
 * @param {number[]} cost
 * @return {number}
 */
var maxNumberOfAlloys = function (n, k, budget, composition, stock, cost) {
  let best = 0;
  for (let m = 0; m < k; m++) {
    const comp = composition[m];
    const feasible = (cnt) => {
      let need = 0;
      for (let j = 0; j < n; j++) {
        const req = cnt * comp[j] - stock[j];
        if (req > 0) { need += req * cost[j]; if (need > budget) return false; }
      }
      return true;
    };
    let lo = 0, hi = 200000005;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (feasible(mid)) lo = mid; else hi = mid - 1;
    }
    if (lo > best) best = lo;
  }
  return best;
};
