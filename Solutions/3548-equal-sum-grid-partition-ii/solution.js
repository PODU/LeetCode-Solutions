// A cut splits the grid into two rectangles A and B. Sums already equal -> true. Otherwise we may remove
// one cell from the LARGER rectangle whose value equals the difference, provided the rectangle stays
// the two end cells are removable (a middle removal splits it); likewise for a single column
// O(m*n log(m*n))
/**
 * @param {number[][]} grid
 * @return {boolean}
 */
var canPartitionGrid = function (grid) {
  const check = (g) => {
    const M = g.length, N = g[0].length;
    if (M < 2) return false; // no horizontal cut possible
    const rowSum = new Array(M).fill(0);
    let total = 0;
    // map value -> sorted list of rows containing it (for "does value appear in rows [a,b]")
    const rows = new Map();
    for (let i = 0; i < M; i++) {
      for (let j = 0; j < N; j++) {
        const v = g[i][j];
        rowSum[i] += v; total += v;
        let lst = rows.get(v);
        if (!lst) { lst = []; rows.set(v, lst); }
        if (lst.length === 0 || lst[lst.length - 1] !== i) lst.push(i); // rows are added in increasing order
      }
    }
    const appearsInRows = (val, a, b) => {
      const lst = rows.get(val);
      if (!lst) return false;
      // binary search for smallest row >= a, check <= b
      let lo = 0, hi = lst.length;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (lst[mid] < a) lo = mid + 1; else hi = mid; }
      return lo < lst.length && lst[lo] <= b;
    };
    let acc = 0;
    for (let r = 1; r < M; r++) {
      acc += rowSum[r - 1];
      const sTop = acc, sBot = total - acc;
      if (sTop === sBot) return true;
      let diff, rs, re; // larger section rows [rs, re]
      if (sTop > sBot) { diff = sTop - sBot; rs = 0; re = r - 1; }
      else { diff = sBot - sTop; rs = r; re = M - 1; }
      const R = re - rs + 1;
      if (R === 1) {
        if (N >= 2) { const row = g[rs]; if (row[0] === diff || row[N - 1] === diff) return true; }
        // R===1 && N===1: removing the only cell empties the section -> can't equalize
      } else { // R >= 2
        if (N >= 2) { if (appearsInRows(diff, rs, re)) return true; }
        else { if (g[rs][0] === diff || g[re][0] === diff) return true; } // single column: ends removable
      }
    }
    return false;
  };
  if (check(grid)) return true;
  const m = grid.length, n = grid[0].length;
  const t = Array.from({ length: n }, () => new Array(m));
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) t[j][i] = grid[i][j];
  return check(t);
};
