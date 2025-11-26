// node 0 must be reachable from every node; each node keeping a single outgoing edge toward 0
// suffices, and threshold >= 1, so the out-degree limit is never binding. Thus we only need: for the
// the edges (0 must reach all nodes in the reversed graph) and run a Dijkstra-like search that
// minima; -1 if any node is unreachable. O(m log n)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} threshold
 * @return {number}
 */
var minMaxWeight = function (n, edges, threshold) {
  // reversed adjacency: original A->B becomes B->A
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(edges.length);
  const to = new Int32Array(edges.length);
  const wt = new Int32Array(edges.length);
  let ec = 0;
  for (const [a, b, w] of edges) { to[ec] = a; wt[ec] = w; nxt[ec] = head[b]; head[b] = ec; ec++; }

  const dist = new Float64Array(n).fill(Infinity);
  dist[0] = 0;
  // min-heap on (maxEdgeWeightSoFar, node)
  const hd = [0], hn = [0]; // dist, node
  const swap = (i, j) => { const a = hd[i]; hd[i] = hd[j]; hd[j] = a; const b = hn[i]; hn[i] = hn[j]; hn[j] = b; };
  const push = (d, u) => { hd.push(d); hn.push(u); let i = hd.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (hd[p] <= hd[i]) break; swap(p, i); i = p; } };
  const pop = () => { const d = hd[0], u = hn[0], last = hd.length - 1; hd[0] = hd[last]; hn[0] = hn[last]; hd.pop(); hn.pop(); let i = 0; const sz = hd.length; for (;;) { let l = 2 * i + 1, r = l + 1, sm = i; if (l < sz && hd[l] < hd[sm]) sm = l; if (r < sz && hd[r] < hd[sm]) sm = r; if (sm === i) break; swap(sm, i); i = sm; } return [d, u]; };
  hd.length = 0; hn.length = 0; push(0, 0);

  let reached = 0, ans = 0;
  const done = new Uint8Array(n);
  while (hd.length) {
    const [d, u] = pop();
    if (done[u]) continue;
    done[u] = 1; reached++;
    if (d > ans) ans = d;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (done[v]) continue;
      const nd = Math.max(d, wt[e]);
      if (nd < dist[v]) { dist[v] = nd; push(nd, v); }
    }
  }
  return reached === n ? ans : -1;
};
