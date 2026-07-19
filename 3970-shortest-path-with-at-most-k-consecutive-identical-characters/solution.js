// the run if labels match (run+1 <= k) else resets to 1. O(E k log(nk))
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {string} labels
 * @param {number} k
 * @return {number}
 */
var shortestPath = function (n, edges, labels, k) {
  if (n === 1) return 0;
  const m = edges.length;
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(m);
  const to = new Int32Array(m);
  const wt = new Int32Array(m);
  for (let e = 0; e < m; e++) {
    const [u, v, w] = edges[e];
    to[e] = v; wt[e] = w; nxt[e] = head[u]; head[u] = e;
  }
  const lab = new Uint8Array(n);
  for (let i = 0; i < n; i++) lab[i] = labels.charCodeAt(i);
  const S = n * k; // state = node * k + (run - 1)
  const dist = new Float64Array(S).fill(Infinity);
  // binary heap
  const hId = new Int32Array(S + m * k + 8);
  const hD = new Float64Array(S + m * k + 8);
  let hs = 0;
  const push = (id, d) => {
    let i = hs++;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (hD[p] <= d) break;
      hD[i] = hD[p]; hId[i] = hId[p]; i = p;
    }
    hD[i] = d; hId[i] = id;
  };
  const pop = () => {
    const topId = hId[0], topD = hD[0];
    hs--;
    if (hs > 0) {
      const d = hD[hs], id = hId[hs];
      let i = 0;
      for (;;) {
        let c = 2 * i + 1;
        if (c >= hs) break;
        if (c + 1 < hs && hD[c + 1] < hD[c]) c++;
        if (hD[c] >= d) break;
        hD[i] = hD[c]; hId[i] = hId[c]; i = c;
      }
      hD[i] = d; hId[i] = id;
    }
    return [topId, topD];
  };
  const s0 = 0 * k + 0; // node 0, run 1
  dist[s0] = 0;
  push(s0, 0);
  while (hs > 0) {
    const [id, d] = pop();
    if (d > dist[id]) continue;
    const u = Math.floor(id / k);
    const run = (id % k) + 1;
    if (u === n - 1) return d;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      let nr;
      if (lab[v] === lab[u]) {
        nr = run + 1;
        if (nr > k) continue;
      } else nr = 1;
      const nid = v * k + (nr - 1);
      const nd = d + wt[e];
      if (nd < dist[nid]) {
        dist[nid] = nd;
        push(nid, nd);
      }
    }
  }
  return -1;
};
