// split n into exactly k positive factors whose product is n, minimizing the max-min spread. DFS over
// non-decreasing factors: at each level pick a divisor >= the previous factor, and at the last level the
// remaining value is the final factor. Track the factorization with the smallest spread. k <= 5 and the
// divisor branching is tiny, so this is fast
/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
var minDifference = function (n, k) {
  let bestSpread = Infinity, bestList = null;
  const cur = [];
  const dfs = (remaining, count, minFactor) => {
    if (count === k - 1) {
      if (remaining >= minFactor) {
        cur.push(remaining);
        const spread = cur[cur.length - 1] - cur[0]; // cur sorted non-decreasing
        if (spread < bestSpread) { bestSpread = spread; bestList = cur.slice(); }
        cur.pop();
      }
      return;
    }
    for (let d = minFactor; d * d <= remaining; d++) {
      if (remaining % d === 0) {
        cur.push(d);
        dfs(remaining / d, count + 1, d);
        cur.pop();
      }
    }
  };
  dfs(n, 0, 1);
  return bestList;
};
