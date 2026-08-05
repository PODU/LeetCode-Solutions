/**
 * @param {string} s1
 * @param {string} s2
 * @return {string[]}
 */
// count all words from both sentences in one map; return those with
var uncommonFromSentences = function(s1, s2) {
    const counts = new Map();
    for (const w of (s1 + ' ' + s2).split(' ')) {
        counts.set(w, (counts.get(w) || 0) + 1);
    }
    const out = [];
    for (const [w, c] of counts) {
        if (c === 1) out.push(w);
    }
    return out;
};
