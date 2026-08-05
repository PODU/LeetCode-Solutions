/**
 * @param {string} s
 * @return {number}
 */
// scan the string, extending the current run while each character is exactly one
var longestContinuousSubstring = function(s) {
    let best = 1, cur = 1;
    for (let i = 1; i < s.length; i++) {
        if (s.charCodeAt(i) === s.charCodeAt(i - 1) + 1) cur++;
        else cur = 1;
        if (cur > best) best = cur;
    }
    return best;
};
