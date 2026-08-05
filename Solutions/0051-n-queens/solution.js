/**
 * @param {number} n
 * @return {string[][]}
 */
// backtracking one row at a time
var solveNQueens = function(n) {
  const results = [];
  const cols = new Set();
  const diag1 = new Set(); // row - col
  const diag2 = new Set(); // row + col
  const queenCol = new Int32Array(n); // queenCol[row] = column

  const backtrack = (row) => {
    if (row === n) {
      results.push(buildBoard(queenCol, n));
      return;
    }
    for (let col = 0; col < n; col++) {
      const d1 = row - col;
      const d2 = row + col;
      if (cols.has(col) || diag1.has(d1) || diag2.has(d2)) continue;

      cols.add(col);
      diag1.add(d1);
      diag2.add(d2);
      queenCol[row] = col;

      backtrack(row + 1);

      cols.delete(col);
      diag1.delete(d1);
      diag2.delete(d2);
    }
  };

  backtrack(0);
  return results;
};

/**
 * @param {Int32Array} queenCol
 * @param {number} n
 * @return {string[]}
 */
function buildBoard(queenCol, n) {
  const board = new Array(n);
  for (let row = 0; row < n; row++) {
    const c = queenCol[row];
    board[row] = '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1);
  }
  return board;
}
