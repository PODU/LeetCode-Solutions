/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
var minEdgeReversals = function (n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) { adj[u].push([v, 0]); adj[v].push([u, 1]); }
  const ans = new Array(n).fill(0);
  const vis = new Array(n).fill(false);
  let base = 0;
  let stack = [0];
  vis[0] = true;
  while (stack.length) {
    const u = stack.pop();
    for (const [v, c] of adj[u]) if (!vis[v]) { vis[v] = true; base += c; stack.push(v); }
  }
  ans[0] = base;
  const vis2 = new Array(n).fill(false);
  stack = [0];
  vis2[0] = true;
  while (stack.length) {
    const u = stack.pop();
    for (const [v, c] of adj[u]) if (!vis2[v]) { vis2[v] = true; ans[v] = ans[u] + 1 - 2 * c; stack.push(v); }
  }
  return ans;
};
