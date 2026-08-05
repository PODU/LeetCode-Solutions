// 1) Shortest path ignoring -1 edges; if already < target it's impossible
// 2) Turn each -1 edge to 1 in order, re-run Dijkstra; the first time distance
// drops to <= target, pad that edge by (target - dist) and set the rest to a
// large weight. O(E * n^2)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} source
 * @param {number} destination
 * @param {number} target
 * @return {number[][]}
 */
var modifiedGraphEdges = function (n, edges, source, destination, target) {
  const INF = 2e9;
  const adj = Array.from({ length: n }, () => []);
  edges.forEach((e, i) => {
    adj[e[0]].push([e[1], i]);
    adj[e[1]].push([e[0], i]);
  });

  const dijkstra = () => {
    const dist = new Array(n).fill(Infinity);
    const used = new Array(n).fill(false);
    dist[source] = 0;
    for (let it = 0; it < n; it++) {
      let u = -1;
      for (let v = 0; v < n; v++) if (!used[v] && (u === -1 || dist[v] < dist[u])) u = v;
      if (u === -1 || dist[u] === Infinity) break;
      used[u] = true;
      for (const [v, ei] of adj[u]) {
        const w = edges[ei][2];
        if (w === -1) continue;
        if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
      }
    }
    return dist[destination];
  };

  if (dijkstra() < target) return [];

  for (let i = 0; i < edges.length; i++) {
    if (edges[i][2] !== -1) continue;
    edges[i][2] = 1;
    const d = dijkstra();
    if (d <= target) {
      edges[i][2] += target - d;
      for (let j = i + 1; j < edges.length; j++) if (edges[j][2] === -1) edges[j][2] = INF;
      return edges;
    }
  }
  return dijkstra() === target ? edges : [];
};
