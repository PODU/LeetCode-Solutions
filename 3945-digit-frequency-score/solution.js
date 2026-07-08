// sum over distinct d of d*freq(d) = plain digit sum. O(digits)
/**
 * @param {number} n
 * @return {number}
 */
var digitFrequencyScore = function (n) {
  let s = 0;
  while (n > 0) {
    s += n % 10;
    n = Math.floor(n / 10);
  }
  return s;
};
