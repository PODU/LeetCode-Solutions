// two horizontal cuts split the grid into three horizontal bands; a rectangle may not cross a cut,
// so each band must contain whole rectangles. Projecting rectangles onto the y-axis gives intervals
// least 3 disjoint groups (intervals only touching at an endpoint are separable). Same for vertical
/**
 * @param {number} n
 * @param {number[][]} rectangles
 * @return {boolean}
 */
var checkValidCuts = function (n, rectangles) {
  const canCut = (intervals) => {
    intervals.sort((a, b) => a[0] - b[0]);
    let groups = 0, curEnd = -Infinity;
    for (const [s, e] of intervals) {
      if (s < curEnd) { if (e > curEnd) curEnd = e; } // overlaps current group
      else { groups++; curEnd = e; } // starts a new disjoint group
    }
    return groups >= 3;
  };
  const horiz = rectangles.map(r => [r[1], r[3]]); // y-projection
  const vert = rectangles.map(r => [r[0], r[2]]); // x-projection
  return canCut(horiz) || canCut(vert);
};
