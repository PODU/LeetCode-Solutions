// so within tree1 the nodes target to i are exactly i's color class. Connecting i to a node v in
// (target) class the larger one, so the tree2 contribution is max(colorA2, colorB2) for every i
/**
 * @param {number[][]} edges1
 * @param {number[][]} edges2
 * @return {number[]}
 */
var maxTargetNodes = function (edges1, edges2) {
  const color = (edges, sz) => {
    const g = Array.from({ length: sz }, () => []);
    for (const [a, b] of edges) { g[a].push(b); g[b].push(a); }
    const col = new Int8Array(sz).fill(-1);
    col[0] = 0; const q = [0]; let h = 0; const cnt = [0, 0]; cnt[0] = 1;
    while (h < q.length) {
      const u = q[h++];
      for (const w of g[u]) if (col[w] === -1) { col[w] = col[u] ^ 1; cnt[col[w]]++; q.push(w); }
    }
    return { col, cnt };
  };
  const n = edges1.length + 1, m = edges2.length + 1;
  const t1 = color(edges1, n);
  const t2 = color(edges2, m);
  const add = Math.max(t2.cnt[0], t2.cnt[1]);
  const ans = new Array(n);
  for (let i = 0; i < n; i++) ans[i] = t1.cnt[t1.col[i]] + add;
  return ans;
};
