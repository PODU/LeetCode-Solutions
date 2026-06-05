// frequency map; first even with count 1. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var firstUniqueEven = function (nums) {
  const freq = new Map();
  for (const v of nums) freq.set(v, (freq.get(v) || 0) + 1);
  for (const v of nums) if (v % 2 === 0 && freq.get(v) === 1) return v;
  return -1;
};
