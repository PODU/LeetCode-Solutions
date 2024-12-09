/**
 * @param {string[]} words
 * @return {number}
 */
var similarPairs = function(words) {
    const seen = new Map();
    let pairs = 0;
    for (const w of words) {
        let mask = 0;
        for (let i = 0; i < w.length; i++) mask |= 1 << (w.charCodeAt(i) - 97);
        const c = seen.get(mask) || 0;
        pairs += c;
        seen.set(mask, c + 1);
    }
    return pairs;
};
