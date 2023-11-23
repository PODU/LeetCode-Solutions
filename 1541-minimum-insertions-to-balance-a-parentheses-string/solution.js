/**
 * @param {string} s
 * @return {number}
 */
// greedy scan. '(' opens; on ')' consume a following ')' if present
var minInsertions = function(s) {
    let ins = 0, open = 0;
    for (let i = 0; i < s.length; i++) {
        if (s[i] === '(') {
            open++;
        } else {
            if (i + 1 < s.length && s[i + 1] === ')') i++; // consume '))'
            else ins++; // missing second ')'
            if (open > 0) open--; else ins++; // missing '('
        }
    }
    return ins + 2 * open;
};
