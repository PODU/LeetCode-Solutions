/**
 * @param {string[]} words1
 * @param {string[]} words2
 * @return {number}
 */
// count occurrences in each array, then count words that appear exactly
var countWords = function(words1, words2) {
    const c1 = new Map(), c2 = new Map();
    for (const w of words1) c1.set(w, (c1.get(w) || 0) + 1);
    for (const w of words2) c2.set(w, (c2.get(w) || 0) + 1);
    let cnt = 0;
    for (const [w, v] of c1) if (v === 1 && c2.get(w) === 1) cnt++;
    return cnt;
};
