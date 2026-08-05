/**
 * @param {character[][]} board - 9x9 grid of '1'-'9' or '.'
 * @return {boolean} true if no row, column, or 3x3 box has a duplicate digit
 */
var isValidSudoku = function (board) {
  const rows = Array.from({ length: 9 }, () => new Set());
  const cols = Array.from({ length: 9 }, () => new Set());
  const boxes = Array.from({ length: 9 }, () => new Set());

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const val = board[r][c];
      if (val === '.') continue;

      const b = ((r / 3) | 0) * 3 + ((c / 3) | 0);
      if (rows[r].has(val) || cols[c].has(val) || boxes[b].has(val)) {
        return false;
      }
      rows[r].add(val);
      cols[c].add(val);
      boxes[b].add(val);
    }
  }

  return true;
};
