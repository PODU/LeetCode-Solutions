/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumTripletValue = function (nums) {
  let best = 0, maxI = 0, maxDiff = 0;
  for (const x of nums) {
    best = Math.max(best, maxDiff * x);
    maxDiff = Math.max(maxDiff, maxI - x);
    maxI = Math.max(maxI, x);
  }
  return best;
};
