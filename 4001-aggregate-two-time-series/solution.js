// (0 if none). Merge the two sorted timestamp lists with two pointers; at each
// union timestamp the pointers already sit on the first entry >= t. O(n + m)
/**
 * @param {number[][]} series1
 * @param {number[][]} series2
 * @return {number[][]}
 */
var aggregateTimeSeries = function (series1, series2) {
  const n1 = series1.length, n2 = series2.length;
  const out = [];
  let i = 0, j = 0;
  while (i < n1 || j < n2) {
    const t1 = i < n1 ? series1[i][0] : Infinity;
    const t2 = j < n2 ? series2[j][0] : Infinity;
    const t = Math.min(t1, t2);
    const v1 = i < n1 ? series1[i][1] : 0;
    const v2 = j < n2 ? series2[j][1] : 0;
    out.push([t, v1 + v2]);
    if (t1 === t) i++;
    if (t2 === t) j++;
  }
  return out;
};
