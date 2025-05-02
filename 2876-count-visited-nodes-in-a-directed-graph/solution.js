// functional graph: each node leads into exactly one cycle. Walk unresolved paths
// iteratively; when a cycle is found assign its length to all cycle nodes, then
// unwind the tail assigning ans[u] = ans[next]+1. O(n)
/**
 * @param {number[]} edges
 * @return {number[]}
 */
var countVisitedNodes = function (edges) {
  const n = edges.length;
  const ans = new Int32Array(n); // 0 = unknown
  const pos = new Int32Array(n).fill(-1); // position in current path, -1 = not in path
  for (let s = 0; s < n; s++) {
    if (ans[s] !== 0) continue;
    const path = [];
    let u = s;
    while (ans[u] === 0 && pos[u] === -1) {
      pos[u] = path.length;
      path.push(u);
      u = edges[u];
    }
    let start;
    if (ans[u] !== 0) {
      start = path.length; // no new cycle; tail attaches to resolved node u
    } else {
      // found a new cycle beginning at pos[u]
      start = pos[u];
      const cycLen = path.length - start;
      for (let i = start; i < path.length; i++) ans[path[i]] = cycLen;
    }
    for (let i = start - 1; i >= 0; i--) {
      ans[path[i]] = ans[edges[path[i]]] + 1;
    }
    for (const v of path) pos[v] = -1;
  }
  return Array.from(ans);
};
