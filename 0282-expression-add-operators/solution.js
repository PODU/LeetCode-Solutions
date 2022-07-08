/**
 * @param {string} num
 * @param {number} target
 * @return {string[]}
 */
// backtracking over split points in `num`
var addOperators = function (num, target) {
  const res = [];
  const n = num.length;

  /**
   * @param {number} idx  Current index into num
   * @param {string} expr Expression built so far
   * @param {number} acc  Evaluated value of expr
   * @param {number} prev Value of the last operand within acc (for precedence)
   */
  const backtrack = function (idx, expr, acc, prev) {
    if (idx === n) {
      if (acc === target) res.push(expr);
      return;
    }

    for (let end = idx; end < n; end++) {
      // leading-zero rule: stop after a single '0'
      if (end > idx && num[idx] === '0') break;

      const part = num.slice(idx, end + 1);
      const cur = Number(part);

      if (idx === 0) {
        backtrack(end + 1, part, cur, cur);
      } else {
        backtrack(end + 1, expr + '+' + part, acc + cur, cur);
        backtrack(end + 1, expr + '-' + part, acc - cur, -cur);
        backtrack(end + 1, expr + '*' + part, acc - prev + prev * cur, prev * cur);
      }
    }
  };

  backtrack(0, '', 0, 0);
  return res;
};
