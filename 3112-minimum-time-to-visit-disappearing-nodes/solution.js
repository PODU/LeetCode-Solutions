// time is strictly before its disappear time. Unreachable -> -1. O((V+E) log V)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} disappear
 * @return {number[]}
 */
var minimumTime = function (n, edges, disappear) {
  const g = Array.from({ length: n }, () => []);
  for (const [u, v, t] of edges) { g[u].push([v, t]); g[v].push([u, t]); }
  const dist = new Array(n).fill(Infinity);
  dist[0] = 0;
  const heap = [[0, 0]];
  const push = (v) => { heap.push(v); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break;[heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (; ;) { let a = 2 * i + 1, b = a + 1, s = i; if (a < heap.length && heap[a][0] < heap[s][0]) s = a; if (b < heap.length && heap[b][0] < heap[s][0]) s = b; if (s === i) break;[heap[s], heap[i]] = [heap[i], heap[s]]; i = s; } } return t; };
  while (heap.length) {
    const [d, u] = pop();
    if (d > dist[u]) continue;
    for (const [v, t] of g[u]) {
      const nd = d + t;
      if (nd < dist[v] && nd < disappear[v]) { dist[v] = nd; push([nd, v]); }
    }
  }
  return dist.map(d => d === Infinity ? -1 : d);
};
