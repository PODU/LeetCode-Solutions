/**
 * @param {number} bottom
 * @param {number} top
 * @param {number[]} special
 * @return {number}
 */
// sort the special floors. The longest special-free run is the largest gap
var maxConsecutive = function(bottom, top, special) {
    special.sort((a, b) => a - b);
    let best = Math.max(special[0] - bottom, top - special[special.length - 1]);
    for (let i = 1; i < special.length; i++) best = Math.max(best, special[i] - special[i - 1] - 1);
    return best;
};
