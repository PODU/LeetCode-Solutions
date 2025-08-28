// each +-1 op moves a number toward a multiple of 3; the cost per number is
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumOperations = function (nums) {
  let c = 0;
  for (const x of nums) { const r = x % 3; c += Math.min(r, 3 - r); }
  return c;
};
