// the "no two queries cross" guarantee (no i,j with u_i < u_j < v_i < v_j) means the
// added shortcuts form a laminar (nested / disjoint) family, so the shortest path is
// current shortest-path skeleton (initially i+1) and a running edge count. Adding
// edge, marking every intermediate city absorbed. Each city is absorbed at most once,
// so total work is O(n + q)
/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
var shortestDistanceAfterQueries = function (n, queries) {
  const to = new Int32Array(n);
  for (let i = 0; i < n; i++) to[i] = i + 1; // to[n-1] = n, unused
  let count = n - 1;
  const ans = [];
  for (const [u, v] of queries) {
    if (to[u] < 0 || to[u] >= v) { ans.push(count); continue; }
    let cur = to[u];
    let removed = 1; // edge u -> to[u]
    while (cur !== v) {
      const nx = to[cur];
      to[cur] = -1; // city absorbed
      removed++; // edge cur -> nx
      cur = nx;
    }
    to[u] = v;
    count += 1 - removed;
    ans.push(count);
  }
  return ans;
};
