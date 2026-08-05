/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
// suffix DP — dp[i] = ways for s[i..]; extend a number from i
var numberOfArrays = function(s, k) {
    const MOD = 1000000007;
    const n = s.length;
    const dp = new Array(n + 1).fill(0);
    dp[n] = 1;

    for (let i = n - 1; i >= 0; i--) {
        if (s[i] === '0') continue; // no leading zeros
        let value = 0;
        for (let j = i; j < n; j++) {
            value = value * 10 + (s.charCodeAt(j) - 48);
            if (value > k) break;
            dp[i] = (dp[i] + dp[j + 1]) % MOD;
        }
    }
    return dp[0];
};
