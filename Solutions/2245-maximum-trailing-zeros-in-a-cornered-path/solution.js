/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxTrailingZeros = function(grid) {
    const m = grid.length, n = grid[0].length;
    const cnt = (x, p) => { let c = 0; while (x % p === 0) { c++; x /= p; } return c; };
    const c2 = Array.from({ length: m }, (_, i) => grid[i].map(v => cnt(v, 2)));
    const c5 = Array.from({ length: m }, (_, i) => grid[i].map(v => cnt(v, 5)));

    const r2 = Array.from({ length: m }, () => new Array(n).fill(0));
    const r5 = Array.from({ length: m }, () => new Array(n).fill(0));
    const cc2 = Array.from({ length: m }, () => new Array(n).fill(0));
    const cc5 = Array.from({ length: m }, () => new Array(n).fill(0));
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
        r2[i][j] = (j > 0 ? r2[i][j - 1] : 0) + c2[i][j];
        r5[i][j] = (j > 0 ? r5[i][j - 1] : 0) + c5[i][j];
    }
    for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) {
        cc2[i][j] = (i > 0 ? cc2[i - 1][j] : 0) + c2[i][j];
        cc5[i][j] = (i > 0 ? cc5[i - 1][j] : 0) + c5[i][j];
    }

    let ans = 0;
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
        const left2 = r2[i][j], left5 = r5[i][j];
        const right2 = r2[i][n - 1] - r2[i][j] + c2[i][j], right5 = r5[i][n - 1] - r5[i][j] + c5[i][j];
        const up2 = cc2[i][j], up5 = cc5[i][j];
        const down2 = cc2[m - 1][j] - cc2[i][j] + c2[i][j], down5 = cc5[m - 1][j] - cc5[i][j] + c5[i][j];
        const cd2 = c2[i][j], cd5 = c5[i][j];
        ans = Math.max(ans,
            Math.min(left2 + up2 - cd2, left5 + up5 - cd5),
            Math.min(left2 + down2 - cd2, left5 + down5 - cd5),
            Math.min(right2 + up2 - cd2, right5 + up5 - cd5),
            Math.min(right2 + down2 - cd2, right5 + down5 - cd5));
    }
    return ans;
};
