// min(topRight.x) - max(bottomLeft.x) and height likewise; the biggest square
// fitting in it has side = min(width, height) when positive. Track max side,
// return its area. O(n^2)
/**
 * @param {number[][]} bottomLeft
 * @param {number[][]} topRight
 * @return {number}
 */
var largestSquareArea = function (bottomLeft, topRight) {
  const n = bottomLeft.length;
  let best = 0;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const x1 = Math.max(bottomLeft[i][0], bottomLeft[j][0]);
    const y1 = Math.max(bottomLeft[i][1], bottomLeft[j][1]);
    const x2 = Math.min(topRight[i][0], topRight[j][0]);
    const y2 = Math.min(topRight[i][1], topRight[j][1]);
    const side = Math.min(x2 - x1, y2 - y1);
    if (side > best) best = side;
  }
  return best * best;
};
