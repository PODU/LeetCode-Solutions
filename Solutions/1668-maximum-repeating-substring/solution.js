/**
 * @param {string} sequence
 * @param {string} word
 * @return {number}
 */
// increase k while `word` repeated k times is a substring of the
var maxRepeating = function(sequence, word) {
    let k = 0;
    let repeated = word;
    while (sequence.includes(repeated)) {
        k++;
        repeated += word;
    }
    return k;
};
