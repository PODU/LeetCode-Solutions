// divisible by signalSpeed and the paths go through different neighbors of c
// for each c, DFS each neighbor subtree counting nodes at distance divisible by
// signalSpeed; answer[c] = sum over neighbor-subtree pairs of cnt_i * cnt_j
/**
 * @param {number[][]} edges
 * @param {number} signalSpeed
 * @return {number[]}
 */
var countPairsOfConnectableServers = function (edges, signalSpeed) {
  const n = edges.length + 1;
  const g = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) { g[u].push([v, w]); g[v].push([u, w]); }
  const dfs = (node, parent, dist) => {
    let cnt = dist % signalSpeed === 0 ? 1 : 0;
    for (const [nx, w] of g[node]) if (nx !== parent) cnt += dfs(nx, node, dist + w);
    return cnt;
  };
  const res = new Array(n).fill(0);
  for (let c = 0; c < n; c++) {
    let acc = 0, total = 0;
    for (const [nx, w] of g[c]) {
      const cnt = dfs(nx, c, w);
      total += acc * cnt;
      acc += cnt;
    }
    res[c] = total;
  }
  return res;
};
