/**
 * @param {string} word
 * @return {number}
 */
var numDifferentIntegers = function(word) {
    const seen = new Set();
    let i = 0;
    const n = word.length;
    while (i < n) {
        if (word[i] < '0' || word[i] > '9') { i++; continue; }
        let j = i;
        while (j < n && word[j] >= '0' && word[j] <= '9') j++;
        let k = i;
        while (k < j - 1 && word[k] === '0') k++;
        seen.add(word.slice(k, j));
        i = j;
    }
    return seen.size;
};
