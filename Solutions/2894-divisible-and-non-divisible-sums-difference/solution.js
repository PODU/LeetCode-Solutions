/**
 * @param {number} n
 * @param {number} m
 * @return {number}
 */
var differenceOfSums = function (n, m) {
  const k = Math.floor(n / m);
  const total = (n * (n + 1)) / 2;
  const div = (m * k * (k + 1)) / 2;
  return total - 2 * div;
};
