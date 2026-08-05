/**
 * @param {string} s
 * @return {number}
 */
var longestValidParentheses = function (s) {
  const n = s.length;
  let max = 0;

  let open = 0;
  let close = 0;
  for (let i = 0; i < n; i++) {
    if (s[i] === '(') open++;
    else close++;
    if (open === close) max = Math.max(max, close * 2);
    else if (close > open) open = close = 0;
  }

  open = 0;
  close = 0;
  for (let i = n - 1; i >= 0; i--) {
    if (s[i] === '(') open++;
    else close++;
    if (open === close) max = Math.max(max, open * 2);
    else if (open > close) open = close = 0;
  }

  return max;
};
