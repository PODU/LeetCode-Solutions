/**
 * @param {number} n
 * @param {number[][]} mines
 * @return {number}
 */
var orderOfLargestPlusSign = function(n, mines) {
    const mineSet = new Set();
    for (const [r, c] of mines) {
        mineSet.add(r * n + c);
    }

    const dp = new Array(n);
    for (let i = 0; i < n; i++) {
        dp[i] = new Array(n).fill(0);
    }

    for (let i = 0; i < n; i++) {
        // left -> right
        let count = 0;
        for (let j = 0; j < n; j++) {
            count = mineSet.has(i * n + j) ? 0 : count + 1;
            dp[i][j] = count;
        }
        count = 0;
        for (let j = n - 1; j >= 0; j--) {
            count = mineSet.has(i * n + j) ? 0 : count + 1;
            if (count < dp[i][j]) dp[i][j] = count;
        }
    }

    let ans = 0;
    for (let j = 0; j < n; j++) {
        // top -> bottom
        let count = 0;
        for (let i = 0; i < n; i++) {
            count = mineSet.has(i * n + j) ? 0 : count + 1;
            if (count < dp[i][j]) dp[i][j] = count;
        }
        // bottom -> top
        count = 0;
        for (let i = n - 1; i >= 0; i--) {
            count = mineSet.has(i * n + j) ? 0 : count + 1;
            if (count < dp[i][j]) dp[i][j] = count;
            if (dp[i][j] > ans) ans = dp[i][j];
        }
    }

    return ans;
};
