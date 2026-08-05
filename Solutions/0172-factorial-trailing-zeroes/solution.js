/**
 * @param {number} n
 * @return {number}
 */
var trailingZeroes = function(n) {
  let count = 0;
  for (let pow = 5; pow <= n; pow *= 5) {
    count += Math.floor(n / pow);
  }
  return count;
};
