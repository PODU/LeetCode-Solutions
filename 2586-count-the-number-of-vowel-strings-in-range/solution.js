/**
 * @param {string[]} words
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
var vowelStrings = function(words, left, right) {
    const isVowel = (c) => c === 'a' || c === 'e' || c === 'i' || c === 'o' || c === 'u';
    let count = 0;
    for (let i = left; i <= right; i++) {
        const w = words[i];
        if (isVowel(w[0]) && isVowel(w[w.length - 1])) count++;
    }
    return count;
};
