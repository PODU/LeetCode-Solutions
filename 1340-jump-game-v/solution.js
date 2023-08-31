/**
 * @param {number[]} arr
 * @param {number} d
 * @return {number}
 */
var maxJumps = function(arr, d) {
    const n = arr.length;
    const order = Array.from({ length: n }, (_, i) => i)
        .sort((a, b) => arr[a] - arr[b]);
    const dp = new Array(n).fill(1);

    for (const i of order) {
        for (let j = i - 1; j >= Math.max(0, i - d) && arr[j] < arr[i]; j--) {
            dp[i] = Math.max(dp[i], dp[j] + 1);
        }
        for (let j = i + 1; j <= Math.min(n - 1, i + d) && arr[j] < arr[i]; j++) {
            dp[i] = Math.max(dp[i], dp[j] + 1);
        }
    }
    return Math.max(...dp);
};
