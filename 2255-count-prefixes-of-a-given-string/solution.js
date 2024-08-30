/**
 * @param {string[]} words
 * @param {string} s
 * @return {number}
 */
var countPrefixes = function(words, s) {
    let cnt = 0;
    for (const w of words) if (s.startsWith(w)) cnt++;
    return cnt;
};
