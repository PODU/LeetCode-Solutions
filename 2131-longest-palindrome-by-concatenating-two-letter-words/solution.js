/**
 * @param {string[]} words
 * @return {number}
 */
var longestPalindrome = function(words) {
    const cnt = new Map();
    for (const w of words) cnt.set(w, (cnt.get(w) || 0) + 1);
    let len = 0, center = false;
    for (const [w, c] of cnt) {
        if (w[0] === w[1]) {
            len += Math.floor(c / 2) * 4;
            if (c % 2 === 1) center = true;
        } else {
            const rev = w[1] + w[0];
            if (w < rev) len += Math.min(c, cnt.get(rev) || 0) * 4;
        }
    }
    if (center) len += 2;
    return len;
};
