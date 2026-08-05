/**
 * @param {number} low
 * @param {number} high
 * @param {number} zero
 * @param {number} one
 * @return {number}
 */
// only the total length matters (each step appends a fixed block). dp[len] = number of
var countGoodStrings = function(low, high, zero, one) {
    const MOD = 1000000007;
    const dp = new Array(high + 1).fill(0);
    dp[0] = 1;
    let ans = 0;
    for (let len = 1; len <= high; len++) {
        let v = 0;
        if (len >= zero) v += dp[len - zero];
        if (len >= one) v += dp[len - one];
        dp[len] = v % MOD;
        if (len >= low) ans = (ans + dp[len]) % MOD;
    }
    return ans;
};
