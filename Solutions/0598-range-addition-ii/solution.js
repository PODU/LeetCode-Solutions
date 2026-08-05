/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} ops
 * @return {number}
 */
var maxCount = function(m, n, ops) {
  let minR = m;
  let minC = n;
  for (const [a, b] of ops) {
    if (a < minR) minR = a;
    if (b < minC) minC = b;
  }
  return minR * minC;
};
