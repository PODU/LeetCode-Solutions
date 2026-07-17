// post-order over the parent-edge tree: leaf -> base; internal ->
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} baseTime
 * @return {number}
 */
var finishTime = function (n, edges, baseTime) {
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(n - 1 > 0 ? n - 1 : 1);
  const to = new Int32Array(n - 1 > 0 ? n - 1 : 1);
  for (let e = 0; e < n - 1; e++) {
    const [u, v] = edges[e];
    to[e] = v;
    nxt[e] = head[u];
    head[u] = e;
  }
  const order = new Int32Array(n);
  let qh = 0, qt = 0;
  order[qt++] = 0;
  while (qh < qt) {
    const u = order[qh++];
    for (let e = head[u]; e !== -1; e = nxt[e]) order[qt++] = to[e];
  }
  const fin = new Float64Array(n);
  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    if (head[u] === -1) {
      fin[u] = baseTime[u];
    } else {
      let lo = Infinity, hi = -Infinity;
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const f = fin[to[e]];
        if (f < lo) lo = f;
        if (f > hi) hi = f;
      }
      fin[u] = hi + (hi - lo) + baseTime[u];
    }
  }
  return fin[0];
};
