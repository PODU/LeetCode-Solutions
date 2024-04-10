/**
 * @param {number[][]} ranges
 * @param {number} left
 * @param {number} right
 * @return {boolean}
 */
var isCovered = function(ranges, left, right) {
    const covered = new Uint8Array(52);
    for (const [s, e] of ranges) {
        for (let v = s; v <= e; v++) covered[v] = 1;
    }
    for (let v = left; v <= right; v++) if (!covered[v]) return false;
    return true;
};
