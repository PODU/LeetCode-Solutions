// sum nums[i] where popcount(i) == k. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var sumIndicesWithKSetBits = function (nums, k) {
  const pc = (x) => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; };
  let s = 0;
  for (let i = 0; i < nums.length; i++) if (pc(i) === k) s += nums[i];
  return s;
};
