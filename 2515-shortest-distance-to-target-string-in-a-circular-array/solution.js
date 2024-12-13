/**
 * @param {string[]} words
 * @param {string} target
 * @param {number} startIndex
 * @return {number}
 */
var closestTarget = function(words, target, startIndex) {
    const n = words.length;
    let best = -1;
    for (let i = 0; i < n; i++) {
        if (words[i] === target) {
            const raw = Math.abs(i - startIndex);
            const d = Math.min(raw, n - raw);
            if (best === -1 || d < best) best = d;
        }
    }
    return best;
};
