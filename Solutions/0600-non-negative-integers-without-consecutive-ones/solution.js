/**
 * @param {number} n
 * @return {number}
 */
var findIntegers = function(n) {
  const f = new Array(32);
  f[0] = 1;
  f[1] = 2;
  for (let i = 2; i < 32; i++) f[i] = f[i - 1] + f[i - 2];

  let count = 0;
  let prevBit = 0;
  for (let i = 30; i >= 0; i--) {
    if ((n & (1 << i)) !== 0) {
      count += f[i];
      if (prevBit === 1) return count; // consecutive ones -> n excluded
      prevBit = 1;
    } else {
      prevBit = 0;
    }
  }
  return count + 1; // include n itself
};
