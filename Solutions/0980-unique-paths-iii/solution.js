/**
 * @param {number[][]} grid
 * @return {number}
 */
// backtracking DFS tracking remaining cells to cover (empties plus
var uniquePathsIII = function(grid) {
    const m = grid.length;
    const n = grid[0].length;

    let toVisit = 0; // empty squares + start
    let sr = 0, sc = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 0) toVisit++;
            else if (grid[r][c] === 1) { sr = r; sc = c; toVisit++; }
        }
    }

    let paths = 0;
    const DR = [1, -1, 0, 0];
    const DC = [0, 0, 1, -1];

    const dfs = (r, c, remaining) => {
        if (grid[r][c] === 2) {
            if (remaining === 0) paths++;
            return;
        }
        const saved = grid[r][c];
        grid[r][c] = -1; // mark visited
        for (let d = 0; d < 4; d++) {
            const nr = r + DR[d], nc = c + DC[d];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
            if (grid[nr][nc] === -1) continue;
            dfs(nr, nc, remaining - 1);
        }
        grid[r][c] = saved;
    };

    dfs(sr, sc, toVisit);
    return paths;
};
