/**
 * @param {character[][]} board
 * @param {string[]} words
 * @return {string[]} Words from the list that appear on the board.
 */
// build a Trie from the word list, storing the full word on its end node
var findWords = function(board, words) {
  const root = {};
  for (const word of words) {
    let node = root;
    for (const ch of word) {
      node = node[ch] || (node[ch] = {});
    }
    node.word = word;
  }

  const rows = board.length;
  const cols = board[0].length;
  const result = [];

  const dfs = (r, c, parent) => {
    const ch = board[r][c];
    const node = parent[ch];
    if (!node) return;

    if (node.word !== undefined) {
      result.push(node.word);
      node.word = undefined;
    }

    board[r][c] = '#';
    if (r > 0) dfs(r - 1, c, node);
    if (r < rows - 1) dfs(r + 1, c, node);
    if (c > 0) dfs(r, c - 1, node);
    if (c < cols - 1) dfs(r, c + 1, node);
    board[r][c] = ch;

    if (Object.keys(node).length === 0) delete parent[ch];
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dfs(r, c, root);
    }
  }

  return result;
};
