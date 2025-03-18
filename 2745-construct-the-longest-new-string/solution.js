// alternate AA/BB blocks: use all if x==y, else 2*min+1. Every AB always fits
// each string contributes length 2
/**
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @return {number}
 */
var longestString = function (x, y, z) {
  const blocks = x === y ? x + y : 2 * Math.min(x, y) + 1;
  return (blocks + z) * 2;
};
