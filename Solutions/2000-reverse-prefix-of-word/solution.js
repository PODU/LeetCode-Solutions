/**
 * @param {string} word
 * @param {character} ch
 * @return {string}
 */
var reversePrefix = function(word, ch) {
    const i = word.indexOf(ch);
    if (i < 0) return word;
    return word.slice(0, i + 1).split('').reverse().join('') + word.slice(i + 1);
};
