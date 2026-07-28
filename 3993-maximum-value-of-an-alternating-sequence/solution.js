// best shape is up-first: each up move +m, each down move -1, so after the
// max element is s + U*m - (U-1); n == 1 gives s. O(1)
/**
 * @param {number} n
 * @param {number} s
 * @param {number} m
 * @return {number}
 */
var maximumValue = function (n, s, m) {
  if (n === 1) return s;
  const U = Math.ceil((n - 1) / 2);
  return s + U * m - (U - 1);
};
