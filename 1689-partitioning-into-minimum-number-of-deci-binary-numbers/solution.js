/**
 * @param {string} n
 * @return {number}
 */
var minPartitions = function(n) {
    let max = 0;
    for (const c of n) {
        const d = c.charCodeAt(0) - 48;
        if (d > max) max = d;
    }
    return max;
};
