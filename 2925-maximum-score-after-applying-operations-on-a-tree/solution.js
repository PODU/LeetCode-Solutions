// healthy = every root-leaf path keeps at least one unpicked node. Minimize the
// value left behind: guard(u) = min(values[u], sum of guard(children)); leaves must
/**
 * @param {number[][]} edges
 * @param {number[]} values
 * @return {number}
 */
var maximumScoreAfterOperations = function (edges, values) {
  const n = values.length;
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }
  const parent = new Int32Array(n).fill(-2);
  const order = [];
  const stack = [0];
  parent[0] = -1;
  while (stack.length) {
    const u = stack.pop();
    order.push(u);
    for (const v of adj[u]) if (parent[v] === -2) { parent[v] = u; stack.push(v); }
  }
  const guard = new Float64Array(n);
  let total = 0;
  for (const v of values) total += v;
  for (let i = order.length - 1; i >= 0; i--) {
    const u = order[i];
    let childSum = 0, hasChild = false;
    for (const v of adj[u]) {
      if (v === parent[u]) continue;
      hasChild = true;
      childSum += guard[v];
    }
    guard[u] = hasChild ? Math.min(values[u], childSum) : values[u];
  }
  return total - guard[0];
};
