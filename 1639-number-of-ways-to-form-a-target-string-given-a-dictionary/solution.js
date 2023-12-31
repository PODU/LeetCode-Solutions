/**
 * @param {string[]} words
 * @param {string} target
 * @return {number}
 */
var numWays = function(words, target) {
    const MOD = 1000000007n;
    const wl = words[0].length, T = target.length;
    const cnt = Array.from({ length: wl }, () => new Array(26).fill(0));
    for (const w of words) {
        for (let k = 0; k < wl; k++) cnt[k][w.charCodeAt(k) - 97]++;
    }
    const dp = new Array(T + 1).fill(0n);
    dp[0] = 1n;
    for (let k = 0; k < wl; k++) {
        for (let i = Math.min(T, k + 1); i >= 1; i--) {
            const c = target.charCodeAt(i - 1) - 97;
            dp[i] = (dp[i] + dp[i - 1] * BigInt(cnt[k][c])) % MOD;
        }
    }
    return Number(dp[T]);
};
