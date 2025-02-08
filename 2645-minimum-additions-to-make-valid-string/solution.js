/**
 * @param {string} word
 * @return {number}
 */
var addMinimum = function(word) {
    const order = 'abc';
    let adds = 0, i = 0, expected = 0;
    while (i < word.length) {
        if (word[i] === order[expected]) i++;
        else adds++;
        expected = (expected + 1) % 3;
    }
    // finish the last block
    while (expected !== 0) { adds++; expected = (expected + 1) % 3; }
    return adds;
};
