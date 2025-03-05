// process cells in increasing value order (equal values as one group so they
/**
 * @param {number[][]} mat
 * @return {number}
 */
var maxIncreasingCells = function (mat) {
  const m = mat.length, n = mat[0].length;
  const byVal = new Map();
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++) {
      const v = mat[r][c];
      if (!byVal.has(v)) byVal.set(v, []);
      byVal.get(v).push([r, c]);
    }
  const values = [...byVal.keys()].sort((a, b) => a - b);
  const rowBest = new Array(m).fill(0);
  const colBest = new Array(n).fill(0);
  let ans = 0;
  for (const v of values) {
    const cells = byVal.get(v);
    const dps = [];
    for (const [r, c] of cells) {
      const d = 1 + Math.max(rowBest[r], colBest[c]);
      dps.push(d);
      if (d > ans) ans = d;
    }
    for (let i = 0; i < cells.length; i++) {
      const [r, c] = cells[i];
      if (dps[i] > rowBest[r]) rowBest[r] = dps[i];
      if (dps[i] > colBest[c]) colBest[c] = dps[i];
    }
  }
  return ans;
};
