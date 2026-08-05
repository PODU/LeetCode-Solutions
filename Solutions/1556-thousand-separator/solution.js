/**
 * @param {number} n
 * @return {string}
 */
var thousandSeparator = function(n) {
    const s = String(n);
    let res = '';
    for (let i = 0; i < s.length; i++) {
        if (i > 0 && (s.length - i) % 3 === 0) res += '.';
        res += s[i];
    }
    return res;
};
