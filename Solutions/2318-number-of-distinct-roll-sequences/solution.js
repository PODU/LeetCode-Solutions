/**
 * @param {number} n
 * @return {number}
 */
var distinctSequences = function(n) {
    const MOD = 1000000007;
    const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
    if (n === 1) return 6;
    let dp = Array.from({ length: 7 }, () => new Array(7).fill(0));
    for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) {
        if (a !== b && gcd(a, b) === 1) dp[a][b] = 1;
    }
    for (let len = 3; len <= n; len++) {
        const ndp = Array.from({ length: 7 }, () => new Array(7).fill(0));
        for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) {
            if (dp[a][b] === 0) continue;
            for (let c = 1; c <= 6; c++) {
                if (c !== b && c !== a && gcd(b, c) === 1) {
                    ndp[b][c] = (ndp[b][c] + dp[a][b]) % MOD;
                }
            }
        }
        dp = ndp;
    }
    let ans = 0;
    for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) ans = (ans + dp[a][b]) % MOD;
    return ans;
};
