// same greedy as part I at larger scale: process the most expensive cuts first,
// each multiplied by the current perpendicular-piece count. The total stays within
// double precision (<= ~2*10^13). O(n log n)
/**
 * @param {number} m
 * @param {number} n
 * @param {number[]} horizontalCut
 * @param {number[]} verticalCut
 * @return {number}
 */
var minimumCost = function (m, n, horizontalCut, verticalCut) {
  horizontalCut.sort((a, b) => b - a);
  verticalCut.sort((a, b) => b - a);
  let cost = 0, hp = 1, vp = 1, i = 0, j = 0;
  while (i < horizontalCut.length || j < verticalCut.length) {
    if (j >= verticalCut.length || (i < horizontalCut.length && horizontalCut[i] >= verticalCut[j])) {
      cost += horizontalCut[i] * vp; hp++; i++;
    } else {
      cost += verticalCut[j] * hp; vp++; j++;
    }
  }
  return cost;
};
