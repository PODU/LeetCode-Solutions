/**
 * @param {string[]} words
 * @param {string} pattern
 * @return {string[]}
 */
var findAndReplacePattern = function(words, pattern) {
    const canonical = (s) => {
        const seen = new Map();
        const out = [];
        for (const ch of s) {
            if (!seen.has(ch)) seen.set(ch, seen.size);
            out.push(seen.get(ch));
        }
        return out.join(',');
    };

    const target = canonical(pattern);
    return words.filter(w => canonical(w) === target);
};
