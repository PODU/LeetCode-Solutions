// sort values; consecutive values within `limit` form freely-permutable groups
// for each group, place its sorted values back into its indices in ascending
// index order. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} limit
 * @return {number[]}
 */
var lexicographicallySmallestArray = function (nums, limit) {
  const n = nums.length;
  const idx = [...Array(n).keys()].sort((a, b) => nums[a] - nums[b]);
  const res = new Array(n);
  let start = 0;
  for (let i = 1; i <= n; i++) {
    if (i === n || nums[idx[i]] - nums[idx[i - 1]] > limit) {
      const group = idx.slice(start, i);
      const positions = [...group].sort((a, b) => a - b);
      for (let t = 0; t < group.length; t++) res[positions[t]] = nums[group[t]];
      start = i;
    }
  }
  return res;
};
