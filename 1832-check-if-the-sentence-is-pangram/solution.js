/**
 * @param {string} sentence
 * @return {boolean}
 */
var checkIfPangram = function(sentence) {
    const seen = new Set(sentence);
    return seen.size === 26;
};
