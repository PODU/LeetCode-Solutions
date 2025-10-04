// path). Compute that minimum damage with a 0-1 BFS (edge weight = grid value of the cell
// entered): a 0-weight move goes to the front of the deque, a 1-weight move to the back
// the walk succeeds iff health - minDamage >= 1
/**
 * @param {number[][]} grid
 * @param {number} health
 * @return {boolean}
 */
var findSafeWalk = function (grid, health) {
  const m = grid.length, n = grid[0].length;
  const dist = new Int32Array(m * n).fill(0x3fffffff);
  dist[0] = grid[0][0];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const deque = [0];
  while (deque.length) {
    const id = deque.shift();
    const i = (id / n) | 0, j = id % n;
    const d = dist[id];
    for (const [di, dj] of dirs) {
      const ni = i + di, nj = j + dj;
      if (ni < 0 || ni >= m || nj < 0 || nj >= n) continue;
      const nid = ni * n + nj;
      const nd = d + grid[ni][nj];
      if (nd < dist[nid]) {
        dist[nid] = nd;
        if (grid[ni][nj] === 0) deque.unshift(nid); else deque.push(nid);
      }
    }
  }
  return health - dist[m * n - 1] >= 1;
};
