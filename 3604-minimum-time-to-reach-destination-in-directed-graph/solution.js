// waiting is always allowed, so if we arrive at node u at time du we can leave along edge (u,v,s,e) at the
// earliest valid moment t = max(du, s), provided t <= e, arriving at v at time t + 1. This makes arrival
// times a shortest-path problem: dist[u] = earliest arrival at u, relaxed via arrival = max(dist[u], s) + 1
// dijkstra over arrival time. O((n + m) log n)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var minTime = function (n, edges) {
  const cstart = new Int32Array(n + 1);
  for (const e of edges) cstart[e[0] + 1]++;
  for (let i = 0; i < n; i++) cstart[i + 1] += cstart[i];
  const m = edges.length;
  const to = new Int32Array(m), es = new Float64Array(m), ee = new Float64Array(m);
  const tmp = cstart.slice(0, n);
  for (const e of edges) { const p = tmp[e[0]]++; to[p] = e[1]; es[p] = e[2]; ee[p] = e[3]; }

  const dist = new Float64Array(n).fill(Infinity);
  dist[0] = 0;
  // binary heap of [time, node]
  const hT = [0], hN = [0];
  const push = (t, node) => {
    hT.push(t); hN.push(node);
    let i = hT.length - 1;
    while (i > 0) { const p = (i - 1) >> 1; if (hT[p] <= hT[i]) break; [hT[p], hT[i]] = [hT[i], hT[p]]; [hN[p], hN[i]] = [hN[i], hN[p]]; i = p; }
  };
  const pop = () => {
    const t = hT[0], node = hN[0], last = hT.length - 1;
    hT[0] = hT[last]; hN[0] = hN[last]; hT.pop(); hN.pop();
    let i = 0; const L = hT.length;
    while (true) {
      let sm = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < L && hT[l] < hT[sm]) sm = l;
      if (r < L && hT[r] < hT[sm]) sm = r;
      if (sm === i) break;
      [hT[sm], hT[i]] = [hT[i], hT[sm]]; [hN[sm], hN[i]] = [hN[i], hN[sm]]; i = sm;
    }
    return [t, node];
  };

  while (hT.length) {
    const [t, u] = pop();
    if (t > dist[u]) continue;
    if (u === n - 1) return t;
    for (let p = cstart[u]; p < cstart[u + 1]; p++) {
      const start = es[p];
      const depart = t > start ? t : start;
      if (depart > ee[p]) continue;
      const arr = depart + 1;
      const v = to[p];
      if (arr < dist[v]) { dist[v] = arr; push(arr, v); }
    }
  }
  return dist[n - 1] === Infinity ? -1 : dist[n - 1];
};
