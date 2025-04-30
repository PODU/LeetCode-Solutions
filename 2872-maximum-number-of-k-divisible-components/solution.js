// own component. Total sum is divisible by k, so cuts are always safe. O(n)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} values
 * @param {number} k
 * @return {number}
 */
var maxKDivisibleComponents = function (n, edges, values, k) {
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
  const sum = values.map((v) => v % k);
  let comps = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const u = order[i];
    if (sum[u] % k === 0) comps++;
    else if (parent[u] >= 0) sum[parent[u]] = (sum[parent[u]] + sum[u]) % k;
  }
  return comps;
};
