// in a grid, corners have the minimum degree (2, or 1 for a single row/column). Start at a
// node of the corner degree -- that gives the first row and thus the width w. Then fill each
// subsequent row: the cell below `above` (and, for columns > 0, also neighbouring the cell to
// its left) is the unique unvisited common neighbour. O(n + edges)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[][]}
 */
var constructGridLayout = function (n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
  const deg = new Int32Array(n);
  for (let i = 0; i < n; i++) deg[i] = adj[i].length;

  let start = 0;
  for (let i = 1; i < n; i++) if (deg[i] < deg[start]) start = i;
  const cornerDeg = deg[start];

  const visited = new Uint8Array(n);
  // build the first row
  const row0 = [start];
  visited[start] = 1;
  let cur = start;
  while (true) {
    let next = -1, nd = Infinity;
    for (const nb of adj[cur]) {
      if (!visited[nb] && deg[nb] < nd) { nd = deg[nb]; next = nb; }
    }
    if (next === -1) break;
    row0.push(next); visited[next] = 1; cur = next;
    if (deg[next] === cornerDeg) break; // reached the opposite corner
  }

  const w = row0.length;
  const rows = n / w;
  const grid = [row0];
  const adjSetOf = (node) => { const s = new Set(); for (const nb of adj[node]) s.add(nb); return s; };
  for (let r = 1; r < rows; r++) {
    const prevRow = grid[r - 1];
    const row = new Array(w);
    for (let col = 0; col < w; col++) {
      const above = prevRow[col];
      let cand = -1;
      if (col === 0) {
        for (const nb of adj[above]) if (!visited[nb]) { cand = nb; break; }
      } else {
        const leftSet = adjSetOf(row[col - 1]);
        for (const nb of adj[above]) if (!visited[nb] && leftSet.has(nb)) { cand = nb; break; }
      }
      row[col] = cand; visited[cand] = 1;
    }
    grid.push(row);
  }
  return grid;
};
