/**
 * @param {string} number
 * @return {string}
 */
// strip non-digits, then greedily take blocks of 3 while more than 4
var reformatNumber = function(number) {
    const digits = number.replace(/[^0-9]/g, '');
    const blocks = [];
    let i = 0;
    const n = digits.length;
    while (n - i > 4) {
        blocks.push(digits.slice(i, i + 3));
        i += 3;
    }
    const rest = n - i;
    if (rest === 4) {
        blocks.push(digits.slice(i, i + 2), digits.slice(i + 2, i + 4));
    } else if (rest > 0) {
        blocks.push(digits.slice(i));
    }
    return blocks.join('-');
};
