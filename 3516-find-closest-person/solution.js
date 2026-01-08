// and |y-z|
/**
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @return {number}
 */
var findClosest = function (x, y, z) {
  const a = Math.abs(x - z), b = Math.abs(y - z);
  if (a < b) return 1;
  if (b < a) return 2;
  return 0;
};
