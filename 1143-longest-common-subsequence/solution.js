/**
 * @param {string} text1
 * @param {string} text2
 * @return {number}
 */
// DP with a rolling row
var longestCommonSubsequence = function(text1, text2) {
    const n = text2.length;
    let prev = new Array(n + 1).fill(0);
    let cur = new Array(n + 1).fill(0);

    for (let i = 1; i <= text1.length; i++) {
        for (let j = 1; j <= n; j++) {
            cur[j] = text1[i - 1] === text2[j - 1]
                ? prev[j - 1] + 1
                : Math.max(prev[j], cur[j - 1]);
        }
        [prev, cur] = [cur, prev];
    }
    return prev[n];
};
