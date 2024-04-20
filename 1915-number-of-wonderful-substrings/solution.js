/**
 * @param {string} word
 * @return {number}
 */
// represent the parity of each of the 10 letters as a 10-bit mask
var wonderfulSubstrings = function(word) {
    const count = new Array(1024).fill(0);
    count[0] = 1; // empty prefix
    let mask = 0;
    let ans = 0;
    for (let i = 0; i < word.length; i++) {
        mask ^= 1 << (word.charCodeAt(i) - 97);
        ans += count[mask]; // even counts for all letters
        for (let b = 0; b < 10; b++) ans += count[mask ^ (1 << b)]; // exactly one odd
        count[mask]++;
    }
    return ans;
};
