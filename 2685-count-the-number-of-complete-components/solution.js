// BFS each component; it is complete iff edges == V*(V-1)/2. O(n + e)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var countCompleteComponents = function (n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }
  const vis = new Array(n).fill(false);
  let count = 0;
  for (let i = 0; i < n; i++) {
    if (vis[i]) continue;
    const stack = [i];
    vis[i] = true;
    let V = 0, E = 0;
    while (stack.length) {
      const u = stack.pop();
      V++;
      E += adj[u].length;
      for (const w of adj[u]) if (!vis[w]) { vis[w] = true; stack.push(w); }
    }
    if (E / 2 === (V * (V - 1)) / 2) count++;
  }
  return count;
};
