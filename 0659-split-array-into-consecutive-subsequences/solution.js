/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isPossible = function(nums) {
  const count = new Map();
  const tails = new Map();
  for (const v of nums) {
    count.set(v, (count.get(v) || 0) + 1);
  }
  for (const v of nums) {
    if ((count.get(v) || 0) === 0) continue;
    count.set(v, count.get(v) - 1);
    if ((tails.get(v) || 0) > 0) {
      tails.set(v, tails.get(v) - 1);
      tails.set(v + 1, (tails.get(v + 1) || 0) + 1);
    } else if ((count.get(v + 1) || 0) > 0 && (count.get(v + 2) || 0) > 0) {
      // start a new run of three: v, v+1, v+2
      count.set(v + 1, count.get(v + 1) - 1);
      count.set(v + 2, count.get(v + 2) - 1);
      tails.set(v + 3, (tails.get(v + 3) || 0) + 1);
    } else {
      return false;
    }
  }
  return true;
};
