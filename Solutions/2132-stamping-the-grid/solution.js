/**
 * @param {number[][]} grid
 * @param {number} stampHeight
 * @param {number} stampWidth
 * @return {boolean}
 */
var possibleToStamp = function(grid, stampHeight, stampWidth) {
    const m = grid.length, n = grid[0].length;
    const pre = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i < m; i++)
        for (let j = 0; j < n; j++)
            pre[i + 1][j + 1] = grid[i][j] + pre[i][j + 1] + pre[i + 1][j] - pre[i][j];

    const diff = Array.from({ length: m + 2 }, () => new Array(n + 2).fill(0));
    for (let i = 0; i + stampHeight <= m; i++) {
        for (let j = 0; j + stampWidth <= n; j++) {
            const r2 = i + stampHeight, c2 = j + stampWidth;
            const sum = pre[r2][c2] - pre[i][c2] - pre[r2][j] + pre[i][j];
            if (sum === 0) {
                diff[i][j]++; diff[r2][j]--; diff[i][c2]--; diff[r2][c2]++;
            }
        }
    }

    const cov = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            cov[i][j] = diff[i][j] + (i > 0 ? cov[i - 1][j] : 0) + (j > 0 ? cov[i][j - 1] : 0)
                - (i > 0 && j > 0 ? cov[i - 1][j - 1] : 0);
            if (grid[i][j] === 0 && cov[i][j] === 0) return false;
        }
    }
    return true;
};
