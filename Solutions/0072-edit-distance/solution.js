/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var minDistance = function(word1, word2) {
    if (word1.length < word2.length) {
        const tmp = word1;
        word1 = word2;
        word2 = tmp;
    }
    const m = word1.length;
    const n = word2.length;

    const prev = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;

    for (let i = 1; i <= m; i++) {
        let diag = prev[0]; // dp[i-1][0]
        prev[0] = i; // dp[i][0]
        for (let j = 1; j <= n; j++) {
            const temp = prev[j]; // dp[i-1][j]
            if (word1[i - 1] === word2[j - 1]) {
                prev[j] = diag;
            } else {
                prev[j] = 1 + Math.min(diag, prev[j], prev[j - 1]);
            }
            diag = temp;
        }
    }
    return prev[n];
};
