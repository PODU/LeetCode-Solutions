// group cells by diagonal key i-j. Diagonals with key >= 0 (bottom-left incl. middle) sort
// non-increasing; key < 0 (top-right) sort non-decreasing. Refill each diagonal top-to-bottom. n<=10
/**
 * @param {number[][]} grid
 * @return {number[][]}
 */
var sortMatrix = function (grid) {
  const n = grid.length;
  const diags = new Map();
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const k = i - j;
    if (!diags.has(k)) diags.set(k, []);
    diags.get(k).push(grid[i][j]);
  }
  for (const [k, arr] of diags) arr.sort(k >= 0 ? (a, b) => b - a : (a, b) => a - b);
  const ptr = new Map();
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const k = i - j, p = ptr.get(k) || 0;
    grid[i][j] = diags.get(k)[p];
    ptr.set(k, p + 1);
  }
  return grid;
};
