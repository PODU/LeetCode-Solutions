// special iff it contains no bad adjacency, i.e. pre[r]-pre[l] == 0. O(n + q)
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var isArraySpecial = function (nums, queries) {
  const n = nums.length;
  const pre = new Array(n).fill(0);
  for (let i = 1; i < n; i++) pre[i] = pre[i - 1] + ((nums[i] % 2 === nums[i - 1] % 2) ? 1 : 0);
  return queries.map(([l, r]) => pre[r] - pre[l] === 0);
};
