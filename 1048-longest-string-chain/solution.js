/**
 * @param {string[]} words
 * @return {number}
 */
// sort by length. dp[word] = longest chain ending at word; for
var longestStrChain = function(words) {
    words.sort((a, b) => a.length - b.length);
    const dp = new Map();
    let best = 1;

    for (const w of words) {
        let len = 1;
        for (let i = 0; i < w.length; i++) {
            const pred = w.slice(0, i) + w.slice(i + 1);
            const cand = (dp.get(pred) || 0) + 1;
            if (cand > len) len = cand;
        }
        dp.set(w, len);
        if (len > best) best = len;
    }
    return best;
};
