/**
 * @param {number[]} differences
 * @param {number} lower
 * @param {number} upper
 * @return {number}
 */
// prefix sums of differences give each element's offset from hidden[0]
var numberOfArrays = function(differences, lower, upper) {
    let pre = 0, mn = 0, mx = 0;
    for (const d of differences) {
        pre += d;
        if (pre < mn) mn = pre;
        if (pre > mx) mx = pre;
    }
    return Math.max(0, (upper - lower) - (mx - mn) + 1);
};
