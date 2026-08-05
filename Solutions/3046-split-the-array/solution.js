// two length-n halves each with distinct elements are possible iff no value
// occurs more than twice. O(n)
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isPossibleToSplit = function (nums) {
  const c = new Map();
  for (const x of nums) {
    const v = (c.get(x) || 0) + 1;
    if (v > 2) return false;
    c.set(x, v);
  }
  return true;
};
