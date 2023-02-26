/**
 * @param {number} n
 * @return {number}
 */
// scan bits, tracking the position of the previous 1
var binaryGap = function(n) {
    let best = 0;
    let prev = -1;
    for (let pos = 0; n > 0; pos++, n >>= 1) {
        if (n & 1) {
            if (prev !== -1) best = Math.max(best, pos - prev);
            prev = pos;
        }
    }
    return best;
};
