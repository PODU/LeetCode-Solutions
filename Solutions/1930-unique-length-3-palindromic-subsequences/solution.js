/**
 * @param {string} s
 * @return {number}
 */
// A length-3 palindrome is x?x. For each letter x, look at its first
var countPalindromicSubsequence = function(s) {
    const n = s.length;
    const first = new Array(26).fill(-1);
    const last = new Array(26).fill(-1);
    for (let i = 0; i < n; i++) {
        const c = s.charCodeAt(i) - 97;
        if (first[c] === -1) first[c] = i;
        last[c] = i;
    }
    let ans = 0;
    for (let c = 0; c < 26; c++) {
        if (first[c] === -1 || last[c] <= first[c] + 1) continue;
        const seen = new Set();
        for (let i = first[c] + 1; i < last[c]; i++) seen.add(s[i]);
        ans += seen.size;
    }
    return ans;
};
