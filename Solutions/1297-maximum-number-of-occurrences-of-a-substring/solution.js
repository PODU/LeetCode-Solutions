/**
 * @param {string} s
 * @param {number} maxLetters
 * @param {number} minSize
 * @param {number} maxSize
 * @return {number}
 */
var maxFreq = function(s, maxLetters, minSize, maxSize) {
    const counts = new Array(26).fill(0);
    let distinct = 0;
    const freq = new Map();
    let best = 0;

    for (let i = 0; i < s.length; i++) {
        if (counts[s.charCodeAt(i) - 97]++ === 0) distinct++;
        if (i >= minSize) {
            if (--counts[s.charCodeAt(i - minSize) - 97] === 0) distinct--;
        }
        if (i >= minSize - 1 && distinct <= maxLetters) {
            const sub = s.slice(i - minSize + 1, i + 1);
            const f = (freq.get(sub) || 0) + 1;
            freq.set(sub, f);
            if (f > best) best = f;
        }
    }
    return best;
};
