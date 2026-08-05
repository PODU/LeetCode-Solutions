/**
 * @param {string} num
 * @return {number}
 */
// DP over cut positions producing a non-decreasing list with no leading
var numberOfCombinations = function(num) {
    const MOD = 1000000007;
    const n = num.length;
    if (num[0] === '0') return 0;

    // lcp[i][j] = length of the longest common prefix of num[i..] and num[j..]
    const lcp = Array.from({ length: n + 1 }, () => new Int32Array(n + 1));
    for (let i = n - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
            if (num[i] === num[j]) lcp[i][j] = lcp[i + 1][j + 1] + 1;
        }
    }
    const leq = (a, b, L) => {
        const c = lcp[a][b];
        return c >= L || num[a + c] <= num[b + c];
    };

    // dp rows and prefix-sum rows (pre[i][x] = sum_{k<x} dp[i][k])
    const dp = Array.from({ length: n + 1 }, () => new Int32Array(n + 1));
    const pre = Array.from({ length: n + 1 }, () => new Int32Array(n + 2));
    for (let i = 1; i <= n; i++) {
        for (let j = 0; j < i; j++) {
            if (num[j] === '0') { dp[i][j] = 0; continue; }
            const L = i - j;
            if (j === 0) { dp[i][j] = 1; continue; }
            // previous block ends at j-1; start k gives prev length j-k
            // case A: prev length in [1, L-1]  ->  k in [j-L+1, j-1]
            let lo = j - L + 1; if (lo < 0) lo = 0;
            let val = pre[j][j] - pre[j][lo];
            val %= MOD; if (val < 0) val += MOD;
            const k = j - L;
            if (k >= 0 && num[k] !== '0' && leq(k, j, L)) {
                val = (val + dp[j][k]) % MOD;
            }
            dp[i][j] = val;
        }
        for (let x = 0; x <= i; x++) pre[i][x + 1] = (pre[i][x] + dp[i][x]) % MOD;
    }
    let ans = 0;
    for (let j = 0; j < n; j++) ans = (ans + dp[n][j]) % MOD;
    return ans;
};
