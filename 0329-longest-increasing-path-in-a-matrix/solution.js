/**
 * @param {number[][]} matrix
 * @return {number}
 */
var longestIncreasingPath = function(matrix) {
    const m = matrix.length;
    if (m === 0) return 0;
    const n = matrix[0].length;

    const memo = Array.from({ length: m }, () => new Array(n).fill(0));
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    const dfs = (r, c) => {
        if (memo[r][c] !== 0) return memo[r][c];
        let best = 1;
        const val = matrix[r][c];
        for (const [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && matrix[nr][nc] > val) {
                const len = 1 + dfs(nr, nc);
                if (len > best) best = len;
            }
        }
        memo[r][c] = best;
        return best;
    };

    let ans = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const len = dfs(r, c);
            if (len > ans) ans = len;
        }
    }
    return ans;
};
