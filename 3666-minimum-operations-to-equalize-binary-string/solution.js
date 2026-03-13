// let z be the number of zeros. Over t operations each index i is flipped f_i times; a zero-index needs an
// sum is z (each zero flipped once, ones zero) and the maximum is z*maxOdd + (n-z)*maxEven where maxOdd /
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minOperations = function (s, k) {
  const n = s.length;
  let z = 0;
  for (let i = 0; i < n; i++) if (s[i] === '0') z++;
  if (z === 0) return 0;
  for (let t = 1; t <= n; t++) {
    const tk = t * k;
    if (tk < z) continue;
    if ((tk - z) % 2 !== 0) continue;
    const maxOdd = t % 2 === 1 ? t : t - 1;
    const maxEven = t % 2 === 0 ? t : t - 1;
    const maxSum = z * maxOdd + (n - z) * maxEven;
    if (tk <= maxSum) return t;
  }
  return -1;
};
