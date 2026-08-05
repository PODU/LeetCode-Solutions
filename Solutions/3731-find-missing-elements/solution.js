// range [min,max]; collect absent values. O(n + range)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findMissingElements = function (nums) {
  const set = new Set(nums);
  const lo = Math.min(...nums), hi = Math.max(...nums);
  const out = [];
  for (let v = lo + 1; v < hi; v++) if (!set.has(v)) out.push(v);
  return out;
};
