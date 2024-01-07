/**
 * @param {string} word1
 * @param {string} word2
 * @return {boolean}
 */
var closeStrings = function(word1, word2) {
    if (word1.length !== word2.length) return false;
    const f1 = new Int32Array(26), f2 = new Int32Array(26);
    for (let i = 0; i < word1.length; i++) f1[word1.charCodeAt(i) - 97]++;
    for (let i = 0; i < word2.length; i++) f2[word2.charCodeAt(i) - 97]++;
    for (let c = 0; c < 26; c++) {
        if ((f1[c] === 0) !== (f2[c] === 0)) return false; // same character set
    }
    const s1 = [...f1].sort((a, b) => a - b);
    const s2 = [...f2].sort((a, b) => a - b);
    for (let c = 0; c < 26; c++) if (s1[c] !== s2[c]) return false;
    return true;
};
