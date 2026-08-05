// suspicious = every method reachable from k in the invocation graph (BFS/DFS). The group
// not suspicious and b suspicious. If such an edge exists, remove nothing (return all);
// otherwise return the non-suspicious methods
/**
 * @param {number} n
 * @param {number} k
 * @param {number[][]} invocations
 * @return {number[]}
 */
var remainingMethods = function (n, k, invocations) {
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of invocations) adj[a].push(b);
  const susp = new Uint8Array(n);
  const stack = [k];
  susp[k] = 1;
  while (stack.length) {
    const u = stack.pop();
    for (const v of adj[u]) if (!susp[v]) { susp[v] = 1; stack.push(v); }
  }
  for (const [a, b] of invocations) {
    if (susp[b] && !susp[a]) {
      const res = [];
      for (let i = 0; i < n; i++) res.push(i);
      return res;
    }
  }
  const res = [];
  for (let i = 0; i < n; i++) if (!susp[i]) res.push(i);
  return res;
};
