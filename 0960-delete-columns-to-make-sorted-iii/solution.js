/**
 * @param {string[]} strs
 * @return {number}
 */
var minDeletionSize = function(strs) {
    const rows = strs.length;
    const cols = strs[0].length;

    const canFollow = (i, j) => {
        for (let r = 0; r < rows; r++) {
            if (strs[r][i] > strs[r][j]) return false;
        }
        return true;
    };

    const dp = new Array(cols).fill(1); // best kept-chain ending at column j
    let best = 1;
    for (let j = 1; j < cols; j++) {
        for (let i = 0; i < j; i++) {
            if (canFollow(i, j) && dp[i] + 1 > dp[j]) {
                dp[j] = dp[i] + 1;
            }
        }
        if (dp[j] > best) best = dp[j];
    }
    return cols - best;
};
