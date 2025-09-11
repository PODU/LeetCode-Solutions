// only 1-bits of n may be flipped to 0. If k has any bit n lacks it is impossible;
/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var minChanges = function (n, k) {
  if ((n & k) !== k) return -1;
  let x = n & ~k, c = 0;
  while (x) { c += x & 1; x >>>= 1; }
  return c;
};
