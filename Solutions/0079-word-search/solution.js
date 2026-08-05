/**
 * @param {character[][]} board
 * @param {string} word
 * @return {boolean}
 */
// DFS from every cell, matching characters along 4-directional adjacency
var exist = function(board, word) {
  const rows = board.length;
  const cols = board[0].length;

  const dfs = (r, c, idx) => {
    if (idx === word.length) return true;
    if (r < 0 || r >= rows || c < 0 || c >= cols) return false;
    if (board[r][c] !== word[idx]) return false;

    const saved = board[r][c];
    board[r][c] = '#'; // mark visited

    const found =
      dfs(r + 1, c, idx + 1) ||
      dfs(r - 1, c, idx + 1) ||
      dfs(r, c + 1, idx + 1) ||
      dfs(r, c - 1, idx + 1);

    board[r][c] = saved; // restore
    return found;
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }
  return false;
};
