/**
 * @param {number[][]} grid1
 * @param {number[][]} grid2
 * @return {number}
 */
// flood-fill each island in grid2. A grid2 island is a sub-island only
var countSubIslands = function(grid1, grid2) {
    const m = grid2.length, n = grid2[0].length;
    let count = 0;
    const dirs = [1, 0, -1, 0, 0, 1, 0, -1];
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid2[i][j] !== 1) continue;
            let isSub = true;
            const stack = [[i, j]];
            grid2[i][j] = 0;
            while (stack.length) {
                const [r, c] = stack.pop();
                if (grid1[r][c] !== 1) isSub = false;
                for (let d = 0; d < 8; d += 2) {
                    const nr = r + dirs[d], nc = c + dirs[d + 1];
                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid2[nr][nc] === 1) {
                        grid2[nr][nc] = 0;
                        stack.push([nr, nc]);
                    }
                }
            }
            if (isSub) count++;
        }
    }
    return count;
};
