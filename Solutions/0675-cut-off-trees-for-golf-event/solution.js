/**
 * @param {number[][]} forest
 * @return {number}
 */
var cutOffTree = function(forest) {
  const m = forest.length;
  if (m === 0) return -1;
  const n = forest[0].length;

  const trees = [];
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (forest[r][c] > 1) trees.push([forest[r][c], r, c]);
    }
  }
  trees.sort((a, b) => a[0] - b[0]);

  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  const bfs = (sr, sc, tr, tc) => {
    if (sr === tr && sc === tc) return 0;
    const visited = new Array(m);
    for (let i = 0; i < m; i++) visited[i] = new Array(n).fill(false);

    let queue = [[sr, sc]];
    visited[sr][sc] = true;
    let steps = 0;

    while (queue.length > 0) {
      steps++;
      const next = [];
      for (let k = 0; k < queue.length; k++) {
        const r = queue[k][0];
        const c = queue[k][1];
        for (let d = 0; d < 4; d++) {
          const nr = r + dirs[d][0];
          const nc = c + dirs[d][1];
          if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
          if (visited[nr][nc] || forest[nr][nc] === 0) continue;
          if (nr === tr && nc === tc) return steps;
          visited[nr][nc] = true;
          next.push([nr, nc]);
        }
      }
      queue = next;
    }
    return -1;
  };

  let total = 0;
  let curR = 0;
  let curC = 0;
  for (let t = 0; t < trees.length; t++) {
    const tr = trees[t][1];
    const tc = trees[t][2];
    const dist = bfs(curR, curC, tr, tc);
    if (dist === -1) return -1;
    total += dist;
    curR = tr;
    curC = tc;
  }
  return total;
};
