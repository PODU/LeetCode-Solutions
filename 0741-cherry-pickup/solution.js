/**
 * @param {number[][]} grid
 * @return {number}
 */
var cherryPickup = function(grid) {
    const n = grid.length;
    const NEG = -Infinity;

    // dp[c1][c2] for the current step t
    let dp = Array.from({ length: n }, () => new Array(n).fill(NEG));
    dp[0][0] = grid[0][0]; // both start at (0,0); counted once

    for (let t = 1; t <= 2 * (n - 1); t++) {
        const next = Array.from({ length: n }, () => new Array(n).fill(NEG));

        for (let c1 = Math.max(0, t - (n - 1)); c1 <= Math.min(n - 1, t); c1++) {
            const r1 = t - c1;
            if (grid[r1][c1] === -1) continue;

            for (let c2 = c1; c2 <= Math.min(n - 1, t); c2++) {
                const r2 = t - c2;
                if (grid[r2][c2] === -1) continue;

                let best = NEG;
                for (let p1 = c1 - 1; p1 <= c1; p1++) {
                    if (p1 < 0) continue;
                    for (let p2 = c2 - 1; p2 <= c2; p2++) {
                        if (p2 < 0) continue;
                        if (dp[p1][p2] > best) best = dp[p1][p2];
                    }
                }
                if (best === NEG) continue;

                let gain = grid[r1][c1];
                if (c1 !== c2) gain += grid[r2][c2]; // distinct cells
                next[c1][c2] = best + gain;
            }
        }

        dp = next;
    }

    return Math.max(0, dp[n - 1][n - 1]);
};
