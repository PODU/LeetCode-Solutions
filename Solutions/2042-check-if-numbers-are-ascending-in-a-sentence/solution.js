/**
 * @param {string} s
 * @return {boolean}
 */
var areNumbersAscending = function(s) {
    let prev = -1;
    for (const tok of s.split(' ')) {
        if (tok[0] >= '0' && tok[0] <= '9') {
            const v = +tok;
            if (v <= prev) return false;
            prev = v;
        }
    }
    return true;
};
