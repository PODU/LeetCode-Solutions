/**
 * @param {number} x
 * @param {number} n
 * @return {number}
 */
// iterative binary (fast) exponentiation
var myPow = function(x, n) {
  let exp = n;
  if (exp < 0) {
    x = 1 / x;
    exp = -exp; // safe: JS Number holds 2^31 exactly, no INT_MIN overflow
  }

  let result = 1;
  while (exp > 0) {
    if (exp & 1) {
      result *= x;
    }
    x *= x;
    exp = Math.floor(exp / 2);
  }

  return result;
};
