// costs (5 extremes suffice). coin = max(top3 product, top1 * bottom2), floored
/**
 * @param {number[][]} edges
 * @param {number[]} cost
 * @return {number[]}
 */
var placedCoins = function (edges, cost) {
  const n = cost.length;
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
  const size = new Int32Array(n).fill(1);
  const ext = new Array(n); // sorted array (capped 5 smallest + 5 largest kept)
  const coin = new Array(n).fill(1);
  for (let idx = order.length - 1; idx >= 0; idx--) {
    const u = order[idx];
    let vals = [cost[u]];
    for (const v of adj[u]) {
      if (v === parent[u]) continue;
      size[u] += size[v];
      vals = vals.concat(ext[v]);
    }
    vals.sort((a, b) => a - b);
    if (vals.length > 10) {
      vals = vals.slice(0, 5).concat(vals.slice(vals.length - 5));
    }
    ext[u] = vals;
    if (size[u] >= 3) {
      const m = vals.length;
      const top3 = vals[m - 1] * vals[m - 2] * vals[m - 3];
      const mix = vals[m - 1] * vals[0] * vals[1];
      coin[u] = Math.max(0, top3, mix);
    }
  }
  return coin;
};
