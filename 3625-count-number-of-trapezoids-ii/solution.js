// A trapezoid needs at least one pair of parallel opposite sides. Two point-pairs with the same reduced
// subtract the parallelogram count. Parallelograms are counted via diagonal midpoints: two point-pairs
// sharing a midpoint but with different directions. O(n^2) with n <= 500
/**
 * @param {number[][]} points
 * @return {number}
 */
var countTrapezoids = function (points) {
  const n = points.length;
  const gcd = (a, b) => { while (b) { const t = a % b; a = b; b = t; } return a; };
  const c2 = (m) => (m * (m - 1)) / 2;

  // slope -> line -> count
  const slopeMap = new Map();
  const midMap = new Map();

  for (let i = 0; i < n; i++) {
    const xi = points[i][0], yi = points[i][1];
    for (let j = i + 1; j < n; j++) {
      const xj = points[j][0], yj = points[j][1];
      let dx = xj - xi, dy = yj - yi;
      let g = gcd(Math.abs(dx), Math.abs(dy));
      dx /= g; dy /= g;
      if (dx < 0 || (dx === 0 && dy < 0)) { dx = -dx; dy = -dy; }
      const sKey = dx * 4001 + dy; // dx,dy in [-2000,2000]
      const off = dy * xi - dx * yi; // constant along the line, differs between parallel lines
      let lm = slopeMap.get(sKey);
      if (!lm) { lm = new Map(); slopeMap.set(sKey, lm); }
      lm.set(off, (lm.get(off) || 0) + 1);
      const mKey = (xi + xj) * 4001 + (yi + yj);
      let dm = midMap.get(mKey);
      if (!dm) { dm = new Map(); midMap.set(mKey, dm); }
      dm.set(sKey, (dm.get(sKey) || 0) + 1);
    }
  }

  let T1 = 0;
  for (const lm of slopeMap.values()) {
    let S = 0, sumLine = 0;
    for (const cnt of lm.values()) { S += cnt; sumLine += c2(cnt); }
    T1 += c2(S) - sumLine;
  }

  let P = 0;
  for (const dm of midMap.values()) {
    let S = 0, sumDir = 0;
    for (const cnt of dm.values()) { S += cnt; sumDir += c2(cnt); }
    P += c2(S) - sumDir; // pairs of same-midpoint diagonals with different directions = parallelograms
  }

  return T1 - P;
};
