// parity DSU: adding (u, v, w) inside one component keeps every cycle even
// iterative find with two-pass path compression. O((n + e) alpha)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var numberOfEdgesAdded = function (n, edges) {
  const parent = new Int32Array(n).fill(-1); // negative size at roots
  const par = new Uint8Array(n); // parity to parent
  const find = x => {
    let r = x;
    while (parent[r] >= 0) r = parent[r];
    const chain = [];
    let cur = x;
    while (parent[cur] >= 0) { chain.push(cur); cur = parent[cur]; }
    let acc = 0;
    for (let i = chain.length - 1; i >= 0; i--) {
      const node = chain[i];
      acc ^= par[node];
      par[node] = acc;
      parent[node] = r;
    }
    return r;
  };
  let added = 0;
  for (const [u, v, w] of edges) {
    const ru = find(u), rv = find(v);
    const pu = u === ru ? 0 : par[u];
    const pv = v === rv ? 0 : par[v];
    if (ru === rv) {
      if ((pu ^ pv) === w) added++;
    } else {
      added++;
      let a = ru, b = rv, pa = pu, pb = pv;
      if (parent[a] > parent[b]) { const t = a; a = b; b = t; const t2 = pa; pa = pb; pb = t2; }
      parent[a] += parent[b];
      parent[b] = a;
      par[b] = pa ^ pb ^ w;
    }
  }
  return added;
};
