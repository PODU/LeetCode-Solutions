/**
 * @param {string} word1
 * @param {string} word2
 * @return {boolean}
 */
// count letter frequencies in both words and their distinct-character counts. Exactly one
var isItPossible = function(word1, word2) {
    const c1 = new Array(26).fill(0), c2 = new Array(26).fill(0);
    for (let i = 0; i < word1.length; i++) c1[word1.charCodeAt(i) - 97]++;
    for (let i = 0; i < word2.length; i++) c2[word2.charCodeAt(i) - 97]++;
    let d1 = c1.filter((x) => x > 0).length;
    let d2 = c2.filter((x) => x > 0).length;

    for (let a = 0; a < 26; a++) {
        if (c1[a] === 0) continue;
        for (let b = 0; b < 26; b++) {
            if (c2[b] === 0) continue;
            if (a === b) {
                if (d1 === d2) return true;
                continue;
            }
            // word1: remove a, add b
            let nd1 = d1 - (c1[a] === 1 ? 1 : 0) + (c1[b] === 0 ? 1 : 0);
            // word2: remove b, add a
            let nd2 = d2 - (c2[b] === 1 ? 1 : 0) + (c2[a] === 0 ? 1 : 0);
            if (nd1 === nd2) return true;
        }
    }
    return false;
};
