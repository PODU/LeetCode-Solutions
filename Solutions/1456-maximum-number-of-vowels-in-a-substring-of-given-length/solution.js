/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxVowels = function(s, k) {
    const isVowel = (ch) => ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u';
    let count = 0;
    for (let i = 0; i < k; i++) if (isVowel(s[i])) count++;
    let best = count;
    for (let i = k; i < s.length; i++) {
        if (isVowel(s[i])) count++;
        if (isVowel(s[i - k])) count--;
        best = Math.max(best, count);
    }
    return best;
};
