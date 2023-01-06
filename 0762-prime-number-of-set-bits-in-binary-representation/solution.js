/**
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
var countPrimeSetBits = function(left, right) {
  const primes = new Set([2, 3, 5, 7, 11, 13, 17, 19]);

  let result = 0;
  for (let n = left; n <= right; n++) {
    let bits = 0;
    let v = n;
    while (v > 0) {
      v &= v - 1; // clear lowest set bit
      bits++;
    }
    if (primes.has(bits)) result++;
  }

  return result;
};
