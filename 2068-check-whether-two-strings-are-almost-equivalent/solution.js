/**
 * @param {string} word1
 * @param {string} word2
 * @return {boolean}
 */
var checkAlmostEquivalent = function(word1, word2) {
    const f = new Array(26).fill(0);
    for (const c of word1) f[c.charCodeAt(0) - 97]++;
    for (const c of word2) f[c.charCodeAt(0) - 97]--;
    return f.every((x) => Math.abs(x) <= 3);
};
