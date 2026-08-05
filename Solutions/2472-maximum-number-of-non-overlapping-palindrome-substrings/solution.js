/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxPalindromes = function(s, k) {
    const n = s.length;
    const pal = Array.from({ length: n }, () => new Array(n).fill(false));
    // expand around centers
    const expand = (l, r) => {
        while (l >= 0 && r < n && s[l] === s[r]) { pal[l][r] = true; l--; r++; }
    };
    for (let c = 0; c < n; c++) { expand(c, c); expand(c, c + 1); }

    const dp = new Array(n + 1).fill(0);
    for (let i = 1; i <= n; i++) {
        dp[i] = dp[i - 1];
        for (let j = 0; j <= i - k; j++) {
            if (pal[j][i - 1]) dp[i] = Math.max(dp[i], dp[j] + 1);
        }
    }
    return dp[n];
};
