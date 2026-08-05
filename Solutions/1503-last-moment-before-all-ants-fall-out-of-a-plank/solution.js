/**
 * @param {number} n
 * @param {number[]} left
 * @param {number[]} right
 * @return {number}
 */
var getLastMoment = function(n, left, right) {
    let ans = 0;
    for (const p of left) if (p > ans) ans = p;
    for (const p of right) if (n - p > ans) ans = n - p;
    return ans;
};
