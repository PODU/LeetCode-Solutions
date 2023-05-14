/**
 * @param {string} s
 * @return {string}
 */
var removeOuterParentheses = function(s) {
    let depth = 0;
    let out = '';
    for (const ch of s) {
        if (ch === '(') {
            if (depth > 0) out += ch;
            depth++;
        } else {
            depth--;
            if (depth > 0) out += ch;
        }
    }
    return out;
};
