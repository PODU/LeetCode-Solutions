/**
 * @param {number} num
 * @return {string}
 */
var toHex = function(num) {
    if (num === 0) return "0";
    const digits = "0123456789abcdef";
    let result = "";
    while (num !== 0) {
        result = digits[num & 15] + result;
        num >>>= 4;
    }
    return result;
};
