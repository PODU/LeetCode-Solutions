// so within a connected component the minimum achievable cost is the AND of every
// edge in that component (ANDing more only lowers bits). Union-Find components,
// components -> -1, else the component AND. O((V+E+Q) a)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[][]} query
 * @return {number[]}
 */
var minimumCost = function (n, edges, query) {
  const par = [...Array(n).keys()];
  const find = (x) => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; };
  for (const [u, v] of edges) par[find(u)] = find(v);
  const andv = new Array(n).fill(-1); // -1 = all bits set
  for (const [u, v, w] of edges) { const r = find(u); andv[r] &= w; }
  return query.map(([a, b]) => {
    if (a === b) return 0;
    const ra = find(a), rb = find(b);
    if (ra !== rb) return -1;
    return andv[ra];
  });
};
