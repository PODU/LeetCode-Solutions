/**
 * @param {string} sentence1
 * @param {string} sentence2
 * @return {boolean}
 */
var areSentencesSimilar = function(sentence1, sentence2) {
    const a = sentence1.split(' ');
    const b = sentence2.split(' ');
    let i = 0, j = 0;
    const na = a.length, nb = b.length;
    while (i < na && i < nb && a[i] === b[i]) i++;
    while (j < na - i && j < nb - i && a[na - 1 - j] === b[nb - 1 - j]) j++;
    return i + j === Math.min(na, nb);
};
