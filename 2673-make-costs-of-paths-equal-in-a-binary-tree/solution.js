// post-order: to equalize a node's two subtree path sums, raise the smaller to
// the larger (cost = |l - r|). Return the equalized path sum upward. O(n)
/**
 * @param {number} n
 * @param {number[]} cost
 * @return {number}
 */
var minIncrements = function (n, cost) {
  let ans = 0;
  const dfs = (i) => {
    if (2 * i > n) return cost[i - 1]; // leaf
    const l = dfs(2 * i), r = dfs(2 * i + 1);
    ans += Math.abs(l - r);
    return cost[i - 1] + Math.max(l, r);
  };
  dfs(1);
  return ans;
};
