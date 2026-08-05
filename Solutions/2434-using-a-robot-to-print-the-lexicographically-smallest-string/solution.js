/**
 * @param {string} s
 * @return {string}
 */
var robotWithString = function(s) {
    const n = s.length;
    const sufMin = new Array(n + 1);
    sufMin[n] = '{'; // greater than any lowercase letter
    for (let i = n - 1; i >= 0; i--) sufMin[i] = s[i] < sufMin[i + 1] ? s[i] : sufMin[i + 1];

    const stack = [], out = [];
    for (let i = 0; i < n; i++) {
        stack.push(s[i]);
        while (stack.length && stack[stack.length - 1] <= sufMin[i + 1]) out.push(stack.pop());
    }
    while (stack.length) out.push(stack.pop());
    return out.join('');
};
