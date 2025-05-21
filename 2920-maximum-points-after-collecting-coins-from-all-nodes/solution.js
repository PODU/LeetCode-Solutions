// dp[u][h] = best points for subtree u given h halvings already applied above
// (coins>>(h+1)) with h+1 for the subtree. Iterative post-order. O(n * 15)
/**
 * @param {number[][]} edges
 * @param {number[]} coins
 * @param {number} k
 * @return {number}
 */
var maximumPoints = function (edges, coins, k) {
  const n = coins.length;
  const H = 15;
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
  const dp = Array.from({ length: n }, () => new Float64Array(H));
  for (let i = order.length - 1; i >= 0; i--) {
    const u = order[i];
    for (let h = 0; h < H; h++) {
      let opt1 = (coins[u] >> h) - k;
      let opt2 = coins[u] >> (h + 1);
      const h2 = Math.min(h + 1, H - 1);
      for (const v of adj[u]) {
        if (v === parent[u]) continue;
        opt1 += dp[v][h];
        opt2 += dp[v][h2];
      }
      dp[u][h] = Math.max(opt1, opt2);
    }
  }
  return dp[0][0];
};
