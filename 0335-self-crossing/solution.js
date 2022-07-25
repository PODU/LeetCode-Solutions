/**
 * @param {number[]} distance
 * @return {boolean}
 */
var isSelfCrossing = function(distance) {
    const d = distance;
    const n = d.length;
    for (let i = 2; i < n; i++) {
        // case (a): current line crosses the line two steps back
        if (i >= 3 && d[i] >= d[i - 2] && d[i - 1] <= d[i - 3]) {
            return true;
        }
        if (i >= 4 && d[i - 1] === d[i - 3] && d[i] + d[i - 4] >= d[i - 2]) {
            return true;
        }
        if (
            i >= 5 &&
            d[i - 2] >= d[i - 4] &&
            d[i] + d[i - 4] >= d[i - 2] &&
            d[i - 1] <= d[i - 3] &&
            d[i - 1] + d[i - 5] >= d[i - 3]
        ) {
            return true;
        }
    }
    return false;
};
