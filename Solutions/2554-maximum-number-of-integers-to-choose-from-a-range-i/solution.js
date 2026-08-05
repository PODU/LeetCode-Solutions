/**
 * @param {number[]} banned
 * @param {number} n
 * @param {number} maxSum
 * @return {number}
 */
var maxCount = function(banned, n, maxSum) {
    const bad = new Set(banned);
    let sum = 0, count = 0;
    for (let x = 1; x <= n; x++) {
        if (bad.has(x)) continue;
        if (sum + x > maxSum) break;
        sum += x;
        count++;
    }
    return count;
};
