/**
 * @param {number} n
 * @param {number} k
 * @param {number} row
 * @param {number} column
 * @return {number}
 */
var knightProbability = function(n, k, row, column) {
  const moves = [
    [-2, -1], [-2, 1], [-1, -2], [-1, 2],
    [1, -2], [1, 2], [2, -1], [2, 1]
  ];

  const makeGrid = () => Array.from({ length: n }, () => new Array(n).fill(0));

  let prob = makeGrid();
  prob[row][column] = 1;

  for (let step = 0; step < k; step++) {
    const next = makeGrid();
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const p = prob[r][c];
        if (p === 0) continue;
        const share = p / 8;
        for (const [dr, dc] of moves) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
            next[nr][nc] += share;
          }
        }
      }
    }
    prob = next;
  }

  let total = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      total += prob[r][c];
    }
  }
  return total;
};
