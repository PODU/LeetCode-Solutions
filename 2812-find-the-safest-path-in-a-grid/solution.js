// multi-source BFS gives each cell's distance to the nearest thief. Then binary
/**
 * @param {number[][]} grid
 * @return {number}
 */
var maximumSafenessFactor = function (grid) {
  const n = grid.length;
  const dist = Array.from({ length: n }, () => new Array(n).fill(-1));
  const q = [];
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      if (grid[r][c] === 1) { dist[r][c] = 0; q.push([r, c]); }
  const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
  let head = 0;
  while (head < q.length) {
    const [r, c] = q[head++];
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nc >= 0 && nr < n && nc < n && dist[nr][nc] === -1) {
        dist[nr][nc] = dist[r][c] + 1;
        q.push([nr, nc]);
      }
    }
  }
  const canReach = (s) => {
    if (dist[0][0] < s) return false;
    const vis = Array.from({ length: n }, () => new Array(n).fill(false));
    const st = [[0, 0]];
    vis[0][0] = true;
    while (st.length) {
      const [r, c] = st.pop();
      if (r === n - 1 && c === n - 1) return true;
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nc >= 0 && nr < n && nc < n && !vis[nr][nc] && dist[nr][nc] >= s) {
          vis[nr][nc] = true;
          st.push([nr, nc]);
        }
      }
    }
    return false;
  };
  let lo = 0, hi = Math.min(dist[0][0], dist[n - 1][n - 1]), ans = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (canReach(mid)) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
  }
  return ans;
};
