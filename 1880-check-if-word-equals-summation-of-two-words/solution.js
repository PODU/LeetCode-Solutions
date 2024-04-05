/**
 * @param {string} firstWord
 * @param {string} secondWord
 * @param {string} targetWord
 * @return {boolean}
 */
// the numerical value of a word is the base-10 number formed by
var isSumEqual = function(firstWord, secondWord, targetWord) {
    const value = (w) => {
        let v = 0;
        for (const ch of w) v = v * 10 + (ch.charCodeAt(0) - 97);
        return v;
    };
    return value(firstWord) + value(secondWord) === value(targetWord);
};
