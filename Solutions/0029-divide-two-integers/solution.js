/**
 * @param {number} dividend
 * @param {number} divisor
 * @return {number}
 */
var divide = function (dividend, divisor) {
  const INT_MIN = -2147483648;
  const INT_MAX = 2147483647;

  // only overflow case for a truncated 32-bit quotient
  if (dividend === INT_MIN && divisor === -1) return INT_MAX;

  const negative = (dividend < 0) !== (divisor < 0);

  let a = dividend > 0 ? -dividend : dividend;
  const b = divisor > 0 ? -divisor : divisor;

  let quotient = 0;
  // while a (negative) is still <= b (negative), i.e. |a| >= |b|
  while (a <= b) {
    let value = b; // current doubled divisor (negative)
    let multiple = 1; // matching power of two
    // double while the next double still fits within remaining a
    // value >= (a - value) guards against value overflowing past a
    while (value >= a - value) {
      value += value;
      multiple += multiple;
    }
    a -= value;
    quotient += multiple;
  }

  return negative ? -quotient : quotient;
};
