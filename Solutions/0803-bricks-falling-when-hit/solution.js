/**
 * @param {number[][]} grid
 * @param {number[][]} hits
 * @return {number[]}
 */
var hitBricks = function(grid, hits) {
  const m = grid.length, n = grid[0].length;
  const ROOF = m * n; // virtual roof node index
  const parent = new Int32Array(m * n + 1);
  const size = new Int32Array(m * n + 1);
  for (let i = 0; i <= m * n; i++) { parent[i] = i; size[i] = 1; }

  const find = (x) => {
    while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; }
    return x;
  };
  const union = (a, b) => {
    let ra = find(a), rb = find(b);
    if (ra === rb) return;
    if (size[ra] < size[rb]) { const t = ra; ra = rb; rb = t; }
    parent[rb] = ra;
    size[ra] += size[rb];
  };
  const roofSize = () => size[find(ROOF)];

  const g = grid.map((row) => row.slice());
  for (const [r, c] of hits) g[r][c] = 0;

  const idx = (r, c) => r * n + c;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (g[r][c] !== 1) continue;
      if (r === 0) union(idx(r, c), ROOF);
      if (r > 0 && g[r - 1][c] === 1) union(idx(r, c), idx(r - 1, c));
      if (c > 0 && g[r][c - 1] === 1) union(idx(r, c), idx(r, c - 1));
    }
  }

  const result = new Array(hits.length).fill(0);
  for (let h = hits.length - 1; h >= 0; h--) {
    const [r, c] = hits[h];
    if (grid[r][c] === 0) continue; // no brick was actually here originally

    const prev = roofSize();
    g[r][c] = 1; // restore the brick
    if (r === 0) union(idx(r, c), ROOF);
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && g[nr][nc] === 1) {
        union(idx(r, c), idx(nr, nc));
      }
    }
    const after = roofSize();
    result[h] = Math.max(0, after - prev - 1); // exclude the restored brick
  }

  return result;
};
