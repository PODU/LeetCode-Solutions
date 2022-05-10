/**
 * @param {character[][]} board
 * @return {void} Modifies board in place.
 */
var solve = function(board) {
  const m = board.length;
  if (m === 0) return;
  const n = board[0].length;

  const mark = (sr, sc) => {
    if (board[sr][sc] !== 'O') return;
    const stack = [[sr, sc]];
    board[sr][sc] = '#';
    while (stack.length) {
      const [r, c] = stack.pop();
      const dirs = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]];
      for (const [nr, nc] of dirs) {
        if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] === 'O') {
          board[nr][nc] = '#';
          stack.push([nr, nc]);
        }
      }
    }
  };

  for (let r = 0; r < m; r++) {
    mark(r, 0);
    mark(r, n - 1);
  }
  for (let c = 0; c < n; c++) {
    mark(0, c);
    mark(m - 1, c);
  }

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (board[r][c] === 'O') board[r][c] = 'X';
      else if (board[r][c] === '#') board[r][c] = 'O';
    }
  }
};
