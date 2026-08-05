// receiving never raises a rating; shedding the min unit lifts a multi-unit
// has n>=2 it may shed too (absorber = any other device), so the absorber is
// the device with the smallest c_i; otherwise b itself absorbs for free
/**
 * @param {number[][]} units
 * @return {number}
 */
var maxRatings = function (units) {
  const m = units.length;
  if (m === 1) {
    let mn = Infinity;
    for (const v of units[0]) if (v < mn) mn = v;
    return mn;
  }
  const mins = new Array(m), c = new Array(m);
  for (let i = 0; i < m; i++) {
    let m1 = Infinity, m2 = Infinity;
    for (const v of units[i]) {
      if (v < m1) { m2 = m1; m1 = v; }
      else if (v < m2) m2 = v;
    }
    mins[i] = m1;
    c[i] = m2 === Infinity ? m1 : m2;
  }
  let minAll = Infinity, bIdx = -1;
  for (let i = 0; i < m; i++) if (mins[i] < minAll) { minAll = mins[i]; bIdx = i; }
  let sumC = 0, minC = Infinity;
  for (let i = 0; i < m; i++) { sumC += c[i]; if (c[i] < minC) minC = c[i]; }
  const bMulti = units[bIdx].length >= 2;
  const drop = bMulti ? minC : c[bIdx];
  return sumC - drop + minAll;
};
