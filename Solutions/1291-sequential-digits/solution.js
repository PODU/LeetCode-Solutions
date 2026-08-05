/**
 * @param {number} low
 * @param {number} high
 * @return {number[]}
 */
// every candidate is a substring of "123456789"; generate all 36,
var sequentialDigits = function(low, high) {
    const digits = '123456789';
    const out = [];
    for (let len = 2; len <= 9; len++) {
        for (let start = 0; start + len <= 9; start++) {
            const value = Number(digits.slice(start, start + len));
            if (value >= low && value <= high) out.push(value);
        }
    }
    return out.sort((a, b) => a - b);
};
