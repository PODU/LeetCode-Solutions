// sum of squares maximized by concentrating digit mass: q = floor(sum/9)
// nines, remainder digit r, rest zeros; descending order is the max number
/**
 * @param {number} num
 * @param {number} sum
 * @return {string}
 */
var maxSumOfSquares = function (num, sum) {
  if (sum > 9 * num) return '';
  const q = Math.floor(sum / 9), r = sum % 9;
  const zeros = num - q - (r > 0 ? 1 : 0);
  return '9'.repeat(q) + (r > 0 ? String(r) : '') + '0'.repeat(zeros);
};
