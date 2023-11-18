/**
 * @param {string} target
 * @return {number}
 */
// A flip at i toggles the whole suffix, so the minimum is the
var minFlips = function(target) {
    let state = '0', flips = 0;
    for (const c of target) {
        if (c !== state) {
            flips++;
            state = c;
        }
    }
    return flips;
};
