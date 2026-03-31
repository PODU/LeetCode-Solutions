// we want the largest D such that some 2-way split keeps every same-group pair at Manhattan distance >= D. Equivalent:
// must be 2-colorable (bipartite). As D grows the edge set only grows, so "bipartite" is monotone; binary search D
// pairs, so the factor is 0. O(n^2 log n) (a bipartite check per candidate)
/**
 * @param {number[][]} points
 * @return {number}
 */
var maxPartitionFactor = function (points) {
  const n = points.length;
  if (n === 2) return 0;
  const dist = (i, j) => Math.abs(points[i][0] - points[j][0]) + Math.abs(points[i][1] - points[j][1]);
  // collect distinct pairwise distances as candidates
  const set = new Set();
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) set.add(dist(i, j));
  const cand = [...set].sort((a, b) => a - b);

  const color = new Int8Array(n);
  const queue = new Int32Array(n);
  // can we separate all pairs with distance < D?  (bipartite check)
  const feasible = (D) => {
    color.fill(0);
    for (let start = 0; start < n; start++) {
      if (color[start] !== 0) continue;
      color[start] = 1;
      let head = 0, tail = 0;
      queue[tail++] = start;
      while (head < tail) {
        const u = queue[head++];
        for (let v = 0; v < n; v++) {
          if (v === u || dist(u, v) >= D) continue; // edge only when closer than D
          if (color[v] === 0) { color[v] = -color[u]; queue[tail++] = v; }
          else if (color[v] === color[u]) return false;
        }
      }
    }
    return true;
  };

  // largest candidate D with feasible(D) true
  let lo = 0, hi = cand.length - 1, ans = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (feasible(cand[mid])) { ans = cand[mid]; lo = mid + 1; }
    else hi = mid - 1;
  }
  return ans;
};
