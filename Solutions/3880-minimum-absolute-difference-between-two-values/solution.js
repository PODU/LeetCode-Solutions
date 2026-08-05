// track last seen 1 and 2 while scanning. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minAbsoluteDifference = function (nums) {
  let last1 = -1, last2 = -1, best = Infinity;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 1) {
      last1 = i;
      if (last2 !== -1) best = Math.min(best, i - last2);
    } else if (nums[i] === 2) {
      last2 = i;
      if (last1 !== -1) best = Math.min(best, i - last1);
    }
  }
  return best === Infinity ? -1 : best;
};
