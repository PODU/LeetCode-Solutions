/**
 * @param {string[]} board
 * @return {number[]}
 */
// DP from the start corner; each cell keeps (best sum, count)
var pathsWithMaxScore = function(board) {
    const MOD = 1000000007;
    const n = board.length;
    const sum = Array.from({ length: n }, () => new Array(n).fill(-1));
    const cnt = Array.from({ length: n }, () => new Array(n).fill(0));
    sum[n - 1][n - 1] = 0;
    cnt[n - 1][n - 1] = 1;

    for (let r = n - 1; r >= 0; r--) {
        for (let c = n - 1; c >= 0; c--) {
            if (r === n - 1 && c === n - 1) continue;
            const ch = board[r][c];
            if (ch === 'X') continue;
            let bestPrev = -1;
            let ways = 0;
            for (const [dr, dc] of [[1, 0], [0, 1], [1, 1]]) {
                const pr = r + dr, pc = c + dc;
                if (pr >= n || pc >= n || sum[pr][pc] < 0) continue;
                if (sum[pr][pc] > bestPrev) {
                    bestPrev = sum[pr][pc];
                    ways = cnt[pr][pc];
                } else if (sum[pr][pc] === bestPrev) {
                    ways = (ways + cnt[pr][pc]) % MOD;
                }
            }
            if (bestPrev < 0) continue;
            const value = ch === 'E' ? 0 : Number(ch);
            sum[r][c] = bestPrev + value;
            cnt[r][c] = ways;
        }
    }
    return sum[0][0] < 0 ? [0, 0] : [sum[0][0], cnt[0][0]];
};
