/**
 * @param {number} n
 * @return {boolean}
 */
var checkDivisibility = function (n) {
  let s = 0, p = 1;
  for (const ch of String(n)) { const d = ch.charCodeAt(0) - 48; s += d; p *= d; }
  return n % (s + p) === 0;
};
