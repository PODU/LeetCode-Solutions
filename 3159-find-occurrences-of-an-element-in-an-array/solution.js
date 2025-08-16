// precompute the positions of x; query q asks for the index of the q-th
// occurrence (1-indexed), or -1. O(n + q)
/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @param {number} x
 * @return {number[]}
 */
var occurrencesOfElement = function (nums, queries, x) {
  const pos = [];
  for (let i = 0; i < nums.length; i++) if (nums[i] === x) pos.push(i);
  return queries.map(q => q <= pos.length ? pos[q - 1] : -1);
};
