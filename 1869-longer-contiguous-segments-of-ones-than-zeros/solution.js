/**
 * @param {string} s
 * @return {boolean}
 */
// single pass tracking the current run length and character; update the
var checkZeroOnes = function(s) {
    let maxOne = 0, maxZero = 0, run = 0;
    let prev = '';
    for (const ch of s) {
        run = (ch === prev) ? run + 1 : 1;
        if (ch === '1') { if (run > maxOne) maxOne = run; }
        else { if (run > maxZero) maxZero = run; }
        prev = ch;
    }
    return maxOne > maxZero;
};
