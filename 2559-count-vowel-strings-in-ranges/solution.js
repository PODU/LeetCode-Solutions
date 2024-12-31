/**
 * @param {string[]} words
 * @param {number[][]} queries
 * @return {number[]}
 */
// mark each word that starts and ends with a vowel, build a prefix-sum over those flags,
var vowelStrings = function(words, queries) {
    const isVowel = (c) => c === 'a' || c === 'e' || c === 'i' || c === 'o' || c === 'u';
    const n = words.length;
    const prefix = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        const w = words[i];
        const good = isVowel(w[0]) && isVowel(w[w.length - 1]);
        prefix[i + 1] = prefix[i] + (good ? 1 : 0);
    }
    return queries.map(([l, r]) => prefix[r + 1] - prefix[l]);
};
