/**
 * @param {number} num
 * @return {number}
 */
var maximumSwap = function(num) {
    const digits = String(num).split('').map(Number);
    const lastIndex = new Array(10).fill(-1);
    for (let i = 0; i < digits.length; i++) {
        lastIndex[digits[i]] = i;
    }
    for (let i = 0; i < digits.length; i++) {
        for (let d = 9; d > digits[i]; d--) {
            if (lastIndex[d] > i) {
                const j = lastIndex[d];
                [digits[i], digits[j]] = [digits[j], digits[i]];
                return Number(digits.join(''));
            }
        }
    }
    return num;
};
