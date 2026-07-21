// dijkstra over states (node, remaining power <= 1000); edge u->v allowed if
// p >= cost[u], landing at (v, p - cost[u]). At target: min time, then max
// remaining power among that time. O(E * P log(nP))
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} power
 * @param {number[]} cost
 * @param {number} source
 * @param {number} target
 * @return {number[]}
 */
var minTimeMaxPower = function (n, edges, power, cost, source, target) {
  if (source === target) return [0, power];
  const m = edges.length;
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(m > 0 ? m : 1);
  const to = new Int32Array(m > 0 ? m : 1);
  const wt = new Float64Array(m > 0 ? m : 1);
  for (let e = 0; e < m; e++) {
    const [u, v, t] = edges[e];
    to[e] = v; wt[e] = t; nxt[e] = head[u]; head[u] = e;
  }
  const P = power + 1;
  const S = n * P;
  const dist = new Float64Array(S).fill(Infinity);
  const cap = m * P + 8;
  const hId = new Int32Array(cap);
  const hD = new Float64Array(cap);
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
  const s0 = source * P + power;
  dist[s0] = 0;
  push(s0, 0);
  while (hs > 0) {
    const id = hId[0], d = hD[0];
    hs--;
    if (hs > 0) {
      const dd = hD[hs], ii = hId[hs];
      let i = 0;
      for (;;) {
        let c = 2 * i + 1;
        if (c >= hs) break;
        if (c + 1 < hs && hD[c + 1] < hD[c]) c++;
        if (hD[c] >= dd) break;
        hD[i] = hD[c]; hId[i] = hId[c]; i = c;
      }
      hD[i] = dd; hId[i] = ii;
    }
    if (d > dist[id]) continue;
    const u = Math.floor(id / P);
    const p = id % P;
    if (p < cost[u]) continue;
    const np = p - cost[u];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const nid = to[e] * P + np;
      const nd = d + wt[e];
      if (nd < dist[nid]) {
        dist[nid] = nd;
        push(nid, nd);
      }
    }
  }
  let bt = Infinity, bp = -1;
  for (let p = 0; p <= power; p++) {
    const d = dist[target * P + p];
    if (d < bt || (d === bt && p > bp)) { bt = d; bp = p; }
  }
  return bt === Infinity ? [-1, -1] : [bt, bp];
};
