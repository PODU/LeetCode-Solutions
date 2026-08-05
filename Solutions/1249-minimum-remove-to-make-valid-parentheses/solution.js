/**
 * @param {string} s
 * @return {string}
 */
var minRemoveToMakeValid = function(s) {
    const drop = new Set();
    const stack = [];
    for (let i = 0; i < s.length; i++) {
        if (s[i] === '(') {
            stack.push(i);
        } else if (s[i] === ')') {
            if (stack.length > 0) stack.pop();
            else drop.add(i);
        }
    }
    for (const i of stack) drop.add(i);

    let out = '';
    for (let i = 0; i < s.length; i++) {
        if (!drop.has(i)) out += s[i];
    }
    return out;
};
