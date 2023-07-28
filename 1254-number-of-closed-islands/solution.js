/**
 * @param {number[][]} grid
 * @return {number}
 */
var closedIsland = function(grid) {
    const m = grid.length;
    const n = grid[0].length;

    // returns true if the component stays off the border. Marks visited as 1
    const dfs = (r, c) => {
        if (r < 0 || r >= m || c < 0 || c >= n) return false;
        if (grid[r][c] === 1) return true;
        grid[r][c] = 1;
        const a = dfs(r + 1, c);
        const b = dfs(r - 1, c);
        const d = dfs(r, c + 1);
        const e = dfs(r, c - 1);
        return a && b && d && e;
    };

    let count = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 0 && dfs(r, c)) count++;
        }
    }
    return count;
};
