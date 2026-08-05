/**
 * @param {string} s
 * @return {boolean}
 */
// stack. Push 'a' and 'b'; on 'c' the top two must be 'b' then 'a'
var isValid = function(s) {
    const stack = [];
    for (const ch of s) {
        if (ch === 'c') {
            if (stack.length < 2 || stack.pop() !== 'b' || stack.pop() !== 'a') {
                return false;
            }
        } else {
            stack.push(ch);
        }
    }
    return stack.length === 0;
};
