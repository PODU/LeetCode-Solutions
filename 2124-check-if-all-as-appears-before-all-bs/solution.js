/**
 * @param {string} s
 * @return {boolean}
 */
// once a 'b' is seen, no 'a' may follow. Scan and fail on any 'a' that
var checkString = function(s) {
    let seenB = false;
    for (const c of s) {
        if (c === 'b') seenB = true;
        else if (seenB) return false;
    }
    return true;
};
