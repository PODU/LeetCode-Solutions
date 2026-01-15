// each node with a component id via a running counter, then a query is just an id comparison
/**
 * @param {number} n
 * @param {number[]} nums
 * @param {number} maxDiff
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var pathExistenceQueries = function (n, nums, maxDiff, queries) {
  const comp = new Int32Array(n);
  for (let i = 1; i < n; i++) {
    comp[i] = comp[i - 1] + (nums[i] - nums[i - 1] > maxDiff ? 1 : 0);
  }
  return queries.map(([u, v]) => comp[u] === comp[v]);
};
