/**
 * @param {string} word
 * @return {boolean}
 */
var detectCapitalUse = function(word) {
    const len = word.length;
    let upperCount = 0;
    for (let i = 0; i < len; i++) {
        const c = word[i];
        if (c >= 'A' && c <= 'Z') upperCount++;
    }
    const firstIsUpper = word[0] >= 'A' && word[0] <= 'Z';
    return upperCount === 0 || upperCount === len || (upperCount === 1 && firstIsUpper);
};
