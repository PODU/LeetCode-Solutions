// stability = the minimum edge strength in the chosen spanning tree, so binary search the target X and
// - A mandatory edge is usable iff its strength s >= X (it can't be upgraded); all mandatory edges must
// - An optional edge is usable for free if s >= X, or for one upgrade if 2s >= X (else unusable)
// for a candidate X: union all mandatory edges, then union all free optional edges, then connect the
// remaining components with 1-upgrade edges (each merge costs one upgrade). Feasible iff everything is
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} k
 * @return {number}
 */
var maxStability = function (n, edges, k) {
  const parent = new Int32Array(n);
  const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  const union = (a, b) => { const ra = find(a), rb = find(b); if (ra === rb) return false; parent[ra] = rb; return true; };
  const reset = () => { for (let i = 0; i < n; i++) parent[i] = i; };

  const must = [], opt = [];
  let maxS = 1;
  for (const e of edges) {
    if (e[2] > maxS) maxS = e[2];
    if (e[3] === 1) must.push(e); else opt.push(e);
  }
  // mandatory edges must form a forest, else no spanning tree exists
  reset();
  for (const e of must) if (!union(e[0], e[1])) return -1;

  const feasible = (X) => {
    reset();
    for (const e of must) {
      if (e[2] < X) return false;
      union(e[0], e[1]);
    }
    for (const e of opt) if (e[2] >= X) union(e[0], e[1]);
    // one-upgrade optional edges (s < X but 2s >= X)
    let used = 0;
    for (const e of opt) {
      if (e[2] < X && 2 * e[2] >= X) { if (union(e[0], e[1])) { used++; if (used > k) return false; } }
    }
    if (used > k) return false;
    const r0 = find(0);
    for (let i = 1; i < n; i++) if (find(i) !== r0) return false;
    return true;
  };

  let lo = 1, hi = 2 * maxS, ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (feasible(mid)) { ans = mid; lo = mid + 1; } else hi = mid - 1;
  }
  return ans;
};
