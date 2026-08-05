// distinct x, so take the three largest of those per-x maxima and sum them. If fewer than 3 distinct x
// values exist, return -1
/**
 * @param {number[]} x
 * @param {number[]} y
 * @return {number}
 */
var maxSumDistinctTriplet = function (x, y) {
  const best = new Map();
  for (let i = 0; i < x.length; i++) {
    const cur = best.get(x[i]);
    if (cur === undefined || y[i] > cur) best.set(x[i], y[i]);
  }
  if (best.size < 3) return -1;
  const vals = [...best.values()].sort((a, b) => b - a);
  return vals[0] + vals[1] + vals[2];
};
