/**
 * @param {string} s
 * @return {number}
 */
var findTheLongestSubstring = function(s) {
    const vowelBit = { a: 1, e: 2, i: 4, o: 8, u: 16 };
    const first = new Array(32).fill(Infinity);
    first[0] = -1;

    let mask = 0;
    let best = 0;
    for (let i = 0; i < s.length; i++) {
        mask ^= vowelBit[s[i]] || 0;
        if (first[mask] === Infinity) first[mask] = i;
        else best = Math.max(best, i - first[mask]);
    }
    return best;
};
