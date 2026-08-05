/**
 * @param {string[]} pizza
 * @param {number} k
 * @return {number}
 */
var ways = function(pizza, k) {
    const MOD = 1000000007;
    const R = pizza.length;
    const C = pizza[0].length;

    const apples = Array.from({ length: R + 1 }, () => new Int32Array(C + 1));
    for (let r = R - 1; r >= 0; r--) {
        for (let c = C - 1; c >= 0; c--) {
            apples[r][c] = apples[r + 1][c] + apples[r][c + 1]
                - apples[r + 1][c + 1] + (pizza[r][c] === 'A' ? 1 : 0);
        }
    }

    let dp = Array.from({ length: R }, () => new Array(C).fill(0));
    for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) {
            dp[r][c] = apples[r][c] > 0 ? 1 : 0;
        }
    }

    for (let piece = 2; piece <= k; piece++) {
        const next = Array.from({ length: R }, () => new Array(C).fill(0));
        for (let r = 0; r < R; r++) {
            for (let c = 0; c < C; c++) {
                let total = 0;
                // horizontal cut after row nr-1: give rows r..nr-1
                for (let nr = r + 1; nr < R; nr++) {
                    if (apples[r][c] - apples[nr][c] > 0) {
                        total = (total + dp[nr][c]) % MOD;
                    }
                }
                // vertical cut after col nc-1: give cols c..nc-1
                for (let nc = c + 1; nc < C; nc++) {
                    if (apples[r][c] - apples[r][nc] > 0) {
                        total = (total + dp[r][nc]) % MOD;
                    }
                }
                next[r][c] = total;
            }
        }
        dp = next;
    }
    return dp[0][0];
};
