/**
 * @param {string} s
 * @return {number}
 */
// interval DP: let dp[j] hold the LPS length of s[i..j] for the current row i
var longestPalindromeSubseq = function(s) {
    const n = s.length;
    const dp = new Array(n).fill(0);

    for (let i = n - 1; i >= 0; i--) {
        let prev = 0; // dp[i+1][j-1] (diagonal) from the previous row
        dp[i] = 1; // single character is a palindrome of length 1
        for (let j = i + 1; j < n; j++) {
            const temp = dp[j]; // dp[i+1][j] before overwrite
            if (s[i] === s[j]) {
                dp[j] = prev + 2;
            } else {
                dp[j] = Math.max(dp[j], dp[j - 1]);
            }
            prev = temp;
        }
    }

    return dp[n - 1];
};
