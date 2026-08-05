// minimizing heavy-edge count <= k. O((n + e) log e)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} source
 * @param {number} target
 * @param {number} k
 * @return {number}
 */
var minimumThreshold = function (n, edges, source, target, k) {
  if (source === target) return 0;
  const cand = [0];
  for (const [, , w] of edges) cand.push(w);
  cand.sort((a, b) => a - b);
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  const feasible = th => {
    const dist = new Float64Array(n).fill(Infinity);
    dist[source] = 0;
    const deque = new Int32Array(2 * (edges.length + n) * 4 + 10);
    let head = deque.length >> 1, tail = head;
    deque[tail++] = source;
    while (head < tail) {
      const u = deque[head++];
      for (const [v, w] of adj[u]) {
        const c = w <= th ? 0 : 1;
        if (dist[u] + c < dist[v]) {
          dist[v] = dist[u] + c;
          if (c === 0) deque[--head] = v;
          else deque[tail++] = v;
        }
      }
    }
    return dist[target] <= k;
  };
  if (!feasible(cand[cand.length - 1])) return -1;
  let lo = 0, hi = cand.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (feasible(cand[mid])) hi = mid; else lo = mid + 1;
  }
  return cand[lo];
};
