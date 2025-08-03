// dijkstra distances from 0 (d0) and from n-1 (d1). With D = d0[n-1], an edge
// (u,v,w) lies on some shortest path iff d0[u]+w+d1[v] == D or d0[v]+w+d1[u] == D
// if n-1 is unreachable, no edge qualifies. O((V+E) log V)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {boolean[]}
 */
var findAnswer = function (n, edges) {
  const g = Array.from({ length: n }, () => []);
  edges.forEach(([u, v, w]) => { g[u].push([v, w]); g[v].push([u, w]); });
  const dij = (src) => {
    const dist = new Array(n).fill(Infinity); dist[src] = 0;
    const heap = [[0, src]];
    const push = (x) => { heap.push(x); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break;[heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (; ;) { let a = 2 * i + 1, b = a + 1, s = i; if (a < heap.length && heap[a][0] < heap[s][0]) s = a; if (b < heap.length && heap[b][0] < heap[s][0]) s = b; if (s === i) break;[heap[s], heap[i]] = [heap[i], heap[s]]; i = s; } } return t; };
    while (heap.length) { const [d, u] = pop(); if (d > dist[u]) continue; for (const [v, w] of g[u]) if (d + w < dist[v]) { dist[v] = d + w; push([d + w, v]); } }
    return dist;
  };
  const d0 = dij(0), d1 = dij(n - 1);
  const D = d0[n - 1];
  const res = new Array(edges.length).fill(false);
  if (D === Infinity) return res;
  edges.forEach(([u, v, w], i) => {
    if (d0[u] + w + d1[v] === D || d0[v] + w + d1[u] === D) res[i] = true;
  });
  return res;
};
