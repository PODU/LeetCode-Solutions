/**
 * @param {number} x
 * @param {number} y
 * @param {number} target
 * @return {boolean}
 */
var canMeasureWater = function(x, y, target) {
  if (target === 0) return true;
  if (target > x + y) return false;

  const gcd = (a, b) => {
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  };

  const g = gcd(x, y);
  if (g === 0) return target === 0; // both jugs empty capacity
  return target % g === 0;
};
