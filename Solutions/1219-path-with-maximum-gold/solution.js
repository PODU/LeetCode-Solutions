/**
 * @param {number[][]} grid
 * @return {number}
 */
// backtracking DFS from every gold cell, marking visited by
var getMaximumGold = function(grid) {
    const m = grid.length;
    const n = grid[0].length;

    const dfs = (r, c) => {
        if (r < 0 || r >= m || c < 0 || c >= n || grid[r][c] === 0) return 0;
        const gold = grid[r][c];
        grid[r][c] = 0;
        const best = gold + Math.max(
            dfs(r + 1, c), dfs(r - 1, c), dfs(r, c + 1), dfs(r, c - 1));
        grid[r][c] = gold;
        return best;
    };

    let best = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] > 0) best = Math.max(best, dfs(r, c));
        }
    }
    return best;
};
