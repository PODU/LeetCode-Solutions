// members in the child subtree. Iterative DFS with per-node 20-slot counts
// O(20n)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} group
 * @return {number}
 */
var interactionCosts = function (n, edges, group) {
  const G = 20;
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(2 * n);
  const to = new Int32Array(2 * n);
  let ec = 0;
  for (const [a, b] of edges) {
    to[ec] = b; nxt[ec] = head[a]; head[a] = ec++;
    to[ec] = a; nxt[ec] = head[b]; head[b] = ec++;
  }
  const tot = new Float64Array(G + 1);
  for (const g of group) tot[g]++;
  const parent = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  let oi = 0;
  const stack = [0];
  const seen = new Uint8Array(n);
  seen[0] = 1;
  while (stack.length) {
    const u = stack.pop();
    order[oi++] = u;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (!seen[v]) { seen[v] = 1; parent[v] = u; stack.push(v); }
    }
  }
  const cnt = new Float64Array(n * (G + 1));
  let ans = 0;
  for (let i = n - 1; i >= 1; i--) {
    const u = order[i];
    cnt[u * (G + 1) + group[u]]++;
    for (let g = 1; g <= G; g++) {
      const c = cnt[u * (G + 1) + g];
      if (c > 0) {
        ans += c * (tot[g] - c);
        cnt[parent[u] * (G + 1) + g] += c;
      }
    }
  }
  return ans;
};
