// return the digit sum if x is divisible by it, else -1. O(digits)
/**
 * @param {number} x
 * @return {number}
 */
var sumOfTheDigitsOfHarshadNumber = function (x) {
  let s = 0, t = x;
  while (t) { s += t % 10; t = Math.floor(t / 10); }
  return x % s === 0 ? s : -1;
};
