/**
 * @param {string} word
 * @return {number}
 */
var countVowelSubstrings = function(word) {
    const isV = (c) => c === 'a' || c === 'e' || c === 'i' || c === 'o' || c === 'u';
    const n = word.length;
    let cnt = 0;
    for (let i = 0; i < n; i++) {
        const set = new Set();
        for (let j = i; j < n; j++) {
            if (!isV(word[j])) break;
            set.add(word[j]);
            if (set.size === 5) cnt++;
        }
    }
    return cnt;
};
