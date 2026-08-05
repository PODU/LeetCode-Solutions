// cost(b) with b type-3 items is piecewise linear; check breakpoints
// b in {0, min(need1, need2), max(need1, need2)}. O(1)
/**
 * @param {number} cost1
 * @param {number} cost2
 * @param {number} costBoth
 * @param {number} need1
 * @param {number} need2
 * @return {number}
 */
var minimumCost = function (cost1, cost2, costBoth, need1, need2) {
  const f = b => b * costBoth + Math.max(0, need1 - b) * cost1 + Math.max(0, need2 - b) * cost2;
  const cands = [0, Math.min(need1, need2), Math.max(need1, need2)];
  let best = Infinity;
  for (const b of cands) best = Math.min(best, f(b));
  return best;
};
