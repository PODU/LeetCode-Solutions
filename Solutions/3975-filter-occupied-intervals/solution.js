// sort, merge touching/overlapping (s <= curE + 1), then clip each merged
// interval against [freeStart, freeEnd]. O(n log n)
/**
 * @param {number[][]} occupiedIntervals
 * @param {number} freeStart
 * @param {number} freeEnd
 * @return {number[][]}
 */
var filterOccupiedIntervals = function (occupiedIntervals, freeStart, freeEnd) {
  const iv = occupiedIntervals.slice().sort((a, b) => a[0] - b[0]);
  const merged = [];
  let cs = iv[0][0], ce = iv[0][1];
  for (let i = 1; i < iv.length; i++) {
    const [s, e] = iv[i];
    if (s <= ce + 1) {
      if (e > ce) ce = e;
    } else {
      merged.push([cs, ce]);
      cs = s; ce = e;
    }
  }
  merged.push([cs, ce]);
  const res = [];
  for (const [s, e] of merged) {
    if (e < freeStart || s > freeEnd) { res.push([s, e]); continue; }
    if (s < freeStart) res.push([s, freeStart - 1]);
    if (e > freeEnd) res.push([freeEnd + 1, e]);
  }
  return res;
};
