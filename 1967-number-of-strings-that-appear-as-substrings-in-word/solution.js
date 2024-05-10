/**
 * @param {string[]} patterns
 * @param {string} word
 * @return {number}
 */
// count how many patterns occur as a contiguous substring of word
var numOfStrings = function(patterns, word) {
    let count = 0;
    for (const p of patterns) if (word.includes(p)) count++;
    return count;
};
