/**
 * @param {string} s
 * @return {string}
 */
var greatestLetter = function(s) {
    const lower = new Set(), upper = new Set();
    for (const ch of s) {
        if (ch >= 'a' && ch <= 'z') lower.add(ch.toUpperCase());
        else upper.add(ch);
    }
    for (let i = 25; i >= 0; i--) {
        const c = String.fromCharCode(65 + i);
        if (lower.has(c) && upper.has(c)) return c;
    }
    return '';
};
