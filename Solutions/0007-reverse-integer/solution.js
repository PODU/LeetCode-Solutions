/**
 * @param {number} x
 * @return {number}
 */
// pop digits, push into result, clamp to signed 32-bit range
var reverse = function (x) {
  let res = 0;
  while (x !== 0) {
    res = res * 10 + (x % 10);
    x = (x / 10) | 0;
  }
  return (res < -(2 ** 31) || res > 2 ** 31 - 1) ? 0 : res;
};
