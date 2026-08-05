// the top / smaller indices). For a query at b needing height > v, binary search
// the stack for the smallest index with height > v. O((n + q) log n)
/**
 * @param {number[]} heights
 * @param {number[][]} queries
 * @return {number[]}
 */
var leftmostBuildingQueries = function (heights, queries) {
  const n = heights.length;
  const q = queries.length;
  const ans = new Array(q).fill(-1);
  const byB = Array.from({ length: n }, () => []);
  for (let i = 0; i < q; i++) {
    let [a, b] = queries[i];
    if (a > b) [a, b] = [b, a];
    if (a === b || heights[b] > heights[a]) { ans[i] = b; continue; }
    byB[b].push([Math.max(heights[a], heights[b]), i]);
  }
  const stack = []; // indices; heights strictly decreasing toward the end
  for (let i = n - 1; i >= 0; i--) {
    for (const [v, qi] of byB[i]) {
      // decrease toward end, so positions with h > v form a prefix)
      let lo = 0, hi = stack.length - 1, pos = -1;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (heights[stack[mid]] > v) { pos = mid; lo = mid + 1; }
        else hi = mid - 1;
      }
      if (pos !== -1) ans[qi] = stack[pos];
    }
    while (stack.length && heights[stack[stack.length - 1]] <= heights[i]) stack.pop();
    stack.push(i);
  }
  return ans;
};
