/**
 * @param {string[]} words
 * @return {string[]}
 */
// pairwise includes (n <= 100, len <= 30)
var stringMatching = function(words) {
    const out = [];
    for (let i = 0; i < words.length; i++) {
        for (let j = 0; j < words.length; j++) {
            if (i !== j && words[j].includes(words[i])) {
                out.push(words[i]);
                break;
            }
        }
    }
    return out;
};
