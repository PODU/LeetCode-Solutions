/**
 * @param {string} word
 * @return {number}
 */
// vowels 'a'<'e'<'i'<'o'<'u' are already in alphabetical order, so a
var longestBeautifulSubstring = function(word) {
    let best = 0, len = 1, distinct = 1;
    for (let i = 1; i < word.length; i++) {
        const c = word[i], p = word[i - 1];
        if (c === p) { len++; }
        else if (c > p) { len++; distinct++; }
        else { len = 1; distinct = 1; }
        if (distinct === 5) best = Math.max(best, len);
    }
    return best;
};
