/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
// character count difference — sum of positive surpluses of s
var minSteps = function(s, t) {
    const counts = new Array(26).fill(0);
    for (const ch of s) counts[ch.charCodeAt(0) - 97]++;
    for (const ch of t) counts[ch.charCodeAt(0) - 97]--;
    return counts.reduce((acc, c) => acc + Math.max(0, c), 0);
};
