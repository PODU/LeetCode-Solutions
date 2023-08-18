/**
 * @param {string} s
 * @return {number}
 */
// n minus the longest palindromic subsequence, via LCS of s and
var minInsertions = function(s) {
    const n = s.length;
    let prev = new Array(n + 1).fill(0);

    for (let i = 1; i <= n; i++) {
        const cur = new Array(n + 1).fill(0);
        const a = s[i - 1];
        for (let j = 1; j <= n; j++) {
            cur[j] = a === s[n - j]
                ? prev[j - 1] + 1
                : Math.max(prev[j], cur[j - 1]);
        }
        prev = cur;
    }
    return n - prev[n];
};
