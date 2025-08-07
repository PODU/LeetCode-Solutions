// the array is strictly increasing with every element having x's set bits (their
// (n-1) into x's zero-bit positions from the least significant up. BigInt since
// the result can exceed 32 bits
/**
 * @param {number} n
 * @param {number} x
 * @return {number}
 */
var minEnd = function (n, x) {
  let result = BigInt(x);
  let m = BigInt(n - 1);
  let bit = 0n;
  while (m > 0n) {
    if ((result & (1n << bit)) === 0n) {
      if (m & 1n) result |= (1n << bit);
      m >>= 1n;
    }
    bit++;
  }
  return Number(result);
};
