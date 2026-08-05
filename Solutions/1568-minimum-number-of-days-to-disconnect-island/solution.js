/**
 * @param {number[][]} grid
 * @return {number}
 */
var minDays = function(grid) {
    const m = grid.length, n = grid[0].length;
    const countIslands = () => {
        const seen = Array.from({ length: m }, () => new Uint8Array(n));
        let islands = 0;
        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                if (grid[i][j] === 1 && !seen[i][j]) {
                    islands++;
                    const stack = [[i, j]];
                    seen[i][j] = 1;
                    while (stack.length) {
                        const [r, c] = stack.pop();
                        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
                        for (const [dr, dc] of dirs) {
                            const nr = r + dr, nc = c + dc;
                            if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] === 1 && !seen[nr][nc]) {
                                seen[nr][nc] = 1;
                                stack.push([nr, nc]);
                            }
                        }
                    }
                }
            }
        }
        return islands;
    };

    if (countIslands() !== 1) return 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 1) {
                grid[i][j] = 0;
                if (countIslands() !== 1) { grid[i][j] = 1; return 1; }
                grid[i][j] = 1;
            }
        }
    }
    return 2;
};
