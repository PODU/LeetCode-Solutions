/**
 * @param {string[]} strs
 * @return {number}
 */
var maximumValue = function(strs) {
    let best = 0;
    for (const s of strs) {
        const val = /^\d+$/.test(s) ? parseInt(s, 10) : s.length;
        if (val > best) best = val;
    }
    return best;
};
