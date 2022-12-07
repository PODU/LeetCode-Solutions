/**
 * @param {number[][]} edges
 * @return {number[]}
 */
var findRedundantDirectedConnection = function(edges) {
  const n = edges.length;
  const parentOf = new Array(n + 1).fill(0); // graph parent (for two-parent detection)
  let cand1 = null;
  let cand2 = null;

  for (const edge of edges) {
    const [u, v] = edge;
    if (parentOf[v] !== 0) {
      cand1 = [parentOf[v], v];
      cand2 = edge;
    } else {
      parentOf[v] = u;
    }
  }

  const root = new Array(n + 1);
  for (let i = 0; i <= n; i++) root[i] = i;

  const find = (x) => {
    while (root[x] !== x) {
      root[x] = root[root[x]];
      x = root[x];
    }
    return x;
  };

  for (const edge of edges) {
    if (cand2 && edge === cand2) continue; // skip the second candidate
    const [u, v] = edge;
    const ru = find(u);
    const rv = find(v);
    if (ru === rv) {
      return cand1 ? cand1 : edge;
    }
    root[rv] = ru;
  }
  return cand2;
};
