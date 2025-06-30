// sort points by x asc, y desc. Fixing A (upper-left) at i, scan j>i as B: B is
// valid (lower-right, empty fence) iff B.y <= A.y and B.y > the max B.y seen so
// far for this A (that running max blocks any point lying between). O(n^2)
/**
 * @param {number[][]} points
 * @return {number}
 */
var numberOfPairs = function (points) {
  const p = [...points].sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const n = p.length;
  let count = 0;
  for (let i = 0; i < n; i++) {
    let maxY = -Infinity;
    for (let j = i + 1; j < n; j++) {
      if (p[j][1] <= p[i][1] && p[j][1] > maxY) { count++; maxY = p[j][1]; }
    }
  }
  return count;
};
