/**
 * @param {string} pattern
 * @return {string}
 */
var smallestNumber = function(pattern) {
    const n = pattern.length;
    const stack = [];
    let res = '';
    for (let i = 0; i <= n; i++) {
        stack.push(i + 1);
        if (i === n || pattern[i] === 'I') {
            while (stack.length) res += stack.pop();
        }
    }
    return res;
};
