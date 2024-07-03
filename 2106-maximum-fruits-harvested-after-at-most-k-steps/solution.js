/**
 * @param {number[][]} fruits
 * @param {number} startPos
 * @param {number} k
 * @return {number}
 */
var maxTotalFruits = function(fruits, startPos, k) {
    const n = fruits.length;
    const pre = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + fruits[i][1];
    let ans = 0, i = 0;
    for (let j = 0; j < n; j++) {
        while (i <= j) {
            const L = fruits[i][0], R = fruits[j][0];
            const cost = (R - L) + Math.min(Math.abs(startPos - L), Math.abs(startPos - R));
            if (cost <= k) break;
            i++;
        }
        if (i <= j) ans = Math.max(ans, pre[j + 1] - pre[i]);
    }
    return ans;
};
