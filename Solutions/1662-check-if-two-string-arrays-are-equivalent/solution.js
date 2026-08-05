/**
 * @param {string[]} word1
 * @param {string[]} word2
 * @return {boolean}
 */
// concatenate each array and compare
var arrayStringsAreEqual = function(word1, word2) {
    return word1.join('') === word2.join('');
};
