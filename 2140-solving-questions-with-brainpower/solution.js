/**
 * @param {number[][]} questions
 * @return {number}
 */
// DP from the last question backward. dp[i] is the best score achievable
var mostPoints = function(questions) {
    const n = questions.length;
    const dp = new Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        const [p, b] = questions[i];
        const next = Math.min(n, i + b + 1);
        dp[i] = Math.max(dp[i + 1], p + dp[next]);
    }
    return dp[0];
};
