/**
 * @param {number[][]} grid
 * @return {number[]}
 */
var getBiggestThree = function(grid) {
    const m = grid.length, n = grid[0].length;
    const DR = Array.from({ length: m }, () => new Array(n).fill(0));
    const DL = Array.from({ length: m }, () => new Array(n).fill(0));
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            DR[i][j] = grid[i][j] + (i > 0 && j > 0 ? DR[i - 1][j - 1] : 0);
            DL[i][j] = grid[i][j] + (i > 0 && j < n - 1 ? DL[i - 1][j + 1] : 0);
        }
    }
    const gDR = (i, j) => (i >= 0 && j >= 0 && i < m && j < n) ? DR[i][j] : 0;
    const gDL = (i, j) => (i >= 0 && j >= 0 && i < m && j < n) ? DL[i][j] : 0;

    const sums = new Set();
    for (let cx = 0; cx < m; cx++) {
        for (let cy = 0; cy < n; cy++) {
            sums.add(grid[cx][cy]); // radius 0
            const maxR = Math.min(cx, m - 1 - cx, cy, n - 1 - cy);
            for (let r = 1; r <= maxR; r++) {
                const TR = DR[cx][cy + r] - gDR(cx - r - 1, cy - 1); // top -> right
                const LB = DR[cx + r][cy] - gDR(cx - 1, cy - r - 1); // left -> bottom
                const TL = DL[cx][cy - r] - gDL(cx - r - 1, cy + 1); // top -> left
                const RB = DL[cx + r][cy] - gDL(cx - 1, cy + r + 1); // right -> bottom
                const corners = grid[cx - r][cy] + grid[cx][cy + r] + grid[cx + r][cy] + grid[cx][cy - r];
                sums.add(TR + LB + TL + RB - corners);
            }
        }
    }
    return [...sums].sort((a, b) => b - a).slice(0, 3);
};
