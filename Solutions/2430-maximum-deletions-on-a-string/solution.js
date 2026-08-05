/**
 * @param {string} s
 * @return {number}
 */
var deleteString = function(s) {
    const n = s.length;
    const lcp = new Int16Array((n + 1) * (n + 1));
    const idx = (i, j) => i * (n + 1) + j;
    for (let i = n - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
            if (s[i] === s[j]) lcp[idx(i, j)] = lcp[idx(i + 1, j + 1)] + 1;
        }
    }
    const dp = new Int32Array(n + 1);
    for (let i = n - 1; i >= 0; i--) {
        dp[i] = 1;
        const maxL = (n - i) >> 1;
        for (let L = 1; L <= maxL; L++) {
            if (lcp[idx(i, i + L)] >= L && 1 + dp[i + L] > dp[i]) dp[i] = 1 + dp[i + L];
        }
    }
    return dp[0];
};
