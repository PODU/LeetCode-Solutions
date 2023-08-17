/**
 * @param {string} s
 * @return {string}
 */
var freqAlphabets = function(s) {
    let out = '';
    for (let i = 0; i < s.length; ) {
        if (i + 2 < s.length && s[i + 2] === '#') {
            out += String.fromCharCode(96 + Number(s.slice(i, i + 2)));
            i += 3;
        } else {
            out += String.fromCharCode(96 + Number(s[i]));
            i += 1;
        }
    }
    return out;
};
