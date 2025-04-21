// with 8-directional moves the min time is the Chebyshev distance; any extra time
// can be burned by stepping back and forth. Special case: same cell can't be
/**
 * @param {number} sx
 * @param {number} sy
 * @param {number} fx
 * @param {number} fy
 * @param {number} t
 * @return {boolean}
 */
var isReachableAtTime = function (sx, sy, fx, fy, t) {
  const dist = Math.max(Math.abs(fx - sx), Math.abs(fy - sy));
  if (dist === 0) return t !== 1;
  return t >= dist;
};
