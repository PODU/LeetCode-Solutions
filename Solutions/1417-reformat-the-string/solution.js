/**
 * @param {string} s
 * @return {string}
 */
var reformat = function(s) {
    const letters = [];
    const digits = [];
    for (const ch of s) {
        (ch >= '0' && ch <= '9' ? digits : letters).push(ch);
    }

    if (Math.abs(letters.length - digits.length) > 1) return '';

    const [long, short] = letters.length >= digits.length
        ? [letters, digits] : [digits, letters];
    let out = '';
    for (let i = 0; i < long.length; i++) {
        out += long[i];
        if (i < short.length) out += short[i];
    }
    return out;
};
