/**
 * @param {string} s
 * @param {string[]} dictionary
 * @return {string}
 */
var findLongestWord = function(s, dictionary) {
    const isSubsequence = function(word) {
        let j = 0;
        for (let i = 0; i < s.length && j < word.length; i++) {
            if (s[i] === word[j]) j++;
        }
        return j === word.length;
    };

    let best = "";
    for (const word of dictionary) {
        if (!isSubsequence(word)) continue;
        if (
            word.length > best.length ||
            (word.length === best.length && word < best)
        ) {
            best = word;
        }
    }
    return best;
};
