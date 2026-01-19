// at u, edge (u,v,w) reaches s+w at v when s+w < t. The answer is the largest reachable sum with exactly
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} k
 * @param {number} t
 * @return {number}
 */
var maxWeight = function (n, edges, k, t) {
  let prev = new Uint8Array(n * t);
  let cur = new Uint8Array(n * t);
  for (let v = 0; v < n; v++) prev[v * t] = 1; // 0 edges, sum 0
  for (let e = 1; e <= k; e++) {
    cur.fill(0);
    for (const [u, v, w] of edges) {
      const ub = u * t, vb = v * t;
      const lim = t - w;
      for (let s = 0; s < lim; s++) if (prev[ub + s]) cur[vb + s + w] = 1;
    }
    const tmp = prev; prev = cur; cur = tmp;
  }
  let best = -1;
  for (let v = 0; v < n; v++) {
    const vb = v * t;
    for (let s = t - 1; s > best; s--) if (prev[vb + s]) { best = s; break; }
  }
  return best;
};
