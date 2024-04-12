/**
 * @param {string[]} words
 * @return {boolean}
 */
// characters can be moved freely, so the strings can be made equal iff
var makeEqual = function(words) {
    const count = new Array(26).fill(0);
    for (const w of words) for (const ch of w) count[ch.charCodeAt(0) - 97]++;
    const n = words.length;
    return count.every((c) => c % n === 0);
};
