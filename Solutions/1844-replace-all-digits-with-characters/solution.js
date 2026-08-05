/**
 * @param {string} s
 * @return {string}
 */
// even indices hold letters, odd indices hold digits. Replace each
var replaceDigits = function(s) {
    const res = s.split('');
    for (let i = 1; i < res.length; i += 2) {
        const base = res[i - 1].charCodeAt(0);
        res[i] = String.fromCharCode(base + (res[i].charCodeAt(0) - 48));
    }
    return res.join('');
};
