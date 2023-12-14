/**
 * @param {number[][]} grid
 * @return {number}
 */
// track both the max and min product reaching each cell (a negative
var maxProductPath = function(grid) {
    const MOD = 1000000007n;
    const m = grid.length, n = grid[0].length;
    const hi = Array.from({ length: m }, () => new Array(n).fill(0n));
    const lo = Array.from({ length: m }, () => new Array(n).fill(0n));
    hi[0][0] = lo[0][0] = BigInt(grid[0][0]);
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (i === 0 && j === 0) continue;
            const v = BigInt(grid[i][j]);
            let candHi = -1n << 200n, candLo = 1n << 200n;
            if (i > 0) {
                candHi = hi[i - 1][j] > candHi ? hi[i - 1][j] : candHi;
                candLo = lo[i - 1][j] < candLo ? lo[i - 1][j] : candLo;
            }
            if (j > 0) {
                candHi = hi[i][j - 1] > candHi ? hi[i][j - 1] : candHi;
                candLo = lo[i][j - 1] < candLo ? lo[i][j - 1] : candLo;
            }
            if (v >= 0n) { hi[i][j] = candHi * v; lo[i][j] = candLo * v; }
            else { hi[i][j] = candLo * v; lo[i][j] = candHi * v; }
        }
    }
    const ans = hi[m - 1][n - 1];
    return ans < 0n ? -1 : Number(ans % MOD);
};
