/**
 * @param {number[]} beans
 * @return {number}
 */
var minimumRemoval = function(beans) {
    beans.sort((a, b) => a - b);
    const n = beans.length;
    let total = 0;
    for (const b of beans) total += b;
    let maxKeep = 0;
    for (let i = 0; i < n; i++) maxKeep = Math.max(maxKeep, beans[i] * (n - i));
    return total - maxKeep;
};
