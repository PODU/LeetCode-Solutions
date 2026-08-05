/**
 * @param {number} n
 * @param {number} x
 * @return {boolean}
 */
var validDigit = function (n, x) {
  const s = String(n);
  return s.includes(String(x)) && s[0] !== String(x);
};
