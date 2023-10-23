/**
 * @param {number[][]} grid
 * @return {number}
 */
var cherryPickup = function(grid) {
    const m = grid.length, n = grid[0].length;
    const NEG = -1;
    let prev = Array.from({ length: n }, () => new Array(n).fill(NEG));
    prev[0][n - 1] = grid[0][0] + (n === 1 ? 0 : grid[0][n - 1]);
    for (let r = 1; r < m; r++) {
        const cur = Array.from({ length: n }, () => new Array(n).fill(NEG));
        for (let a = 0; a < n; a++) {
            for (let b = a; b < n; b++) {
                if (prev[a][b] < 0) continue;
                for (let da = -1; da <= 1; da++) {
                    const na = a + da;
                    if (na < 0 || na >= n) continue;
                    for (let db = -1; db <= 1; db++) {
                        const nb = b + db;
                        if (nb < 0 || nb >= n) continue;
                        const gain = na === nb ? grid[r][na] : grid[r][na] + grid[r][nb];
                        const lo = Math.min(na, nb), hi = Math.max(na, nb);
                        const v = prev[a][b] + gain;
                        if (v > cur[lo][hi]) cur[lo][hi] = v;
                    }
                }
            }
        }
        prev = cur;
    }
    let best = 0;
    for (let a = 0; a < n; a++) for (let b = a; b < n; b++) if (prev[a][b] > best) best = prev[a][b];
    return best;
};
