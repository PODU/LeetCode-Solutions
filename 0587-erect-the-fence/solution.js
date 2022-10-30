/**
 * @param {number[][]} trees
 * @return {number[][]}
 */
// convex hull that keeps collinear points lying on the hull boundary
var outerTrees = function (trees) {
  const n = trees.length;
  if (n <= 3) return trees.slice();

  const points = trees
    .slice()
    .sort((a, b) => (a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]));

  // cross product of OA x OB where O, A, B are points
  const cross = (o, a, b) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);

  const hull = [];

  for (let i = 0; i < n; i++) {
    while (
      hull.length >= 2 &&
      cross(hull[hull.length - 2], hull[hull.length - 1], points[i]) < 0
    ) {
      hull.pop();
    }
    hull.push(points[i]);
  }

  const lowerSize = hull.length + 1;
  for (let i = n - 2; i >= 0; i--) {
    while (
      hull.length >= lowerSize &&
      cross(hull[hull.length - 2], hull[hull.length - 1], points[i]) < 0
    ) {
      hull.pop();
    }
    hull.push(points[i]);
  }

  // dedup (start point is repeated, collinear points may recur)
  const seen = new Set();
  const result = [];
  for (const [x, y] of hull) {
    const key = x + ',' + y;
    if (!seen.has(key)) {
      seen.add(key);
      result.push([x, y]);
    }
  }

  return result;
};
