/**
 * @param {number} n
 * @return {string[]}
 */
// generate all combinations of n well-formed parentheses via backtracking
var generateParenthesis = function (n) {
  const result = [];
  const path = new Array(2 * n);

  const backtrack = (pos, open, close) => {
    if (pos === 2 * n) {
      result.push(path.join(''));
      return;
    }
    if (open < n) {
      path[pos] = '(';
      backtrack(pos + 1, open + 1, close);
    }
    if (close < open) {
      path[pos] = ')';
      backtrack(pos + 1, open, close + 1);
    }
  };

  backtrack(0, 0, 0);
  return result;
};
