/**
 * @param {number} n
 * @param {number} k
 * @param {number} maxPts
 * @return {number}
 */
var new21Game = function(n, k, maxPts) {
    if (k === 0 || n >= k - 1 + maxPts) return 1;

    const dp = new Array(n + 1).fill(0);
    dp[0] = 1;
    let windowSum = 1; // sum of dp[j] for drawable j in the current window
    let answer = 0;

    for (let i = 1; i <= n; i++) {
        dp[i] = windowSum / maxPts;

        if (i < k) {
            windowSum += dp[i]; // i is drawable, enters the window
        } else {
            answer += dp[i]; // reached k..n, terminal state
        }

        // drop dp[i - maxPts] once it leaves the sliding window,
        // but only if it was a drawable (< k) score we added
        const out = i - maxPts;
        if (out >= 0 && out < k) {
            windowSum -= dp[out];
        }
    }

    return answer;
};
