/**
 * @param {string} allowed
 * @param {string[]} words
 * @return {number}
 */
// encode `allowed` as a 26-bit mask; a word is consistent if all its
var countConsistentStrings = function(allowed, words) {
    let mask = 0;
    for (const c of allowed) mask |= 1 << (c.charCodeAt(0) - 97);
    let count = 0;
    for (const w of words) {
        let ok = true;
        for (let i = 0; i < w.length; i++) {
            if (!(mask & (1 << (w.charCodeAt(i) - 97)))) { ok = false; break; }
        }
        if (ok) count++;
    }
    return count;
};
