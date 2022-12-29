/**
 * @param {number} n
 * @return {number}
 */
// greedy: find the leftmost position where a digit exceeds its successor
var monotoneIncreasingDigits = function(n) {
  const digits = String(n).split('').map(Number);
  const len = digits.length;

  let mark = len; // from this index onward, fill with 9
  for (let i = len - 1; i > 0; i--) {
    if (digits[i - 1] > digits[i]) {
      digits[i - 1]--;
      mark = i;
    }
  }

  for (let i = mark; i < len; i++) digits[i] = 9;

  return parseInt(digits.join(''), 10);
};
