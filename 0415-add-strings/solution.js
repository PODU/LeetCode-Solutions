/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var addStrings = function(num1, num2) {
    let i = num1.length - 1;
    let j = num2.length - 1;
    let carry = 0;
    const out = [];
    while (i >= 0 || j >= 0 || carry > 0) {
        const a = i >= 0 ? num1.charCodeAt(i) - 48 : 0;
        const b = j >= 0 ? num2.charCodeAt(j) - 48 : 0;
        const sum = a + b + carry;
        out.push(sum % 10);
        carry = (sum / 10) | 0;
        i--;
        j--;
    }
    return out.reverse().join('');
};
