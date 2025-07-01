/**
 * @param {number[]} nums
 * @return {number}
 */
var returnToBoundaryCount = function (nums) {
  let s = 0, c = 0;
  for (const v of nums) { s += v; if (s === 0) c++; }
  return c;
};
