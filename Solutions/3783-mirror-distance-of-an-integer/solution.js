/**
 * @param {number} n
 * @return {number}
 */
var mirrorDistance = function (n) {
  const r = Number(String(n).split('').reverse().join(''));
  return Math.abs(n - r);
};
