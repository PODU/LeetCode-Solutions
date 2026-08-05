/**
 * @param {string} s
 * @return {number}
 */
// track running open-paren depth, recording the maximum
var maxDepth = function(s) {
    let depth = 0, max = 0;
    for (const c of s) {
        if (c === '(') { if (++depth > max) max = depth; }
        else if (c === ')') depth--;
    }
    return max;
};
