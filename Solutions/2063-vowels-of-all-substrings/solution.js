/**
 * @param {string} word
 * @return {number}
 */
var countVowels = function(word) {
    const n = word.length;
    let sum = 0;
    for (let i = 0; i < n; i++) {
        const c = word[i];
        if (c === 'a' || c === 'e' || c === 'i' || c === 'o' || c === 'u') sum += (i + 1) * (n - i);
    }
    return sum;
};
