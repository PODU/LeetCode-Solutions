/**
 * @param {string} s
 * @return {number}
 */
// greedy — cut every time the running L/R balance hits zero
var balancedStringSplit = function(s) {
    let balance = 0;
    let count = 0;
    for (const ch of s) {
        balance += ch === 'L' ? 1 : -1;
        if (balance === 0) count++;
    }
    return count;
};
