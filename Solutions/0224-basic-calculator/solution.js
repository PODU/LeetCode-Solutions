/**
 * @param {string} s
 * @return {number}
 */
var calculate = function(s) {
    let result = 0;
    let number = 0;
    let sign = 1;
    const stack = [];
    for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (c >= '0' && c <= '9') {
            number = number * 10 + (c.charCodeAt(0) - 48);
        } else if (c === '+') {
            result += sign * number;
            number = 0;
            sign = 1;
        } else if (c === '-') {
            result += sign * number;
            number = 0;
            sign = -1;
        } else if (c === '(') {
            stack.push(result);
            stack.push(sign);
            result = 0;
            sign = 1;
        } else if (c === ')') {
            result += sign * number;
            number = 0;
            result *= stack.pop(); // sign that preceded '('
            result += stack.pop(); // result accumulated before '('
        }
        // spaces are ignored
    }
    return result + sign * number;
};
