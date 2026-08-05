/**
 * @param {number} n
 * @return {boolean}
 */
var consecutiveSetBits = function (n) {
  const p = n & (n >> 1);
  return p !== 0 && (p & (p - 1)) === 0;
};
